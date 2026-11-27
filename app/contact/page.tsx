import { Car, Clock, MapPin, Phone } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";
import { WhatsAppIcon } from "@/components/illustrations/Icons";
import { branches } from "@/data/branches";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/site.config";

export const metadata = pageMetadata({
  title: "Contact & branches",
  description: "Find VELORA in Colombo 07, Nugegoda and Kandy. Opening hours, phone numbers, directions and WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageBanner overline="Contact" lines={["Three branches.", "One warm welcome."]} intro="Walk in, call, or message us on WhatsApp. We reply to messages between 9:00 and 20:00, every day.">
        <a
          href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hi VELORA, I have a question.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#25D366] px-6 text-sm font-bold text-ink transition-transform active:scale-[0.97]"
        >
          <WhatsAppIcon className="size-5" />
          Chat on WhatsApp
        </a>
      </PageBanner>

      <section className="px-5 pb-24 lg:px-12" aria-label="Branches">
        <Reveal as="ul" className="container-site grid gap-5 lg:grid-cols-3">
          {branches.map((b) => (
            <RevealItem as="li" key={b.id}>
              <article id={b.id} className="flex h-full scroll-mt-28 flex-col gap-5 rounded-[28px] border border-line bg-surface p-7">
                <h2 className="font-serif text-3xl">{b.name}</h2>
                <ul className="flex flex-col gap-3 text-sm">
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
                    {b.address}
                  </li>
                  <li className="flex gap-3">
                    <Phone className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
                    <a href={`tel:${b.phone.replace(/\s/g, "")}`} className="hover:text-accent-text">
                      {b.phone}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Clock className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
                    <span>
                      {b.hours.map((h) => (
                        <span key={h.days} className="block">
                          {h.days}: {h.close ? `${h.open} – ${h.close}` : h.open}
                        </span>
                      ))}
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Car className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
                    {b.parking}
                  </li>
                </ul>
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  <a href={b.mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center rounded-full border-[1.5px] border-fg px-5 text-sm font-bold">
                    Open in Maps<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <a href={`/book?branch=${b.id}`} className="inline-flex h-11 items-center rounded-full bg-accent px-5 text-sm font-bold text-accent-fg">
                    Book here
                  </a>
                </div>
              </article>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      <section className="section bg-surface-2" aria-label="Contact form">
        <div className="container-site grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading overline="Write to us" lines={["Questions welcome.", "Answers quickly."]} intro={`Prefer email? ${siteConfig.email}`} />
          <ContactForm />
        </div>
      </section>
    </>
  );
}
