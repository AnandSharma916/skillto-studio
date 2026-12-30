"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Division } from "@/data/divisions";

// Where the camera flies for each service: a point on the picture in percent, and how close it gets
const stops = [[53, 36, 1.45], [74, 33, 1.6], [69, 50, 1.55], [55.5, 53, 1.75], [59, 64, 1.5]];

/**
 * Technology sheet: the 3D map fills the whole sheet and the camera flies to a new spot for every service.
 * The tour runs by itself while on screen. Pointing at or focusing a service takes the camera there.
 */
export function TechTour({ d }: { d: Division }) {
  const services = d.services.slice(0, stops.length);
  const section = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);
  const [paused, setPaused] = useState(false);
  const [x, y, zoom] = stops[at];

  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} className={`panel fx band ink tech ${visible && !held && !paused ? "" : "halt"}`}>
      <div className="sky" style={{ "--x": x, "--y": y, "--zoom": zoom } as CSSProperties}>
        <div className="map"><Image {...d.image} alt={d.image.alt} sizes="(max-width: 900px) 130vw, 100vw" /></div>
        {/* Same box again, above the shading, so the viewfinder stays bright */}
        <div className="map over" aria-hidden="true"><span className="aim"><b key={at}>{services[at].name}</b></span></div>
      </div>
      <div className="techtext">
        <h2>{d.title[0]} <em>{d.title[1]}</em></h2>
        <p className="lead">{d.intro}</p>
        <div className="row">
          <Link className="btn" href={`/services/${d.slug}`}>Explore {d.name.toLowerCase()}</Link>
          <button type="button" className="hold" onClick={() => setPaused(!paused)}>{paused ? "Play tour" : "Pause tour"}</button>
        </div>
      </div>
      <ul className="route" onPointerLeave={() => setHeld(false)} onBlur={() => setHeld(false)}>
        {services.map((s, i) => {
          const visit = () => { setAt(i); setHeld(true); };
          return (
            <li key={s.slug} className={i === at ? "here" : undefined}>
              {/* The line fills up while the camera stays here; when it is full the tour moves on */}
              <i aria-hidden="true" onAnimationEnd={() => setAt((at + 1) % services.length)} />
              <Link href={`/services/${d.slug}/${s.slug}`} onPointerEnter={(e) => { if (e.pointerType === "mouse") visit(); }} onFocus={visit}>{s.name}</Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
