"use client";

import Link from "next/link";
import { useRef, type CSSProperties, type FocusEvent } from "react";
import { cases } from "@/data/cases";
import { CaseCard } from "./CaseCard";

/** On large screens the section pins and vertical scrolling moves the cards sideways; elsewhere it is a swipeable row. */
export function WorkRail() {
  const section = useRef<HTMLElement>(null);

  // Keyboard users: scroll the page to where the focused card is on screen.
  const onFocus = (e: FocusEvent<HTMLUListElement>) => {
    const li = (e.target as HTMLElement).closest("li");
    const el = section.current;
    if (!li || !el || !e.target.matches(":focus-visible")) return;
    const travel = el.offsetHeight - innerHeight;
    if (travel < 100) return;
    const index = [...e.currentTarget.children].indexOf(li);
    scrollTo({ top: el.offsetTop + (travel * index) / (e.currentTarget.children.length - 1) });
  };

  return (
    <section ref={section} className="rail fx" aria-label="Selected work" style={{ "--count": cases.length } as CSSProperties}>
      <div className="pin">
        <div className="railhead">
          <h2>Seven brands, <em>start to shelf</em></h2>
          <Link className="btn" href="/work">All work</Link>
        </div>
        <ul className="track" onFocus={onFocus}>{cases.map((c) => <li key={c.id}><CaseCard c={c} /></li>)}</ul>
      </div>
    </section>
  );
}
