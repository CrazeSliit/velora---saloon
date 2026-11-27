import type { ImageKey } from "./images";

export type Article = {
  slug: string;
  title: string;
  tag: "Hair care" | "Bridal" | "Colour";
  excerpt: string;
  readMin: number;
  date: string;
  author: string;
  image: ImageKey;
  body: { heading?: string; text: string }[];
};

export const articles: Article[] = [
  {
    slug: "humidity-proof-hair",
    title: "Humidity-proof hair: a Colombo survival guide",
    tag: "Hair care",
    excerpt: "Frizz isn't a flaw, it's moisture looking for somewhere to go. Here's how to keep it calm from Galle Face to Kandy.",
    readMin: 4,
    date: "2026-10-04",
    author: "Kasun Fernando",
    image: "blowDry",
    body: [
      { text: "Sri Lankan humidity sits above 75% for most of the year, so hair that looks sleek in an air-conditioned room can puff up the moment you step outside. The fix is less about fighting moisture and more about sealing the hair before the air gets to it." },
      { heading: "Start in the shower", text: "Use a sulphate-free shampoo and a conditioner with a little weight. Rinse with cool water to help the cuticle lie flat, then squeeze, don't rub, with a microfibre towel." },
      { heading: "Seal while damp", text: "A pea-sized leave-in cream and two drops of a light oil through the lengths will do more than any spray at the end. Comb through with a wide-tooth comb while the hair is still wet." },
      { heading: "Book a smoothing treatment", text: "If frizz takes over your mornings, a keratin or smoothing treatment can cut styling time in half for three to five months. Ask for a consultation and we'll check whether your hair is a good fit." },
    ],
  },
  {
    slug: "bridal-prep-timeline",
    title: "Your bridal prep timeline, from six months out",
    tag: "Bridal",
    excerpt: "When to trial, when to colour, and why your final trim happens ten days before, not the day before.",
    readMin: 6,
    date: "2026-09-18",
    author: "Ishara Wijesinghe",
    image: "bridal",
    body: [
      { text: "A calm wedding morning is planned months in advance. Here's the timeline we follow with our brides at all three branches." },
      { heading: "Six months out", text: "Book your bridal artist and start a monthly hair spa or bond-repair treatment. If you're changing colour, now is the time to start, so we have room to adjust." },
      { heading: "Six weeks out", text: "Your trial. Bring photos of your saree or osariya, your jewellery and any flowers. We'll test the full look and time it." },
      { heading: "Ten days out", text: "Final trim and gloss. Hair settles in a week, so the ends look natural rather than freshly cut on the day." },
      { heading: "The day before", text: "Wash your hair in the evening, skip heavy products, sleep on a silk pillowcase, and get some rest. We'll handle the rest." },
    ],
  },
  {
    slug: "balayage-aftercare",
    title: "Keep balayage bright: aftercare that works",
    tag: "Colour",
    excerpt: "Three habits that keep warm tones warm and blondes from turning brassy between appointments.",
    readMin: 3,
    date: "2026-08-27",
    author: "Nadeesha Perera",
    image: "balayage",
    body: [
      { text: "Balayage is meant to grow out softly, but the tone still needs looking after. These are the three habits I ask every colour client to keep." },
      { heading: "Wait 72 hours", text: "Give the cuticle three days to close before the first wash. Then wash two or three times a week, not every day." },
      { heading: "Tone once a week", text: "A purple or blue shampoo once a week keeps brassiness away. Leave it on for two minutes, no longer." },
      { heading: "Book a gloss at eight weeks", text: "A gloss refreshes the tone and shine without lifting the colour again. It takes 45 minutes and makes balayage look new." },
    ],
  },
];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);
