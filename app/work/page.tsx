import type { Metadata } from "next";
import { CaseCard } from "@/components/CaseCard";
import { Cta } from "@/components/Cta";
import { Page } from "@/components/Page";
import { Title } from "@/components/Title";
import { cases } from "@/data/cases";

export const metadata: Metadata = { title: "Work", description: "Seven brand identities by Skillto Studio, from logo to packaging, stationery and merchandise." };

export default function WorkPage() {
  return (
    <Page>
      <section className="band top-band"><Title text="Logos that made it" accent="out into the world" /><p className="lead late">Seven identities, each with its logo, colours, type and the things we put them on.</p></section>
      <section className="band flush"><ul className="grid">{cases.map((c) => <li key={c.id} className="rise"><CaseCard c={c} /></li>)}</ul></section>
      <Cta />
    </Page>
  );
}
