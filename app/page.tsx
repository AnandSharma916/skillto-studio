import Link from "next/link";
import { Cta } from "@/components/Cta";
import { LogoMarquee } from "@/components/LogoMarquee";
import { Page } from "@/components/Page";
import { Panels } from "@/components/Panels";
import { Results } from "@/components/Results";
import { Stage } from "@/components/Stage";
import { WorkRail } from "@/components/WorkRail";

export default function Home() {
  return (
    <Page>
      <Stage />
      <WorkRail />
      <Panels />
      <section className="band">
        <div className="head rise"><h2>Results you can <em>count</em></h2><p>Taken from the dashboards of campaigns and launches we worked on.</p></div>
        <Results />
      </section>
      <section className="band clients">
        <h2 className="huge">We’ve worked with over <em>500 brands</em></h2>
        <LogoMarquee />
        <p className="center"><Link className="btn" href="/clients">Meet our clients</Link></p>
      </section>
      <Cta />
    </Page>
  );
}
