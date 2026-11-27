import { notFound } from "next/navigation";
import Link from "next/link";
import { PageBanner } from "@/components/layout/PageBanner";
import { SmartImage } from "@/components/ui/SmartImage";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/layout/JsonLd";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { articles, articleBySlug } from "@/data/journal";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";
import { formatDate } from "@/lib/booking";
import { siteConfig } from "@/site.config";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articleBySlug(slug);
  if (!a) return {};
  return pageMetadata({ title: a.title, description: a.excerpt, path: `/journal/${a.slug}`, image: images[a.image].src });
}

function splitHeadline(title: string): [string, string] {
  const words = title.replace(/[:.]/g, "").split(" ");
  const mid = Math.ceil(words.length / 2);
  return [`${words.slice(0, mid).join(" ")}.`, `${words.slice(mid).join(" ")}.`];
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articleBySlug(slug);
  if (!a) notFound();
  const more = articles.filter((x) => x.slug !== a.slug);

  return (
    <>
      <PageBanner overline={`${a.tag} · ${a.readMin} min read`} lines={splitHeadline(a.title)} intro={a.excerpt}>
        <p className="text-sm text-muted">
          By {a.author} · {formatDate(a.date, { day: "numeric", month: "long", year: "numeric" })}
        </p>
      </PageBanner>
      <article className="px-5 pb-24 lg:px-12">
        <div className="container-site">
          <SmartImage image={a.image} fill priority sizes="(min-width: 1280px) 1280px, 100vw" wrapperClassName="relative aspect-[16/8] rounded-[32px]" />
          <div className="mx-auto mt-16 flex max-w-2xl flex-col gap-8 text-[18px] leading-[1.8]">
            {a.body.map((block, i) => (
              <div key={i} className="flex flex-col gap-3">
                {block.heading ? <h2 className="font-serif text-3xl leading-tight">{block.heading}</h2> : null}
                <p className={i === 0 ? "text-xl text-fg" : "text-muted"}>{block.text}</p>
              </div>
            ))}
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-8">
              <ButtonLink href="/book" arrow>
                Book a consultation
              </ButtonLink>
              <Link href="/journal" className="font-semibold text-accent-text">
                ← All articles
              </Link>
            </div>
          </div>
        </div>
      </article>
      <section className="section bg-surface-2" aria-label="More articles">
        <div className="container-site">
          <h2 className="font-serif text-4xl">Keep reading.</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {more.map((m) => (
              <ArticleCard key={m.slug} article={m} />
            ))}
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.excerpt,
          datePublished: a.date,
          author: { "@type": "Person", name: a.author },
          image: images[a.image].src,
          publisher: { "@type": "Organization", name: siteConfig.fullName, logo: { "@type": "ImageObject", url: absoluteUrl("/brand/logo.svg") } },
          mainEntityOfPage: absoluteUrl(`/journal/${a.slug}`),
        }}
      />
    </>
  );
}
