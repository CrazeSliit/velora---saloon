import { PageBanner } from "@/components/layout/PageBanner";
import { PriceExplorer } from "@/components/sections/PriceExplorer";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Prices",
  description: "Clear salon prices in rupees for cuts, colour, keratin, bridal, nails, facials and men's grooming. Filter by category and branch.",
  path: "/prices",
});

export default function PricesPage() {
  return (
    <>
      <PageBanner
        overline="Prices"
        lines={["Clear prices.", "Before you sit down."]}
        intro="Every price is a starting point for short to medium hair. Longer or thicker hair may cost a little more, and your stylist will confirm the total before starting."
      />
      <section className="px-5 pb-32 lg:px-12" aria-label="Price list">
        <div className="container-site">
          <PriceExplorer />
        </div>
      </section>
    </>
  );
}
