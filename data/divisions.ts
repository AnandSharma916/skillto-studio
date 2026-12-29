import { branding, marketing, technology, type Service } from "./services";

export type Division = {
  slug: string; name: string; title: [string, string]; intro: string; tone: "ink" | "paper" | "mint";
  services: Service[]; also: string[]; image: { src: string; alt: string; width: number; height: number };
};

export const divisions: Division[] = [
  {
    slug: "technology", name: "Technology", title: ["Technology you can", "walk around in"], tone: "ink",
    intro: "Custom-built digital platforms and advanced web and app solutions, using the latest in AI, virtual reality and interactive UI/UX design.",
    services: technology, also: ["3D interactive tools", "App design", "Web 3.0 solutions", "Virtual reality", "ERP and CMS solutions"],
    image: { src: "/tech/rosso.webp", alt: "Interactive 3D aerial map of Rosso Bay and Nikki Beach towers with clickable markers", width: 1800, height: 1144 },
  },
  {
    slug: "marketing", name: "Marketing", title: ["Marketing,", "measured"], tone: "paper",
    intro: "Our Marketing Division delivers high-performance growth solutions, tracked in leads, orders and cost.",
    services: marketing, also: ["Brand awareness", "Product pricing strategy", "Events and PR"],
    image: { src: "/tech/shop.webp", alt: "Online store dashboard showing sales growth", width: 1800, height: 993 },
  },
  {
    slug: "branding", name: "Branding", title: ["Branding, from", "logo to label"], tone: "mint",
    intro: "Our Branding Studio gives life to brands on screen, on paper and on the shelf.",
    services: branding, also: ["Label design", "Signboards", "Pamphlets", "Menu design", "Stationery", "Brochures"],
    image: { src: "/work/kitchen-1.webp", alt: "The Kitchen GPT business cards", width: 1300, height: 764 },
  },
];
