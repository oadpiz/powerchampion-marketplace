"use client";

import { useEffect, useLayoutEffect, useRef, type PointerEvent } from "react";
import { usePathname } from "next/navigation";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Marks the document once the visitor has moved between pages in place, so the new page's
 * content animates in (refresh.css). The first load is never animated: it would only delay
 * reading. Full page loads use the browser's own cross-document view transition.
 */
export function PageMotion() {
  const pathname = usePathname();
  const first = useRef(pathname);
  useBrowserLayoutEffect(() => {
    if (first.current !== pathname) document.documentElement.dataset.moved = "true";
  }, [pathname]);
  return null;
}

/** Gives each `[data-glow]` descendant the pointer's position for its CSS light. */
export function followPointer(event: PointerEvent<HTMLElement>) {
  for (const element of event.currentTarget.querySelectorAll<HTMLElement>("[data-glow]")) {
    const box = element.getBoundingClientRect();
    element.style.setProperty("--mx", `${Math.round(event.clientX - box.left)}px`);
    element.style.setProperty("--my", `${Math.round(event.clientY - box.top)}px`);
  }
}
