"use client";

import { useState } from "react";

const isDark = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 < 140;
};

/** Brand colours as tall bars. Selecting one copies its hex code. */
export function Palette({ colors }: { colors: string[] }) {
  const [copied, setCopied] = useState("");
  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
    } catch {
      setCopied("");
    }
  };
  return (
    <div className="bars">
      {colors.map((hex) => (
        <button key={hex} onClick={() => copy(hex)} aria-label={`Copy ${hex}`} style={{ background: hex, color: isDark(hex) ? "#fff" : "#1e1e23" }}>
          {copied === hex ? "Copied" : hex}
        </button>
      ))}
      <span className="sr" role="status">{copied && `${copied} copied`}</span>
    </div>
  );
}
