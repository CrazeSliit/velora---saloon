"use client";

import { useEffect, useState } from "react";
import { CalendarPlus, MapPin } from "lucide-react";
import { ConfirmationScene } from "@/components/illustrations/ConfirmationScene";
import { ButtonLink } from "@/components/ui/button";
import { CONFIRMED_KEY, formatDate, type ConfirmedBooking } from "@/lib/booking";
import { priceList } from "@/data/services";
import { stylists } from "@/data/stylists";
import { branches } from "@/data/branches";
import { siteConfig } from "@/site.config";
import { formatRs } from "@/lib/utils";

function icsHref(b: ConfirmedBooking, serviceName: string, branchAddress: string) {
  const start = `${b.date.replace(/-/g, "")}T${b.time.replace(":", "")}00`;
  const [h, m] = b.time.split(":").map(Number);
  const endH = String(h + 1 + Math.floor((m + 30) / 60)).padStart(2, "0");
  const endM = String((m + 30) % 60).padStart(2, "0");
  const end = `${b.date.replace(/-/g, "")}T${endH}${endM}00`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//VELORA//Booking//EN",
    "BEGIN:VEVENT",
    `UID:${b.ref}@${siteConfig.bookingHandle}`,
    `DTSTART;TZID=Asia/Colombo:${start}`,
    `DTEND;TZID=Asia/Colombo:${end}`,
    `SUMMARY:${serviceName} at ${siteConfig.fullName}`,
    `LOCATION:${branchAddress}`,
    `DESCRIPTION:Booking ${b.ref}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
}

export function ConfirmedDetails({ refParam }: { refParam?: string }) {
  const [booking, setBooking] = useState<ConfirmedBooking | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(CONFIRMED_KEY);
      if (raw) setBooking(JSON.parse(raw) as ConfirmedBooking);
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);

  const service = priceList.find((p) => p.id === booking?.serviceId);
  const stylist = stylists.find((s) => s.slug === booking?.stylistSlug);
  const branch = branches.find((b) => b.id === booking?.branchId);

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
      <div className="rounded-[36px] border border-line bg-surface p-6 text-fg md:p-10">
        <ConfirmationScene className="h-auto w-full" />
      </div>
      <div className="flex flex-col gap-6">
        <p className="eyebrow">Booking {booking?.ref ?? refParam ?? "confirmed"}</p>
        <h1 className="display">
          <span className="block">You're booked.</span>
          <span className="block font-light italic text-accent-text">See you soon.</span>
        </h1>
        {loaded && booking ? (
          <>
            <p className="text-lg leading-relaxed text-muted">
              Thanks {booking.name.split(" ")[0]}. We've sent a confirmation to {booking.phone}
              {booking.email ? ` and ${booking.email}` : ""}.
            </p>
            <dl className="grid gap-3 rounded-3xl border border-line bg-surface p-6 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted">Service</dt>
                <dd className="font-semibold">{service?.name}</dd>
              </div>
              <div>
                <dt className="text-muted">Stylist</dt>
                <dd className="font-semibold">{stylist?.name ?? "Any available stylist"}</dd>
              </div>
              <div>
                <dt className="text-muted">When</dt>
                <dd className="font-semibold">
                  {formatDate(booking.date, { weekday: "long", day: "numeric", month: "long" })} · {booking.time}
                </dd>
              </div>
              <div>
                <dt className="text-muted">Where</dt>
                <dd className="font-semibold">{branch?.address}</dd>
              </div>
              <div>
                <dt className="text-muted">From</dt>
                <dd className="font-semibold">{formatRs(booking.total)}</dd>
              </div>
              {booking.deposit ? (
                <div>
                  <dt className="text-muted">Deposit</dt>
                  <dd className="font-semibold">{formatRs(booking.deposit)} (deducted from your bill)</dd>
                </div>
              ) : null}
            </dl>
            <div className="flex flex-wrap gap-3">
              <a
                href={icsHref(booking, service?.name ?? "Appointment", branch?.address ?? "")}
                download={`velora-${booking.ref}.ics`}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-bold text-accent-fg active:scale-[0.97]"
              >
                <CalendarPlus className="size-4" strokeWidth={1.75} aria-hidden="true" />
                Add to calendar
              </a>
              {branch ? (
                <a href={branch.mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border-[1.5px] border-fg px-6 text-sm font-bold">
                  <MapPin className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  Directions
                </a>
              ) : null}
            </div>
          </>
        ) : loaded ? (
          <p className="text-lg leading-relaxed text-muted">Your booking is confirmed. Check your SMS for the details, or view it in your account.</p>
        ) : null}
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/account" variant="outline">
            View in my account
          </ButtonLink>
          <ButtonLink href="/" variant="ghost">
            Back home
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
