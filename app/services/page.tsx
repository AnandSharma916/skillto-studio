import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Page } from "@/components/Page";
import { ServiceSlider } from "@/components/ServiceSlider";
import { Title } from "@/components/Title";
import { divisions } from "@/data/divisions";

export const metadata: Metadata = { title: "Services", description: "Technology, marketing and branding services from Skillto Studio." };

export default function ServicesPage() {
  return (
    <Page>
      <section className="band top-band"><Title text="One studio," accent="three divisions" /><p className="lead late">Technology is the foundation. Marketing brings people to it. Branding makes them remember it.</p></section>
      {divisions.map((d) => (
        <div key={d.slug} className={`${d.tone} svcgroup`}>
          <ServiceSlider title={<>{d.title[0]} <em>{d.title[1]}</em></>} text={d.intro} division={d.slug} className={d.tone} />
          <p><Link className="btn" href={`/services/${d.slug}`}>Explore {d.name.toLowerCase()}</Link></p>
        </div>
      ))}
      <Cta />
    </Page>
  );
}
