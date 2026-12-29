import Image from "next/image";
import { CountUp } from "./CountUp";

const results = [
  { n: <CountUp value={30} suffix=" in 30" />, text: "property units sold in 30 days", src: "/tech/infinia.webp", alt: "Team celebrating 30 units sold in 30 days", width: 860, height: 1148 },
  { n: <CountUp value={36.79} prefix="₹" decimals={2} />, text: "per lead across 112 Meta leads, from one ad set", src: "/tech/ads.webp", alt: "Meta Ads Manager showing ad set results", width: 1800, height: 846 },
  { n: <CountUp value={113} prefix="+" suffix="%" />, text: "total sales for an online store, against the previous 30 days", src: "/tech/shop.webp", alt: "Online store dashboard showing sales growth", width: 1800, height: 993 },
];

export function Results() {
  return (
    <>
      <div className="nums">
        {results.map((r) => (
          <figure key={r.src} className="rise"><div><b>{r.n}</b><p>{r.text}</p></div>
            <Image src={r.src} alt={r.alt} width={r.width} height={r.height} sizes="(max-width: 700px) 180vw, 800px" />
          </figure>
        ))}
      </div>
      <p className="note">Ad and store figures: 11 June to 10 July 2025.</p>
    </>
  );
}
