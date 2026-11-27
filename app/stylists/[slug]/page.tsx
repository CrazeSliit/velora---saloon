import { notFound } from "next/navigation";
import { Star } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { HangingCard } from "@/components/sections/HangingCard";
import { StylistFront, StylistBack } from "@/components/sections/Stylists";
import { JsonLd } from "@/components/layout/JsonLd";
import { stylists, stylistBySlug } from "@/data/stylists";
import { branchById } from "@/data/branches";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";
import { getSlots, upcomingDays, formatDate, fromISODate } from "@/lib/booking";

export const revalidate = 86400;

export function generateStaticParams() {
  return stylists.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = stylistBySlug(slug);
  if (!s) return {};
  return pageMetadata({ title: `${s.name}, ${s.role}`, description: `${s.bio.slice(0, 140)}…`, path: `/stylists/${s.slug}` });
}

const weekday = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default async function StylistPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = stylistBySlug(slug);
  if (!s) notFound();
  const branch = branchById(s.branch);
  const days = upcomingDays(10).filter((d) => s.workingDays.includes(fromISODate(d).getDay())).slice(0, 4);

  return (
    <>
      <PageBanner overline={`${s.role} · ${s.id}`} lines={[`${s.firstName}.`, `${s.role}.`]} intro={s.bio}>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href={`/book?stylist=${s.slug}&branch=${s.branch}`} arrow>
            Book with {s.firstName}
          </ButtonLink>
          <span className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold">
            <Star className="size-4 fill-gold text-gold" aria-hidden="true" /> {s.rating.toFixed(1)} · {s.years} years · {branch?.name}
          </span>
        </div>
      </PageBanner>

      <section className="px-5 pb-24 lg:px-12" aria-label="Profile">
        <div className="container-site grid items-start gap-16 lg:grid-cols-[360px_1fr]">
          <div className="flex justify-center">
            <HangingCard label={`${s.name}'s ID card`} strapHeight={90} front={<StylistFront s={s} />} back={<StylistBack s={s} />} />
          </div>
          <div className="flex flex-col gap-14">
            <div>
              <h2 className="eyebrow">Portfolio</h2>
              <Reveal className="mt-6 grid grid-cols-2 gap-4">
                {s.portfolio.map((img, i) => (
                  <RevealItem key={img} className={i === 0 ? "col-span-2" : undefined}>
                    <SmartImage image={img} fill sizes="(min-width: 1024px) 40vw, 100vw" wrapperClassName={i === 0 ? "relative aspect-[16/9] rounded-[24px]" : "relative aspect-square rounded-[24px]"} />
                  </RevealItem>
                ))}
              </Reveal>
            </div>
            <div>
              <h2 className="eyebrow">Availability this week</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {days.map((d) => {
                  const free = getSlots({ date: d, branchId: s.branch, stylistSlug: s.slug }).filter((x) => x.available).slice(0, 4);
                  return (
                    <li key={d} className="rounded-3xl border border-line bg-surface p-5">
                      <p className="font-serif text-xl">{formatDate(d, { weekday: "long", day: "numeric", month: "short" })}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {free.length ? (
                          free.map((x) => (
                            <a
                              key={x.time}
                              href={`/book?stylist=${s.slug}&branch=${s.branch}&date=${d}&time=${x.time}&step=1`}
                              className="inline-flex h-10 items-center rounded-full border border-line px-4 text-sm font-semibold hover:border-fg hover:bg-ink hover:text-cream"
                            >
                              {x.time}
                            </a>
                          ))
                        ) : (
                          <span className="text-sm text-muted">Fully booked</span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-sm text-muted">Works {s.workingDays.map((d) => weekday[d]).join(", ")} at {branch?.name}.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface-2" aria-label={`Book with ${s.firstName}`}>
        <div className="container-site flex flex-col items-start gap-8">
          <SectionHeading overline="Signature looks" lines={[s.signatureLooks.slice(0, 2).join(". ") + ".", `${s.signatureLooks[2]}.`]} />
          <ButtonLink href={`/book?stylist=${s.slug}&branch=${s.branch}`} size="lg" arrow>
            Book with {s.firstName}
          </ButtonLink>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: s.name,
          jobTitle: s.role,
          worksFor: { "@id": absoluteUrl(`/contact#${s.branch}`) },
          url: absoluteUrl(`/stylists/${s.slug}`),
        }}
      />
    </>
  );
}
