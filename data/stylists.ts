import type { ImageKey } from "./images";
import type { Branch } from "./branches";
import type { ServiceCategoryId } from "./services";

export type Stylist = {
  slug: string;
  name: string;
  firstName: string;
  id: string;
  role: string;
  branch: Branch["id"];
  specialities: string[];
  categories: ServiceCategoryId[];
  years: number;
  rating: number;
  quote: string;
  signatureLooks: string[];
  bio: string;
  image: ImageKey;
  portfolio: ImageKey[];
  /** Weekday availability, 0 = Sunday */
  workingDays: number[];
};

export const stylists: Stylist[] = [
  {
    slug: "nadeesha-perera",
    name: "Nadeesha Perera",
    firstName: "Nadeesha",
    id: "VLR-S04",
    role: "Senior Colourist",
    branch: "colombo-07",
    specialities: ["Balayage", "Lived-in blonde", "Grey blending"],
    categories: ["colour-treatments", "cut-styling"],
    years: 11,
    rating: 4.9,
    quote: "Good colour looks like you, just on your best day.",
    signatureLooks: ["Honey balayage", "Mocha babylights", "Soft copper glaze"],
    bio: "Nadeesha trained in colour theory in Colombo and Singapore and has led the colour team since 2019. She is known for soft, low-maintenance balayage on dark South Asian hair.",
    image: "stylistA",
    portfolio: ["balayage", "colourWork", "styling", "blowDry"],
    workingDays: [1, 2, 3, 5, 6],
  },
  {
    slug: "kasun-fernando",
    name: "Kasun Fernando",
    firstName: "Kasun",
    id: "VLR-S01",
    role: "Creative Director",
    branch: "colombo-07",
    specialities: ["Precision cuts", "Textured hair", "Editorial"],
    categories: ["cut-styling", "colour-treatments"],
    years: 14,
    rating: 5.0,
    quote: "A great cut should still work when you style it yourself.",
    signatureLooks: ["Soft bob", "Curtain layers", "Modern shag"],
    bio: "Kasun founded the cutting programme at VELORA and styles for fashion shoots across Colombo. He teaches every new stylist the house cutting method.",
    image: "stylistB",
    portfolio: ["styling", "blowDry", "salonInterior", "balayage"],
    workingDays: [2, 3, 4, 5, 6],
  },
  {
    slug: "ishara-wijesinghe",
    name: "Ishara Wijesinghe",
    firstName: "Ishara",
    id: "VLR-S07",
    role: "Bridal Artist",
    branch: "kandy",
    specialities: ["Kandyan bridal", "Saree draping", "Airbrush makeup"],
    categories: ["bridal-occasion"],
    years: 9,
    rating: 4.9,
    quote: "Your wedding day should feel calm from the first pin.",
    signatureLooks: ["Kandyan bride", "Low jasmine bun", "Dewy glam"],
    bio: "Ishara has dressed more than 400 brides across the hill country and Colombo. She plans every bridal morning down to the minute so nothing feels rushed.",
    image: "stylistC",
    portfolio: ["bridal", "makeup", "styling", "salonInterior2"],
    workingDays: [0, 2, 3, 4, 5, 6],
  },
  {
    slug: "tharushi-jayawardena",
    name: "Tharushi Jayawardena",
    firstName: "Tharushi",
    id: "VLR-S11",
    role: "Nail & Skin Lead",
    branch: "nugegoda",
    specialities: ["BIAB", "Nail art", "Brightening facials"],
    categories: ["nails-skin-spa"],
    years: 6,
    rating: 4.8,
    quote: "Small details, done slowly and well.",
    signatureLooks: ["Milky nude BIAB", "Chrome tips", "Glow facial"],
    bio: "Tharushi runs the nail and skin studio at Nugegoda. She is certified in BIAB and advanced facial therapy and loves a detailed nail-art brief.",
    image: "stylistD",
    portfolio: ["manicure", "facial", "spa", "products"],
    workingDays: [0, 1, 3, 4, 5, 6],
  },
  {
    slug: "ravindu-silva",
    name: "Ravindu Silva",
    firstName: "Ravindu",
    id: "VLR-S09",
    role: "Men's Grooming",
    branch: "nugegoda",
    specialities: ["Skin fades", "Beard sculpt", "Hot towel shave"],
    categories: ["mens-grooming"],
    years: 8,
    rating: 4.9,
    quote: "Sharp lines, easy mornings.",
    signatureLooks: ["Skin fade", "Textured crop", "Sculpted beard"],
    bio: "Ravindu leads men's grooming across all three branches. Expect a clean fade, a proper hot towel and advice you can follow at home.",
    image: "stylistE",
    portfolio: ["barber", "grooming", "salonInterior2", "products"],
    workingDays: [1, 2, 3, 4, 5, 6],
  },
];

export const stylistBySlug = (slug: string) => stylists.find((s) => s.slug === slug);
export const stylistsByCategory = (category: ServiceCategoryId) => stylists.filter((s) => s.categories.includes(category));
