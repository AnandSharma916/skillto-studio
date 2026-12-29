import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition, type CSSProperties } from "react";
import { Page } from "@/components/Page";
import { Palette } from "@/components/Palette";
import { Title } from "@/components/Title";
import { cases } from "@/data/cases";

export const dynamicParams = false;
export const generateStaticParams = () => cases.map((c) => ({ slug: c.id }));

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = cases.find((x) => x.id === slug);
  return { title: c?.name, description: c?.insight };
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = cases.findIndex((x) => x.id === slug);
  if (index < 0) notFound();
  const c = cases[index];
  const next = cases[(index + 1) % cases.length];
  const [hero, ...rest] = c.images;
  const words = c.name.split(" ");

  return (
    <Page>
      <section className="casehero band" style={{ "--c": c.background, "--f": c.foreground } as CSSProperties}>
        <div>
          <Title text={words.slice(0, -1).join(" ") || c.name} accent={words.length > 1 ? words[words.length - 1] : ""} />
          <p className="lead late">{c.kind}</p>
        </div>
        <ViewTransition name={`case-${c.id}`} share="morph" default="none">
          <Image src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} sizes="(max-width: 900px) 92vw, 700px" loading="eager" />
        </ViewTransition>
      </section>
      <section className="band mark">
        <Image className="rise" src={`/work/${c.id}-logo.webp`} alt={`${c.name} logo`} width={900} height={469} sizes="(max-width: 900px) 92vw, 640px" />
        <div className="rise"><h2>The <em>logo</em></h2><p className="lead">{c.insight}</p><p><b>Typeface:</b> {c.typeface}</p></div>
      </section>
      <Palette colors={c.palette} />
      <section className="band"><div className="head rise"><h2>In <em>use</em></h2></div>
        <div className="gallery">{rest.map((img) => <figure key={img.src} className="rise"><Image {...img} alt={img.alt} sizes="(max-width: 700px) 92vw, 640px" /><figcaption>{img.alt}</figcaption></figure>)}</div>
      </section>
      <Link href={`/work/${next.id}`} className="next band" style={{ "--c": next.background, "--f": next.foreground } as CSSProperties}>
        <span><span className="lead">Next brand</span><strong>{next.name}</strong></span>
        <Image src={next.images[1].src} alt="" width={next.images[1].width} height={next.images[1].height} sizes="320px" />
      </Link>
    </Page>
  );
}
