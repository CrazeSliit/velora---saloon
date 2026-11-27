import type { ImageKey } from "./images";

/* -------------------------------------------------------------------------- */
/* Navigation                                                                  */
/* -------------------------------------------------------------------------- */
export const mainNav = [
  { label: "Hair", href: "/services/cut-styling" },
  { label: "Colour", href: "/services/colour-treatments" },
  { label: "Bridal", href: "/bridal" },
  { label: "Nails", href: "/services/nails-skin-spa" },
  { label: "Skin & Spa", href: "/services/nails-skin-spa" },
  { label: "Men", href: "/services/mens-grooming" },
  { label: "Prices", href: "/prices" },
] as const;

export const footerNav = [
  { label: "Services", href: "/services" },
  { label: "Prices", href: "/prices" },
  { label: "Stylists", href: "/stylists" },
  { label: "Gallery", href: "/gallery" },
  { label: "Bridal", href: "/bridal" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
  { label: "Motion tokens", href: "/motion" },
] as const;

/* -------------------------------------------------------------------------- */
/* Home                                                                        */
/* -------------------------------------------------------------------------- */
export const heroProof = ["Certified stylists", "Free consultation", "3 branches"] as const;

export const brandTiles = [
  { icon: "scissors", title: "Clean, sterilised, ready", body: "Every tool is sterilised between clients and every station is reset before you sit down." },
  { icon: "calendar", title: "Clear prices", body: "Prices are listed by branch and hair length. Your stylist confirms the total before starting." },
  { icon: "leaf", title: "Products that care", body: "Sulphate-free colour care, organic spa ranges and a patch test before every new colour." },
] as const;

export type Look = { name: string; price: number; image: ImageKey; category: string; size: "hero" | "tall" | "pano" | "base" };
/** Bento order matters: hero (2×2), tall (1×2), two base tiles, then a full-width panorama. */
export const featuredLooks: Look[] = [
  { name: "Honey balayage", price: 18000, image: "balayage", category: "Colour", size: "hero" },
  { name: "Kandyan bride", price: 45000, image: "bridal", category: "Bridal", size: "tall" },
  { name: "Soft blow-dry", price: 4500, image: "blowDry", category: "Styling", size: "base" },
  { name: "Milky nude gel", price: 4500, image: "manicure", category: "Nails", size: "base" },
  { name: "Skin fade", price: 4500, image: "barber", category: "Men", size: "pano" },
];

export const steps = [
  { n: "01", title: "Choose", body: "Pick a service, a stylist you like and the branch closest to you." },
  { n: "02", title: "Book", body: "Choose a time that suits you. Pay a small deposit or settle at the salon." },
  { n: "03", title: "Arrive", body: "Tea, a quick consultation and a patch test if it's new colour." },
  { n: "04", title: "Glow", body: "Leave with aftercare notes and points on your Glow Club card." },
] as const;

export const stats = [
  { value: 12, suffix: "+", label: "certified stylists", decimals: 0 },
  { value: 18000, suffix: "", label: "happy clients", decimals: 0 },
  { value: 4.9, suffix: "★", label: "average rating", decimals: 1 },
] as const;

export const marqueeServices = ["Balayage", "Keratin", "Bridal dressing", "Gel nails", "Facials", "Beard sculpt", "Hair spa", "Threading", "Saree draping", "Blow-dry"];
export const marqueePerks = ["Free consultation", "Online booking", "Koko", "Mintpay", "Organic products", "Gift vouchers", "Kids friendly", "Parking at every branch"];

/* -------------------------------------------------------------------------- */
/* Glow Club                                                                   */
/* -------------------------------------------------------------------------- */
export const glowTiers = [
  { id: "rose", name: "Rose", from: 0, perks: ["Birthday blow-dry", "Member-only offers"] },
  { id: "gold", name: "Gold", from: 1500, perks: ["10% off colour", "Priority booking", "Birthday blow-dry"] },
  { id: "pearl", name: "Pearl", from: 5000, perks: ["15% off everything", "Free hair spa every quarter", "Guest passes"] },
] as const;

/* -------------------------------------------------------------------------- */
/* Reviews — SAMPLE CONTENT: replace with real, attributed client reviews       */
/* before launch. Do not publish invented reviews as genuine.                   */
/* -------------------------------------------------------------------------- */
export const reviews = [
  { id: "r1", text: "She listened, did a strand test and gave me the softest balayage. Six weeks on it still looks fresh.", name: "Sample client", meta: "Balayage · Colombo 07", rating: 5 },
  { id: "r2", text: "The calmest bridal morning I could have asked for. The trial meant there were no surprises on the day.", name: "Sample client", meta: "Bridal · Kandy", rating: 5 },
  { id: "r3", text: "Clear price before they started, spotless tools and a perfect fade. Booked my next one at the counter.", name: "Sample client", meta: "Men's grooming · Nugegoda", rating: 5 },
  { id: "r4", text: "My nails lasted three weeks without a chip, and the studio is so quiet. A proper break in my week.", name: "Sample client", meta: "Gel nails · Nugegoda", rating: 5 },
] as const;

/* -------------------------------------------------------------------------- */
/* FAQ                                                                          */
/* -------------------------------------------------------------------------- */
export const faqs = [
  {
    id: "deposit",
    q: "Do I need to pay a deposit to book?",
    a: "Colour, keratin and bridal bookings need a Rs. 2,000 deposit, deducted from your bill. Cuts, nails and facials can be paid at the salon. We accept cards, Koko and Mintpay.",
  },
  {
    id: "cancellation",
    q: "What if I need to cancel or I'm running late?",
    a: "Cancel or move your booking free of charge up to 24 hours before. If you are more than 15 minutes late we may shorten the service so the next client isn't kept waiting.",
  },
  {
    id: "patch-test",
    q: "Do you do a patch test before colour?",
    a: "Yes. New colour clients need a quick patch test at least 48 hours before the appointment. It takes five minutes at any branch.",
  },
  {
    id: "bridal-trials",
    q: "How do bridal trials work?",
    a: "A trial is a full run-through of hair and makeup four to six weeks before the wedding. The trial fee is deducted when you book your bridal package.",
  },
  {
    id: "products",
    q: "Which products do you use?",
    a: "Professional sulphate-free colour and care ranges, plus organic and Ayurvedic-inspired spa products. Ask your stylist for the full list for your service.",
  },
  {
    id: "kids-men",
    q: "Do you have services for kids and men?",
    a: "Yes. Kids cuts are available on weekends at all branches, and every branch has a dedicated grooming chair for men.",
  },
] as const;
