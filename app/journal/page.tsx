import { PageBanner } from "@/components/layout/PageBanner";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { articles } from "@/data/journal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Beauty journal",
  description: "Hair care for humid weather, bridal prep timelines and colour aftercare from VELORA's stylists.",
  path: "/journal",
});

export default function JournalPage() {
  return (
    <>
      <PageBanner overline="Beauty journal" lines={["Notes from the chair.", "Tips that work here."]} intro="Practical advice from our stylists for Sri Lankan weather, weddings and colour." />
      <section className="px-5 pb-32 lg:px-12" aria-label="Articles">
        <Reveal className="container-site grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <RevealItem key={a.slug}>
              <ArticleCard article={a} priority={i === 0} />
            </RevealItem>
          ))}
        </Reveal>
      </section>
    </>
  );
}
