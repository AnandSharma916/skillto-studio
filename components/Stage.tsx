import Link from "next/link";
import { Ribbon } from "./Ribbon";
import { Scene } from "./Scene";
import { Statement } from "./Statement";
import { Title } from "./Title";

/**
 * Opening of the home page. On large screens it stays pinned while the owl's eye opens over
 * the whole screen and the introduction appears inside it (see "stage" in globals.css and Motion.tsx).
 */
export function Stage() {
  return (
    <div className="stage">
      <div className="pinbox">
        <section className="hero band">
          <div className="say">
            <Title text="Technology, marketing & branding that" accent="build brands" />
            <div className="late">
              <p>Skillto helps companies build, scale and market with impact, from startups to enterprise.</p>
              <div className="row"><Link className="btn dark" href="/contact">Start a project</Link><Link className="btn" href="/work">See our work</Link></div>
            </div>
          </div>
          <Scene />
        </section>
        <Ribbon />
        <section className="iris band ink" aria-label="About Skillto">
          <Statement>Skillto is a future-forward technology company and creative marketing agency, building innovative digital experiences and tech solutions that drive measurable business growth.</Statement>
        </section>
      </div>
    </div>
  );
}
