import HEADING_GLYPHS from "../lib/heading-glyphs.json";
import { LOCALIZED_METADATA } from "../lib/metadata";
import { render, screen, within, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { InternationalSite } from "../components/international-site";
import { LocaleProvider } from "../components/locale-provider";
import { INTERNATIONAL_CONTENT } from "../lib/international-content";
import { API_PLATFORM_COPY, API_PLATFORM_LINKS, API_PLATFORM_VENDORS, vendorModelsUrl } from "../lib/api-platform";
import { MODEL_PAGES_COPY } from "../lib/model-pages-copy";
import { movedPage } from "../lib/moved-pages";
import { HOME_COPY } from "../lib/home-copy";
import {
  INTERNATIONAL_LANGUAGES,
  INTERNATIONAL_SECTIONS,
  LANGUAGE_NAMES,
  getInternationalRoute,
  internationalPath,
  type InternationalLanguage,
  type InternationalSection,
} from "../lib/languages";
import {
  generateMetadata,
  generateStaticParams,
} from "../app/[language]/[[...segments]]/page";

afterEach(cleanup);
function regionalPage(
  language: InternationalLanguage,
  section: InternationalSection,
) {
  return (
    <LocaleProvider>
      <InternationalSite language={language} section={section} />
    </LocaleProvider>
  );
}

describe("indexable international marketing", () => {
  it("accepts exactly the published languages and section routes", () => {
    expect(getInternationalRoute("/zh-Hant")).toEqual({
      language: "zh-Hant",
      section: "",
    });
    expect(getInternationalRoute("/ja/models/")).toEqual({
      language: "ja",
      section: "models",
    });
    for (const path of [
      "/fr",
      "/ja/account",
      "/ja/models/glm-5.2-fp8",
      "/ja//models",
      "/ja/pricing/extra",
      "/en",
      "/models",
    ])
      expect(getInternationalRoute(path)).toBeNull();
    expect(generateStaticParams()).toHaveLength(24);
    expect(generateStaticParams()).toContainEqual({ language: "zh-Hans", segments: ["pricing"] });
  });

  for (const language of INTERNATIONAL_LANGUAGES) {
    it(`renders every ${language} page with localized SSR content and full shared homepage`, () => {
      const copy = INTERNATIONAL_CONTENT[language];
      const home = HOME_COPY[language];
      for (const section of INTERNATIONAL_SECTIONS) {
        const html = renderToStaticMarkup(regionalPage(language, section));
        const doc = new DOMParser().parseFromString(html, "text/html");
        expect(doc.querySelector("main")?.getAttribute("lang")).toBe(language);
        expect(doc.querySelectorAll("main")).toHaveLength(1);
        expect(doc.querySelectorAll("h1")).toHaveLength(1);
        if (section === "") {
          expect(doc.querySelector(".unified-home")).toBeTruthy();
          expect(
            doc.querySelector(".hm-hero")?.getAttribute("data-language"),
          ).toBe(language);
          expect(doc.querySelector("#developer-title")?.textContent).toBe(
            home.devTitle,
          );
          expect(doc.querySelector("#infrastructure-title")?.textContent).toBe(
            home.infraTitle,
          );
          expect(doc.querySelector("#faq-title")?.textContent).toBe(
            home.faqTitle,
          );
          expect(doc.querySelector("main")?.textContent).toContain(
            home.faqs[0][1],
          );
          expect(doc.querySelector("main")?.textContent).toContain(
            home.samplePrompt,
          );
          expect(doc.querySelector("main")?.textContent).not.toMatch(
            /THE MODEL COLLECTION|MADE FOR DEVELOPERS|Get API access/,
          );
        } else if (section === "agent-platform") {
          expect(doc.querySelector('main a[href="/contact"]')).toBeTruthy();
          expect(doc.querySelectorAll("details").length).toBeGreaterThan(2);
        } else if (section === "models" || section === "pricing") {
          expect(doc.querySelector("main")?.textContent).toContain(MODEL_PAGES_COPY[language][section].lead);
          for (const vendor of API_PLATFORM_VENDORS)
            expect(Array.from(doc.querySelectorAll("main a"), (link) => link.getAttribute("href"))).toContain(vendorModelsUrl(vendor));
        } else {
          expect(doc.querySelector("h1")?.textContent).toBe(
            copy.pages[section].title,
          );
          expect(doc.querySelector("main")?.textContent).toContain(
            copy.pages[section].description,
          );
        }
        // A heading uses a glyph the font lacks: run scripts/heading-fonts.mjs.
        const headings = Array.from(doc.querySelectorAll("h1, h2"), (heading) => heading.textContent ?? "").join("");
        expect([...new Set(headings)].filter((glyph) => glyph.charCodeAt(0) > 0x2e7f && !HEADING_GLYPHS[language].includes(glyph))).toEqual([]);
        expect(doc.querySelector("nav")?.textContent).toContain(
          copy.nav.company,
        );
        expect(doc.querySelector("footer")?.textContent).toContain(
          copy.footer.privacy,
        );
        expect(
          doc.querySelector(".language-picker-trigger")?.textContent,
        ).toContain(LANGUAGE_NAMES[language]);
        // Closed pages redirect, so nothing on the site should still send visitors to one.
        const links = Array.from(doc.querySelectorAll("a[href]"), (link) => link.getAttribute("href")!);
        expect(links.filter((link) => link.includes("b300.") || (link.startsWith("/") && movedPage(link.split(/[?#]/)[0])))).toEqual([]);
        expect(doc.querySelector(`header a[href="${API_PLATFORM_LINKS.home}"]`)?.textContent).toBe(API_PLATFORM_COPY[language].name);
        expect(doc.querySelector(`footer a[href="${API_PLATFORM_LINKS.home}"]`)).toBeTruthy();
        expect(doc.body.textContent).not.toMatch(
          /99\.99%|8 live models|1000\+|全 8 モデル|전체 8개|全部 8 個/,
        );
      }
    });

    it(`narrows the ${language} models to one lab and offers the same page in every language`, async () => {
      const user = userEvent.setup();
      const copy = MODEL_PAGES_COPY[language].models;
      render(regionalPage(language, "models"));
      expect(screen.getAllByRole("article")).toHaveLength(API_PLATFORM_VENDORS.length);
      const labs = within(screen.getByRole("group", { name: copy.chooseLab }));
      await user.click(labs.getByRole("button", { name: "Gemini" }));
      expect(screen.getAllByRole("article")).toHaveLength(1);
      expect(screen.getByRole("article", { name: "Gemini" })).toBeVisible();
      await user.click(screen.getByRole("button", { name: copy.showAll }));
      expect(screen.getAllByRole("article")).toHaveLength(API_PLATFORM_VENDORS.length);
      const trigger = document.querySelector<HTMLButtonElement>(
        ".language-picker-trigger",
      )!;
      await user.click(trigger);
      for (const target of ["en", ...INTERNATIONAL_LANGUAGES] as const) {
        expect(
          screen.getByRole("link", { name: LANGUAGE_NAMES[target] }),
        ).toHaveAttribute("href", internationalPath(target, "models"));
      }
    });

    it(`keeps ${language} homepage code copying interactive and translated`, async () => {
      const user = userEvent.setup();
      const copy = HOME_COPY[language];
      render(regionalPage(language, ""));
      await user.click(screen.getByRole("button", { name: "cURL" }));
      const clipboard = vi
        .spyOn(navigator.clipboard, "writeText")
        .mockResolvedValue();
      await user.click(screen.getByRole("button", { name: copy.copyCode }));
      expect(clipboard).toHaveBeenCalledWith(
        expect.stringContaining(copy.samplePrompt),
      );
      expect(screen.getByRole("status")).toHaveTextContent(copy.copySuccess);
      clipboard.mockRestore();
      expect(
        screen.getByRole("link", { name: copy.exploreInfrastructure }),
      ).toHaveAttribute("href", `/${language}/infrastructure`);
    });

    it(`assigns ${language} pages absolute canonical and reciprocal alternates`, async () => {
      for (const section of INTERNATIONAL_SECTIONS) {
        const metadata = await generateMetadata({
          params: Promise.resolve({
            language,
            segments: section ? [section] : [],
          }),
        });
        expect(metadata.alternates?.canonical).toBe(
          `https://powerchampion.ai${internationalPath(language, section)}`,
        );
        const alternates = metadata.alternates?.languages;
        expect(Object.keys(alternates ?? {})).toHaveLength(5);
        expect(alternates?.ja).toBe(
          `https://powerchampion.ai${internationalPath("ja", section)}`,
        );
        expect(alternates?.["x-default"]).toBe(
          `https://powerchampion.ai${internationalPath("en", section)}`,
        );
        expect(metadata.description).toBe(
          section === "agent-platform"
            ? INTERNATIONAL_CONTENT[language].pages[section].description
            : LOCALIZED_METADATA[language][section === "" ? "/" : (`/${section}` as const)].description,
        );
      }
    });
  }
  it("shows scoped GPU procurement", () => {
    render(regionalPage("ko", "infrastructure"));
    expect(
      screen.getByText(INTERNATIONAL_CONTENT.ko.infrastructure.note),
    ).toBeVisible();
    expect(screen.getByText("NVIDIA HGX B300 / B200")).toBeVisible();
  });
});
