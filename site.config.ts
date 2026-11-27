/**
 * Single source of truth for the brand name and contact details.
 * Rename the salon here and every page, metadata entry and JSON-LD block follows.
 */
export const siteConfig = {
  name: "VELORA",
  fullName: "VELORA Hair & Beauty",
  tagline: "Sit back. Walk out new.",
  description:
    "Premium hair, colour, bridal, nails and spa salon with branches in Colombo 07, Nugegoda and Kandy. Certified stylists, clear prices and easy online booking.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://velora.lk",
  locale: "en_LK",
  currency: "Rs.",
  currencyCode: "LKR",
  email: "hello@velora.lk",
  phone: "+94 11 234 5678",
  whatsapp: "94771234567",
  bookingHandle: "velora.lk",
  socials: {
    instagram: "https://instagram.com/velora.lk",
    facebook: "https://facebook.com/velora.lk",
    tiktok: "https://tiktok.com/@velora.lk",
  },
  ids: {
    stylistPrefix: "VLR-S",
    bookingPrefix: "VLR",
  },
  club: {
    name: "Velora Glow Club",
  },
} as const;

export type SiteConfig = typeof siteConfig;
