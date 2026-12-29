"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/data/site";
import { ServicesMenu } from "./ServicesMenu";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      document.getElementById("menu")?.focus();
    };
    document.body.style.overflow = "hidden";
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  return (
    <header className="top">
      <Link href="/" className="logo" onClick={close}>
        <Image src="/logo.webp" alt="Skillto Studio home" width={710} height={296} sizes="128px" loading="eager" />
      </Link>
      <button id="menu" className="btn small" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="nav" data-lenis-prevent aria-label="Main" className={open ? "open" : undefined}>
        {nav.map(([href, label]) => href === "/services" ? <ServicesMenu key={href} path={path} onNavigate={close} /> : (
          <Link key={href} href={href} onClick={close} aria-current={path === href || path.startsWith(`${href}/`) ? "page" : undefined}>{label}</Link>
        ))}
        <Link className="btn small" href="/contact" onClick={close} aria-current={path === "/contact" ? "page" : undefined}>Contact us</Link>
      </nav>
    </header>
  );
}
