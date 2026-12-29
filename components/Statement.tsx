/** A paragraph that inks in word by word as it is scrolled through (see Motion.tsx). */
export function Statement({ children }: { children: string }) {
  const words = children.split(" ");
  return (
    <p className="statement">
      {words.map((w, i) => <span key={i}>{w} </span>)}
    </p>
  );
}
