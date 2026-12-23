"use client";

import { useLocale } from "./locale-provider";
import { PricingPage } from "./model-pages";

export function PricingPageContent() {
  const language = useLocale().locale === "zh" ? "zh-Hant" : "en";
  return (
    <main className="unified-home hm-home pg" data-page="pricing" id="main-content" lang={language}>
      <PricingPage language={language} contactHref="/contact" />
    </main>
  );
}
