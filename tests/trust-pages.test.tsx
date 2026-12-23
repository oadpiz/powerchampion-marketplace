import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";
import FaqPage from "../app/faq/page";
import DataRetentionPage from "../app/data-retention/page";
import PrivacyPage from "../app/privacy/page";
import TermsPage from "../app/terms/page";
import { InfrastructureContent } from "../components/infrastructure-content";
import { InternationalSite } from "../components/international-site";
import { LiveStatusContent } from "../components/live-status-content";
import { LocaleProvider } from "../components/locale-provider";
import { SiteShell } from "../components/site-shell";
import { TrustContent } from "../components/trust-content";
import type { GatewayStatus } from "../lib/gateway-status";

function gatewayWith(status: GatewayStatus["status"]): GatewayStatus {
  return {
    status,
    summary: status,
    updated: 0,
    uptime_window_days: 1,
    models: [{ id: "m", name: "m", ready: status === "ok", context_length: null, uptime: null }],
  };
}

function localized(ui: ReactNode) {
  return render(<LocaleProvider>{ui}</LocaleProvider>);
}

describe("public trust pages", () => {
  it("renders launch-safe policy and status routes", () => {
    // Simulate the server component's offline fallback: gateway unreachable,
    // backend readiness rows must show "Not verified" — not "Ready".
    localized(<LiveStatusContent gateway={null} fetchedAt={0} />);
    expect(screen.getByRole("heading", { level: 1, name: "Service status" })).toBeVisible();
    expect(screen.getByText("Inference API").closest("li")).toHaveTextContent("Not verified");
    expect(screen.getByText("Payments").closest("li")).toHaveTextContent("Not verified");
    expect(screen.queryByText(/all systems operational/i)).not.toBeInTheDocument();
    expect(screen.getByText(/unreachable/i)).toBeVisible();
  });

  it("reports a gateway outage as not-ready, never a surviving ready claim", () => {
    localized(<LiveStatusContent gateway={gatewayWith("down")} fetchedAt={0} />);
    expect(screen.getByText("Inference API").closest("li")).toHaveTextContent("Not ready");
  });

  it("reports gateway ok as ready while payments stay unverified", () => {
    localized(<LiveStatusContent gateway={gatewayWith("ok")} fetchedAt={0} />);
    expect(screen.getByText("Inference API").closest("li")).toHaveTextContent("Ready");
    expect(screen.getByText("Payments").closest("li")).toHaveTextContent("Not verified");
    expect(screen.getByText("Usage accounting").closest("li")).toHaveTextContent("Not verified");
  });

  it("offers accessible bilingual FAQ disclosures", async () => {
    const user = userEvent.setup();
    localized(<FaqPage />);
    const question = screen.getByRole("button", { name: /Where do I get an API key/i });
    expect(question).toHaveAttribute("aria-expanded", "false");
    await user.click(question);
    expect(question).toHaveAttribute("aria-expanded", "true");
  });

  it.each([[<TermsPage key="terms" />, /commercial terms for API usage are formed when a key is issued/i], [<PrivacyPage key="terms" />, /forwarded through this site.*fixed Power Champion gateway/i]])(
    "preserves the live-service boundary",
    (page, boundary) => {
      localized(page);
      expect(screen.getByText(boundary)).toBeVisible();
    },
  );

  it("renders the data retention policy with its no-persistence boundary", () => {
    localized(<DataRetentionPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/data retention/i);
    expect(screen.getByRole("heading", { level: 2, name: "Usage metadata" })).toBeVisible();
    expect(screen.getByText(/not written to persistent storage/i)).toBeVisible();
  });

  it("renders the published infrastructure stages without unverified live claims", async () => {
    const user = userEvent.setup();
    window.history.replaceState({}, "", "/infrastructure");
    const english = render(
      <LocaleProvider>
        <SiteShell><InfrastructureContent /></SiteShell>
      </LocaleProvider>,
    );

    expect(screen.getByRole("heading", { level: 1, name: /Compute, shaped around your workload/i })).toBeVisible();
    expect(screen.getAllByText(/counterparty-reported expected hosting capacity; not live or completed deployment/i)).not.toHaveLength(0);
    expect(document.body).not.toHaveTextContent(/b300\.powerchampion/);
    expect(screen.getByRole("link", { name: "Deployment review" })).toHaveAttribute("href", "/contact");

    await user.click(within(screen.getByRole("banner")).getByRole("button", { name: "Language: English" }));
    expect(within(screen.getByRole("navigation", { name: "Website language" })).getByRole("link", { name: "繁體中文" })).toHaveAttribute("href", "/zh-Hant/infrastructure");
    english.unmount();
    window.history.replaceState({}, "", "/zh-Hant/infrastructure");
    render(<LocaleProvider><InternationalSite language="zh-Hant" section="infrastructure" /></LocaleProvider>);
    expect(screen.getByRole("heading", { level: 1, name: "為你的工作負載，規劃算力。" })).toBeVisible();
    expect(screen.getByText(/不代表即時庫存.*均須以專案提案確認/)).toBeVisible();
  });

  it("renders the trust evidence sections with policy and source links", () => {
    localized(<TrustContent />);

    expect(screen.getByRole("heading", { level: 1, name: "Evidence before promises." })).toBeVisible();
    expect(screen.getByRole("heading", { level: 2, name: "Data on this website" })).toBeVisible();
    expect(screen.getByRole("heading", { level: 2, name: "Models and providers" })).toBeVisible();
    expect(screen.getByRole("heading", { level: 2, name: "Project commitments" })).toBeVisible();
    expect(screen.getByRole("heading", { level: 2, name: "Policies and sources" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/privacy");
    expect(screen.getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/terms");
    expect(screen.getByRole("link", { name: "Company" })).toHaveAttribute("href", "/company");
    expect(document.body).not.toHaveTextContent(/\b(?:SOC 2|ISO|GDPR|uptime|availability)\b/i);
  });

});
