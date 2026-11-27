import type { ImageKey } from "./images";
import type { Branch } from "./branches";

export type ServiceCategoryId = "cut-styling" | "colour-treatments" | "bridal-occasion" | "nails-skin-spa" | "mens-grooming";

export type PriceItem = {
  id: string;
  name: string;
  category: ServiceCategoryId;
  /** Starting price in rupees */
  price: number;
  /** Optional upper bound for ranges (e.g. long hair) */
  priceTo?: number;
  durationMin: number;
  branches: Branch["id"][];
  note?: string;
};

export type ServiceCategory = {
  id: ServiceCategoryId;
  number: string;
  title: string;
  navLabel: string;
  line: string;
  description: string;
  bullets: string[];
  image: ImageKey;
  gallery: ImageKey[];
  icon: "scissors" | "dryer" | "lotus" | "polish" | "comb";
  thumbs: { name: string; price: number; image: ImageKey }[];
  durationRange: string;
  stylistSlugs: string[];
};

const all: Branch["id"][] = ["colombo-07", "nugegoda", "kandy"];

export const serviceCategories: ServiceCategory[] = [
  {
    id: "cut-styling",
    number: "01",
    title: "Cut & styling",
    navLabel: "Hair",
    line: "Precision cuts, blow-dries and event styling for every hair type.",
    description:
      "Every cut starts with a conversation about how you wear your hair day to day. We cut for your texture and your routine, then finish with a blow-dry or styling lesson so the shape works at home too.",
    bullets: ["Consultation and hair analysis", "Wash, cut and blow-dry", "Curly and textured specialists", "Kids cuts on weekends"],
    image: "styling",
    gallery: ["styling", "blowDry", "salonInterior", "salonInterior2"],
    icon: "scissors",
    thumbs: [
      { name: "Signature cut", price: 3500, image: "styling" },
      { name: "Blow-dry", price: 2200, image: "blowDry" },
      { name: "Event updo", price: 6500, image: "makeup" },
    ],
    durationRange: "45 – 90 min",
    stylistSlugs: ["kasun-fernando", "nadeesha-perera"],
  },
  {
    id: "colour-treatments",
    number: "02",
    title: "Colour & treatments",
    navLabel: "Colour",
    line: "Balayage, global colour, keratin and repair rituals.",
    description:
      "Hand-painted balayage, rich glosses and full-coverage colour, always with a patch test first for new colour clients. Our bond-repair and keratin services keep hair strong and frizz-free in Colombo humidity.",
    bullets: ["Patch test before new colour", "Balayage and babylights", "Keratin smoothing", "Bond-repair treatments"],
    image: "colourWork",
    gallery: ["colourWork", "balayage", "products", "blowDry"],
    icon: "dryer",
    thumbs: [
      { name: "Balayage", price: 18000, image: "balayage" },
      { name: "Global colour", price: 9500, image: "colourWork" },
      { name: "Keratin", price: 22000, image: "products" },
    ],
    durationRange: "90 – 240 min",
    stylistSlugs: ["nadeesha-perera", "kasun-fernando"],
  },
  {
    id: "bridal-occasion",
    number: "03",
    title: "Bridal & occasion",
    navLabel: "Bridal",
    line: "Kandyan and Western bridal dressing, trials and party packages.",
    description:
      "From a calm trial weeks before to the final pin on the day, our bridal team handles Kandyan, Indian and Western dressing, saree draping and bridesmaid looks at the salon or on location.",
    bullets: ["Bridal trial session", "Kandyan & Indian bridal dressing", "Saree draping", "Bridesmaid packages"],
    image: "bridal",
    gallery: ["bridal", "makeup", "styling", "salonInterior"],
    icon: "lotus",
    thumbs: [
      { name: "Bridal trial", price: 12000, image: "makeup" },
      { name: "Bridal dressing", price: 45000, image: "bridal" },
      { name: "Party makeup", price: 8500, image: "styling" },
    ],
    durationRange: "2 – 5 hours",
    stylistSlugs: ["ishara-wijesinghe"],
  },
  {
    id: "nails-skin-spa",
    number: "04",
    title: "Nails, skin & spa",
    navLabel: "Nails",
    line: "Gel nails, facials, threading and calm spa hours.",
    description:
      "A quiet corner for hands, skin and scalp. Gel and BIAB nails, brightening facials with organic ranges, threading, and hair spa rituals that leave you lighter than you came in.",
    bullets: ["Gel and BIAB nails", "Signature and brightening facials", "Threading and waxing", "Hair spa rituals"],
    image: "manicure",
    gallery: ["manicure", "facial", "spa", "products"],
    icon: "polish",
    thumbs: [
      { name: "Gel manicure", price: 4500, image: "manicure" },
      { name: "Signature facial", price: 6500, image: "facial" },
      { name: "Hair spa", price: 5500, image: "spa" },
    ],
    durationRange: "30 – 90 min",
    stylistSlugs: ["tharushi-jayawardena"],
  },
  {
    id: "mens-grooming",
    number: "05",
    title: "Men's grooming",
    navLabel: "Men",
    line: "Sharp cuts, beard sculpting and quick facials.",
    description:
      "A dedicated grooming chair at every branch. Fades, textured crops, hot-towel beard sculpting, grey blending and express facials, in and out in under an hour.",
    bullets: ["Classic and skin fades", "Beard sculpt and hot towel", "Grey blending", "Express facial"],
    image: "barber",
    gallery: ["barber", "grooming", "salonInterior2", "products"],
    icon: "comb",
    thumbs: [
      { name: "Men's cut", price: 2000, image: "barber" },
      { name: "Beard sculpt", price: 1500, image: "grooming" },
      { name: "Express facial", price: 3200, image: "facial" },
    ],
    durationRange: "20 – 60 min",
    stylistSlugs: ["ravindu-silva"],
  },
];

