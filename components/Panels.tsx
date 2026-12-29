import Image from "next/image";
import Link from "next/link";
import { divisions } from "@/data/divisions";

/** The three divisions as full-screen sheets that stack over each other while scrolling. */
export function Panels() {
  return (
    <div className="panels">
      {divisions.map((d) => (
        <section key={d.slug} className={`panel band ${d.tone}`}>
          <div>
            <h2>{d.title[0]} <em>{d.title[1]}</em></h2>
            <p className="lead">{d.intro}</p>
            <ul className="chips">{d.services.slice(0, 6).map((s) => <li key={s.slug}><Link href={`/services/${d.slug}/${s.slug}`}>{s.name}</Link></li>)}</ul>
            <Link className="btn" href={`/services/${d.slug}`}>Explore {d.name.toLowerCase()}</Link>
          </div>
          <div className="window"><Image {...d.image} alt={d.image.alt} sizes="(max-width: 900px) 92vw, 760px" /></div>
        </section>
      ))}
    </div>
  );
}
