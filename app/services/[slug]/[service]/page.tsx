import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/Cta";
import { Owl } from "@/components/Owl";
import { Page } from "@/components/Page";
import { Title } from "@/components/Title";
import { cases } from "@/data/cases";
import { divisions } from "@/data/divisions";

type Props = PageProps<"/services/[slug]/[service]">;

export const dynamicParams = false;
export const generateStaticParams = () => divisions.flatMap((d) => d.services.map((s) => ({ slug: d.slug, service: s.slug })));

async function find(params: Props["params"]) {
  const { slug, service } = await params;
  const division = divisions.find((d) => d.slug === slug);
  const index = division?.services.findIndex((s) => s.slug === service) ?? -1;
  return division && index >= 0 ? { division, index, service: division.services[index] } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await find(params);
  return { title: found?.service.name, description: found?.service.text };
}

/** "gharana-2" is the second picture of the Gharana Flavors case study. */
function workPicture(key: string) {
  const [id, n] = key.split("-");
  const study = cases.find((c) => c.id === id);
  const picture = study?.images[Number(n) - 1];
  return study && picture ? [{ study, picture }] : [];
}

export default async function ServicePage({ params }: Props) {
  const found = await find(params);
  if (!found) notFound();
  const { division, index, service } = found;
  const work = (service.work ?? []).flatMap(workPicture);
  const image = service.image ?? work[0]?.picture;
  const next = division.services[(index + 1) % division.services.length];
  const words = service.name.split(" ");

  return (
    <Page>
      <section className={`svchero band ${division.tone}`}>
        <div>
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/services">Services</Link><span aria-hidden="true">/</span><Link href={`/services/${division.slug}`}>{division.name}</Link></nav>
          <Title text={words.slice(0, -1).join(" ")} accent={words[words.length - 1]} />
          <div className="late"><p className="lead">{service.text}</p><Link className="btn" href="/contact">Start a project</Link></div>
        </div>
        {image
          ? <div className="window"><Image {...image} alt={image.alt} sizes="(max-width: 900px) 92vw, 760px" loading="eager" /></div>
          : <div className="perch"><Owl className="draw" />{service.points.map((p) => <span key={p} className="bubble" aria-hidden="true">{p}</span>)}</div>}
      </section>
      <section className="band">
        <div className="head rise"><h2>What you <em>get</em></h2></div>
        <ul className="points">{service.points.map((p) => <li key={p} className="rise">{p}</li>)}</ul>
      </section>
      {work.length > 1 && (
        <section className="band flush"><div className="head rise"><h2>From our <em>work</em></h2></div>
          <ul className="shelf">{work.map(({ study, picture }) => (
            <li key={picture.src} className="rise"><Link href={`/work/${study.id}`}><Image {...picture} alt={picture.alt} sizes="(max-width: 700px) 45vw, 330px" /><b>{study.name}</b></Link></li>
          ))}</ul>
        </section>
      )}
      <section className="band siblings mint">
        <h2>More in <em>{division.name.toLowerCase()}</em></h2>
        <ul className="chips">{division.services.filter((s) => s !== service).map((s) => <li key={s.slug}><Link href={`/services/${division.slug}/${s.slug}`}>{s.name}</Link></li>)}</ul>
      </section>
      <Link href={`/services/${division.slug}/${next.slug}`} className="next band nextsvc"><span><span className="lead">Next service</span><strong>{next.name}</strong></span><span className="go" aria-hidden="true">→</span></Link>
      <Cta />
    </Page>
  );
}
