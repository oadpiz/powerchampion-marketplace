import { API_PLATFORM_LINKS } from "./api-platform";

/**
 * Accounts and API tools now live on the AI API platform, so this site no longer serves these
 * pages. Each entry covers the path and everything under it. The administration area, its sign-in
 * page and the APIs they call are not listed and keep working.
 */
const MOVED: readonly (readonly [from: string, to: string])[] = [
  ["/register", API_PLATFORM_LINKS.signUp],
  ["/account", API_PLATFORM_LINKS.home],
  ["/console", API_PLATFORM_LINKS.home],
  ["/platform", API_PLATFORM_LINKS.home],
  ["/playground", API_PLATFORM_LINKS.home],
  ["/integrations", API_PLATFORM_LINKS.home],
  ["/chat", API_PLATFORM_LINKS.home],
  ["/docs", API_PLATFORM_LINKS.home],
  ["/status", API_PLATFORM_LINKS.home],
  ["/compare", "/models"],
  ["/alternative-to-openai", "/models"],
  ["/tasks", "/agent-platform"],
  ["/agents", "/agent-platform"],
  ["/studio", "/"],
  ["/solutions", "/"],
  ["/for-ai", "/"],
  ["/llms-full.txt", "/llms.txt"],
];

/** Where a closed page now points, or null when this site still serves the path. */
export function movedPage(pathname: string): string | null {
  const path = pathname.replace(/\.rsc$/, "").replace(/(.)\/+$/, "$1");
  // Single-model pages described the models this site used to sell.
  if (path.startsWith("/models/")) return "/models";
  return MOVED.find(([from]) => path === from || path.startsWith(`${from}/`))?.[1] ?? null;
}
