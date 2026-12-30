import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/data/services";

/** Picture on top, then name and text. The pictures in public/services/ are named after the service slug. */
export function ServiceCard({ s, division }: { s: Service; division: string }) {
  return (
    <Link href={`/services/${division}/${s.slug}`} className="svc">
      <Image src={`/services/${s.slug}.webp`} alt="" width={1000} height={750} sizes="(max-width: 700px) 84vw, 420px" />
      <h3>{s.name}</h3>
      <p>{s.text}</p>
      <span className="go" aria-hidden="true">→</span>
    </Link>
  );
}
