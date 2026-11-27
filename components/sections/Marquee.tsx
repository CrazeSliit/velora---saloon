import { Monogram } from "@/components/illustrations/Logo";
import { marqueePerks, marqueeServices } from "@/data/content";
import { cn } from "@/lib/utils";

function Row({ items, reverse, muted }: { items: string[]; reverse?: boolean; muted?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="group mask-fade-x overflow-hidden">
      <ul
        className={cn(
          "flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none",
          reverse && "[animation-direction:reverse]",
        )}
      >
        {doubled.map((item, i) => (
          <li
            key={`${item}-${i}`}
            aria-hidden={i >= items.length ? true : undefined}
            className={cn(
              "flex items-center gap-7 whitespace-nowrap pr-7 font-serif text-[clamp(1.8rem,4vw,3rem)] leading-tight",
              muted && "italic text-muted",
            )}
          >
            {item}
            <Monogram className="size-4 text-accent-text" accent="transparent" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 9. Double marquee: 40s linear loop, opposite directions, pauses on hover, faded edges. */
export function Marquee() {
  return (
    <section aria-label="Services and perks" className="flex flex-col gap-4 border-y border-line py-10">
      <Row items={marqueeServices} />
      <Row items={marqueePerks} reverse muted />
    </section>
  );
}
