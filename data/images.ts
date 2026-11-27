/**
 * Every photograph used on the site lives here. Swap URLs for your own licensed
 * photography before launch; alt text and tones travel with each entry.
 * Sources: Unsplash (images.unsplash.com) and Pexels (images.pexels.com), both allowed in next.config.ts.
 */

export type SiteImage = {
  src: string;
  alt: string;
  /** Warm tone used for the blur placeholder and the fallback tile */
  tone: string;
  width: number;
  height: number;
};

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
const pexels = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

/** Tiny SVG used as a blur placeholder so every image fades in from a warm tone. */
export function blurFor(tone: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="10"><rect width="16" height="10" fill="${tone}"/></svg>`;
  const b64 = typeof window === "undefined" ? Buffer.from(svg).toString("base64") : window.btoa(svg);
  return `data:image/svg+xml;base64,${b64}`;
}

export const images = {
  salonInterior: {
    src: unsplash("photo-1560066984-138dadb4c035"),
    alt: "Bright salon interior with styling chairs facing round mirrors",
    tone: "#D8C3B4",
    width: 1600,
    height: 1067,
  },
  salonInterior2: {
    src: unsplash("photo-1521590832167-7bcbfaa6381f"),
    alt: "Calm salon floor with leather chairs and warm pendant lights",
    tone: "#CDB5A2",
    width: 1600,
    height: 1067,
  },
  blowDry: {
    src: unsplash("photo-1562322140-8baeececf3df"),
    alt: "Stylist blow-drying a client's long dark hair with a round brush",
    tone: "#C9A792",
    width: 1600,
    height: 1067,
  },
  styling: {
    src: unsplash("photo-1522337360788-8b13dee7a37e"),
    alt: "Client smiling in the mirror while her stylist finishes soft waves",
    tone: "#D9BFAE",
    width: 1600,
    height: 1067,
  },
  colourWork: {
    src: unsplash("photo-1595476108010-b4d1f102b1b1"),
    alt: "Colourist painting lightener onto sectioned hair for a balayage",
    tone: "#C7A487",
    width: 1600,
    height: 1067,
  },
  balayage: {
    src: unsplash("photo-1580618672591-eb180b1a973f"),
    alt: "Long wavy hair with a soft caramel balayage, seen from behind",
    tone: "#C59E7B",
    width: 1200,
    height: 1500,
  },
  bridal: {
    src: pexels(2741759),
    alt: "South Asian bride in traditional red and gold attire with floral details",
    tone: "#B98274",
    width: 1200,
    height: 1600,
  },
  makeup: {
    src: unsplash("photo-1487412947147-5cebf100ffc2"),
    alt: "Makeup artist applying a soft glam look with a fluffy brush",
    tone: "#D6B6A5",
    width: 1600,
    height: 1067,
  },
  manicure: {
    src: unsplash("photo-1604654894610-df63bc536371"),
    alt: "Close-up of a fresh gel manicure in a soft nude shade",
    tone: "#E2C6BA",
    width: 1600,
    height: 1067,
  },
  facial: {
    src: pexels(4586713),
    alt: "Therapist giving a calming facial treatment with a massage roller",
    tone: "#DCC5B9",
    width: 1600,
    height: 1067,
  },
  spa: {
    src: unsplash("photo-1544161515-4ab6ce6db874"),
    alt: "Relaxing spa room prepared with towels and soft light",
    tone: "#D3BBA8",
    width: 1600,
    height: 1067,
  },
  barber: {
    src: pexels(1813272),
    alt: "Barber shaping a client's haircut at a grooming station",
    tone: "#A88C7C",
    width: 1600,
    height: 1067,
  },
  grooming: {
    src: unsplash("photo-1503951914875-452162b0f3f1"),
    alt: "Men's grooming tools laid out at a barber station",
    tone: "#9E8576",
    width: 1600,
    height: 1067,
  },
  products: {
    src: unsplash("photo-1516975080664-ed2fc6a32937"),
    alt: "Salon shelf lined with professional hair care products",
    tone: "#CFB8A6",
    width: 1600,
    height: 1067,
  },
  stylistA: {
    src: unsplash("photo-1573496359142-b8d87734a5a2", 900),
    alt: "Portrait of a smiling stylist in a black work top",
    tone: "#C2A693",
    width: 900,
    height: 1125,
  },
  stylistB: {
    src: unsplash("photo-1507003211169-0a1dd7228f2d", 900),
    alt: "Portrait of a stylist with a short beard and a calm smile",
    tone: "#B9A08F",
    width: 900,
    height: 1125,
  },
  stylistC: {
    src: unsplash("photo-1531746020798-e6953c6e8e04", 900),
    alt: "Portrait of a bridal artist with dark hair against a warm wall",
    tone: "#C9A28F",
    width: 900,
    height: 1125,
  },
  stylistD: {
    src: unsplash("photo-1534528741775-53994a69daeb", 900),
    alt: "Portrait of a nail and skin specialist in natural light",
    tone: "#CFAF9C",
    width: 900,
    height: 1125,
  },
  stylistE: {
    src: unsplash("photo-1500648767791-00dcc994a43e", 900),
    alt: "Portrait of a men's grooming specialist in a plain shirt",
    tone: "#B49A88",
    width: 900,
    height: 1125,
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

export const ogImageAlt = "VELORA Hair & Beauty – Sit back. Walk out new.";
