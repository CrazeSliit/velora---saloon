import Link from "next/link";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { ReviewsCarousel } from "./Reviews";
import { ArticleCard } from "./ArticleCard";
import { articles } from "@/data/journal";

export function ReviewsJournal() {
  return (
    <section className="section" aria-label="Reviews and beauty journal">
      <div className="container-site">
        <SectionHeading overline="Kind words" lines={["They came in.", "They came back."]} />
        <div className="mt-14">
          <ReviewsCarousel />
        </div>
        <div className="mt-28 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Beauty journal</p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,4vw,3rem)] leading-tight">Notes from the chair.</h2>
          </div>
          <Link href="/journal" className="group inline-flex items-center gap-2 font-bold text-accent-text">
            All articles <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
        <Reveal className="mt-10 grid gap-10 md:grid-cols-3">
          {articles.map((a) => (
            <RevealItem key={a.slug}>
              <ArticleCard article={a} />
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
