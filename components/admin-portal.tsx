"use client";

import Link from "next/link";
import type { AdminSection } from "../lib/admin-sections";
import { PortalError, type PortalUser } from "../lib/portal-client";
import { AdminAllocationSection } from "./admin-allocation-section";
import { AdminEngineersSection } from "./admin-engineers-section";
import { AuditSection } from "./admin-audit-section";
import { CreditsSection } from "./admin-credits-section";
import { CustomersSection } from "./admin-customers-section";
import { AdminGatewaySection } from "./admin-gateway-section";
import { AdminKeysSection } from "./admin-keys-section";
import { AdminPersonasSection } from "./admin-personas-section";
import { AdminRedeemSection } from "./admin-redeem-section";
import { AdminStudioSection } from "./admin-studio-section";
import { OverviewSection } from "./admin-overview-section";
import { AdminUsageSection } from "./admin-usage-section";
import { AdminVoiceSection } from "./admin-voice-section";
import { useLocale } from "./locale-provider";
import { ResourceState, usePortalResource } from "./admin-resource";
import { AdminSecuritySection } from "./admin-security-section";
import { API_PLATFORM_LINKS } from "../lib/api-platform";

export type { AdminSection };

export function AdminPortal({
  section = "overview",
}: {
  section?: AdminSection;
}) {
  const zh = useLocale().locale === "zh";
  const session = usePortalResource<{ user: PortalUser }>("/session");
  const navigation: {
    section: AdminSection;
    href: string;
    en: string;
    zh: string;
  }[] = [
    { section: "overview", href: "/admin", en: "Overview", zh: "總覽" },
    {
      section: "customers",
      href: "/admin/customers",
      en: "Customers",
      zh: "客戶",
    },
    { section: "keys", href: "/admin/keys", en: "API keys", zh: "金鑰" },
    { section: "redeem", href: "/admin/redeem", en: "Redeem codes", zh: "兌換碼" },
    { section: "usage", href: "/admin/usage", en: "Usage", zh: "用量" },
    { section: "gateway", href: "/admin/gateway", en: "Gateway", zh: "閘道" },
    { section: "personas", href: "/admin/personas", en: "Personas", zh: "人設" },
    {
      section: "allocation",
      href: "/admin/allocation",
      en: "Node allocation",
      zh: "機台分配",
    },
    { section: "engineers", href: "/admin/engineers", en: "Engineers", zh: "工程師" },
    { section: "voice", href: "/admin/voice", en: "Phone agent", zh: "電話客服" },
    {
      section: "credits",
      href: "/admin/credits",
      en: "Credit requests",
      zh: "儲值申請",
    },
    { section: "studio", href: "/admin/studio", en: "Video studio", zh: "影片工作室" },
    { section: "audit", href: "/admin/audit", en: "Audit log", zh: "操作紀錄" },
    { section: "security", href: "/admin/security", en: "Change password", zh: "變更密碼" },
  ];
  const signedOut =
    session.error instanceof PortalError && session.error.status === 401;
  const forbidden =
    (session.error instanceof PortalError && session.error.status === 403) ||
    (session.data !== null && session.data.user.role !== "admin");
  const authorized = session.data?.user.role === "admin";
  return (
    <div className="admin-content">
      <h1 className="admin-content-title">
        {
          navigation.find((item) => item.section === section)?.[
            zh ? "zh" : "en"
          ]
        }
      </h1>
      {session.loading ? (
        <div className="portal-panel" role="status">
          <p>{zh ? "正在確認管理員權限…" : "Checking administrator access…"}</p>
        </div>
      ) : signedOut ? (
        <section className="portal-panel">
          <h2>
            {zh
              ? "請以管理員帳號登入"
              : "Sign in with an administrator account"}
          </h2>
          <p>
            {zh
              ? "登入後才可存取客戶資料與管理工具。"
              : "Sign in to access customer records and administration tools."}
          </p>
          <Link
            className="portal-button"
            href={`/login?next=${encodeURIComponent(navigation.find((item) => item.section === section)?.href ?? "/admin")}`}
          >
            {zh ? "登入" : "Sign in"}
          </Link>
        </section>
      ) : forbidden ? (
        <section className="portal-panel">
          <h2>
            {zh ? "此頁面僅供管理員使用" : "Administrator access required"}
          </h2>
          <p>
            {zh
              ? "目前帳號沒有管理後台權限。模型、API 金鑰與客戶帳戶請使用 AI API 平台。"
              : "This account does not have administration permissions. Models, API keys and customer accounts are on the AI API platform."}
          </p>
          <a className="portal-button" href={API_PLATFORM_LINKS.home}>
            {zh ? "前往 AI API 平台" : "Go to the AI API platform"}
          </a>
        </section>
      ) : session.error ? (
        <ResourceState {...session}>{null}</ResourceState>
      ) : authorized ? (
        <>
          {section === "overview" && <OverviewSection />}
          {section === "customers" && (
            <CustomersSection currentUserId={session.data?.user.id} />
          )}
          {section === "keys" && <AdminKeysSection />}
          {section === "redeem" && <AdminRedeemSection />}
          {section === "usage" && <AdminUsageSection />}
          {section === "gateway" && <AdminGatewaySection />}
          {section === "personas" && <AdminPersonasSection />}
          {section === "allocation" && <AdminAllocationSection />}
          {section === "engineers" && <AdminEngineersSection />}
          {section === "voice" && <AdminVoiceSection />}
          {section === "credits" && <CreditsSection />}
          {section === "studio" && <AdminStudioSection />}
          {section === "audit" && <AuditSection />}
          {section === "security" && <AdminSecuritySection />}
        </>
      ) : null}
    </div>
  );
}
