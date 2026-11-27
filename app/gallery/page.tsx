import { PageBanner } from "@/components/layout/PageBanner";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gallery",
  description: "Balayage, bridal, nails, spa and men's grooming looks from VELORA salons in Colombo, Nugegoda and Kandy.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageBanner overline="Gallery" lines={["Recent work.", "Real chairs."]} intro="A look at what leaves our salons each week. Tap any photo to see it larger." />
      <section className="px-5 pb-32 lg:px-12" aria-label="Photo gallery">
        <div className="container-site">
          <GalleryGrid />
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
