import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { LocaleProvider } from "../components/locale-provider";
import { SiteShell } from "../components/site-shell";
beforeEach(() => window.history.replaceState({}, "", "/contact"));

async function switchHeaderToChinese(user: ReturnType<typeof userEvent.setup>) {
  const header = within(screen.getByRole("banner"));
  await user.click(header.getByRole("button", { name: "Language: English" }));
  await user.click(header.getByRole("button", { name: "繁體中文" }));
}

describe("SiteShell", () => {
  it("closes the language disclosure before closing the surrounding mobile menu", async () => {
    const user = userEvent.setup();
    render(<LocaleProvider><SiteShell><main>Content</main></SiteShell></LocaleProvider>);
    const menuTrigger = screen.getByRole("button", { name: "Open menu" });
    await user.click(menuTrigger);
    const menu = screen.getByRole("dialog", { name: "Open menu" });
    const languageTrigger = within(menu).getByRole("button", { name: "Language: English" });
    await user.click(languageTrigger);
    expect(within(menu).getByRole("navigation", { name: "Website language" })).toBeVisible();
    await user.keyboard("{Escape}");
    expect(menu).toBeVisible();
    expect(languageTrigger).toHaveFocus();
    expect(languageTrigger).toHaveAttribute("aria-expanded", "false");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: "Open menu" })).not.toBeInTheDocument();
    expect(menuTrigger).toHaveFocus();
  });
  it("renders the approved primary and mobile destinations exactly in both locales", async () => {
    const user = userEvent.setup();
    render(
      <LocaleProvider>
        <SiteShell>
          <main>Content</main>
        </SiteShell>
      </LocaleProvider>,
    );

    const englishPrimary = within(
      screen.getByRole("navigation", { name: "Primary navigation" }),
    )
      .getAllByRole("link")
      .map((link) => [link.textContent, link.getAttribute("href")]);
    expect(englishPrimary).toEqual([
      ["Models", "/models"],
      ["Agents", "/agent-platform"],
      ["Pricing", "/pricing"],
      ["GPU Cloud", "/infrastructure"],
      ["Company", "/company"],
    ]);

    await user.click(screen.getByRole("button", { name: "Open menu" }));
    const englishMobile = within(
      screen.getByRole("navigation", { name: "Mobile navigation" }),
    )
      .getAllByRole("link")
      .map((link) => [
        link.textContent?.replace("↗", ""),
        link.getAttribute("href"),
      ]);
    expect(englishMobile).toEqual([
      ["AI API platform", "https://www.power-champion.ai/"],
      ...englishPrimary,
      ["Deployment review", "/contact"],
    ]);
    await user.click(screen.getByRole("button", { name: "Close menu" }));

    await switchHeaderToChinese(user);

    const chinesePrimary = within(
      screen.getByRole("navigation", { name: "主要導覽" }),
    )
      .getAllByRole("link")
      .map((link) => [link.textContent, link.getAttribute("href")]);
    expect(chinesePrimary).toEqual([
      ["模型", "/models"],
      ["智能體", "/agent-platform"],
      ["價格", "/pricing"],
      ["算力服務", "/infrastructure"],
      ["公司", "/company"],
    ]);

    await user.click(screen.getByRole("button", { name: "開啟選單" }));
    expect(
      within(screen.getByRole("navigation", { name: "行動版導覽" }))
        .getAllByRole("link")
        .map((link) => [
          link.textContent?.replace("↗", ""),
          link.getAttribute("href"),
        ]),
    ).toEqual([
      ["AI API 平台", "https://www.power-champion.ai/"],
      ...chinesePrimary,
      ["部署審查", "/contact"],
    ]);
  });

  it("synchronizes document language transiently", async () => {
    const user = userEvent.setup();
    document.documentElement.lang = "test-host-language";
    const { unmount } = render(
      <LocaleProvider>
        <SiteShell>
          <main>Content</main>
        </SiteShell>
      </LocaleProvider>,
    );

    expect(document.documentElement).toHaveAttribute("lang", "en");
    await switchHeaderToChinese(user);
    expect(document.documentElement).toHaveAttribute("lang", "zh-Hant");

    unmount();
    expect(document.documentElement).toHaveAttribute(
      "lang",
      "test-host-language",
    );
  });

  it("localizes shell landmarks and footer content including its language switch", async () => {
    const user = userEvent.setup();
    render(
      <LocaleProvider>
        <SiteShell>
          <main>Content</main>
        </SiteShell>
      </LocaleProvider>,
    );

    expect(
      screen.getByRole("navigation", { name: "Primary navigation" }),
    ).toBeInTheDocument();
    const footer = screen.getByRole("contentinfo", { name: "Footer" });
    expect(within(footer).getByRole("link", { name: "About" })).toHaveAttribute(
      "href",
      "/company",
    );
    expect(within(footer).getByRole("link", { name: "Terms" })).toHaveAttribute(
      "href",
      "/terms",
    );
    expect(
      within(footer).getByRole("link", { name: "Privacy" }),
    ).toHaveAttribute("href", "/privacy");
    expect(within(footer).getByRole("link", { name: "FAQ" })).toHaveAttribute(
      "href",
      "/faq",
    );
    expect(
      within(footer).getByRole("button", { name: "繁中" }),
    ).toBeInTheDocument();
    expect(
      within(footer).getByText("Leading AI models, dedicated GPUs and custom agents."),
    ).toBeVisible();
    expect(
      within(footer).getByText("Power Champion Investment Limited"),
    ).toBeVisible();
    expect(
      within(footer).getByRole("link", { name: "+886 2 2396 0605" }),
    ).toHaveAttribute("href", "tel:+886223960605");
    expect(
      within(footer).getByRole("link", { name: "info@powerchampion.org" }),
    ).toHaveAttribute("href", "mailto:info@powerchampion.org");
    expect(
      within(footer)
        .getAllByRole("link")
        .map((link) => link.getAttribute("href")),
    ).toEqual(
      expect.arrayContaining([
        "/models",
        "/pricing",
        "/company",
        "/infrastructure",
        "/trust",
        "/contact",
        "/faq",
        "/terms",
        "/privacy",
      ]),
    );

    await user.click(within(footer).getByRole("button", { name: "繁中" }));

    expect(
      screen.getByRole("navigation", { name: "主要導覽" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("contentinfo", { name: "頁尾" }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("contentinfo", { name: "頁尾" })).getByText(
        "主流 AI 模型、專屬 GPU 算力與客製智能體。",
      ),
    ).toBeVisible();
    expect(
      within(screen.getByRole("contentinfo", { name: "頁尾" })).getByRole(
        "link",
        { name: "關於" },
      ),
    ).toHaveAttribute("href", "/company");
  });

  it("localizes the mobile navigation landmark", async () => {
    const user = userEvent.setup();
    render(
      <LocaleProvider>
        <SiteShell>
          <main>Content</main>
        </SiteShell>
      </LocaleProvider>,
    );

    await switchHeaderToChinese(user);
    await user.click(screen.getByRole("button", { name: "開啟選單" }));

    const dialog = screen.getByRole("dialog", { name: "開啟選單" });
    expect(
      within(dialog).getByRole("navigation", { name: "行動版導覽" }),
    ).toBeInTheDocument();
  });

  it("opens and closes the mobile menu accessibly", async () => {
    const user = userEvent.setup();
    render(
      <LocaleProvider>
        <SiteShell>
          <main>Content</main>
        </SiteShell>
      </LocaleProvider>,
    );

    const trigger = screen.getByRole("button", { name: "Open menu" });
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    await user.click(screen.getByRole("button", { name: "Close menu" }));

    expect(
      screen.queryByRole("button", { name: "Close menu" }),
    ).not.toBeInTheDocument();
  });

  it("contains focus in the mobile menu and returns it to the trigger", async () => {
    const user = userEvent.setup();
    render(
      <LocaleProvider>
        <SiteShell>
          <main>Content</main>
        </SiteShell>
      </LocaleProvider>,
    );

    const trigger = screen.getByRole("button", { name: "Open menu" });
    await user.click(trigger);

    const menu = screen.getByRole("dialog", { name: "Open menu" });
    const closeButton = within(menu).getByRole("button", {
      name: "Close menu",
    });
    const lastControl = Array.from(menu.querySelectorAll<HTMLElement>("a[href], button")).at(-1)!;
    expect(closeButton).toHaveFocus();

    await user.tab({ shift: true });
    expect(lastControl).toHaveFocus();
    await user.tab();
    expect(closeButton).toHaveFocus();

    await user.click(closeButton);
    expect(trigger).toHaveFocus();
  });

  it("isolates and restores the page while the mobile menu is open", async () => {
    const user = userEvent.setup();
    document.body.style.overflow = "clip";
    render(
      <LocaleProvider>
        <SiteShell>
          <main aria-hidden="false" data-testid="background-content">
            Content
          </main>
        </SiteShell>
      </LocaleProvider>,
    );

    const trigger = screen.getByRole("button", { name: "Open menu" });
    const background = screen.getByTestId("background-content");
    await user.click(trigger);

    const dialog = screen.getByRole("dialog", { name: "Open menu" });
    expect(background).toHaveAttribute("inert");
    expect(background).toHaveAttribute("aria-hidden", "true");
    expect(document.body.style.overflow).toBe("hidden");
    expect(dialog).not.toHaveAttribute("inert");
    expect(dialog).not.toHaveAttribute("aria-hidden", "true");

    await user.keyboard("{Escape}");

    expect(
      screen.queryByRole("dialog", { name: "Open menu" }),
    ).not.toBeInTheDocument();
    expect(background).not.toHaveAttribute("inert");
    expect(background).toHaveAttribute("aria-hidden", "false");
    expect(document.body.style.overflow).toBe("clip");
    expect(trigger).toHaveFocus();
    document.body.style.removeProperty("overflow");
  });

});
