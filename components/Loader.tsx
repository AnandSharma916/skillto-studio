"use client";

import { useEffect, useRef, useState } from "react";
import { Owl } from "./Owl";

const SHORTEST = 1300;
const LONGEST = 4000;

/**
 * Opening screen of a visit: the owl fills up while the fonts and first pictures load, then the screen opens like
 * an eye. `data-ready` on <html> starts the opening ("open") and then the page's own entrance ("play"), see globals.css. The
 * inline script sets it too, so the page still appears when the rest of the scripts fail to load.
 */
export function Loader() {
  const box = useRef<HTMLDivElement>(null);
  const number = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const pictures = [...document.querySelectorAll<HTMLImageElement>(".hero img, .logo img")];
    const jobs: Promise<unknown>[] = [document.fonts.ready, ...pictures.map((img) => img.decode().catch(() => {}))];
    let loaded = 0;
    jobs.forEach((job) => job.then(() => { loaded++; }));

    const start = performance.now();
    let shown = 0;
    let frame = 0;
    let timer = 0;
    const tick = () => {
      const time = performance.now() - start;
      const real = time > LONGEST ? 1 : loaded / jobs.length;
      // Never ahead of what has loaded, and never so fast that it only flashes by
      shown = Math.max(shown, Math.min(real, time / SHORTEST));
      box.current?.style.setProperty("--p", shown.toFixed(3));
      if (number.current) number.current.textContent = `${Math.round(shown * 100)}%`;
      if (shown < 1) frame = requestAnimationFrame(tick);
      else {
        document.documentElement.dataset.ready = "open";
        timer = window.setTimeout(() => { document.documentElement.dataset.ready = "play"; }, 700);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); };
  }, []);

  if (gone) return null;
  return (
    <div ref={box} className="loader" role="status" aria-label="Loading" onAnimationEnd={(e) => { if (e.animationName === "lid") setGone(true); }}>
      <script dangerouslySetInnerHTML={{ __html: "setTimeout(function(){document.documentElement.dataset.ready='play'},8000)" }} />
      <noscript><style>{".loader{display:none}main *{animation-play-state:running!important}"}</style></noscript>
      <i /><i />
      <div className="fill" aria-hidden="true"><Owl /><Owl className="full" /><span ref={number}>0%</span></div>
    </div>
  );
}
