import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Home from "../app/page";
import { LocaleProvider } from "../components/locale-provider";
import { SiteShell } from "../components/site-shell";
import { InternationalSite } from "../components/international-site";
import { API_PLATFORM_LINKS, API_PLATFORM_VENDORS } from "../lib/api-platform";
import { MODEL_CATALOG } from "../lib/models";

async function renderHome() {
  // The homepage reads live gateway status on the server; keep tests offline.
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
  const page = await Home();
  vi.unstubAllGlobals();
  return render(
    <LocaleProvider>
      <SiteShell>{page}</SiteShell>
    </LocaleProvider>,
  );
}

describe("model-first Power Champion homepage", () => {
  it("prioritizes model discovery and documentation, retaining enterprise infrastructure", async () => {
    await renderHome();
    const hero = screen.getByRole("region", {
      name: "Leading models. One key.",
    });
    expect(
      within(hero).getByRole("link", { name: "Get started" }),
    ).toHaveAttribute("href", "https://www.power-champion.ai/sign-up");
    expect(
      within(hero).getByRole("link", { name: "See models and prices" }),
    ).toHaveAttribute("href", "https://www.power-champion.ai/pricing");
    expect(
      within(hero).getByRole("link", { name: "Sign in" }),
    ).toHaveAttribute("href", "https://www.power-champion.ai/sign-in");
    expect(
      screen.getByRole("link", { name: "Explore GPU infrastructure" }),
    ).toHaveAttribute("href", "/infrastructure");
    expect(
      screen.getByRole("link", { name: "Check service availability" }),
    ).toHaveAttribute("href", "/status");
    expect(document.body).not.toHaveTextContent(
      /8 live models|99\.99%|Token access launching soon/,
    );
    // The model count is derived from the catalog, never hard-coded.
    expect(
      screen.getByRole("link", { name: `Explore all ${MODEL_CATALOG.length} models` }),
    ).toBeInTheDocument();
    expect(MODEL_CATALOG.some((model) => model.id === "glm-5.3-flash-uncensored")).toBe(true);
  });

  it("opens each lab's models on the API platform", async () => {
    await renderHome();
    const labs = within(screen.getByRole("region", { name: "Pick one and start" })).getAllByRole("listitem");
    expect(labs).toHaveLength(API_PLATFORM_VENDORS.length);
    const links = labs.map((lab) => within(lab).getByRole("link").getAttribute("href"));
    // The platform matches vendor names literally, including the two Chinese ones.
    expect(links.map((link) => new URL(link!).searchParams.get("vendor"))).toEqual([
      "Anthropic", "OpenAI", "Google", "DeepSeek", "Moonshot", "智谱", "MiniMax", "字节跳动",
    ]);
    expect(links.every((link) => link!.startsWith("https://www.power-champion.ai/pricing?vendor="))).toBe(true);
  });

  it("keeps the hero readable without WebGL", async () => {
    await renderHome();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Leading models. One key.");
    expect(screen.queryByRole("button", { name: "Pause animation" })).not.toBeInTheDocument();
  });

  it("explains that the API platform and the hosted models are separate services", async () => {
    await renderHome();
    const chooser = screen.getByRole("region", { name: "Two services. Pick the one that fits." });
    expect(chooser).toHaveTextContent("https://www.power-champion.ai/v1");
    expect(chooser).toHaveTextContent("https://b300.powerchampion.ai/v1");
    expect(chooser).toHaveTextContent("separate accounts, API keys and balances");
    expect(within(chooser).getByRole("link", { name: "Create a platform account" })).toHaveAttribute("href", API_PLATFORM_LINKS.signUp);
    expect(within(chooser).getByRole("link", { name: "Browse hosted models" })).toHaveAttribute("href", "/models");
  });

  it("filters model capabilities and keeps each billing unit explicit", async () => {
    const user = userEvent.setup();
    await renderHome();
    expect(
      within(screen.getByRole("article", { name: "GLM 5.2 FP8" })).getByText(
        "/ 1M input tokens",
      ),
    ).toBeVisible();
    expect(
      within(screen.getByRole("article", { name: "Flux Schnell" })).getByText(
        "/ image",
      ),
    ).toBeVisible();
    expect(
      within(
        screen.getByRole("article", { name: "Whisper Large v3" }),
      ).getByText("/ audio min"),
    ).toBeVisible();
    await user.click(screen.getByRole("button", { name: /^Vision$/ }));
    expect(screen.getByRole("article", { name: "Qwen3-VL 30B" })).toBeVisible();
    expect(
      screen.queryByRole("article", { name: "GLM 5.2 FP8" }),
    ).not.toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: "Search & retrieval" }),
    );
    expect(
      screen
        .getAllByRole("article")
        .filter((article) => article.classList.contains("hm-model")),
    ).toHaveLength(2);
    expect(
      screen.getByRole("link", { name: "Explore BGE-M3" }),
    ).toHaveAttribute("href", "/models/bge-m3");
  });

  it("switches and copies useful API examples without line numbers", async () => {
    const user = userEvent.setup();
    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue();
    await renderHome();
    await user.click(screen.getByRole("button", { name: "cURL" }));
    expect(
      screen.getByRole("region", { name: "cURL integration example" }),
    ).toHaveTextContent("POWER_CHAMPION_API_KEY");
    await user.click(screen.getByRole("button", { name: "Copy code" }));
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining(
        "curl https://www.power-champion.ai/v1/chat/completions",
      ),
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "Code copied to clipboard",
    );
    writeText.mockRestore();
  });

  it("offers a manual fallback when clipboard access is denied", async () => {
    const user = userEvent.setup();
    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockRejectedValue(new Error("denied"));
    await renderHome();
    await user.click(screen.getByRole("button", { name: "Copy code" }));
    expect(
      screen.getByText("Copy unavailable. Select and copy the code above."),
    ).toBeVisible();
    writeText.mockRestore();
  });

  it("switches the model string in the code sample and in what gets copied", async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    await renderHome();
    const models = within(screen.getByRole("group", { name: "Switch the model" }));
    expect(models.getByRole("button", { name: "Claude" })).toHaveAttribute("aria-pressed", "true");
    await user.click(models.getByRole("button", { name: "Gemini" }));
    const sample = screen.getByRole("region", { name: "Python integration example" });
    expect(sample).toHaveTextContent("gemini-4-argon");
    expect(sample).not.toHaveTextContent("claude-opus-5-5");
    await user.click(screen.getByRole("button", { name: /^Copy/ }));
    expect(writeText).toHaveBeenLastCalledWith(expect.stringContaining("gemini-4-argon"));
    writeText.mockRestore();
  });

  it("localizes model discovery and both services into Traditional Chinese", async () => {
    const user = userEvent.setup();
    const view = await renderHome();
    await user.click(within(screen.getByRole("banner")).getByRole("button", { name: "Language: English" }));
    expect(within(screen.getByRole("navigation", { name: "Website language" })).getByRole("link", { name: "繁體中文" })).toHaveAttribute("href", "/zh-Hant");
    view.unmount();
    window.history.replaceState({}, "", "/zh-Hant");
    render(<LocaleProvider><SiteShell><InternationalSite language="zh-Hant" section="" /></SiteShell></LocaleProvider>);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "主流模型， 一把金鑰。",
    );
    expect(screen.getByRole("button", { name: "圖像與音訊" })).toBeVisible();
    expect(screen.getByRole("link", { name: "探索算力服務" })).toHaveAttribute(
      "href",
      "/zh-Hant/infrastructure",
    );
    expect(screen.getByText("配置、容量與交付條件依專案確認。")).toBeVisible();
  });
});
