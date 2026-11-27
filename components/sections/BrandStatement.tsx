import { SectionHeading } from "@/components/motion/SectionHeading";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { iconMap } from "@/components/illustrations/Icons";
import { brandTiles } from "@/data/content";

export function BrandStatement() {
  return (
    <section className="section bg-surface-2" aria-label="Why VELORA">
      <div className="container-site">
        <SectionHeading
          overline="A little different. By design."
          lines={["Good hair gets noticed.", "Great care brings you back."]}
          intro="We keep things simple: spotless stations, prices you can see before you sit down, and products chosen for how they treat your hair and skin."
        />
        <Reveal as="ul" className="mt-16 grid gap-5 md:grid-cols-3">
          {brandTiles.map((t) => {
            const Icon = iconMap[t.icon];
            return (
              <RevealItem
                as="li"
                key={t.title}
                className="group flex flex-col gap-4 rounded-[28px] border border-line bg-surface p-8 transition-transform duration-[var(--dur-400)] ease-[var(--ease-standard)] hover:-translate-y-1"
              >
                <Icon className="size-10 text-accent-text transition-transform duration-[var(--dur-400)] group-hover:-translate-y-1" />
                <h3 className="font-serif text-[26px] leading-tight">
                  <span className="text-roll">
                    <span>{t.title}</span>
                    <span aria-hidden="true">{t.title}</span>
                  </span>
                </h3>
                <p className="leading-relaxed text-muted">{t.body}</p>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
