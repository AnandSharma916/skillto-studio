export type Picture = { src: string; alt: string; width: number; height: number };
/** `work` lists pictures from data/cases.ts as "<case id>-<picture number>". Without `image` or `work` the page shows its card picture, public/services/<slug>.webp. */
export type Service = { slug: string; name: string; text: string; points: string[]; image?: Picture; work?: string[] };

const images = {
  rosso: { src: "/tech/rosso.webp", alt: "Interactive 3D aerial map of Rosso Bay and Nikki Beach towers with clickable markers", width: 1800, height: 1144 },
  chkokko: { src: "/tech/chkokko.webp", alt: "Chkokko online store product listing", width: 1800, height: 910 },
  blessing: { src: "/tech/blessing.webp", alt: "Blessing Luxuria website showing an aerial view at night", width: 874, height: 900 },
  ads: { src: "/tech/ads.webp", alt: "Meta Ads Manager showing ad set results", width: 1800, height: 846 },
  shop: { src: "/tech/shop.webp", alt: "Online store dashboard showing sales growth", width: 1800, height: 993 },
  infinia: { src: "/tech/infinia.webp", alt: "Social post celebrating 30 units sold in 30 days", width: 860, height: 1148 },
  plan: { src: "/tech/plan.webp", alt: "Instagram content plan with a mind map of post ideas for CM Infinia", width: 842, height: 1008 },
} satisfies Record<string, Picture>;

export const technology: Service[] = [
  {
    slug: "ui-ux-design", name: "UI/UX design",
    text: "Intuitive, visually appealing, user-centric interfaces that improve usability and customer experience. Designed to increase engagement, retention and conversion rates.",
    points: ["Intuitive, user-centric interfaces", "Better usability and customer experience", "Built for engagement, retention and conversion"],
    image: images.rosso,
  },
  {
    slug: "e-commerce-websites", name: "E-commerce websites",
    text: "Scalable, conversion-focused online stores tailored for seamless shopping, with product management, payment integration and optimized performance.",
    points: ["Product management", "Payment integration", "Optimized performance"],
    image: images.chkokko,
  },
  {
    slug: "web-development", name: "Web development",
    text: "Custom websites and web platforms built for speed, functionality and business growth, from corporate sites to advanced web applications.",
    points: ["Corporate websites", "Advanced web applications", "Speed and functionality on modern technology"],
    image: images.blessing,
  },
  {
    slug: "ai-automations", name: "AI automations and integrations",
    text: "Artificial intelligence and tools integrated into your digital platforms: smart automation, AI assistants and intelligent user experiences.",
    points: ["Smart workflow automation", "AI assistants", "Intelligent user experiences"],
  },
  {
    slug: "landing-pages", name: "Landing pages",
    text: "High-converting pages optimized for lead generation and marketing campaigns, designed to drive action and maximize campaign ROI.",
    points: ["Built for lead generation", "Matched to your marketing campaign", "Designed to drive action and maximize ROI"],
    image: images.blessing,
  },
];

export const marketing: Service[] = [
  {
    slug: "lead-generation", name: "Lead generation",
    text: "High-quality leads through targeted digital campaigns and strategic audience targeting.",
    points: ["Targeted digital campaigns", "Strategic audience targeting", "Focused on inquiries and conversions"],
    image: images.ads,
  },
  {
    slug: "performance-marketing", name: "Performance marketing",
    text: "Data-driven advertising across Meta, Google and other platforms, continuously optimized for conversions and sales.",
    points: ["Campaigns on Meta, Google and other platforms", "Continuous optimization", "Measurable performance"],
    image: images.shop,
  },
  {
    slug: "brand-strategy", name: "Brand strategy",
    text: "Positioning, messaging and market strategy that give a brand a unique identity and competitive advantage.",
    points: ["Brand positioning", "Messaging", "Market strategy tailored to your goals"],
    work: ["trippit-5", "kakul-3"],
  },
  {
    slug: "seo", name: "SEO",
    text: "Better search rankings and organic visibility for lasting traffic and discoverability.",
    points: ["Website and content optimization", "Higher search rankings", "Long-term organic traffic"],
  },
  {
    slug: "social-media-management", name: "Social media management",
    text: "Engaging content and consistent communication across your platforms.",
    points: ["Engaging content", "Consistent communication", "Audience engagement and brand loyalty"],
    image: images.infinia,
  },
  {
    slug: "social-media-strategy", name: "Social media strategy",
    text: "Platform-specific growth plans based on audience insights, trends and content planning.",
    points: ["Platform-specific growth plans", "Audience insights and trends", "Content planning"],
    image: images.plan,
  },
  {
    slug: "whatsapp-marketing", name: "WhatsApp marketing",
    text: "Direct customer communication, promotions and lead nurturing, ideal for improving response rates.",
    points: ["Direct customer communication", "Promotions", "Lead nurturing"],
  },
  {
    slug: "email-marketing", name: "Email marketing",
    text: "Personalized campaigns that nurture leads and improve customer retention.",
    points: ["Personalized campaigns", "Lead nurturing", "Customer retention"],
  },
  {
    slug: "influencer-marketing", name: "Influencer marketing",
    text: "Relevant creators who increase brand reach and trust with your target audience.",
    points: ["Relevant influencers and creators", "More brand reach and trust", "Tailored to your audience and objectives"],
  },
];

export const branding: Service[] = [
  {
    slug: "logo-design", name: "Logo design and brand identity",
    text: "Memorable, meaningful logos that represent your identity and values, built for long-term recall.",
    points: ["Meaningful, memorable logos", "Strong visual recognition", "Long-term brand recall"],
    work: ["pinakin-4", "trippit-1", "gharana-1", "kakul-1"],
  },
  {
    slug: "packaging-design", name: "Packaging design",
    text: "Attractive, functional packaging that enhances product appeal and shelf presence.",
    points: ["Attractive and functional", "Better shelf presence", "Strategic branding elements"],
    work: ["gharana-2", "kimms-1", "forever-2", "kimms-3"],
  },
  {
    slug: "collaterals", name: "Collaterals and asset design",
    text: "Business stationery, brochures, menus and more that communicate your message effectively.",
    points: ["Business stationery", "Brochures", "Menus and much more"],
    work: ["trippit-5", "kimms-2", "forever-5", "kitchen-1"],
  },
  {
    slug: "clothing-and-merchandise", name: "Clothing and merchandise",
    text: "Branded apparel and merchandise for corporate branding, events and sales.",
    points: ["Branded apparel", "Corporate branding and events", "Merchandise for sale"],
    work: ["pinakin-3", "kitchen-4", "trippit-4", "kitchen-3"],
  },
  {
    slug: "presentations", name: "Presentations and decks",
    text: "Pitch decks for investors, clients and corporate meetings, with clarity and visual impact.",
    points: ["Investor pitch decks", "Client presentations", "Corporate meetings"],
  },
  {
    slug: "3d-advertisements", name: "3D advertisements",
    text: "Visually stunning 3D creatives for premium branding and social media.",
    points: ["Attention-grabbing 3D creatives", "Premium branding", "Social media campaigns"],
  },
  {
    slug: "videography", name: "Videography and editing",
    text: "Videos for branding, promotions, advertisements and social media, focused on storytelling.",
    points: ["Branding and promotional videos", "Advertisements", "Social media edits"],
  },
];
