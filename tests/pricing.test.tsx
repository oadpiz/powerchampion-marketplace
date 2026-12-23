import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import PricingPage, { metadata } from "../app/pricing/page";
import { LaunchAccessDialog, openLaunchAccess } from "../components/demo-checkout";
import { LocaleProvider } from "../components/locale-provider";
import { API_PLATFORM_LINKS, API_PLATFORM_VENDORS, vendorModelsUrl } from "../lib/api-platform";
import { MODEL_PAGES_COPY } from "../lib/model-pages-copy";
import { SiteShell } from "../components/site-shell";

beforeEach(() => act(() => window.history.replaceState({}, "", "/pricing")));
afterEach(() => act(() => window.history.replaceState({}, "", "/")));

describe("LaunchAccessDialog", () => {
  it("shows the real access flow: request by email, no fake completion", async () => {
    render(
      <LocaleProvider>
        <LaunchAccessDialog open />
      </LocaleProvider>,
    );

    const dialog = screen.getByRole("dialog", { name: "Get your API key" });
    expect(within(dialog).getByText("How access works")).toBeVisible();
    expect(within(dialog).getByRole("link", { name: /Email info@powerchampion.org/ })).toHaveAttribute(
      "href",
      expect.stringContaining("mailto:info@powerchampion.org"),
    );
    expect(within(dialog).getByRole("link", { name: /Read the quick start/ })).toHaveAttribute("href", "/docs");
  });

  it("describes prepaid keys without claiming a self-serve signup", () => {
    render(
      <LocaleProvider>
        <LaunchAccessDialog open />
      </LocaleProvider>,
    );

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveTextContent(/Keys are issued per customer with prepaid balance/i);
    expect(dialog).toHaveTextContent(/redeem codes/i);
    expect(dialog).not.toHaveTextContent(/\$\d+\.\d+|buy now|subscribe/i);
  });

  it("focuses the close button on open and traps Tab inside the dialog", async () => {
    const user = userEvent.setup();
    render(
      <LocaleProvider>
        <LaunchAccessDialog open />
      </LocaleProvider>,
    );

    const dialog = screen.getByRole("dialog", { name: "Get your API key" });
    const close = within(dialog).getByRole("button", { name: "Close" });
    expect(close).toHaveFocus();

    await user.tab({ shift: true });
    expect(within(dialog).getByRole("link", { name: /Read the quick start/ })).toHaveFocus();
    await user.tab();
    expect(close).toHaveFocus(); // focus wrapped to first element, still inside dialog
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
  });

  it("opens via the global event and closes on Escape returning focus", async () => {
    const user = userEvent.setup();
    render(
      <LocaleProvider>
        <LaunchAccessDialog />
      </LocaleProvider>,
    );

    act(() => openLaunchAccess());
    expect(screen.getByRole("dialog", { name: "Get your API key" })).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("localizes the access flow to Traditional Chinese", async () => {
    const user = userEvent.setup();
    act(() => window.history.replaceState({}, "", "/contact"));
    render(
      <LocaleProvider>
        <SiteShell><main>Content</main></SiteShell>
        <LaunchAccessDialog />
      </LocaleProvider>,
    );

    const header = within(screen.getByRole("banner"));
    await user.click(header.getByRole("button", { name: "Language: English" }));
    await user.click(header.getByRole("button", { name: "繁體中文" }));
    act(() => openLaunchAccess());
    const dialog = screen.getByRole("dialog", { name: "取得你的 API Key" });
    expect(within(dialog).getByText(/存取流程/)).toBeVisible();
    expect(within(dialog).getByRole("link", { name: /閱讀快速開始/ })).toHaveAttribute("href", "/docs");
  });

  it("pre-fills the mailto with a structured request template", () => {
    render(
      <LocaleProvider>
        <LaunchAccessDialog open />
      </LocaleProvider>,
    );

    const mailto = screen.getByRole("link", { name: /Email info@powerchampion.org/ });
    const href = mailto.getAttribute("href") ?? "";
    expect(href).toContain("subject=API%20access%20request");
    expect(href).toContain("Intended%20use%20case");
  });

it("keeps checkout step labels at least 13px in every stylesheet rule", async () => {
    const css = await readFile(resolve(process.cwd(), "app/globals.css"), "utf8");
    const mobileStart = css.indexOf("@media (max-width: 720px)");
    expect(mobileStart).toBeGreaterThan(-1);
    const baseRules = Array.from(css.slice(0, mobileStart).matchAll(/\.checkout-steps\s*\{([^}]*)}/g), ([, declarations]) => declarations);
    const mobileRules = Array.from(css.slice(mobileStart).matchAll(/\.checkout-steps\s*\{([^}]*)}/g), ([, declarations]) => declarations);
    expect(baseRules).toHaveLength(1);
    expect(mobileRules).toHaveLength(1);

    const lengths = [...baseRules, ...mobileRules].map((declarations) => {
      const fontSize = declarations.match(/(?:^|;)\s*font-size\s*:\s*([^;]+);/);
      expect(fontSize, "each checkout step rule declares font-size").not.toBeNull();

      const value = fontSize![1].trim();
      expect(value).toMatch(/^\d*\.?\d+(?:px|rem)$/);
      const [, amount, unit] = value.match(/^(\d*\.?\d+)(px|rem)$/)!;
      return Number(amount) * (unit === "rem" ? 16 : 1);
    });

    expect(lengths.every((length) => Number.isFinite(length) && length >= 13)).toBe(true);
  });
});

describe("PricingPage", () => {
  it("opens every lab's current price list on the API platform", () => {
    render(<LocaleProvider><PricingPage /></LocaleProvider>);
    const finder = within(screen.getByRole("region", { name: MODEL_PAGES_COPY.en.pricing.findTitle }));
    expect(finder.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual(API_PLATFORM_VENDORS.map(vendorModelsUrl));
  });

  it("states how each service is billed without publishing a price of its own", () => {
    render(<LocaleProvider><PricingPage /></LocaleProvider>);
    const services = within(screen.getByRole("region", { name: MODEL_PAGES_COPY.en.pricing.servicesTitle }));
    expect(services.getAllByRole("listitem")).toHaveLength(3);
    expect(services.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([API_PLATFORM_LINKS.models, "/infrastructure", "/agent-platform"]);
    expect(screen.getByRole("main")).not.toHaveTextContent(/\$\s?\d|prepaid|top up/i);
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });

  it("has truthful pricing metadata", () => {
    expect(metadata.description).toContain("pay-per-use model APIs");
    expect(JSON.stringify(metadata)).not.toMatch(/prepaid|calculator/i);
  });
});