export const priceList: PriceItem[] = [
  { id: "signature-cut", name: "Signature cut & blow-dry", category: "cut-styling", price: 3500, priceTo: 5500, durationMin: 60, branches: all },
  { id: "fringe-trim", name: "Fringe trim", category: "cut-styling", price: 800, durationMin: 15, branches: all },
  { id: "blow-dry", name: "Blow-dry", category: "cut-styling", price: 2200, priceTo: 3500, durationMin: 40, branches: all },
  { id: "curly-cut", name: "Curly cut (dry cut)", category: "cut-styling", price: 4800, durationMin: 75, branches: ["colombo-07", "nugegoda"] },
  { id: "event-updo", name: "Event updo", category: "cut-styling", price: 6500, durationMin: 60, branches: all },
  { id: "kids-cut", name: "Kids cut (under 12)", category: "cut-styling", price: 1800, durationMin: 30, branches: all, note: "Weekends" },
  { id: "global-colour", name: "Global colour", category: "colour-treatments", price: 9500, priceTo: 16000, durationMin: 120, branches: all },
  { id: "root-touch-up", name: "Root touch-up", category: "colour-treatments", price: 6500, durationMin: 90, branches: all },
  { id: "balayage", name: "Balayage", category: "colour-treatments", price: 18000, priceTo: 32000, durationMin: 210, branches: all },
  { id: "gloss", name: "Gloss & toner", category: "colour-treatments", price: 4800, durationMin: 45, branches: all },
  { id: "keratin", name: "Keratin smoothing", category: "colour-treatments", price: 22000, priceTo: 38000, durationMin: 180, branches: all },
  { id: "bond-repair", name: "Bond-repair treatment", category: "colour-treatments", price: 5500, durationMin: 45, branches: all },
  { id: "bridal-trial", name: "Bridal trial (hair & makeup)", category: "bridal-occasion", price: 12000, durationMin: 150, branches: all, note: "Deducted from package" },
  { id: "kandyan-bridal", name: "Kandyan bridal dressing", category: "bridal-occasion", price: 45000, priceTo: 85000, durationMin: 300, branches: all },
  { id: "western-bridal", name: "Western bridal dressing", category: "bridal-occasion", price: 40000, priceTo: 75000, durationMin: 240, branches: all },
  { id: "saree-draping", name: "Saree draping", category: "bridal-occasion", price: 3500, durationMin: 30, branches: all },
  { id: "party-makeup", name: "Party makeup", category: "bridal-occasion", price: 8500, durationMin: 60, branches: all },
  { id: "gel-manicure", name: "Gel manicure", category: "nails-skin-spa", price: 4500, durationMin: 60, branches: all },
  { id: "biab", name: "BIAB overlay", category: "nails-skin-spa", price: 6200, durationMin: 75, branches: ["colombo-07", "nugegoda"] },
  { id: "pedicure", name: "Spa pedicure", category: "nails-skin-spa", price: 4800, durationMin: 60, branches: all },
  { id: "signature-facial", name: "Signature facial", category: "nails-skin-spa", price: 6500, durationMin: 60, branches: all },
  { id: "brightening-facial", name: "Brightening facial", category: "nails-skin-spa", price: 8500, durationMin: 75, branches: ["colombo-07", "kandy"] },
  { id: "threading", name: "Eyebrow threading", category: "nails-skin-spa", price: 600, durationMin: 15, branches: all },
  { id: "hair-spa", name: "Hair spa ritual", category: "nails-skin-spa", price: 5500, durationMin: 60, branches: all },
  { id: "mens-cut", name: "Men's cut", category: "mens-grooming", price: 2000, durationMin: 30, branches: all },
  { id: "skin-fade", name: "Skin fade", category: "mens-grooming", price: 2500, durationMin: 40, branches: all },
  { id: "beard-sculpt", name: "Beard sculpt & hot towel", category: "mens-grooming", price: 1500, durationMin: 25, branches: all },
  { id: "grey-blending", name: "Grey blending", category: "mens-grooming", price: 3800, durationMin: 40, branches: ["colombo-07", "nugegoda"] },
  { id: "express-facial", name: "Express facial", category: "mens-grooming", price: 3200, durationMin: 30, branches: all },
];

export const categoryById = (id: string) => serviceCategories.find((c) => c.id === id);
export const priceItemById = (id: string) => priceList.find((p) => p.id === id);

/** Services offered in the booking flow (a curated subset of the price list) */
export const bookableServiceIds = [
  "signature-cut",
  "blow-dry",
  "balayage",
  "global-colour",
  "keratin",
  "bridal-trial",
  "gel-manicure",
  "signature-facial",
  "hair-spa",
  "mens-cut",
  "beard-sculpt",
] as const;
