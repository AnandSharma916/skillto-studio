import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/CountUp";
import { Cta } from "@/components/Cta";
import { Page } from "@/components/Page";
import { ServiceSlider } from "@/components/ServiceSlider";
import { Statement } from "@/components/Statement";
import { Title } from "@/components/Title";
import { divisions } from "@/data/divisions";

export const metadata: Metadata = { title: "About", description: "Skillto is a future-forward technology company and creative marketing agency." };

const products = ["3D interactive tools", "AI-integrated platforms", "Web 3.0 and virtual reality", "E-commerce websites", "App and web development", "Landing pages", "ERP and CMS solutions", "High-end UI/UX design"];

export default function AboutPage() {
  const services = divisions.reduce((n, d) => n + d.services.length, 0);
  return (
    <Page>
      <section className="band top-band"><Title text="A technology company with a" accent="creative streak" /><p className="lead late">From startups to enterprise businesses, Skillto helps companies build, scale and market with impact, using technology as the foundation.</p></section>
      <section className="band mint facts">
        <p><b><CountUp value={500} suffix="+" /></b>brands worked with</p><p><b><CountUp value={divisions.length} /></b>divisions under one roof</p><p><b><CountUp value={services} /></b>services, from logo to launch</p>
      </section>
      <section className="band intro"><Statement>We specialize in crafting custom-built digital platforms and advanced web and app solutions using the latest in AI, virtual reality and interactive UI/UX design.</Statement></section>
      <section className="band ink mark">
        <Image className="rise" src="/tech/vr.webp" alt="Two people testing a virtual reality headset" width={563} height={709} sizes="(max-width: 900px) 92vw, 563px" />
        <div className="rise"><h2>What we <em>build</em></h2><p className="lead">Our products are made to deliver exceptional user experiences and solve real-world business challenges with precision.</p><ul className="chips">{products.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </section>
      <section className="band"><div className="head rise"><h2>How we’re <em>organised</em></h2></div>
        <dl className="rows">{divisions.map((d) => <div key={d.slug} className="rise"><dt><Link href={`/services/${d.slug}`}>{d.name}</Link></dt><dd>{d.intro}</dd></div>)}</dl>
      </section>
      <ServiceSlider title={<>What we can do <em>for you</em></>} />
      <Cta />
    </Page>
  );
}
