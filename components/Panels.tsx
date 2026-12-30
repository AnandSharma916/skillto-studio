import Image from "next/image";
import Link from "next/link";
import { cases } from "@/data/cases";
import { divisions, type Division } from "@/data/divisions";
import { TechTour } from "./TechTour";

const Heading = ({ d }: { d: Division }) => <h2>{d.title[0]} <em>{d.title[1]}</em></h2>;
const Explore = ({ d }: { d: Division }) => <Link className="btn" href={`/services/${d.slug}`}>Explore {d.name.toLowerCase()}</Link>;
const Services = ({ d, className }: { d: Division; className: string }) => (
  <ul className={className}>{d.services.slice(0, 6).map((s) => <li key={s.slug}><Link href={`/services/${d.slug}/${s.slug}`}>{s.name}</Link></li>)}</ul>
);

/** Everything is measured: a dimension line under the heading, rulers round the picture and a line that scans it. */
function Marketing({ d }: { d: Division }) {
  return (
    <section className="panel fx band paper mkt">
      <div className="mkthead"><Heading d={d} /><div><p className="lead">{d.intro}</p><Explore d={d} /></div></div>
      <div className="measure"><Image {...d.image} alt={d.image.alt} sizes="(max-width: 900px) 92vw, 760px" /></div>
      <Services d={d} className="lines" />
    </section>
  );
}

const picture = (id: string, number: number) => cases.find((c) => c.id === id)!.images[number - 1];
const sides = [[picture("pinakin", 4), picture("kakul", 3)], [picture("gharana", 1), picture("kimms", 1)]];

/** Services hang from the top edge as product tags, over real work stuck down on both sides of the text. */
function Branding({ d }: { d: Division }) {
  const [left, right] = sides.map((pictures, i) => (
    <div key={i} className="stickers">{pictures.map((p) => <Image key={p.src} {...p} alt={p.alt} sizes="(max-width: 900px) 45vw, 260px" />)}</div>
  ));
  return (
    <section className="panel fx band mint brand">
      <Services d={d} className="tags" />
      {left}
      <div className="brandtext"><Heading d={d} /><p className="lead">{d.intro}</p><Explore d={d} /></div>
      {right}
    </section>
  );
}

const designs: Record<string, typeof Marketing> = { technology: TechTour, marketing: Marketing, branding: Branding };

/** The three divisions as full-screen sheets that stack over each other while scrolling, each with its own design. */
export function Panels() {
  return (
    <div className="panels">
      {divisions.map((d) => {
        const Design = designs[d.slug];
        return <Design key={d.slug} d={d} />;
      })}
    </div>
  );
}
