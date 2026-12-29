import Link from "next/link";
import { cases } from "@/data/cases";
import { divisions } from "@/data/divisions";
import { EMAIL, instagram, nav, phones } from "@/data/site";

export function Footer() {
  return (
    <footer className="foot band">
      <div className="cols">
        <div><h2>Studio</h2><ul>{[["/", "Home"], ...nav, ["/contact", "Contact"]].map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>
        <div><h2>Services</h2><ul>{divisions.map((d) => <li key={d.slug}><Link href={`/services/${d.slug}`}>{d.name}</Link></li>)}</ul></div>
        <div><h2>Work</h2><ul>{cases.map((c) => <li key={c.id}><Link href={`/work/${c.id}`}>{c.name}</Link></li>)}</ul></div>
        <div><h2>Talk to us</h2><ul>
          <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          {phones.map(([tel, label]) => <li key={tel}><a href={`tel:${tel}`}>{label}</a></li>)}
          {instagram.map((x) => <li key={x}><a href={`https://www.instagram.com/${x}/`}>@{x}</a></li>)}
        </ul></div>
      </div>
      <div className="giant" aria-hidden="true">
        {[0, 1].map((half) => <p key={half}>{[0, 1].map((i) => <span key={i}>Skillto <em>Studio</em></span>)}</p>)}
      </div>
      <p>© {new Date().getFullYear()} Skillto Studio</p>
    </footer>
  );
}
