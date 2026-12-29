"use client";

import { useEffect, useRef } from "react";

/** The Skillto owl. Its pupils follow the pointer. */
export function Owl({ className = "" }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const pupils = useRef<SVGGElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const look = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!svg.current || !pupils.current) return;
        const box = svg.current.getBoundingClientRect();
        const dx = e.clientX - (box.left + box.width / 2);
        const dy = e.clientY - (box.top + box.height * 0.28);
        const distance = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, distance / 160) * 6.5;
        pupils.current.setAttribute("transform", `translate(${(dx / distance) * reach} ${(dy / distance) * reach})`);
      });
    };
    addEventListener("pointermove", look, { passive: true });
    return () => {
      removeEventListener("pointermove", look);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg ref={svg} className={`owl ${className}`} viewBox="0 0 120 135" aria-hidden="true">
      <path className="body" pathLength={1} d="M22 40C22 18 40 7 60 7s38 11 38 33v83q0 6-6 6h-3C50 129 22 102 22 62Z" />
      <path className="brow" pathLength={1} d="M4 20h28M88 20h28" />
      <path className="beak" pathLength={1} d="m49 53 11 16 11-16" />
      <g className="eyes">
        <circle cx="40" cy="38" r="17.5" />
        <circle cx="80" cy="38" r="17.5" />
        <g ref={pupils} className="pupils">
          <circle cx="40" cy="38" r="7" />
          <circle cx="80" cy="38" r="7" />
        </g>
      </g>
    </svg>
  );
}
