import { priceList, bookableServiceIds, type PriceItem } from "@/data/services";
import { stylists } from "@/data/stylists";
import { branches } from "@/data/branches";

export type Period = "morning" | "afternoon" | "evening";

export const periods: { id: Period; label: string; range: string }[] = [
  { id: "morning", label: "Morning", range: "9:00 – 12:00" },
  { id: "afternoon", label: "Afternoon", range: "12:00 – 16:00" },
  { id: "evening", label: "Evening", range: "16:00 – 20:00" },
];

export const bookableServices: PriceItem[] = bookableServiceIds
  .map((id) => priceList.find((p) => p.id === id))
  .filter((p): p is PriceItem => Boolean(p));

export type BookingDraft = {
  serviceId: string;
  stylistSlug: string; // "any" allowed
  branchId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
};

export type ConfirmedBooking = BookingDraft & {
  ref: string;
  name: string;
  phone: string;
  email?: string;
  notes?: string;
  total: number;
  deposit: number;
};

export const DRAFT_KEY = "velora-booking-draft";
export const CONFIRMED_KEY = "velora-booking-confirmed";

export function toISODate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function fromISODate(s: string) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function formatDate(s: string, opts: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short" }) {
  return fromISODate(s).toLocaleDateString("en-GB", opts);
}

/** Next `count` days starting tomorrow. */
export function upcomingDays(count = 21, from = new Date()) {
  const out: string[] = [];
  for (let i = 1; i <= count; i++) {
    const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);
    out.push(toISODate(d));
  }
  return out;
}

function hash(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const allTimes: Record<Period, string[]> = {
  morning: ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"],
  afternoon: ["12:00", "12:30", "13:15", "14:00", "14:30", "15:15"],
  evening: ["16:00", "16:30", "17:15", "17:45", "18:30", "19:00"],
};

/**
 * Mock availability. Deterministic per (date, branch, stylist) so the UI is stable;
 * replace with your booking API.
 */
export function getSlots({ date, branchId, stylistSlug, period }: { date: string; branchId: string; stylistSlug: string; period?: Period }) {
  const times = period ? allTimes[period] : [...allTimes.morning, ...allTimes.afternoon, ...allTimes.evening];
  const day = fromISODate(date).getDay();
  const stylist = stylists.find((s) => s.slug === stylistSlug);
  const branch = branches.find((b) => b.id === branchId);
  const kandyMonday = branch?.id === "kandy" && day === 1;
  const offDay = stylist ? !stylist.workingDays.includes(day) : false;
  return times.map((t) => {
    const h = hash(`${date}|${branchId}|${stylistSlug}|${t}`);
    const available = !kandyMonday && !offDay && h % 5 !== 0 && h % 7 !== 0;
    return { time: t, available };
  });
}

export function depositFor(item?: PriceItem) {
  if (!item) return 0;
  return ["colour-treatments", "bridal-occasion"].includes(item.category) ? 2000 : 0;
}
