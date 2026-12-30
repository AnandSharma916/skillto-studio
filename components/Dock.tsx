"use client";

import { useEffect, useState } from "react";
import { EMAIL, instagram, phones, whatsapp } from "@/data/site";
import { Assistant } from "./Assistant";

const links = [
  { name: "WhatsApp", href: whatsapp, color: "#12813f", icon: <><path d="M4 20l1.300-4A8.200 8.200 0 1 1 8.300 19Z" /><path d="M9 8.300c-.6 3 3.300 7 6.300 6.500l.7-1.700-2-1-1 .9c-1-.4-1.800-1.200-2.200-2.200l.9-1-1-2Z" fill="currentColor" stroke="none" /></> },
  { name: "Instagram", href: `https://www.instagram.com/${instagram[0]}/`, color: "linear-gradient(45deg,#d9572b,#c22a7c 55%,#7b36b8)", icon: <><rect x="4" y="4" width="16" height="16" rx="4.500" /><circle cx="12" cy="12" r="3.700" /><circle cx="16.500" cy="7.500" r=".6" fill="currentColor" /></> },
  { name: "Call", href: `tel:${phones[0][0]}`, color: "#1e1e23", icon: <path d="M6 4h3l1.500 4.500L8.500 10a12 12 0 0 0 5.500 5.500l1.500-2L20 15v3a2 2 0 0 1-2 2A14 14 0 0 1 4 6a2 2 0 0 1 2-2Z" /> },
  { name: "Email", href: `mailto:${EMAIL}`, color: "#1f5fbf", icon: <path d="M4 6h16v12H4Zm0 .5 8 6.500 8-6.500" /> },
];
const KEY = "greeting-closed";

/** Contact buttons fixed to the right edge and the AI assistant, with a greeting that stays closed for the visit once dismissed. */
export function Dock() {
  const [greet, setGreet] = useState(false);
  const [chat, setChat] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(KEY)) return;
    const timer = setTimeout(() => setGreet(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  const close = () => {
    sessionStorage.setItem(KEY, "1");
    setGreet(false);
  };

  return (
    <aside className="dock" aria-label="Quick contact">
      <ul>
        {links.map((l) => (
          <li key={l.name}>
            <a href={l.href} aria-label={l.name} title={l.name} style={{ background: l.color }} {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener" })}>
              <svg viewBox="0 0 24 24" aria-hidden="true">{l.icon}</svg>
            </a>
          </li>
        ))}
      </ul>
      {greet && !chat && (
        <div className="greet">
          <button type="button" aria-label="Close greeting" onClick={close}>×</button>
          <p>Welcome to Skillto Studio.<br />How can we help you?</p>
          <a className="btn small" href={whatsapp} target="_blank" rel="noopener" onClick={close}>I have a question</a>
        </div>
      )}
      <Assistant open={chat} onToggle={setChat} />
    </aside>
  );
}
