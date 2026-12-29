import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import type { CaseStudy } from "@/data/cases";

/** The picture morphs into the hero of the case study page. */
export function CaseCard({ c }: { c: CaseStudy }) {
  const [front, back] = c.images;
  return (
    <Link href={`/work/${c.id}`} className="card" style={{ "--c": c.background, "--f": c.foreground } as CSSProperties}>
      <div className="pics">
        <ViewTransition name={`case-${c.id}`} share="morph" default="none">
          <Image src={front.src} alt={front.alt} width={front.width} height={front.height} sizes="(max-width: 900px) 92vw, 700px" />
        </ViewTransition>
        <Image className="back" src={back.src} alt="" width={back.width} height={back.height} sizes="(max-width: 900px) 92vw, 700px" />
      </div>
      <div className="cap"><h3>{c.name}</h3><p>{c.kind}</p><span className="go" aria-hidden="true">→</span></div>
    </Link>
  );
}
