import type { Metadata } from "next";
import { AdminCalendar } from "@/components/sections/AdminCalendar";
import { formatDate, toISODate } from "@/lib/booking";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin · Appointments",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  const today = toISODate(new Date());
  return (
    <section className="px-5 pb-24 pt-[calc(88px+40px)] lg:px-12">
      <div className="container-site flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Admin · Colombo 07</p>
            <h1 className="mt-3 font-serif text-4xl md:text-5xl">{formatDate(today, { weekday: "long", day: "numeric", month: "long" })}.</h1>
          </div>
          <p className="max-w-sm text-sm text-muted">Demo data. Connect your booking API in data/account.ts to manage real appointments.</p>
        </div>
        <AdminCalendar />
      </div>
    </section>
  );
}
