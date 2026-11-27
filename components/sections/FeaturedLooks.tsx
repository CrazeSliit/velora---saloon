import { SectionHeading } from "@/components/motion/SectionHeading";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { LookCard } from "@/components/ui/LookCard";
import { featuredLooks } from "@/data/content";
import { cn } from "@/lib/utils";

const span: Record<string, string> = {
  hero: "md:col-span-2 md:row-span-2 max-md:row-span-2",
  tall: "md:row-span-2 max-md:row-span-2",
  pano: "md:col-span-4",
  base: "",
};

export function FeaturedLooks() {
  return (
    <section className="section" aria-label="Featured looks">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading overline="Featured looks" lines={["Made in our chairs.", "Worn everywhere."]} />
          <p className="max-w-sm text-muted">Hover a look to see the starting price, or save it to your account for your next visit.</p>
        </div>
        <Reveal className="mt-16 grid grid-flow-dense auto-rows-[220px] grid-cols-1 gap-4 md:grid-cols-4 md:auto-rows-[240px]">
          {featuredLooks.map((look) => (
            <RevealItem key={look.name} className={cn("relative", span[look.size])}>
              <LookCard
                name={look.name}
                price={look.price}
                image={look.image}
                tag={look.category}
                className="h-full"
                sizes={look.size === "pano" ? "(min-width: 1280px) 1280px, 100vw" : look.size === "hero" ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 100vw"}
              />
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
