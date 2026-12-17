import en from "@/messages/en.json";
import { aboutContent } from "@/content/about";
import { contactContent } from "@/content/contact";
import { journeyContent } from "@/content/journey";
import { mediaContent } from "@/content/media";
import { servicesContent } from "@/content/services";
import { storeContent } from "@/content/store";
import { venturesContent } from "@/content/ventures";
import { writingContent } from "@/content/writing";
import { facts } from "@/lib/facts";
import { SITE_URL } from "@/lib/seo";

// Same order as the sitemap. Titles and summaries are each page's own search description, so this file cannot drift from the site.
const PAGES = [
  ["about", aboutContent],
  ["ventures", venturesContent],
  ["iyouth-store", storeContent],
  ["services", servicesContent],
  ["journey", journeyContent],
  ["media", mediaContent],
  ["contact", contactContent],
] as const;

/** Plain-text guide to the site for AI assistants, in the llmstxt.org layout: a title, a summary, then linked pages. */
export function GET() {
  const lines = [
    `# ${en.meta.siteName}`,
    "",
    `> ${en.meta.description}`,
    "",
    "## Pages",
    "",
    ...PAGES.map(([path, content]) => `- [${content.en.meta.title}](${SITE_URL}/en/${path}): ${content.en.meta.description}`),
    "",
    "## Writing",
    "",
    ...writingContent.en.articles.map((a) => `- [${a.title}](${SITE_URL}/en/writing/${a.slug}): ${a.description}`),
    "",
    "## Hindi",
    "",
    `- [${en.meta.siteName} (हिन्दी)](${SITE_URL}/hi): Every page above is also published in Hindi under /hi.`,
    "",
    "## Contact",
    "",
    `- Email: ${facts.email}`,
    ...Object.values(facts.social).map((url) => `- ${url}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
