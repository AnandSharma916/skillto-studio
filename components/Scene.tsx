"use client";

import Image from "next/image";
import type { CSSProperties, PointerEvent } from "react";
import { Owl } from "./Owl";

const tiles = [
  { cls: "t1", src: "/hero/kimms-1.webp", alt: "Mr. Kimms takeaway box", width: 909, height: 1152, depth: 26 },
  { cls: "t2", src: "/hero/trippit-4.webp", alt: "Tripp it backpack", width: 909, height: 813, depth: -18 },
  { cls: "t3", src: "/hero/gharana-2.webp", alt: "Gharana Flavors Atta Pinni box", width: 904, height: 786, depth: 38 },
];

/** Hero illustration: the owl with three pieces of work that drift with the pointer. */
export function Scene() {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", ((e.clientX - b.left) / b.width - 0.5).toFixed(3));
    e.currentTarget.style.setProperty("--my", ((e.clientY - b.top) / b.height - 0.5).toFixed(3));
  };
  return (
    <div className="scene" onPointerMove={move}>
      <Owl className="big draw" />
      {tiles.map((t, i) => (
        <div key={t.cls} className={`tile ${t.cls}`} style={{ "--d": `${t.depth}px`, animationDelay: `${700 + i * 130}ms` } as CSSProperties}>
          <Image src={t.src} alt={t.alt} width={t.width} height={t.height} unoptimized loading="eager" />
        </div>
      ))}
    </div>
  );
}
