"use client";

import { useLocale } from "./locale-provider";
import { ModelsPage } from "./model-pages";

export function ModelsPageContent() {
  const language = useLocale().locale === "zh" ? "zh-Hant" : "en";
  return (
    <main className="unified-home hm-home pg" data-page="models" id="main-content" lang={language}>
      <ModelsPage language={language} />
    </main>
  );
}
