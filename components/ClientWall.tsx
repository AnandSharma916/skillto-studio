"use client";

import { useState } from "react";
import { clients } from "@/data/clients";
import { Logo } from "./LogoMarquee";

/** Phones show the first 30 logos until the button is pressed (see #wall.short in globals.css). */
export function ClientWall() {
  const [all, setAll] = useState(false);
  return (
    <>
      <ul id="wall" className={all ? undefined : "short"}>{clients.map((c) => <li key={c.src} className="rise"><Logo c={c} /></li>)}</ul>
      <button className="btn" id="more" onClick={() => setAll(true)}>Show all {clients.length} brands</button>
    </>
  );
}
