import Link from "next/link";
import { MapPin } from "lucide-react";
import { Logo } from "@/components/illustrations/Logo";
import { LiyawelaDivider } from "@/components/illustrations/Patterns";
import { InstagramIcon, FacebookIcon, TikTokIcon, WhatsAppIcon } from "@/components/illustrations/Icons";
import { branches } from "@/data/branches";
import { footerNav } from "@/data/content";
import { siteConfig } from "@/site.config";
import { BackToTop } from "./BackToTop";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-bg px-5 pb-10 pt-20 lg:px-12" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container-site">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <Logo className="text-[17px]" />
            <p className="max-w-xs text-sm leading-relaxed text-muted">{siteConfig.description}</p>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hi VELORA, I'd like to book an appointment.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-fit items-center gap-2.5 rounded-full bg-[#25D366] px-5 text-sm font-bold text-ink transition-transform active:scale-[0.97]"
            >
              <WhatsAppIcon className="size-5" />
              WhatsApp us
            </a>
          </div>
          {branches.map((b) => (
            <div key={b.id} className="flex flex-col gap-3 text-sm">
              <h3 className="text-[12px] font-bold tracking-[0.18em]">{b.name.toUpperCase()}</h3>
              <p className="leading-relaxed text-muted">
                {b.address}
                <br />
                <a href={`tel:${b.phone.replace(/\s/g, "")}`} className="hover:text-fg">
                  {b.phone}
                </a>
              </p>
              <ul className="leading-relaxed text-muted">
                {b.hours.map((h) => (
                  <li key={h.days}>
                    {h.days} · {h.close ? `${h.open}–${h.close}` : h.open}
                  </li>
                ))}
              </ul>
              <a href={b.mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-1.5 font-semibold text-accent-text underline-offset-4 hover:underline">
                <MapPin className="size-4" strokeWidth={1.5} aria-hidden="true" />
                Open in Maps<span className="sr-only"> for the {b.name} branch (opens in a new tab)</span>
              </a>
            </div>
          ))}
        </div>

        <LiyawelaDivider className="my-14" />

        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
              {footerNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-accent-text">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            {[
              { href: siteConfig.socials.instagram, label: "Instagram", Icon: InstagramIcon },
              { href: siteConfig.socials.facebook, label: "Facebook", Icon: FacebookIcon },
              { href: siteConfig.socials.tiktok, label: "TikTok", Icon: TikTokIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.name} on ${label}`}
                className="inline-flex size-11 items-center justify-center rounded-full border border-line hover:bg-surface-2"
              >
                <Icon className="size-5" />
              </a>
            ))}
            <BackToTop />
          </div>
        </div>
        <p className="mt-10 text-[13px] text-muted">
          © {year} {siteConfig.fullName}. Prices in {siteConfig.currency} and subject to consultation.
        </p>
      </div>
    </footer>
  );
}
