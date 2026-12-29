const front = ["Logo & packaging", "Lead generation", "Website design", "Social media", "AI automations", "3D interactive tools", "Performance marketing"];
const back = ["Brand strategy", "SEO", "E-commerce websites", "Videography", "WhatsApp marketing", "UI/UX design", "Merchandise"];

/** Two bands that cross in an X and run in opposite directions. */
export function Ribbon() {
  return (
    <div className="ribbon" aria-hidden="true">
      {[back, front].map((items, band) => (
        <div key={band}>{[0, 1].map((half) => <p key={half}>{[...items, ...items].map((x, i) => <span key={i}>{x}</span>)}</p>)}</div>
      ))}
    </div>
  );
}
