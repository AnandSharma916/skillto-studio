"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { whatsapp } from "@/data/site";
import { Owl } from "./Owl";

type Message = { role: "user" | "assistant"; content: string };
// Same limits as data/assistant.ts, which stays on the server because it holds the whole prompt
const MAX_QUESTION = 1000;
const MAX_MESSAGES = 11;
const ideas = ["Which service do I need?", "I want an online store", "Show me your work", "How do I get a quote?"];

/** Turns [label](link) into links. Anything that isn't a page here or a contact link stays text. */
function Answer({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)\s]+\))/).map((part, i) => {
    const [, label, href] = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/) ?? [];
    if (!href) return part;
    if (/^\/(?!\/)/.test(href)) return <Link key={i} href={href}>{label}</Link>;
    if (/^(https:\/\/wa\.me\/|mailto:|tel:)/.test(href)) return <a key={i} href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })}>{label}</a>;
    return label;
  });
}

/** Floating owl button that opens the AI chat. Answers come from app/api/chat. */
export function Assistant({ open, onToggle }: { open: boolean; onToggle: (open: boolean) => void }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const request = useRef<AbortController>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);
  useEffect(() => {
    // Keep the latest question in view, so a long answer is read from its start
    const box = log.current;
    const question = [...(box?.querySelectorAll<HTMLElement>(".you") ?? [])].at(-1);
    if (box && question) box.scrollTop = error ? box.scrollHeight : question.offsetTop - box.offsetTop - 14;
  }, [messages, error, open]);

  const close = () => {
    onToggle(false);
    requestAnimationFrame(() => launcher.current?.focus());
  };

  const ask = async (text: string) => {
    const question = text.trim();
    if (!question || busy) return;
    const history: Message[] = [...messages, { role: "user", content: question }];
    const controller = new AbortController();
    request.current = controller;
    setMessages(history);
    setDraft("");
    setError("");
    setBusy(true);
    input.current?.focus();

    let answer = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-MAX_MESSAGES) }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) throw new Error(res.status === 429 ? "That’s a lot of questions. Try again in a few minutes, or message us on WhatsApp." : "");
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += value;
        if (request.current === controller) setMessages([...history, { role: "assistant", content: answer }]);
      }
      if (!answer) throw new Error("");
    } catch (e) {
      if (request.current !== controller) return;
      // Without an answer, the question goes back in the box so it can be sent again
      if (!answer) {
        setMessages(messages);
        setDraft(question);
      }
      if (!controller.signal.aborted) setError((e instanceof Error && !(e instanceof TypeError) && e.message) || "The answer didn’t come through. Please try again.");
    }
    if (request.current === controller) setBusy(false);
  };

  const restart = () => {
    request.current?.abort();
    request.current = null;
    setMessages([]);
    setError("");
    setBusy(false);
    input.current?.focus();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (busy) request.current?.abort();
    else ask(draft);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") close();
  };

  return (
    <>
      <button ref={launcher} type="button" className="owlbtn" hidden={open} aria-label="Ask our AI assistant" title="Ask our AI assistant" onClick={() => onToggle(true)}>
        <Owl /><span aria-hidden="true">AI</span>
      </button>
      {open && (
        <section className="chat" role="dialog" aria-label="AI assistant" onKeyDown={onKeyDown}>
          <header>
            <Owl />
            <h2>Ask Skillto <em>AI</em></h2>
            {messages.length > 0 && <button type="button" className="again" onClick={restart}>New chat</button>}
            <button type="button" className="shut" aria-label="Close chat" onClick={close}>×</button>
          </header>
          <div ref={log} className="log" role="log" aria-busy={busy} tabIndex={0} aria-label="Conversation" data-lenis-prevent>
            <p className="bot">Hi! Ask me about our services, our work or how to start a project.</p>
            {!messages.length && <ul className="ideas">{ideas.map((x) => <li key={x}><button type="button" onClick={() => ask(x)}>{x}</button></li>)}</ul>}
            {messages.map((m, i) => <p key={i} className={m.role === "user" ? "you" : "bot"}>{m.role === "user" ? m.content : <Answer text={m.content} />}</p>)}
            {busy && messages.at(-1)?.role === "user" && <p className="bot dots"><span className="sr">Writing an answer</span><i /><i /><i /></p>}
            {error && <p className="oops" role="alert">{error}</p>}
          </div>
          <form onSubmit={onSubmit}>
            <input ref={input} aria-label="Your question" placeholder="Type your question" value={draft} maxLength={MAX_QUESTION} autoComplete="off" enterKeyHint="send" onChange={(e) => setDraft(e.target.value)} />
            <button type="submit" disabled={!busy && !draft.trim()}>{busy ? "Stop" : "Send"}</button>
          </form>
          <p className="small-print">AI can make mistakes. Prefer a person? <a href={whatsapp} target="_blank" rel="noopener">Use WhatsApp</a></p>
        </section>
      )}
    </>
  );
}
