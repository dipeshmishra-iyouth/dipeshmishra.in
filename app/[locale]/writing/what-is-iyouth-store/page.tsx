import { ArticlePage, articleMetadata } from "@/components/article";

export const generateMetadata = () => articleMetadata("what-is-iyouth-store");

export default function WhatIsIyouthStorePage() {
  return <ArticlePage slug="what-is-iyouth-store" />;
}
