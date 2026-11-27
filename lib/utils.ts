import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { siteConfig } from "@/site.config";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formats a number as Sri Lankan rupees: 4500 -> "Rs. 4,500" */
export function formatRs(value: number) {
  return `${siteConfig.currency} ${value.toLocaleString("en-US")}`;
}

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function bookingReference(seed = Date.now()) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let n = seed;
  let out = "";
  for (let i = 0; i < 5; i++) {
    out += chars[n % chars.length];
    n = Math.floor(n / chars.length) + i * 7;
  }
  return `${siteConfig.ids.bookingPrefix}-${out}`;
}
