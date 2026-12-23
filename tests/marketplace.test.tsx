import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { VendorBrowser } from "../components/vendor-browser";
import { API_PLATFORM_LINKS, API_PLATFORM_VENDORS, vendorModelsUrl } from "../lib/api-platform";
import { MODEL_PAGES_COPY } from "../lib/model-pages-copy";
import { movedPage } from "../lib/moved-pages";

describe("models page", () => {
  it("lists every lab with its models and a link to its current prices", () => {
    render(<VendorBrowser language="en" />);
    for (const vendor of API_PLATFORM_VENDORS) {
      const row = within(screen.getByRole("article", { name: vendor.family }));
      expect(row.getByText(vendor.models.join(", "))).toBeVisible();
      expect(row.getByRole("link")).toHaveAttribute("href", vendorModelsUrl(vendor));
      expect(row.getByRole("link")).toHaveAccessibleName(expect.stringContaining(vendor.family));
    }
  });

  it("narrows to one lab from the keyboard and returns to all of them", async () => {
    const user = userEvent.setup();
    const copy = MODEL_PAGES_COPY.en.models;
    render(<VendorBrowser language="en" />);
    const kimi = within(screen.getByRole("group", { name: copy.chooseLab })).getByRole("button", { name: "Kimi" });
    kimi.focus();
    await user.keyboard("{Enter}");
    expect(kimi).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByRole("article")).toHaveLength(1);
    await user.click(screen.getByRole("button", { name: copy.showAll }));
    expect(kimi).toHaveFocus();
    expect(kimi).toHaveAttribute("aria-pressed", "false");
    expect(screen.getAllByRole("article")).toHaveLength(API_PLATFORM_VENDORS.length);
  });
});

describe("closed pages", () => {
  it("sends each one to the platform or to the closest page that is still open", () => {
    expect(movedPage("/register")).toBe(API_PLATFORM_LINKS.signUp);
    for (const path of ["/account", "/account/", "/account/keys", "/account.rsc", "/docs/api/chat", "/console", "/status"])
      expect(movedPage(path), path).toBe(API_PLATFORM_LINKS.home);
    expect(movedPage("/models/bge-m3")).toBe("/models");
    expect(movedPage("/agents/build")).toBe("/agent-platform");
  });

  it("leaves public pages, administration and APIs alone", () => {
    for (const path of ["/", "/models", "/models.rsc", "/agent-platform", "/zh-Hant/models", "/admin", "/admin/keys", "/login", "/api/portal/me", "/accounting", "/docsify"])
      expect(movedPage(path), path).toBeNull();
  });
});
