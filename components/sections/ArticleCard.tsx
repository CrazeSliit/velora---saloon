import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";
import type { Article } from "@/data/journal";

export function ArticleCard({ article, priority }: { article: Article; priority?: boolean }) {
  return (
    <article className="group relative flex flex-col gap-4">
      <div className="overflow-hidden rounded-[28px] transition-transform duration-[var(--dur-400)] ease-[var(--ease-standard)] group-hover:-translate-y-1">
        <SmartImage
          image={article.image}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          wrapperClassName="relative aspect-[4/3]"
          className="transition-transform duration-[var(--dur-1200)] ease-[var(--ease-standard)] group-hover:scale-[1.04]"
        />
      </div>
      <p className="eyebrow !text-[11px]">
        {article.tag} · {article.readMin} min read
      </p>
      <h3 className="font-serif text-2xl leading-snug">
        <Link href={`/journal/${article.slug}`} className="after:absolute after:inset-0 after:content-['']">
          {article.title}
        </Link>
      </h3>
      <p className="leading-relaxed text-muted">{article.excerpt}</p>
    </article>
  );
}
