import type { Metadata } from "next";
import { ConfirmedDetails } from "@/components/sections/ConfirmedDetails";

export const metadata: Metadata = {
  title: "Booking confirmed",
  robots: { index: false, follow: false },
};

export default async function ConfirmedPage({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const { ref } = await searchParams;
  return (
    <section className="px-5 pb-32 pt-[calc(88px+56px)] lg:px-12 lg:pt-[calc(88px+88px)]">
      <div className="container-site">
        <ConfirmedDetails refParam={ref} />
      </div>
    </section>
  );
}
