/** Public URL and indexation rules shared by page metadata and the edge entry. */
export const SITE_ORIGIN = "https://powerchampion.ai";
// Fingerprinted so link previews refresh when the image changes.
export const SOCIAL_IMAGE = `${SITE_ORIGIN}/og-platform.png?v=42db3994`;
export const INTERNATIONAL_LOCALES = ["zh-Hant", "ja", "ko"] as const;
export type InternationalLocale = (typeof INTERNATIONAL_LOCALES)[number];
export const LOCALIZED_SECTIONS = ["/", "/models", "/pricing", "/infrastructure", "/company", "/agent-platform"] as const;
export type LocalizedSection = (typeof LOCALIZED_SECTIONS)[number];
export const PUBLIC_ROUTES = [
  "/", "/agents", "/agent-platform", "/platform", "/models", "/compare", "/pricing", "/playground",
  "/integrations", "/docs", "/docs/api",
  // Per-section developer-guide pages: one citable URL per API topic.
  "/docs/api/overview", "/docs/api/quick-start", "/docs/api/authentication", "/docs/api/models",
  "/docs/api/chat", "/docs/api/embeddings", "/docs/api/images", "/docs/api/speech",
  "/docs/api/video", "/docs/api/billing", "/docs/api/rate-limits", "/docs/api/errors",
  "/docs/api/best-practices", "/docs/api/appendix",
  "/infrastructure", "/company", "/contact",
  "/trust", "/status", "/faq", "/terms", "/privacy", "/data-retention",
  "/alternative-to-openai", "/for-ai",
] as const;
const PRIVATE_ROUTES = ["/chat", "/tasks", "/agents/build", "/account", "/admin", "/studio", "/login", "/register", "/console", "/api"];

export function isInternationalLocale(value: string | null | undefined): value is InternationalLocale {
  return INTERNATIONAL_LOCALES.some((locale) => locale === value);
}

export function languageForPath(pathname: string): InternationalLocale | "en" {
  const segment = pathname.split("/")[1];
  return isInternationalLocale(segment) ? segment : "en";
}

export function localizedPath(locale: InternationalLocale | "en", section: LocalizedSection): string {
  if (locale === "en") return section;
  return `/${locale}${section === "/" ? "" : section}`;
}

export function languageAlternates(section: LocalizedSection): Record<string, string> {
  return Object.fromEntries([
    ["en", new URL(localizedPath("en", section), SITE_ORIGIN).href],
    ...INTERNATIONAL_LOCALES.map((locale) => [locale, new URL(localizedPath(locale, section), SITE_ORIGIN).href]),
    ["x-default", new URL(localizedPath("en", section), SITE_ORIGIN).href],
  ]);
}

export function isPrivatePath(pathname: string): boolean {
  return PRIVATE_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

/**
 * Studio pages send `same-origin`, never `no-referrer`: with no-referrer a same-origin POST carries
 * `Origin: null` and the portal BFF refuses it (studio spec 5.3). Other pages keep the browser default.
 */
export function referrerPolicyFor(pathname: string): string | null {
  return pathname === "/studio" || pathname.startsWith("/studio/") ? "same-origin" : null;
}

export function isIndexableRequest(url: URL): boolean {
  return url.origin === SITE_ORIGIN && !isPrivatePath(url.pathname);
}

export function publicSitemapPaths(modelIds: readonly string[]): string[] {
  return [
    ...PUBLIC_ROUTES,
    ...modelIds.map((id) => `/models/${encodeURIComponent(id)}`),
    ...INTERNATIONAL_LOCALES.flatMap((locale) => LOCALIZED_SECTIONS.map((section) => localizedPath(locale, section))),
  ];
}
