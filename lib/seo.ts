import type { Locale } from "./i18n";
import { facts } from "./facts";
import { ARTICLE_SLUGS } from "./articles";

// || so an empty env value falls back too
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://dipeshmishra.in").replace(/\/$/, "");

/** Name shown in social previews, matching the tab title's suffix in each language. */
export const SITE_NAME: Record<Locale, string> = { en: "Dipesh Mishra", hi: "दीपेश मिश्रा" };

/** Locale codes for hreflang and Open Graph, targeted at India. */
export const HREFLANG: Record<Locale, string> = { en: "en-IN", hi: "hi-IN" };
export const OG_LOCALE: Record<Locale, string> = { en: "en_IN", hi: "hi_IN" };

export const OG_IMAGE = { url: "/media/og.jpg", width: 1200, height: 630 };

/** Pages that exist per locale, for the sitemap and hreflang alternates. "" is the home page. */
export const PAGES = ["", "about", "ventures", "iyouth-store", "services", "journey", "media", "contact", "writing", ...ARTICLE_SLUGS.map((slug) => `writing/${slug}`)] as const;

/** hreflang map for one page path, with x-default pointing at English. */
export function languageAlternates(path: string): Record<string, string> {
  const tail = path ? `/${path}` : "";
  return { [HREFLANG.en]: `/en${tail}`, [HREFLANG.hi]: `/hi${tail}`, "x-default": `/en${tail}` };
}

const abs = (path: string) => `${SITE_URL}${path}`;

// Founding years and the Kumhari headquarters are the confirmed facts; nothing here is estimated.
const ORGS = [
  { id: "iyouth", name: "iYouth Pvt. Ltd.", founded: "2026", logo: "/media/logo-iyouth.webp", url: "https://www.iyouth.in/", locality: "Kumhari, Durg" },
  { id: "cyf", name: "Chhattisgarh Youth Federation", founded: "2012", logo: "/media/logo-cyf.webp" },
  { id: "casa", name: "Chhattisgarh Adventure Sports Association", founded: "2012", logo: "/media/logo-casa.webp" },
] as const;

// Bump when the home page copy changes; search engines read it as the profile's last update.
// Full date-time with the India offset: Google's ProfilePage check rejects a bare date.
const PROFILE_UPDATED = "2026-12-14T00:00:00+05:30";

export const PERSON_ID = abs("/#person");
// The Hindi name and the other common English spelling, so searches for either find the same person.
const PERSON_ALT_NAMES = ["दीपेश मिश्रा", "Deepesh Mishra"];

type PageKind = "WebPage" | "AboutPage" | "ContactPage";

/**
 * JSON-LD for one inner page: the page itself and short pointers back to the site and to
 * Dipesh Mishra (both are described in full on the home page).
 * No BreadcrumbList: Google's policy is to mark up only what the page shows, and no trail is shown.
 * `extra` takes page-specific nodes such as services.
 */
export function pageGraph(
  locale: Locale,
  path: string,
  meta: { title: string; description: string },
  kind: PageKind = "WebPage",
  extra: object[] = [],
) {
  const home = abs(`/${locale}`);
  const url = `${home}/${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": kind,
        "@id": `${url}#webpage`,
        url,
        name: meta.title,
        description: meta.description,
        inLanguage: HREFLANG[locale],
        isPartOf: { "@id": abs("/#website") },
        [kind === "AboutPage" ? "mainEntity" : "about"]: { "@id": PERSON_ID },
      },
      { "@type": "WebSite", "@id": abs("/#website"), url: home, name: "Dipesh Mishra" },
      { "@type": "Person", "@id": PERSON_ID, name: "Dipesh Mishra", alternateName: PERSON_ALT_NAMES, url: home },
      ...extra,
    ],
  };
}

/** One JSON-LD graph: the site, Dipesh Mishra and the three institutions he founded. */
export function siteGraph(locale: Locale, description: string) {
  const personId = PERSON_ID;
  const region = { "@type": "AdministrativeArea", name: "Chhattisgarh", containedInPlace: { "@type": "Country", name: "India" } };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": abs("/#website"),
        url: abs(`/${locale}`),
        name: "Dipesh Mishra",
        inLanguage: HREFLANG[locale],
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Dipesh Mishra",
        alternateName: PERSON_ALT_NAMES,
        url: abs(`/${locale}`),
        image: abs("/media/dipesh-portrait.webp"),
        description,
        jobTitle: "Founder & CEO, iYouth Pvt. Ltd.",
        worksFor: { "@id": abs("/#org-iyouth") },
        address: { "@type": "PostalAddress", addressLocality: "Raipur", addressRegion: "Chhattisgarh", addressCountry: "IN" },
        sameAs: Object.values(facts.social),
      },
      {
        "@type": "ProfilePage",
        "@id": abs(`/${locale}#profile`),
        url: abs(`/${locale}`),
        inLanguage: HREFLANG[locale],
        isPartOf: { "@id": abs("/#website") },
        mainEntity: { "@id": personId },
        dateModified: PROFILE_UPDATED,
      },
      ...ORGS.map((org) => ({
        "@type": "Organization",
        "@id": abs(`/#org-${org.id}`),
        name: org.name,
        foundingDate: org.founded,
        logo: abs(org.logo),
        founder: { "@id": personId },
        areaServed: region,
        // institutions without a confirmed site of their own point at their section here
        url: "url" in org ? org.url : abs(`/${locale}/ventures#${org.id}`),
        ...("locality" in org
          ? { address: { "@type": "PostalAddress", addressLocality: org.locality, addressRegion: "Chhattisgarh", addressCountry: "IN" } }
          : {}),
      })),
    ],
  };
}
