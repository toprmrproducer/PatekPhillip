export interface Frame {
  id: string;
  title: string;
  subtitle: string;
  chapter?: string;
  notes?: string[];
  price?: string | null;
  priceUSD?: string | null;
  ctaPrimary?: string;
  ctaSecondary?: string;
}

export const frames: Frame[] = [
  {
    id: "entry",
    chapter: "The Maison",
    title: "Since 1839",
    subtitle:
      "Patek Philippe. Geneva. Family-owned for 186 years. Fewer than 60,000 watches made per year. Scroll to discover each timepiece.",
    price: null,
    priceUSD: null,
  },
  {
    id: "calatrava",
    chapter: "Chapter I",
    title: "Calatrava",
    subtitle:
      "Ref. 5226G — White gold. 40mm. Caliber 26-330 S C. The quintessential round dress watch, unchanged in spirit since 1932.",
    price: "₹39.5 Lakhs",
    priceUSD: "~$47,262",
    notes: ["Gyromax® balance", "Spiromax® spring", "Exhibition caseback", "8.53mm thin"],
    ctaPrimary: "Acquire Calatrava — ₹39.5L",
    ctaSecondary: "Discover Calatrava",
  },
  {
    id: "nautilus",
    chapter: "Chapter II",
    title: "Nautilus",
    subtitle:
      "Ref. 5712/1A — Steel. 40mm. Moon phase, date, power reserve. Gerald Genta's porthole icon. 2–6× retail on the secondary market.",
    price: "₹40 Lakhs",
    priceUSD: "~$48,000 MSRP",
    notes: ["Moon phase", "Power reserve", "Integrated bracelet", "120m water resistant"],
    ctaPrimary: "Acquire Nautilus — ₹40L",
    ctaSecondary: "Discover Nautilus",
  },
  {
    id: "grand-complication",
    chapter: "Chapter III",
    title: "Grand Complication",
    subtitle:
      "Ref. 5204G — White gold. 41mm. Split-seconds chronograph + perpetual calendar + moon phase. 556 parts. The ceiling of watchmaking.",
    price: "₹3.18 Crores",
    priceUSD: "$380,971",
    notes: ["Rattrapante chronograph", "Perpetual calendar", "556 components", "Hand-wound"],
    ctaPrimary: "Enquire — ₹3.18 Crores",
    ctaSecondary: "Discover Grand Complication",
  },
  {
    id: "aquanaut",
    chapter: "Chapter IV",
    title: "Aquanaut",
    subtitle:
      "Ref. 5168G — White gold. 38mm. Olive dial, tropical rubber strap. From dive to dinner. The Patek for those who live without boundaries.",
    price: "₹59–74 Lakhs",
    priceUSD: "$71,000–$88,898",
    notes: ["Olive check dial", "Composite rubber strap", "120m water resistant", "Caliber 324 S C"],
    ctaPrimary: "Acquire Aquanaut — ₹59L+",
    ctaSecondary: "Discover Aquanaut",
  },
  {
    id: "golden-ellipse",
    chapter: "Chapter V",
    title: "Golden Ellipse",
    subtitle:
      "Ref. 3738/100G — Yellow gold. Proportions drawn from the Golden Ratio. Introduced 1968. The most undervalued object Patek makes.",
    price: "₹37–39 Lakhs",
    priceUSD: "$44,265–$46,997",
    notes: ["Golden Ratio case (φ = 1.618)", "Olive sunburst dial", "Yellow gold", "Ultra-slim movement"],
    ctaPrimary: "Acquire Golden Ellipse — ₹37L",
    ctaSecondary: "Discover Golden Ellipse",
  },
  {
    id: "loop-complete",
    chapter: "The Legacy",
    title: "You merely look after it.",
    subtitle:
      "You never actually own a Patek Philippe. You merely look after it for the next generation. Scroll to begin again.",
    price: null,
    priceUSD: null,
    ctaPrimary: "Return to the Beginning",
  },
];
