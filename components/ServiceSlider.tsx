"use client";

import { useRef, type ReactNode } from "react";
import { divisions } from "@/data/divisions";
import { ServiceCard } from "./ServiceCard";

type Props = {
  title: ReactNode;
  text?: string;
  /** Only this division's services. Without it, all services are shown. */
  division?: string;
  /** Slug of a service to leave out, for its own page. */
  except?: string;
  className?: string;
};

/** Sideways row of service cards: swipe, scroll or use the arrows. */
export function ServiceSlider({ title, text, division, except, className = "mint" }: Props) {
  const list = useRef<HTMLUListElement>(null);
  const items = divisions
    .filter((d) => !division || d.slug === division)
    .flatMap((d) => d.services.filter((s) => s.slug !== except).map((s) => ({ s, d: d.slug })));

  const move = (direction: number) => {
    const ul = list.current;
    const step = (ul?.children[1] as HTMLElement).offsetLeft - (ul?.children[0] as HTMLElement).offsetLeft;
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    ul?.scrollBy({ left: direction * step * Math.max(1, Math.floor(ul.clientWidth / step) - 1), behavior });
  };

  return (
    <section className={`band svcs ${className}`}>
      <div className="head rise">
        <h2>{title}</h2>
        {text && <p>{text}</p>}
        <div className="arrows">
          <button type="button" aria-label="Previous services" onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="Next services" onClick={() => move(1)}>→</button>
        </div>
      </div>
      <ul ref={list} className="svcrow">{items.map(({ s, d }) => <li key={s.slug}><ServiceCard s={s} division={d} /></li>)}</ul>
    </section>
  );
}
