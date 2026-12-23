"use client";

import { useRef, useState, type CSSProperties } from "react";
import { API_PLATFORM_COPY, API_PLATFORM_VENDORS, vendorModelsUrl, type ApiPlatformVendor } from "../lib/api-platform";
import type { HomeLanguage } from "../lib/home-copy";
import { MODEL_PAGES_COPY } from "../lib/model-pages-copy";
import { followPointer } from "./page-motion";

const tint = (vendor: ApiPlatformVendor) => ({ "--kind": vendor.colour }) as CSSProperties;

/** One column of light per lab. Choosing one widens it and leaves only its row below. */
export function VendorBrowser({ language }: { language: HomeLanguage }) {
  const copy = MODEL_PAGES_COPY[language].models;
  const makers = API_PLATFORM_COPY[language].vendors;
  const separator = language === "zh-Hant" || language === "ja" ? "、" : ", ";
  const [selected, setSelected] = useState<ApiPlatformVendor["id"] | null>(null);
  const spectrum = useRef<HTMLDivElement>(null);
  // The "show all" button disappears once used, so focus returns to the lab that was chosen.
  const showAll = () => {
    spectrum.current?.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus();
    setSelected(null);
  };
  const vendors = API_PLATFORM_VENDORS.filter((vendor) => !selected || vendor.id === selected);
  return (
    <div className="hm-frame pg-catalog">
      <div
        ref={spectrum}
        className="pg-spectrum"
        role="group"
        aria-label={copy.chooseLab}
        data-selected={selected ? "true" : undefined}
        onPointerMove={followPointer}
      >
        {API_PLATFORM_VENDORS.map((vendor) => (
          <button
            type="button"
            key={vendor.id}
            data-glow
            aria-pressed={selected === vendor.id}
            aria-controls="vendor-list"
            style={tint(vendor)}
            onClick={() => setSelected(selected === vendor.id ? null : vendor.id)}
          >
            {vendor.family}
          </button>
        ))}
      </div>
      <div className="pg-rows" id="vendor-list">
        {vendors.map((vendor) => (
          <article className="pg-row" key={`${selected}-${vendor.id}`} aria-labelledby={`vendor-${vendor.id}`} style={tint(vendor)}>
            <div className="pg-row-name">
              <h2 id={`vendor-${vendor.id}`}>{vendor.family}</h2>
              <span>{makers[vendor.id]}</span>
            </div>
            <p className="pg-row-models">{vendor.models.join(separator)}</p>
            <p>{copy.kinds[vendor.kind]}</p>
            <a className="hm-link" href={vendorModelsUrl(vendor)}>
              {copy.prices}
              <span className="sr-only"> — {vendor.family}</span>
            </a>
          </article>
        ))}
      </div>
      <div className="pg-foot">
        <p>{copy.note}</p>
        {selected && <button type="button" className="hm-link" onClick={showAll}>{copy.showAll}</button>}
      </div>
    </div>
  );
}
