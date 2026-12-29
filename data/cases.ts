export type CaseImage = { src: string; alt: string; width: number; height: number };
export type CaseStudy = {
  id: string; name: string; kind: string; background: string; foreground: string; insight: string;
  typeface: string; palette: string[]; layout: "five" | "two-tall" | "wide-top"; images: CaseImage[];
};

export const cases: CaseStudy[] = [
  {
    id: "gharana",
    name: "Gharana Flavors",
    kind: "Pickles and atta pinnis",
    background: "#3a2815",
    foreground: "#faf8ed",
    insight: "The logo uses a bold, sans-serif font for readability and impact, reflecting the robust flavors of its pickles and atta pinnis. Warm orange and yellow evoke tradition, while the rounded edges add a homely, friendly feel.",
    typeface: "Avenir, Katibeh",
    palette: [
      "#FC9A11",
      "#FF5B22",
      "#7BAA5A",
      "#B64C3E",
      "#3A2815",
      "#FAF8ED"
    ],
    layout: "two-tall",
    images: [
      {
        src: "/work/gharana-1.webp",
        alt: "Green-lidded pickle jar, Galgal Aur Mirch",
        width: 904,
        height: 1227
      },
      {
        src: "/work/gharana-2.webp",
        alt: "Atta Pinni box",
        width: 904,
        height: 786
      },
      {
        src: "/work/gharana-3.webp",
        alt: "Lehsun Chatpata pickle jar",
        width: 640,
        height: 1300
      },
      {
        src: "/work/gharana-4.webp",
        alt: "Gobhi, Gajar, Shalgam pickle jar",
        width: 640,
        height: 1300
      }
    ]
  },
  {
    id: "kimms",
    name: "Mr. Kimms",
    kind: "Korean and continental restaurant",
    background: "#f7f0c6",
    foreground: "#12384c",
    insight: "Bold red and blue carry the name, and the tagline states the cuisine plainly. Simple lines and a modern font make it easy to recognize and remember.",
    typeface: "Avenir",
    palette: [
      "#FF6363",
      "#016599",
      "#F7F0C6"
    ],
    layout: "five",
    images: [
      {
        src: "/work/kimms-1.webp",
        alt: "Noodle takeaway box",
        width: 909,
        height: 1152
      },
      {
        src: "/work/kimms-2.webp",
        alt: "Menu cards",
        width: 904,
        height: 861
      },
      {
        src: "/work/kimms-3.webp",
        alt: "Takeaway container",
        width: 899,
        height: 1152
      },
      {
        src: "/work/kimms-4.webp",
        alt: "Business cards",
        width: 909,
        height: 861
      },
      {
        src: "/work/kimms-5.webp",
        alt: "Chopsticks and sleeve",
        width: 701,
        height: 1300
      }
    ]
  },
  {
    id: "forever",
    name: "Forever R.D. Group",
    kind: "Elastic products",
    background: "#212529",
    foreground: "#ffffff",
    insight: "A sleek, modern font and an infinity symbol convey durability, flexibility and continuity, which suits a brand built on elastic products.",
    typeface: "Montserrat",
    palette: [
      "#FFFFFF",
      "#E63946",
      "#84A98C",
      "#212529",
      "#212D40"
    ],
    layout: "five",
    images: [
      {
        src: "/work/forever-1.webp",
        alt: "Printed shipping carton",
        width: 904,
        height: 1200
      },
      {
        src: "/work/forever-2.webp",
        alt: "Red product pouch",
        width: 904,
        height: 813
      },
      {
        src: "/work/forever-3.webp",
        alt: "Tall product carton",
        width: 909,
        height: 1200
      },
      {
        src: "/work/forever-4.webp",
        alt: "Black and gold business cards",
        width: 909,
        height: 813
      },
      {
        src: "/work/forever-5.webp",
        alt: "Folder and letterhead",
        width: 710,
        height: 1300
      }
    ]
  },
  {
    id: "trippit",
    name: "Tripp it",
    kind: "Travel",
    background: "#2b2a4c",
    foreground: "#eee2de",
    insight: "Playful, rounded lettering arranged in a curve suggests motion and adventure. Palm trees, a sun, birds and a small boat stand for relaxation, freedom and coastal destinations.",
    typeface: "Gilroy Extra Bold",
    palette: [
      "#EEA64E",
      "#EEE2DE",
      "#2B2A4C"
    ],
    layout: "five",
    images: [
      {
        src: "/work/trippit-1.webp",
        alt: "Water bottle",
        width: 904,
        height: 1200
      },
      {
        src: "/work/trippit-2.webp",
        alt: "Pair of mugs",
        width: 904,
        height: 813
      },
      {
        src: "/work/trippit-3.webp",
        alt: "Laptop stickers",
        width: 909,
        height: 1200
      },
      {
        src: "/work/trippit-4.webp",
        alt: "Backpack",
        width: 909,
        height: 813
      },
      {
        src: "/work/trippit-5.webp",
        alt: "Business cards",
        width: 710,
        height: 1300
      }
    ]
  },
  {
    id: "pinakin",
    name: "Pinakin",
    kind: "Coworking space",
    background: "#ffc83d",
    foreground: "#272e35",
    insight: "Sleek, thin typography is highlighted by a bold yellow “A” styled as a door. Yellow stands for energy and optimism, a fitting picture of a vibrant coworking environment.",
    typeface: "Quicksand",
    palette: [
      "#FFC83D",
      "#3B444E"
    ],
    layout: "two-tall",
    images: [
      {
        src: "/work/pinakin-1.webp",
        alt: "Notebooks",
        width: 904,
        height: 1167
      },
      {
        src: "/work/pinakin-2.webp",
        alt: "Business cards",
        width: 904,
        height: 813
      },
      {
        src: "/work/pinakin-3.webp",
        alt: "Printed T-shirts",
        width: 578,
        height: 1300
      },
      {
        src: "/work/pinakin-4.webp",
        alt: "Shopfront sign",
        width: 721,
        height: 1300
      }
    ]
  },
  {
    id: "kakul",
    name: "Kakul Gill",
    kind: "Clothing label",
    background: "#ffdcb2",
    foreground: "#55291c",
    insight: "An elegant font reflects high fashion and exclusivity. The delicate script overlay adds a personal, artisanal touch, suggesting bespoke and carefully crafted apparel.",
    typeface: "Avenir",
    palette: [
      "#8E5442",
      "#FFF5E9",
      "#FFDCB2"
    ],
    layout: "five",
    images: [
      {
        src: "/work/kakul-1.webp",
        alt: "Shopping bag",
        width: 904,
        height: 1179
      },
      {
        src: "/work/kakul-2.webp",
        alt: "Gift box",
        width: 904,
        height: 834
      },
      {
        src: "/work/kakul-3.webp",
        alt: "Clothing tags",
        width: 909,
        height: 1179
      },
      {
        src: "/work/kakul-4.webp",
        alt: "Business cards",
        width: 909,
        height: 834
      },
      {
        src: "/work/kakul-5.webp",
        alt: "Branded wooden hanger",
        width: 710,
        height: 1300
      }
    ]
  },
  {
    id: "kitchen",
    name: "The Kitchen GPT",
    kind: "Restaurant rebranding",
    background: "#ff4500",
    foreground: "#240a00",
    insight: "Blocky lettering for “The Kitchen” meets a cursive “Gpt”, pairing reliability with creativity. Vibrant orange and cream keep it readable and hard to miss.",
    typeface: "Avenir, Montserrat",
    palette: [
      "#FFFDD0",
      "#FF4500"
    ],
    layout: "wide-top",
    images: [
      {
        src: "/work/kitchen-1.webp",
        alt: "Business cards",
        width: 1300,
        height: 764
      },
      {
        src: "/work/kitchen-2.webp",
        alt: "Coffee cup",
        width: 904,
        height: 910
      },
      {
        src: "/work/kitchen-3.webp",
        alt: "Apron",
        width: 909,
        height: 910
      },
      {
        src: "/work/kitchen-4.webp",
        alt: "Staff uniform and cap",
        width: 711,
        height: 1300
      }
    ]
  }
];
