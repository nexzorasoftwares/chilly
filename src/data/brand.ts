export interface SignatureItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  spiceLevel: string;
  image: string;
  imageAlt: string;
  badge: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
}

export interface ReviewPlaceholder {
  id: string;
  quote: string;
  author: string;
  source: string;
  ratingLabel: string;
}

export interface StoryMilestone {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export const BRAND_DATA = {
  name: "Green Chilly",
  category: "[restaurant / food brand]",
  city: "[city]",
  tagline: "[tagline]",
  heroDescription:
    "A bold [restaurant / food brand] in [city] celebrating fresh heat, charred flavor, and vibrant spice craft.",
  ctaPrimary: "Explore Signature Items",
  ctaSecondary: "Find Us in [city]",

  storyIntro: {
    eyebrow: "Our Story",
    heading: "Fresh fire, bold craft, built in [city].",
    lead: "[Add a 1–2 sentence introduction about how Green Chilly started and what makes your kitchen or food brand distinct.]",
  },
  storyMilestones: [
    {
      id: "story-1",
      eyebrow: "01 / Fresh Harvest",
      title: "[Story Chapter 1 — Ingredient Philosophy]",
      body: "[Replace with your real story: where you source your green chillies, spices, and fresh produce, and why freshness drives every batch.]",
      image: "/images/story-prep.jpg",
      imageAlt: "Fresh glossy green chillies and crushed spices on a dark stone prep surface",
      caption: "[Photo Caption — Fresh Prep & Spices]",
    },
    {
      id: "story-2",
      eyebrow: "02 / Kitchen & Flame",
      title: "[Story Chapter 2 — Craft & Technique]",
      body: "[Replace with your real story: how your team roasts, infuses, or plates each signature recipe in [city].]",
      image: "/images/interior-bar.jpg",
      imageAlt: "Open kitchen counter with warm lighting and fresh green chillies",
      caption: "[Photo Caption — Kitchen Counter]",
    },
    {
      id: "story-3",
      eyebrow: "03 / The Table",
      title: "[Story Chapter 3 — Atmosphere & Community]",
      body: "[Replace with your real story: the dining experience, community vibe, or tasting philosophy at Green Chilly.]",
      image: "/images/interior-dining.jpg",
      imageAlt: "Modern dark charcoal dining space with warm lighting and greenery",
      caption: "[Photo Caption — Dining Room]",
    },
  ] satisfies StoryMilestone[],

  signatureSection: {
    eyebrow: "Signature Selection",
    heading: "Three crowd favorites, zero shortcuts.",
    note: "Replace the placeholders below with your actual dish or product names, descriptions, and prices.",
  },
  signatureItems: [
    {
      id: "item-1",
      title: "[dish/product 1]",
      subtitle: "[Category / Course]",
      description:
        "[Short description for dish/product 1 — key ingredients, texture, and signature green chilli finish.]",
      price: "[Price]",
      spiceLevel: "[Heat Level]",
      image: "/images/dish-1.jpg",
      imageAlt: "Signature plated green chilli dish on matte cream ceramic",
      badge: "01",
    },
    {
      id: "item-2",
      title: "[dish/product 2]",
      subtitle: "[Category / Course]",
      description:
        "[Short description for dish/product 2 — smoky, tangy, or crisp notes crafted fresh to order.]",
      price: "[Price]",
      spiceLevel: "[Heat Level]",
      image: "/images/dish-2.jpg",
      imageAlt: "Charred green chilli skewers with herbs and dipping sauce",
      badge: "02",
    },
    {
      id: "item-3",
      title: "[dish/product 3]",
      subtitle: "[Category / Course]",
      description:
        "[Short description for dish/product 3 — balanced spice, aromatic herbs, and bold crunch.]",
      price: "[Price]",
      spiceLevel: "[Heat Level]",
      image: "/images/dish-3.jpg",
      imageAlt: "Artisanal green chilli bowl with crispy bites and herb glaze",
      badge: "03",
    },
  ] satisfies SignatureItem[],

