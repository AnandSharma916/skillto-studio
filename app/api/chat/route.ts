import Anthropic from "@anthropic-ai/sdk";
import { findAnswer, MAX_MESSAGES, MAX_QUESTION, systemPrompt, type ChatMessage } from "@/data/assistant";

export const maxDuration = 60;

// Every question costs money, so each visitor gets a limited number. The count lives in this server
// process only: with several instances, add a limit at the host as well.
const LIMIT = 20;
const WINDOW = 10 * 60_000;
const visits = new Map<string, { count: number; until: number }>();

function overLimit(ip: string) {
  const now = Date.now();
  if (visits.size > 5000) for (const [key, v] of visits) if (v.until < now) visits.delete(key);
  const visit = visits.get(ip);
  if (!visit || visit.until < now) {
    visits.set(ip, { count: 1, until: now + WINDOW });
    return false;
  }
  return ++visit.count > LIMIT;
}

function readMessages(body: unknown): ChatMessage[] | null {
  const list = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(list) || list.length % 2 === 0 || list.length > MAX_MESSAGES) return null;
  const valid = list.every((m, i) => {
    const role = i % 2 ? "assistant" : "user";
    return m?.role === role && typeof m.content === "string" && m.content.trim() && m.content.length <= (i % 2 ? 8000 : MAX_QUESTION);
  });
  return valid ? list.map(({ role, content }) => ({ role, content })) : null;
}

export async function POST(request: Request) {
  const messages = readMessages(await request.json().catch(() => null));
  if (!messages) return new Response("Invalid conversation", { status: 400 });
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (overLimit(ip)) return new Response("Too many questions", { status: 429 });

  const abort = new AbortController();
  request.signal.addEventListener("abort", () => abort.abort());
  const encoder = new TextEncoder();

  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sent = false;
      const send = (text: string) => {
        sent = true;
        controller.enqueue(encoder.encode(text));
      };
      try {
        const stream = new Anthropic().beta.messages.stream(
          {
            model: "claude-opus-5-6",
            max_tokens: 4000,
            output_config: { effort: "low" },
            // If a safety check declines a harmless question, another model answers it
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
            system: [{ type: "text", text: systemPrompt, cache_control: { type: "ephemeral" } }],
            messages,
          },
          { signal: abort.signal, timeout: 45_000, maxRetries: 1 },
        );
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") send(event.delta.text);
        }
        if (!sent) send(findAnswer(""));
      } catch (error) {
        if (abort.signal.aborted) return;
        console.error("Chat model unavailable:", error instanceof Error ? error.message : error);
        send(sent ? "\n\nThe answer was cut off. Please ask again." : findAnswer(messages[messages.length - 1].content));
      }
      controller.close();
    },
    cancel() {
      abort.abort();
    },
  });
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no" } });
}
