"use client";

import { useLocale } from "../components/locale-provider";

const SUGGESTED_LINKS = [
  { href: "/", labelEn: "Home", labelZh: "首頁", descEn: "Models, GPUs and agents at a glance", descZh: "一次看懂模型、算力與智能體" },
  { href: "/models", labelEn: "Models", labelZh: "模型", descEn: "Browse leading models by brand", descZh: "依品牌查看主流模型" },
  { href: "/pricing", labelEn: "Pricing", labelZh: "價格", descEn: "How each service is billed", descZh: "每項服務的計費方式" },
  { href: "/infrastructure", labelEn: "GPU infrastructure", labelZh: "GPU 算力", descEn: "Plan dedicated GPU capacity", descZh: "規劃專屬 GPU 算力" },
  { href: "/agent-platform", labelEn: "Custom agents", labelZh: "客製智能體", descEn: "Reports and action lists from your data", descZh: "把資料整理成報告與行動清單" },
  { href: "/contact", labelEn: "Contact", labelZh: "聯絡", descEn: "Tell us about your project", descZh: "告訴我們你的專案" },
] as const;

export default function NotFound() {
  const { locale } = useLocale();
  const isEn = locale === "en";

  return (
    <main className="not-found-page" id="main-content">
      <section className="not-found-hero">
        <p className="eyebrow">404</p>
        <h1>{isEn ? "This page could not be found." : "找不到此頁面。"}</h1>
        <p className="not-found-lead">
          {isEn
            ? "The page you're looking for doesn't exist or may have been moved. Try one of these instead:"
            : "你尋找的頁面不存在或可能已被移動。請嘗試以下連結："}
        </p>
      </section>
      <nav aria-label={isEn ? "Suggested pages" : "建議頁面"} className="not-found-links">
        {SUGGESTED_LINKS.map((link) => (
          <a key={link.href} href={link.href} className="not-found-link-card">
            <span className="not-found-link-label">{isEn ? link.labelEn : link.labelZh}</span>
            <span className="not-found-link-desc">{isEn ? link.descEn : link.descZh}</span>
          </a>
        ))}
      </nav>
    </main>
  );
}
