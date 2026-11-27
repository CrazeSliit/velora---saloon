import Link from "next/link";
import { PageBanner } from "@/components/layout/PageBanner";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { iconMap } from "@/components/illustrations/Icons";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { serviceCategories, priceList } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import { formatRs } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Services",
  description: "Cuts, colour, balayage, keratin, Kandyan bridal dressing, gel nails, facials and men's grooming across Colombo 07, Nugegoda and Kandy.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        overline="Services"
        lines={["Five specialities.", "One calm salon."]}
        intro="Each team is trained in-house and works to the same standard at every branch. Prices start from the amounts below and are confirmed at your consultation."
      />
      <section className="px-5 pb-32 lg:px-12">
        <Reveal as="ul" className="container-site grid gap-8 md:grid-cols-2">
          {serviceCategories.map((c, i) => {
            const Icon = iconMap[c.icon];
            const from = Math.min(...priceList.filter((p) => p.category === c.id).map((p) => p.price));
            return (
              <RevealItem as="li" key={c.id} className={i === 0 ? "md:col-span-2" : undefined}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[32px] border border-line bg-surface transition-transform duration-[var(--dur-400)] hover:-translate-y-1">
                  <SmartImage
                    image={c.image}
                    fill
                    sizes={i === 0 ? "(min-width: 768px) 90vw, 100vw" : "(min-width: 768px) 45vw, 100vw"}
                    wrapperClassName={i === 0 ? "relative aspect-[16/7]" : "relative aspect-[4/3]"}
                    className="transition-transform duration-[var(--dur-1200)] ease-[var(--ease-standard)] group-hover:scale-[1.04]"
                  />
                  <div className="flex flex-1 flex-col gap-4 p-8">
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-4xl font-light text-gold">{c.number}</span>
                      <Icon className="size-7 text-accent-text" />
                    </div>
                    <h2 className="font-serif text-3xl">
                      <Link href={`/services/${c.id}`} className="after:absolute after:inset-0 after:content-['']">
                        {c.title}
                      </Link>
                    </h2>
                    <p className="leading-relaxed text-muted">{c.line}</p>
                    <p className="mt-auto flex items-center justify-between border-t border-line pt-4 text-sm font-bold">
                      <span>
                        from {formatRs(from)} · {c.durationRange}
                      </span>
                      <span aria-hidden="true" className="text-accent-text transition-transform group-hover:translate-x-1">
                        Explore →
                      </span>
                    </p>
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </Reveal>
      </section>
      <ClosingCta />
    </>
  );
}
