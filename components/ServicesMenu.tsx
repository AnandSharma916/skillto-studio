"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { divisions } from "@/data/divisions";

/** "Services" with its dropdown. Opens on hover with a mouse, and on click, tap or keyboard everywhere. */
export function ServicesMenu({ path, onNavigate }: { path: string; onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const byHover = useRef(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const outside = (e: globalThis.PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    // Capture phase, so Escape closes the dropdown first and the mobile menu only on the next press.
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      setOpen(false);
      button.current?.focus();
    };
    addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape, true);
    return () => {
      removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape, true);
    };
  }, [open]);

  const hover = (next: boolean) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !matchMedia("(min-width: 901px)").matches) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      byHover.current = next;
      setOpen(next);
    }, next ? 60 : 220);
  };

  const click = () => {
    clearTimeout(timer.current);
    // The first click after hover opened the panel keeps it open instead of closing it.
    if (open && byHover.current) {
      byHover.current = false;
      return;
    }
    setOpen(!open);
  };

  const go = () => {
    clearTimeout(timer.current);
    setOpen(false);
    onNavigate();
  };

  const link = (href: string, label: string) => <Link href={href} onClick={go} aria-current={path === href ? "page" : undefined}>{label}</Link>;

  return (
    <div
      ref={root}
      className={`drop${open ? " on" : ""}`}
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button ref={button} type="button" aria-expanded={open} aria-controls="mega" data-here={path.startsWith("/services") || undefined} onClick={click}>
        Services
        <svg viewBox="0 0 12 8" aria-hidden="true"><path d="m1 1.5 5 5 5-5" /></svg>
      </button>
      <div id="mega" className="mega" data-lenis-prevent>
        <div className="megain">
          {divisions.map((d) => (
            <div key={d.slug}>
              <p className="megahead">{link(`/services/${d.slug}`, d.name)}</p>
              <ul>{d.services.map((s) => <li key={s.slug}>{link(`/services/${d.slug}/${s.slug}`, s.name)}</li>)}</ul>
            </div>
          ))}
          <p className="megaall">{link("/services", "See all services")}</p>
        </div>
      </div>
    </div>
  );
}
