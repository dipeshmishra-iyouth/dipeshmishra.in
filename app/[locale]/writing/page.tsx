import Link from "next/link";
import { publishedLabel } from "@/components/article";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { ArrowChip, Container } from "@/components/ui";
import { PUBLISHED, writingContent } from "@/content/writing";
import { pageMetadata } from "@/lib/metadata";
import { pageGraph } from "@/lib/seo";
import { getLocale } from "../dictionaries";

export async function generateMetadata() {
  const locale = await getLocale();
  const { title, description } = writingContent[locale].meta;
  return pageMetadata(locale, "writing", title, description);
}

export default async function WritingPage() {
  const locale = await getLocale();
  const copy = writingContent[locale];
  return (
    <>
      <JsonLd data={pageGraph(locale, "writing", copy.meta)} />
      <PageHero kicker={copy.hero.kicker} title={copy.hero.title} note={<p>{copy.hero.note}</p>} />
      <Container className="py-16 md:py-24">
        <ul data-stagger className="max-w-3xl divide-y divide-line border-y border-line">
          {copy.articles.map((article) => (
            <li key={article.slug}>
              <Link href={`/${locale}/writing/${article.slug}`} className="group flex items-start justify-between gap-6 py-8">
                <span className="min-w-0 space-y-2">
                  <span className="block text-sm text-ink-700">
                    <time dateTime={PUBLISHED}>{publishedLabel(locale)}</time>
                  </span>
                  <span className="block font-serif text-display-m text-ink-900 underline-offset-4 group-hover:underline [overflow-wrap:break-word]">
                    {article.title}
                  </span>
                  <span className="block text-lg">{article.description}</span>
                </span>
                <ArrowChip className="mt-8" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
