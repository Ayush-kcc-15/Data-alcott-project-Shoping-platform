import electronics from "@/assets/cat-electronics.jpg";
import fashion from "@/assets/cat-fashion.jpg";
import home from "@/assets/cat-home.jpg";
import books from "@/assets/cat-books.jpg";
import sports from "@/assets/cat-sports.jpg";
import beauty from "@/assets/cat-beauty.jpg";
import mobiles from "@/assets/cat-mobiles.jpg";
import accessories from "@/assets/cat-accessories.jpg";

export type Category = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
};

export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  stock: number;
  sku: string;
  createdAt: string;
  popularity: number;
  badge?: "featured" | "trending" | "new" | "flash";
  description: string;
  specs: { label: string; value: string }[];
  image: string;
};

export const categories: Category[] = [
  { slug: "electronics", name: "Electronics", tagline: "Audio, wearables & smart gear", image: electronics },
  { slug: "fashion", name: "Fashion", tagline: "Everyday essentials & statement fits", image: fashion },
  { slug: "home", name: "Home", tagline: "Warm, considered living spaces", image: home },
  { slug: "books", name: "Books", tagline: "Stories worth the shelf space", image: books },
  { slug: "sports", name: "Sports", tagline: "Train, run, recover, repeat", image: sports },
  { slug: "beauty", name: "Beauty", tagline: "Skin-first rituals that work", image: beauty },
  { slug: "mobiles", name: "Mobiles", tagline: "Flagship power, fair prices", image: mobiles },
  { slug: "accessories", name: "Accessories", tagline: "The finishing details", image: accessories },
];

export const brands = [
  "Aeris",
  "Nordvale",
  "Lumen",
  "Corvo",
  "Trailhead",
  "Sable & Co",
] as const;

const img: Record<string, string> = {
  electronics,
  fashion,
  home,
  books,
  sports,
  beauty,
  mobiles,
  accessories,
};

type Seed = Omit<Product, "image" | "sku" | "specs"> & {
  specs?: { label: string; value: string }[];
};

