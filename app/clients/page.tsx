import type { Metadata } from "next";
import { ClientWall } from "@/components/ClientWall";
import { Cta } from "@/components/Cta";
import { Page } from "@/components/Page";
import { Title } from "@/components/Title";
import { clients } from "@/data/clients";

export const metadata: Metadata = { title: "Clients", description: "Some of the 500+ brands Skillto Studio has worked with." };

export default function ClientsPage() {
  return (
    <Page>
      <section className="band top-band mint"><Title text="We’ve worked with over" accent="500 brands" /><p className="lead late">Restaurants, clinics, clothing labels, real estate, schools and more. Here are {clients.length} of them.</p></section>
      <section className="band"><ClientWall /></section>
      <Cta />
    </Page>
  );
}
