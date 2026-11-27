import { Suspense } from "react";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { BookingFlow } from "@/components/sections/BookingFlow";
import { Skeleton } from "@/components/ui/Skeleton";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book an appointment",
  description: "Book hair, colour, bridal, nails, spa or men's grooming online in four quick steps at VELORA Colombo 07, Nugegoda or Kandy.",
  path: "/book",
});

export default function BookPage() {
  return (
    <section className="px-5 pb-32 pt-[calc(88px+56px)] lg:px-12 lg:pt-[calc(88px+88px)]">
      <div className="container-site">
        <SectionHeading as="h1" overline="Book online" lines={["Four steps.", "Then relax."]} />
        <div className="mt-14">
          <Suspense
            fallback={
              <div className="grid gap-10 lg:grid-cols-[1fr_360px]" role="status" aria-label="Loading booking">
                <Skeleton className="h-[520px]" />
                <Skeleton className="h-[360px]" />
              </div>
            }
          >
            <BookingFlow />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
