import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Owl } from "@/components/Owl";
import { Page } from "@/components/Page";
import { Title } from "@/components/Title";
import { EMAIL, instagram, phones } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Start a project with Skillto Studio by email, phone or Instagram." };

export default function ContactPage() {
  return (
    <Page>
      <section className="contact band mint">
        <div className="ask"><Title text="Tell us what" accent="you’re building" />
          <ul className="ways late">
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            {phones.map(([tel, label]) => <li key={tel}><a href={`tel:${tel}`}>{label}</a></li>)}
            {instagram.map((x) => <li key={x}><a href={`https://www.instagram.com/${x}/`}>@{x}</a></li>)}
          </ul>
          <Owl className="mid draw" />
        </div>
        <ContactForm />
      </section>
    </Page>
  );
}
