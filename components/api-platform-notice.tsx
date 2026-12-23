import { API_PLATFORM_COPY, API_PLATFORM_LINKS } from "../lib/api-platform";
import type { HomeLanguage } from "../lib/home-copy";

/** Points visitors who want commercial models to the separate API platform. */
export function ApiPlatformNotice({ language }: { language: HomeLanguage }) {
  const copy = API_PLATFORM_COPY[language];
  return (
    <aside className="api-platform-notice" aria-label={copy.name}>
      <p>{copy.devPlatformNote}</p>
      <a href={API_PLATFORM_LINKS.models}>{copy.seeModels}</a>
    </aside>
  );
}
