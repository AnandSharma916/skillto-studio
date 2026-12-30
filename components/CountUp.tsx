"use client";

import { useEffect, useRef } from "react";

/** Counts up to `value` every time it scrolls into view. The final number is in the HTML from the start. */
export function CountUp({ value, prefix = "", suffix = "", decimals = 0 }: { value: number; prefix?: string; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const final = `${prefix}${value.toFixed(decimals)}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let counted = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) counted = false;
      if (counted || entry.intersectionRatio < 0.6) return;
      counted = true;
      cancelAnimationFrame(frame);
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / 1400));
        el.textContent = t === 1 ? final : `${prefix}${(value * (1 - (1 - t) ** 4)).toFixed(decimals)}${suffix}`;
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: [0, 0.6] });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = final;
    };
  }, [value, prefix, decimals, final, suffix]);

  return <span ref={ref} className="count">{final}</span>;
}
