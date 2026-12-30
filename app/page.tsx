import Link from "next/link";
import { Cta } from "@/components/Cta";
import { LogoMarquee } from "@/components/LogoMarquee";
import { Page } from "@/components/Page";
import { Panels } from "@/components/Panels";
import { Results } from "@/components/Results";
import { ServiceSlider } from "@/components/ServiceSlider";
import { Stage } from "@/components/Stage";
import { WorkRail } from "@/components/WorkRail";

export default function Home() {
  return (
    <Page>
      <Stage />
      <WorkRail />
      <ServiceSlider title={<>Everything your brand <em>needs</em></>} text="Technology, marketing and branding, shown with work for our own clients." className="mint deal fx" />
      <Panels />
      <section className="band results fx">
        <div className="head rise"><h2>Results you can <em>count</em></h2><p>Taken from the dashboards of campaigns and launches we worked on.</p></div>
        <Results />
      </section>
      <section className="band clients fx">
        <h2 className="huge">We’ve worked with over <em>500 brands</em></h2>
        <LogoMarquee />
        <p className="center"><Link className="btn" href="/clients">Meet our clients</Link></p>
      </section>
      <Cta className="fx" />
    </Page>
  );
}