const seeds: Seed[] = [
  {
    slug: "aeris-halo-anc-headphones",
    name: "Aeris Halo ANC Headphones",
    brand: "Aeris",
    category: "electronics",
    price: 8499,
    mrp: 12999,
    rating: 4.7,
    reviews: 1284,
    stock: 24,
    createdAt: "2026-07-12",
    popularity: 98,
    badge: "featured",
    description:
      "Forty hours of playback, adaptive noise cancellation tuned for commutes, and memory-foam cups that stay comfortable through a long-haul flight.",
  },
  {
    slug: "lumen-arc-desk-lamp",
    name: "Lumen Arc Desk Lamp",
    brand: "Lumen",
    category: "electronics",
    price: 3299,
    mrp: 4599,
    rating: 4.5,
    reviews: 412,
    stock: 60,
    createdAt: "2026-06-02",
    popularity: 71,
    badge: "trending",
    description:
      "A weighted aluminium arm with stepless dimming from 2700K to 5000K, so the desk reads warm at night and neutral at noon.",
  },
  {
    slug: "corvo-pulse-smartwatch",
    name: "Corvo Pulse Smartwatch",
    brand: "Corvo",
    category: "electronics",
    price: 11999,
    mrp: 15999,
    rating: 4.3,
    reviews: 763,
    stock: 8,
    createdAt: "2026-07-25",
    popularity: 88,
    badge: "new",
    description:
      "A sapphire-glass fitness watch with 12-day battery life, dual-band GPS and sleep staging that actually matches lab data.",
  },
  {
    slug: "nordvale-merino-overshirt",
    name: "Nordvale Merino Overshirt",
    brand: "Nordvale",
    category: "fashion",
    price: 4499,
    mrp: 6999,
    rating: 4.6,
    reviews: 328,
    stock: 41,
    createdAt: "2026-05-19",
    popularity: 76,
    badge: "featured",
    description:
      "Mid-weight merino woven in Portugal. Works as a shirt in October and a light jacket in March.",
  },
  {
    slug: "sable-relaxed-denim",
    name: "Sable & Co Relaxed Denim",
    brand: "Sable & Co",
    category: "fashion",
    price: 3199,
    mrp: 4299,
    rating: 4.2,
    reviews: 951,
    stock: 120,
    createdAt: "2026-04-08",
    popularity: 64,
    description:
      "Rigid 13oz selvedge with a roomy straight leg that softens into shape after a month of wear.",
  },
  {
    slug: "trailhead-storm-parka",
    name: "Trailhead Storm Parka",
    brand: "Trailhead",
    category: "fashion",
    price: 9999,
    mrp: 16999,
    rating: 4.8,
    reviews: 187,
    stock: 6,
    createdAt: "2026-07-01",
    popularity: 82,
    badge: "flash",
    description:
      "A three-layer waterproof shell with fully taped seams, pit zips and a helmet-compatible hood.",
  },
  {
    slug: "lumen-stoneware-dinner-set",
    name: "Lumen Stoneware Dinner Set",
    brand: "Lumen",
    category: "home",
    price: 5499,
    mrp: 7499,
    rating: 4.4,
    reviews: 246,
    stock: 33,
    createdAt: "2026-03-22",
    popularity: 59,
    description:
      "Sixteen pieces of reactive-glaze stoneware. Oven, microwave and dishwasher safe, and no two plates glaze alike.",
  },
  {
    slug: "nordvale-linen-duvet",
    name: "Nordvale Washed Linen Duvet",
    brand: "Nordvale",
    category: "home",
    price: 7299,
    mrp: 10999,
    rating: 4.7,
    reviews: 519,
    stock: 18,
    createdAt: "2026-06-28",
    popularity: 80,
    badge: "trending",
    description:
      "Stonewashed European flax that breathes in summer and traps warmth in winter. Softer every wash.",
  },
  {
    slug: "corvo-pour-over-kettle",
    name: "Corvo Pour-Over Kettle",
    brand: "Corvo",
    category: "home",
    price: 4899,
    mrp: 6299,
    rating: 4.5,
    reviews: 402,
    stock: 52,
    createdAt: "2026-07-18",
    popularity: 73,
    badge: "new",
    description:
      "Variable temperature control to the degree, a gooseneck spout built for slow pours, and a 60-minute hold.",
  },
  {
    slug: "the-long-quiet-hours",
    name: "The Long Quiet Hours",
    brand: "Sable & Co",
    category: "books",
    price: 649,
    mrp: 899,
    rating: 4.6,
    reviews: 2140,
    stock: 200,
    createdAt: "2026-02-14",
    popularity: 91,
    badge: "featured",
    description:
      "A slow-burning literary novel about a lighthouse keeper's last winter, in a clothbound collector's edition.",
  },
  {
    slug: "atlas-of-small-cities",
    name: "Atlas of Small Cities",
    brand: "Lumen",
    category: "books",
    price: 1899,
    mrp: 2499,
    rating: 4.4,
    reviews: 318,
    stock: 44,
    createdAt: "2026-05-06",
    popularity: 55,
    description:
      "Two hundred hand-drawn maps of overlooked towns, printed on uncoated stock with fold-out spreads.",
  },
  {
    slug: "notes-on-building-things",
    name: "Notes on Building Things",
    brand: "Aeris",
    category: "books",
    price: 799,
    mrp: 1099,
    rating: 4.3,
    reviews: 806,
    stock: 88,
    createdAt: "2026-07-21",
    popularity: 68,
    badge: "new",
    description:
      "Short essays on craft, shipping and taste from designers and engineers who have done it for decades.",
  },
  {
    slug: "trailhead-trail-runner-gt",
    name: "Trailhead Trail Runner GT",
    brand: "Trailhead",
    category: "sports",
    price: 6799,
    mrp: 9499,
    rating: 4.5,
    reviews: 1442,
    stock: 27,
    createdAt: "2026-06-15",
    popularity: 94,
    badge: "trending",
    description:
      "A 6mm-drop trail shoe with a sticky rubber outsole and a rock plate that keeps long descents comfortable.",
  },
  {
    slug: "aeris-cork-yoga-mat",
    name: "Aeris Cork Yoga Mat",
    brand: "Aeris",
    category: "sports",
    price: 2999,
    mrp: 4199,
    rating: 4.6,
    reviews: 573,
    stock: 75,
    createdAt: "2026-04-30",
    popularity: 62,
    description:
      "Natural cork over a recycled rubber base. Grip improves as your hands get damp, not worse.",
  },
  {
    slug: "corvo-adjustable-dumbbells",
    name: "Corvo Adjustable Dumbbells",
    brand: "Corvo",
    category: "sports",
    price: 14999,
    mrp: 21999,
    rating: 4.4,
    reviews: 289,
    stock: 4,
    createdAt: "2026-07-27",
    popularity: 85,
    badge: "flash",
    description:
      "2.5kg to 24kg per hand with a single dial. Replaces a rack of fifteen dumbbells in one corner of the room.",
  },
  {
    slug: "sable-barrier-repair-serum",
    name: "Sable & Co Barrier Repair Serum",
    brand: "Sable & Co",
    category: "beauty",
    price: 2199,
    mrp: 2999,
    rating: 4.7,
    reviews: 1876,
    stock: 140,
    createdAt: "2026-06-09",
    popularity: 96,
    badge: "featured",
    description:
      "Ceramides, niacinamide and squalane in a fragrance-free base built for reactive skin.",
  },
  {
    slug: "lumen-daily-mineral-spf",
    name: "Lumen Daily Mineral SPF 50",
    brand: "Lumen",
    category: "beauty",
    price: 1499,
    mrp: 1899,
    rating: 4.5,
    reviews: 934,
    stock: 210,
    createdAt: "2026-05-25",
    popularity: 79,
    description:
      "A zinc-based sunscreen that finishes matte and leaves no cast on medium and deep skin tones.",
  },
  {
    slug: "nordvale-cedar-eau-de-parfum",
    name: "Nordvale Cedar Eau de Parfum",
    brand: "Nordvale",
    category: "beauty",
    price: 5899,
    mrp: 7999,
    rating: 4.2,
    reviews: 211,
    stock: 22,
    createdAt: "2026-07-29",
    popularity: 66,
    badge: "new",
    description:
      "Cedar, black pepper and a dry vetiver base. Eight hours of wear without shouting across a room.",
  },
  {
    slug: "aeris-nova-5g",
    name: "Aeris Nova 5G",
    brand: "Aeris",
    category: "mobiles",
    price: 27999,
    mrp: 34999,
    rating: 4.5,
    reviews: 3021,
    stock: 15,
    createdAt: "2026-07-05",
    popularity: 99,
    badge: "flash",
    description:
      "A 6.6-inch 120Hz OLED, 5000mAh cell and a main sensor that holds detail well after sunset.",
  },
  {
    slug: "corvo-edge-pro",
    name: "Corvo Edge Pro",
    brand: "Corvo",
    category: "mobiles",
    price: 44999,
    mrp: 54999,
    rating: 4.6,
    reviews: 1108,
    stock: 9,
    createdAt: "2026-07-23",
    popularity: 92,
    badge: "new",
    description:
      "Titanium frame, periscope telephoto and seven years of OS updates. The last phone you buy this decade.",
  },
  {
    slug: "lumen-mini-lite",
    name: "Lumen Mini Lite",
    brand: "Lumen",
    category: "mobiles",
    price: 13499,
    mrp: 17999,
    rating: 4.1,
    reviews: 645,
    stock: 66,
    createdAt: "2026-03-11",
    popularity: 58,
    description:
      "A genuinely small phone with clean software, a headphone jack and two full days of battery.",
  },
  {
    slug: "trailhead-canvas-weekender",
    name: "Trailhead Canvas Weekender",
    brand: "Trailhead",
    category: "accessories",
    price: 5299,
    mrp: 7499,
    rating: 4.6,
    reviews: 487,
    stock: 30,
    createdAt: "2026-06-20",
    popularity: 77,
    badge: "trending",
    description:
      "Waxed cotton over a leather base with a shoe compartment sized for two pairs and a laptop sleeve.",
  },
  {
    slug: "sable-leather-card-holder",
    name: "Sable & Co Leather Card Holder",
    brand: "Sable & Co",
    category: "accessories",
    price: 1799,
    mrp: 2499,
    rating: 4.4,
    reviews: 1023,
    stock: 180,
    createdAt: "2026-04-17",
    popularity: 61,
    description:
      "Vegetable-tanned leather that patinas quickly, six card slots and a pull-tab for the one you use most.",
  },
  {
    slug: "aeris-titanium-sunglasses",
    name: "Aeris Titanium Sunglasses",
    brand: "Aeris",
    category: "accessories",
    price: 6999,
    mrp: 9999,
    rating: 4.3,
    reviews: 264,
    stock: 12,
    createdAt: "2026-07-14",
    popularity: 70,
    badge: "featured",
    description:
      "Twenty-two gram titanium frames with polarised mineral glass lenses and adjustable acetate temples.",
  },
];

export const products: Product[] = seeds.map((s, i) => ({
  ...s,
  sku: `SS-${s.category.slice(0, 3).toUpperCase()}-${String(1001 + i)}`,
  image: img[s.category],
  specs: s.specs ?? [
    { label: "Brand", value: s.brand },
    { label: "Category", value: s.category },
    { label: "Warranty", value: "1 year manufacturer warranty" },
    { label: "Delivery", value: "Free delivery in 2-4 days" },
    { label: "Returns", value: "7-day easy replacement" },
  ],
}));

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export const discountPercent = (p: Product) => Math.round(((p.mrp - p.price) / p.mrp) * 100);

export const inr = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
