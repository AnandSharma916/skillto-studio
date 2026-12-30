import Link from "next/link";
import { Owl } from "./Owl";

export function Cta({ className = "" }: { className?: string }) {
  return (
    <section className={`cta band ${className}`}>
      <div><h2>Tell us what <em>you’re building</em></h2><Link className="btn dark" href="/contact">Start a project</Link></div>
      <Owl className="peek" />
    </section>
  );
}
