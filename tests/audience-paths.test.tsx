import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { HomeContent } from "../components/home-content";
import { InternationalSite } from "../components/international-site";
import { LocaleProvider } from "../components/locale-provider";
import { SiteShell } from "../components/site-shell";

describe("model and infrastructure journeys", () => {
  it("sends API users to the platform and keeps a separate enterprise enquiry", async () => {
    const user = userEvent.setup();
    const english = render(
      <LocaleProvider>
        <SiteShell>
          <HomeContent />
        </SiteShell>
      </LocaleProvider>,
    );
    const closing = screen.getByRole("region", {
      name: "Connect today",
    });
    expect(
      within(closing).getByRole("link", { name: "Go to the API platform" }),
    ).toHaveAttribute("href", "https://www.power-champion.ai/");
    expect(
      within(closing).getByRole("link", { name: "Talk to our team" }),
    ).toHaveAttribute("href", "/contact");
    await user.click(
      within(screen.getByRole("banner")).getByRole("button", { name: "Language: English" }),
    );
    expect(within(screen.getByRole("navigation", { name: "Website language" })).getByRole("link", { name: "繁體中文" })).toHaveAttribute("href", "/zh-Hant");
    english.unmount();
    window.history.replaceState({}, "", "/zh-Hant");
    render(<LocaleProvider><InternationalSite language="zh-Hant" section="" /></LocaleProvider>);
    expect(screen.getByRole("link", { name: "與我們聊聊" })).toHaveAttribute("href", "/contact");
  });
});
