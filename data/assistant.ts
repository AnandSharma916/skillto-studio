import { cases } from "./cases";
import { divisions } from "./divisions";
import { EMAIL, instagram, phones, whatsapp } from "./site";

export type ChatMessage = { role: "user" | "assistant"; content: string };
export const MAX_QUESTION = 1000;
/** Odd, so a trimmed conversation still starts with the visitor. */
export const MAX_MESSAGES = 11;

const contact = `[WhatsApp](${whatsapp}), call [${phones[0][1]}](tel:${phones[0][0]}) or email [${EMAIL}](mailto:${EMAIL})`;
const services = divisions.flatMap((d) => d.services.map((s) => ({ ...s, path: `/services/${d.slug}/${s.slug}` })));

export const systemPrompt = `You are the AI assistant on the website of Skillto Studio, a technology company and creative marketing agency. Visitors are usually business owners deciding whether to work with the studio. Help them find the right service and get in touch.

Answer in the visitor's language and script (English, Hindi, Hinglish, Punjabi and so on). Keep replies to about 80 words. The chat window shows plain text and [label](link) links only, so use no other Markdown. Link to the relevant page when there is one, using only the links below.

Use only the facts below about the studio. Prices, timelines, availability and guarantees are not published: say so and offer the contact options. You cannot book, order or send messages for the visitor. If a question has nothing to do with the studio or its services, say briefly what you can help with.

SERVICES
${divisions.map((d) => `${d.name} (/services/${d.slug}): ${d.intro}\n${d.services.map((s) => `- ${s.name} (/services/${d.slug}/${s.slug}): ${s.text}`).join("\n")}\nAlso: ${d.also.join(", ")}`).join("\n\n")}

WORK (all: /work)
${cases.map((c) => `- ${c.name} (/work/${c.id}): ${c.kind}`).join("\n")}

COMPANY
Over 500 brands worked with (/clients). About the studio: /about. Contact form: /contact.
Contact: ${contact}. Instagram: ${instagram.map((x) => `@${x}`).join(", ")}.`;

const words = (text: string) => text.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
const common = new Set("a an and are can do for have how i in is it me my need of on our please the to want we what with you your hai ka ke ki ko kya mujhe chahiye".split(" "));

/** Answer built from the site's own pages, for when the AI model can't be reached. */
export function findAnswer(question: string) {
  const asked = words(question).filter((w) => !common.has(w)).map((w) => (w.length > 4 ? w.replace(/s$/, "") : w));
  const has = (...list: string[]) => asked.some((w) => list.includes(w));

  if (has("price", "pricing", "cost", "budget", "quote", "rate", "charge", "kitna", "paisa")) return `Prices depend on the project, so they aren’t listed here. For a quote, use ${contact}.`;
  if (has("contact", "call", "phone", "number", "email", "mail", "talk", "baat")) return `You can reach the team on ${contact}. There is also a [contact form](/contact).`;
  if (has("work", "portfolio", "project", "case", "example")) return `Here is some of our work: ${cases.slice(0, 4).map((c) => `[${c.name}](/work/${c.id})`).join(", ")}. See [all projects](/work).`;

  const count = (text: string) => {
    const found = words(text);
    return asked.filter((w) => found.some((f) => f === w || (w.length > 3 && f.startsWith(w)))).length;
  };
  const best = services
    .map((s) => ({ s, score: count(s.name) * 3 + count(`${s.text} ${s.points.join(" ")}`) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  if (best.length) return `These pages should help:\n\n${best.map(({ s }) => `[${s.name}](${s.path}): ${s.text}`).join("\n\n")}\n\nTo discuss your project, use ${contact}.`;
  return `I can point you to our ${divisions.map((d) => `[${d.name.toLowerCase()}](/services/${d.slug})`).join(", ")} services or [our work](/work). For anything else, use ${contact}.`;
}
