import Link from "next/link";
import { Star } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { stylists } from "@/data/stylists";
import { branchById } from "@/data/branches";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Stylists",
  description: "Meet VELORA's certified stylists, colourists, bridal artists, nail and skin specialists and barbers in Colombo, Nugegoda and Kandy.",
  path: "/stylists",
});

export default function StylistsPage() {
  return (
    <>
      <PageBanner overline="Stylists" lines={["The hands", "behind the look."]} intro="Every stylist is certified, trained in-house and focused on what they do best. Choose one, or let us match you." />
      <section className="px-5 pb-32 lg:px-12" aria-label="All stylists">
        <Reveal as="ul" className="container-site grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {stylists.map((s) => (
            <RevealItem as="li" key={s.slug}>
              <article className="group relative flex flex-col overflow-hidden rounded-[28px] border border-line bg-surface transition-transform duration-[var(--dur-400)] hover:-translate-y-1">
                <SmartImage
                  image={s.image}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                  wrapperClassName="relative aspect-[4/5]"
                  className="transition-transform duration-[var(--dur-1200)] ease-[var(--ease-standard)] group-hover:scale-[1.04]"
                />
                <div className="flex flex-col gap-2 p-6">
                  <div className="flex items-center justify-between">
                    <p className="eyebrow !text-[11px]">{s.role}</p>
                    <span className="text-[11px] font-bold tracking-[0.14em] text-muted">{s.id}</span>
                  </div>
                  <h2 className="font-serif text-[28px] leading-tight">
                    <Link href={`/stylists/${s.slug}`} className="after:absolute after:inset-0 after:content-['']">
                      {s.name}
                    </Link>
                  </h2>
                  <p className="text-sm text-muted">{s.specialities.join(" · ")}</p>
                  <p className="mt-3 flex items-center gap-4 border-t border-line pt-4 text-sm font-bold">
                    <span>{s.years} yrs</span>
                    <span className="inline-flex items-center gap-1">
                      <Star className="size-3.5 fill-gold text-gold" aria-hidden="true" />
                      {s.rating.toFixed(1)}
                    </span>
                    <span className="text-muted">{branchById(s.branch)?.name}</span>
                  </p>
                </div>
              </article>
            </RevealItem>
          ))}
        </Reveal>
      </section>
      <ClosingCta />
    </>
  );
}
