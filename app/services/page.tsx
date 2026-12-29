import type { Metadata } from "next";
import { Cta } from "@/components/Cta";
import { Page } from "@/components/Page";
import { Panels } from "@/components/Panels";
import { Title } from "@/components/Title";

export const metadata: Metadata = { title: "Services", description: "Technology, marketing and branding services from Skillto Studio." };

export default function ServicesPage() {
  return (
    <Page>
      <section className="band top-band"><Title text="One studio," accent="three divisions" /><p className="lead late">Technology is the foundation. Marketing brings people to it. Branding makes them remember it.</p></section>
      <Panels />
      <Cta />
    </Page>
  );
}
