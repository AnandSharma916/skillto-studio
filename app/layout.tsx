import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Dock } from "@/components/Dock";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Loader } from "@/components/Loader";
import { Motion } from "@/components/Motion";
import "lenis/dist/lenis.css";
import "./globals.css";

const sans = localFont({ src: "./fonts/urbanist.woff2", weight: "100 900", variable: "--sans" });
const serif = localFont({ src: "./fonts/vollkorn.woff2", weight: "400 900", style: "italic", variable: "--serif" });

export const metadata: Metadata = {
  title: { default: "Skillto Studio | Technology, marketing and branding", template: "%s | Skillto Studio" },
  description:
    "Skillto is a technology company and creative marketing agency. Websites, AI platforms, performance marketing and brand identity for over 500 brands.",
};

export const viewport: Viewport = { themeColor: "#c3efca" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Loader />
        <Header />
        {children}
        <Footer />
        <Dock />
        <Motion />
      </body>
    </html>
  );
}
