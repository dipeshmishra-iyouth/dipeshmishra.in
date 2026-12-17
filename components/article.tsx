import Link from "next/link";
import { getLocale } from "@/app/[locale]/dictionaries";
import { PUBLISHED, writingContent, type ArticleSection } from "@/content/writing";
import type { ArticleSlug } from "@/lib/articles";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { HREFLANG, OG_IMAGE, PERSON_ID, SITE_URL, pageGraph } from "@/lib/seo";
import { JsonLd } from "./json-ld";
import { PageHero } from "./page-hero";
import { ButtonLink, Container, MoreLink } from "./ui";

const BROCHURE_PDF = "/media/brochure/iyouth-store-brochure.pdf";

const find = (locale: Locale, slug: ArticleSlug) => {
  const article = writingContent[locale].articles.find((a) => a.slug === slug);
  if (!article) throw new Error(`No article for ${slug}`);
  return article;
};

/** The date as readers see it, e.g. 17 December 2026. */
export function publishedLabel(locale: Locale) {
  return new Intl.DateTimeFormat(HREFLANG[locale], { dateStyle: "long", timeZone: "Asia/Kolkata" }).format(new Date(PUBLISHED));
}

export async function articleMetadata(slug: ArticleSlug) {
  const locale = await getLocale();
  const { title, description } = find(locale, slug);
  return pageMetadata(locale, `writing/${slug}`, title, description);
}

function Section({ section }: { section: ArticleSection }) {
  const List = section.ordered ? "ol" : "ul";
  return (
    <section className="space-y-4">
      <h2 className="font-serif text-display-m text-ink-900 [overflow-wrap:break-word]">{section.heading}</h2>
      {section.table && (
        <div className="overflow-x-auto rounded-[var(--radius-card)] border border-line">
          <table className="w-full min-w-[34rem] border-collapse bg-white text-left">
            <caption className="sr-only">{section.heading}</caption>
            <thead className="bg-navy-700 text-white">
              <tr>
                {section.table.head.map((h, i) => (
                  <th key={i} scope="col" className="p-4 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map(([label, ...cells]) => (
                <tr key={label} className="border-b border-line">
                  <th scope="row" className="p-4 font-semibold text-ink-900">
                    {label}
                  </th>
                  {cells.map((cell, i) => (
                    <td key={i} className="p-4">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {section.body?.map((p) => (
        <p key={p} className="text-lg">
          {p}
        </p>
      ))}
      {section.list && (
        <List className={`space-y-2 pl-6 text-lg ${section.ordered ? "list-decimal" : "list-disc"} marker:text-cobalt-700`}>
          {section.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </List>
      )}
    </section>
  );
}

/** One guide: title, lead, sections, then its date, its source and the way on. */
export async function ArticlePage({ slug }: { slug: ArticleSlug }) {
  const locale = await getLocale();
  const copy = writingContent[locale];
  const article = find(locale, slug);
  const path = `writing/${slug}`;
  const url = `${SITE_URL}/${locale}/${path}`;
  const node = {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.description,
    datePublished: PUBLISHED,
    inLanguage: HREFLANG[locale],
    image: `${SITE_URL}${OG_IMAGE.url}`,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    publisher: { "@id": PERSON_ID },
  };
  return (
    <>
      <JsonLd data={pageGraph(locale, path, article, "WebPage", [node])} />
      <PageHero kicker={copy.hero.kicker} title={article.title} note={<p>{article.lead}</p>} />
      <Container className="py-16 md:py-24">
        <article className="max-w-3xl space-y-12">
          {article.sections.map((section) => (
            <Section key={section.heading} section={section} />
          ))}
          <p className="border-t border-line pt-6 text-sm text-ink-700">
            {copy.labels.published}: <time dateTime={PUBLISHED}>{publishedLabel(locale)}</time>
            {" · "}
            {copy.labels.source}:{" "}
            <a href={BROCHURE_PDF} className="font-semibold text-cobalt-700 underline underline-offset-4">
              {copy.labels.sourceName}
            </a>
          </p>
        </article>

        <nav aria-labelledby="more-h" className="mt-16 max-w-3xl rounded-[var(--radius-card)] bg-ice-50 p-8">
          <h2 id="more-h" className="font-serif text-display-m text-ink-900">
            {copy.labels.more}
          </h2>
          <ul className="mt-2">
            {copy.articles
              .filter((a) => a.slug !== slug)
              .map((a) => (
                <li key={a.slug}>
                  <MoreLink href={`/${locale}/writing/${a.slug}`}>{a.title}</MoreLink>
                </li>
              ))}
            <li>
              <Link href={`/${locale}/writing`} className="inline-flex min-h-11 items-center font-semibold text-ink-900 underline-offset-4 hover:underline">
                {copy.labels.all}
              </Link>
            </li>
          </ul>
          <div className="mt-4">
            <ButtonLink href={`/${locale}/iyouth-store`}>{copy.labels.store}</ButtonLink>
          </div>
        </nav>
      </Container>
    </>
  );
}
