import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseCard } from "@/components/CaseCard";
import { Cta } from "@/components/Cta";
import { Page } from "@/components/Page";
import { Results } from "@/components/Results";
import { ServiceCard } from "@/components/ServiceCard";
import { Title } from "@/components/Title";
import { cases } from "@/data/cases";
import { divisions } from "@/data/divisions";

export const dynamicParams = false;
export const generateStaticParams = () => divisions.map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = divisions.find((x) => x.slug === slug);
  return { title: d?.name, description: d?.intro };
}

const shots = [
  { src: "/tech/vr.webp", alt: "Two people testing a virtual reality headset", width: 563, height: 709, caption: "Virtual reality solutions" },
  { src: "/tech/blessing.webp", alt: "Blessing Luxuria website showing an aerial view at night", width: 874, height: 900, caption: "Blessing Luxuria website" },
  { src: "/tech/chkokko.webp", alt: "Chkokko online store product listing", width: 1800, height: 910, caption: "Chkokko online store" },
];

export default async function DivisionPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const d = divisions.find((x) => x.slug === slug);
  if (!d) notFound();

  return (
    <Page>
      <section className={`band top-band ${d.tone}`}><Title text={d.title[0]} accent={d.title[1]} /><p className="lead late">{d.intro}</p></section>
      {slug === "technology" && (
        <section className="band flush ink">
          <figure className="zoom"><Image {...d.image} alt={d.image.alt} sizes="100vw" loading="eager" /></figure>
          <p className="zoomcap">3D interactive tool: explore each tower, or step into a 360° view</p>
          <div className="shots">{shots.map((s) => <figure key={s.src} className="rise"><Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(max-width: 700px) 92vw, 700px" /><figcaption>{s.caption}</figcaption></figure>)}</div>
        </section>
      )}
      {slug === "marketing" && <section className="band flush"><Results /></section>}
      {slug === "branding" && <section className="band flush mint"><ul className="grid three">{cases.slice(0, 3).map((c) => <li key={c.id} className="rise"><CaseCard c={c} /></li>)}</ul><p className="center"><Link className="btn" href="/work">All seven brands</Link></p></section>}
      <section className={`band${d.tone === "mint" ? "" : " mint"}`}>
        <div className="head rise"><h2>What we <em>do</em></h2></div>
        <ul className="svcgrid">{d.services.map((s) => <li key={s.slug} className="rise"><ServiceCard s={s} division={d.slug} /></li>)}</ul>
        <div className="also"><b>Also</b><ul className="chips">{d.also.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </section>
      <nav className="switch band" aria-label="Other services">{divisions.filter((x) => x.slug !== slug).map((x) => <Link key={x.slug} href={`/services/${x.slug}`} className={x.tone}><strong>{x.name}</strong><span aria-hidden="true">→</span></Link>)}</nav>
      <Cta />
    </Page>
  );
}
