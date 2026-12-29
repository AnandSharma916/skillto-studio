/** Page heading whose words rise into place on load. `accent` is set in the italic serif. */
export function Title({ text, accent }: { text: string; accent: string }) {
  const words = [...text.split(" ").map((w) => ({ w, em: false })), ...accent.split(" ").map((w) => ({ w, em: true }))].filter(({ w }) => w);
  return (
    <h1 className="title">
      {words.map(({ w, em }, i) => (
        <span key={i}><span className="word" style={{ animationDelay: `${i * 70}ms` }}>{em ? <em>{w}</em> : w}</span>{" "}</span>
      ))}
    </h1>
  );
}
