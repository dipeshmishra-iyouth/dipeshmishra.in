/** Addresses of the guides under /writing; each has a folder in app/[locale]/writing and an entry in content/writing.ts. */
export const ARTICLE_SLUGS = ["what-is-iyouth-store", "iyouth-store-cost", "iyouth-store-questions"] as const;
export type ArticleSlug = (typeof ARTICLE_SLUGS)[number];
