import Image from "next/image";
import type { CSSProperties } from "react";
import { clients } from "@/data/clients";

export function Logo({ c, hidden }: { c: (typeof clients)[number]; hidden?: boolean }) {
  // Already small files, so they skip the image optimizer.
  return <Image src={c.src} alt={hidden ? "" : c.name} width={c.width} height={c.height} unoptimized style={{ "--r": (c.width / c.height).toFixed(2) } as CSSProperties} />;
}

export function LogoMarquee() {
  const third = Math.ceil(clients.length / 3);
  return (
    <div className="logos">
      {[0, 1, 2].map((row) => (
        <div key={row} className="lane">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined}>
              {clients.slice(row * third, (row + 1) * third).map((c) => <li key={c.src}><Logo c={c} hidden={copy} /></li>)}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
}
