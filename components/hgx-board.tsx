"use client";

import { followPointer } from "./page-motion";

/** An HGX baseboard carries eight GPUs. The light under the lids follows the pointer. */
export function HgxBoard() {
  return (
    <div className="pg-board" aria-hidden="true" onPointerMove={followPointer}>
      {Array.from({ length: 8 }, (_, index) => (
        <span className="pg-gpu" data-glow key={index}><i /></span>
      ))}
    </div>
  );
}
