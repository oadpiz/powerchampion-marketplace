"use client";

import type { CSSProperties } from "react";
import {
  API_PLATFORM_COPY,
  API_PLATFORM_LINKS,
  API_PLATFORM_VENDORS,
  vendorModelsUrl,
} from "../lib/api-platform";
import type { HomeLanguage } from "../lib/home-copy";
import { HeroLight } from "./hero-light";
import { followPointer } from "./page-motion";

export function HomeHero({ language }: { language: HomeLanguage }) {
  const copy = API_PLATFORM_COPY[language];
  return (
    <section
      className="hm-hero"
      aria-labelledby="home-title"
      data-language={language}
    >
      <div className="hm-frame hm-hero-copy">
        <h1 id="home-title">
          <span>{copy.title[0]}</span> <span>{copy.title[1]}</span>
        </h1>
        <p className="hm-hero-lead">{copy.lead}</p>
        <div className="hm-actions">
          <a className="hm-button hm-button-large" href={API_PLATFORM_LINKS.signUp}>
            {copy.start}
          </a>
          <a className="hm-button hm-button-large hm-button-outline" href={API_PLATFORM_LINKS.models}>
            {copy.prices}
          </a>
        </div>
        <p className="hm-hero-signin">
          {copy.haveAccount} <a href={API_PLATFORM_LINKS.signIn}>{copy.signIn}</a>
        </p>
      </div>
      <HeroLight pause={copy.pause} play={copy.play} />
    </section>
  );
}

/** Each card opens that lab's models on the API platform. */
export function VendorGrid({ language }: { language: HomeLanguage }) {
  const copy = API_PLATFORM_COPY[language];
  const separator = language === "zh-Hant" || language === "ja" ? "、" : ", ";
  return (
    <section className="hm-section hm-frame hm-vendors" aria-labelledby="vendors-title">
      <div className="hm-vendors-head">
        <h2 id="vendors-title">{copy.vendorsTitle}</h2>
        <a className="hm-link" href={API_PLATFORM_LINKS.models}>{copy.seeModels}</a>
      </div>
      <ul className="hm-vendor-grid" onPointerMove={followPointer}>
        {API_PLATFORM_VENDORS.map((vendor) => (
          <li key={vendor.id}>
            <a data-glow href={vendorModelsUrl(vendor)} style={{ "--vendor": vendor.colour } as CSSProperties}>
              <h3>{vendor.family}</h3>
              <span>{copy.vendors[vendor.id]}</span>
              <p>
                {vendor.models.join(separator)}
                {vendor.kind === "video" ? ` ${copy.video}` : ""}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ServiceChooser({
  language,
  modelsHref,
  hostedBaseUrl,
}: {
  language: HomeLanguage;
  modelsHref: string;
  hostedBaseUrl: string;
}) {
  const copy = API_PLATFORM_COPY[language];
  return (
    <section className="hm-section hm-frame" aria-labelledby="choose-title">
      <div className="hm-heading">
        <h2 id="choose-title">{copy.chooseTitle}</h2>
        <p>{copy.chooseLead}</p>
      </div>
      <table className="hm-compare" aria-label={copy.compareLabel}>
        <thead>
          <tr>
            <td />
            <th scope="col">{copy.platformColumn}</th>
            <th scope="col">{copy.hostedColumn}</th>
          </tr>
        </thead>
        <tbody>
          {copy.rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td data-column={copy.platformColumn}>{row.platform}</td>
              <td data-column={copy.hostedColumn}>{row.hosted}</td>
            </tr>
          ))}
          <tr>
            <th scope="row">{copy.baseUrl}</th>
            <td data-column={copy.platformColumn}>
              <code>{API_PLATFORM_LINKS.baseUrl}</code>
            </td>
            <td data-column={copy.hostedColumn}>
              <code>{hostedBaseUrl}</code>
            </td>
          </tr>
          <tr className="hm-compare-actions">
            <td />
            <td>
              <a className="hm-button" href={API_PLATFORM_LINKS.signUp}>{copy.signUp}</a>
            </td>
            <td>
              <a className="hm-button hm-button-outline" href={modelsHref}>{copy.hostedAction}</a>
            </td>
          </tr>
        </tbody>
      </table>
      <p className="hm-note">{copy.separateNote}</p>
    </section>
  );
}
