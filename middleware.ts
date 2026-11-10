import { NextResponse, type NextRequest } from "next/server";
import { isIndexableRequest, languageForPath, referrerPolicyFor } from "./lib/seo";

/** Compute request context from the URL, never from caller-supplied locale headers. */
export function middleware(request: NextRequest) {
  const url = new URL(request.url);
  const indexable = isIndexableRequest(url);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pc-language", languageForPath(url.pathname));
  requestHeaders.set("x-pc-indexable", String(indexable));
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  // /sitemap.xml is answered by the app/sitemap.ts metadata route, which vinext
  // checks before public/ files. Pin the Content-Type here (with charset) so the
  // routed response is always labeled XML regardless of vinext version quirks.
  // Note: the public/sitemap.xml static-asset fallback cannot be fixed here —
  // vinext strips content-type from middleware headers before serving static
  // files (OMIT_STATIC_RESPONSE_HEADERS) and its content-type table lacks .xml.
  if (url.pathname === "/sitemap.xml") {
    response.headers.set("Content-Type", "application/xml; charset=utf-8");
  }
  if (!indexable) response.headers.set("X-Robots-Tag", "noindex, nofollow");
  const referrer = referrerPolicyFor(url.pathname);
  if (referrer) response.headers.set("Referrer-Policy", referrer);
  return response;
}

export const config = { matcher: "/:path*" };
