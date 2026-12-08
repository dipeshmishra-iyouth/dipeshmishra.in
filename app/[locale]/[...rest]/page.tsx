import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { notFoundContent } from "@/content/not-found";
import { getLocale } from "../dictionaries";

// Without this the 404 shows the home page's title.
export async function generateMetadata(): Promise<Metadata> {
  return { title: notFoundContent[await getLocale()].title, robots: { index: false } };
}

// Any unknown path under a locale lands here so it renders the localized not-found page with a 404 status.
export default function UnknownPath() {
  notFound();
}
