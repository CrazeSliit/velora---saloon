import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, Wallet } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { JsonLd } from "@/components/layout/JsonLd";
import { serviceCategories, categoryById, priceList } from "@/data/services";
import { stylists } from "@/data/stylists";
import { branchById } from "@/data/branches";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, formatRs } from "@/lib/utils";
import { siteConfig } from "@/site.config";

export function generateStaticParams() {
  return serviceCategories.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = categoryById(slug);
  if (!cat) return {};
  return pageMetadata({ title: cat.title, description: `${cat.line} ${cat.description.slice(0, 110)}…`, path: `/services/${cat.id}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = categoryById(slug);
  if (!cat) notFound();
  const items = priceList.filter((p) => p.category === cat.id);
  const min = Math.min(...items.map((p) => p.price));
  const max = Math.max(...items.map((p) => p.priceTo ?? p.price));
  const team = stylists.filter((s) => cat.stylistSlugs.includes(s.slug));
  const [headA, headB] = splitTitle(cat.title);

  return (
    <>
      <PageBanner overline={`Services · ${cat.number}`} lines={[headA, headB]} intro={cat.description}>
        <div className="flex flex-wrap gap-3">
          <span className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold">
            <Clock className="size-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
            {cat.durationRange}
          </span>
          <span className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold">
            <Wallet className="size-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
            {formatRs(min)} – {formatRs(max)}
          </span>
          <ButtonLink href={`/book?service=${items[0]?.id ?? ""}`} arrow>
            Book {cat.title.toLowerCase()}
          </ButtonLink>
        </div>
      </PageBanner>

      <section className="px-5 lg:px-12" aria-label="Gallery">
        <Reveal className="container-site grid gap-4 md:grid-cols-4">
          {cat.gallery.map((img, i) => (
            <RevealItem key={img} className={i === 0 ? "md:col-span-2 md:row-span-2" : undefined}>
              <SmartImage
                image={img}
                fill
                sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 100vw"}
                wrapperClassName={i === 0 ? "relative aspect-square rounded-[28px]" : "relative aspect-square rounded-[28px]"}
              />
            </RevealItem>
          ))}
        </Reveal>
      </section>

      <section className="section" aria-label="Prices">
        <div className="container-site grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading overline="Price guide" lines={["Clear prices.", "No surprises."]} intro="Starting prices depend on hair length and density. Your stylist confirms the total before starting." />
          <ul className="border-b border-line">
            {items.map((p) => (
              <li key={p.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-line py-5">
                <span className="font-serif text-xl">{p.name}</span>
                <span className="text-sm text-muted">{p.durationMin} min{p.note ? ` · ${p.note}` : ""}</span>
                <span className="w-full text-right font-bold tabular-nums sm:w-auto">
                  {formatRs(p.price)}
                  {p.priceTo ? ` – ${formatRs(p.priceTo)}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {team.length ? (
        <section className="section bg-surface-2" aria-label="Related stylists">
          <div className="container-site">
            <SectionHeading overline="Your stylists" lines={["Specialists,", "not generalists."]} />
            <Reveal className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((s) => (
                <RevealItem key={s.slug}>
                  <article className="group relative overflow-hidden rounded-[28px] border border-line bg-surface">
                    <SmartImage image={s.image} fill sizes="(min-width: 1024px) 30vw, 100vw" wrapperClassName="relative aspect-[4/5]" className="transition-transform duration-[var(--dur-1200)] group-hover:scale-[1.04]" />
                    <div className="p-6">
                      <p className="eyebrow !text-[11px]">{s.role}</p>
                      <h3 className="mt-2 font-serif text-2xl">
                        <Link href={`/stylists/${s.slug}`} className="after:absolute after:inset-0 after:content-['']">
                          {s.name}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {branchById(s.branch)?.name} · {s.years} years
                      </p>
                    </div>
                  </article>
                </RevealItem>
              ))}
            </Reveal>
          </div>
        </section>
      ) : null}
      <ClosingCta />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: cat.title,
          description: cat.description,
          provider: { "@id": absoluteUrl("/#organization") },
          areaServed: ["Colombo", "Nugegoda", "Kandy"],
          offers: items.map((p) => ({ "@type": "Offer", name: p.name, price: p.price, priceCurrency: siteConfig.currencyCode })),
        }}
      />
    </>
  );
}

function splitTitle(title: string): [string, string] {
  const map: Record<string, [string, string]> = {
    "Cut & styling": ["Cut with care.", "Styled to last."],
    "Colour & treatments": ["Colour that suits.", "Care that lasts."],
    "Bridal & occasion": ["Your day.", "Calm from the first pin."],
    "Nails, skin & spa": ["Small details.", "Slow hours."],
    "Men's grooming": ["Sharp lines.", "Easy mornings."],
  };
  return map[title] ?? [`${title}.`, "By VELORA."];
}