  gallerySection: {
    eyebrow: "Visual Carousel",
    heading: "Food, flame & space.",
    subcopy: "Drag, click, or use the controls to rotate the 3D showcase.",
  },
  galleryItems: [
    {
      id: "gal-1",
      title: "[dish/product 1]",
      category: "Food",
      image: "/images/dish-1.jpg",
      imageAlt: "Signature green chilli plate",
    },
    {
      id: "gal-2",
      title: "[Interior — Dining Room]",
      category: "Interior",
      image: "/images/interior-dining.jpg",
      imageAlt: "Charcoal and warm-lit dining room",
    },
    {
      id: "gal-3",
      title: "[dish/product 2]",
      category: "Food",
      image: "/images/dish-2.jpg",
      imageAlt: "Charred green chilli skewers",
    },
    {
      id: "gal-4",
      title: "[Interior — Kitchen Pass]",
      category: "Interior",
      image: "/images/interior-bar.jpg",
      imageAlt: "Open kitchen counter with warm amber lighting",
    },
    {
      id: "gal-5",
      title: "[dish/product 3]",
      category: "Food",
      image: "/images/dish-3.jpg",
      imageAlt: "Modern green chilli bowl",
    },
    {
      id: "gal-6",
      title: "[Spice Craft & Prep]",
      category: "Kitchen",
      image: "/images/story-prep.jpg",
      imageAlt: "Fresh green chillies and stone mortar",
    },
  ] satisfies GalleryItem[],

  reviewsSection: {
    eyebrow: "Verified Voices",
    heading: "Real words from real guests.",
    disclaimer:
      "Placeholder slots only — no reviews were invented. Paste your verified customer reviews in src/data/brand.ts.",
  },
  reviews: [
    {
      id: "rev-1",
      quote:
        "[Real review 1 — paste only an authentic, verified quote provided by a real Green Chilly customer.]",
      author: "[Customer Name 1]",
      source: "[Platform / Date]",
      ratingLabel: "[Rating]",
    },
    {
      id: "rev-2",
      quote:
        "[Real review 2 — paste only an authentic, verified quote provided by a real Green Chilly customer.]",
      author: "[Customer Name 2]",
      source: "[Platform / Date]",
      ratingLabel: "[Rating]",
    },
    {
      id: "rev-3",
      quote:
        "[Real review 3 — paste only an authentic, verified quote provided by a real Green Chilly customer.]",
      author: "[Customer Name 3]",
      source: "[Platform / Date]",
      ratingLabel: "[Rating]",
    },
  ] satisfies ReviewPlaceholder[],

  contact: {
    eyebrow: "Visit & Order",
    heading: "Pull up a chair or message us directly.",
    address: "[Street Address, Neighborhood, [city], Postal Code]",
    mapLabel: "[Map Embed / Google Maps Link Placeholder]",
    mapCoordinatesLabel: "[Latitude, Longitude — e.g. 0.0000° N, 0.0000° E]",
    mapHref: "https://maps.google.com/?q=[Green+Chilly+Address]",
    hours: [
      { days: "[Mon – Thu]", time: "[Opening – Closing Time]" },
      { days: "[Fri – Sun]", time: "[Opening – Closing Time]" },
    ],
    phoneDisplay: "[+00 000 000 0000]",
    phoneHref: "tel:+000000000000",
    whatsappNumberPlaceholder: "[whatsapp-number]",
    whatsappHref: "https://wa.me/000000000000",
    whatsappLabel: "Message on WhatsApp",
    socials: [
      { label: "Instagram", handle: "[@greenchilly.handle]", href: "#contact" },
      { label: "TikTok", handle: "[@greenchilly.handle]", href: "#contact" },
      { label: "Facebook", handle: "[Green Chilly Page]", href: "#contact" },
    ],
  },
} as const;
