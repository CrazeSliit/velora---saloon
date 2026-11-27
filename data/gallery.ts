import type { ImageKey } from "./images";

export type GalleryItem = { id: string; image: ImageKey; title: string; category: "Hair" | "Colour" | "Bridal" | "Nails & spa" | "Men"; ratio: "portrait" | "landscape" | "square" };

export const galleryCategories = ["All", "Hair", "Colour", "Bridal", "Nails & spa", "Men"] as const;

export const gallery: GalleryItem[] = [
  { id: "g1", image: "balayage", title: "Honey balayage", category: "Colour", ratio: "portrait" },
  { id: "g2", image: "styling", title: "Soft waves", category: "Hair", ratio: "landscape" },
  { id: "g3", image: "bridal", title: "Red & gold bride", category: "Bridal", ratio: "portrait" },
  { id: "g4", image: "manicure", title: "Milky nude gel", category: "Nails & spa", ratio: "landscape" },
  { id: "g5", image: "barber", title: "Classic taper", category: "Men", ratio: "landscape" },
  { id: "g6", image: "colourWork", title: "Hand-painted colour", category: "Colour", ratio: "landscape" },
  { id: "g7", image: "makeup", title: "Soft glam", category: "Bridal", ratio: "landscape" },
  { id: "g8", image: "facial", title: "Signature facial", category: "Nails & spa", ratio: "landscape" },
  { id: "g9", image: "blowDry", title: "Glossy blow-dry", category: "Hair", ratio: "landscape" },
  { id: "g10", image: "grooming", title: "Beard sculpt", category: "Men", ratio: "landscape" },
  { id: "g11", image: "spa", title: "Hair spa ritual", category: "Nails & spa", ratio: "landscape" },
  { id: "g12", image: "salonInterior", title: "Colombo 07 floor", category: "Hair", ratio: "landscape" },
];
