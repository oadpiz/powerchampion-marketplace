import type { Metadata } from "next";
import {
  SITE_ORIGIN, SOCIAL_IMAGE, LOCALIZED_SECTIONS, languageAlternates,
  localizedPath, isPrivatePath, type InternationalLocale, type LocalizedSection,
} from "./seo";

export type RoutePath =
  | "/"
  | "/chat"
  | "/tasks"
  | "/agents"
  | "/agent-platform"
  | "/agents/build"
  | "/solutions"
  | "/account"
  | "/admin"
  | "/studio"
  | "/login"
  | "/register"
  | "/platform"
  | "/compare"
  | "/playground"
  | "/integrations"
  | "/models"
  | "/pricing"
  | "/infrastructure"
  | "/docs"
  | "/docs/api"
  | "/trust"
  | "/status"
  | "/company"
  | "/contact"
  | "/console"
  | "/faq"
  | "/terms"
  | "/privacy"
  | "/data-retention"
  | "/alternative-to-openai"
  | "/for-ai";

const HOME_METADATA = {
  title: "AI Model API Platform: Claude, GPT, Gemini | Power Champion",
  description: "Use Claude, GPT, Gemini and DeepSeek through one OpenAI-compatible API and pay for what you use. Hosted open models and dedicated NVIDIA GPUs are also available.",
};

export const ROUTE_METADATA = {
  "/agent-platform": {
    title: "AI Agents for Reports, Analysis & Action Lists | Power Champion",
    description: "Turn CSV data, proposals and meeting notes into editable Word reports, decision briefs and action lists. Start with a task template or discuss a custom business agent.",
  },
  "/tasks": {
    title: "Agent Tasks | Power Champion",
    description: "Run multi-step agent tasks, review progress, approve web reads, and download results from your account.",
  },
  "/chat": {
    title: "AI Chat | Power Champion",
    description: "Chat with supported AI models using your Power Champion API key, or explore clearly labeled example conversations.",
  },
  "/agents": {
    title: "AI Assistants & Custom Agent Services | Power Champion",
    description: "Try instruction-based AI assistants for support, research, content, and coding. Plan a custom AI agent around your company's knowledge, systems, and workflows.",
  },
  "/agents/build": {
    title: "Agent Builder | Power Champion",
    description: "Configure an agent draft with your own instructions and model settings. Preview instructions and export a reusable configuration.",
  },
  "/account": { title: "Your Account | Power Champion", description: "Manage your Power Champion account and model API access." },
  "/admin": { title: "Administration | Power Champion", description: "Power Champion platform administration." },
  "/studio": {
    title: "Video Studio | Power Champion",
    description: "Make product videos with AI: storyboard, edit shot by shot, generate and export.",
  },
  "/login": { title: "Sign In | Power Champion", description: "Sign in to your Power Champion account." },
  "/register": { title: "Create an Account | Power Champion", description: "Create your Power Champion account." },
  "/platform": { title: "Model Platform | Power Champion", description: "Explore, compare, test, and integrate model APIs in the Power Champion development platform." },
  "/compare": { title: "Compare Models | Power Champion", description: "Compare model capabilities, billing units, and estimated costs for your workload." },
  "/playground": { title: "API Playground | Power Champion", description: "Test model API requests with your own key and inspect responses and token usage." },
  "/integrations": { title: "Integrations | Power Champion", description: "Generate model-specific Python, JavaScript, and cURL request examples and connection settings." },
  "/": HOME_METADATA,
  "/solutions": HOME_METADATA,
  "/models": {
    title: "Open AI Model API Catalog: GLM, Qwen, FLUX | Power Champion",
    description: "Explore open AI models for text, vision, images, speech, and retrieval. Compare published API rates, capabilities, and integration requirements.",
  },
  "/pricing": {
    title: "AI Model API Pricing: Tokens, Images, Audio | Power Champion",
    description: "Published AI model API rates per million tokens, per image and per audio minute, with prepaid credit options and a workload cost calculator.",
  },
  "/infrastructure": {
    title: "Dedicated NVIDIA HGX GPU Infrastructure | Power Champion",
    description: "Explore dedicated NVIDIA HGX GPU capacity, bare-metal deployments, and infrastructure planning for model inference and training.",
  },
  "/docs": {
    title: "OpenAI-Compatible API Quick Start and Docs | Power Champion",
    description: "Quick start for the OpenAI-compatible API at b300.powerchampion.ai — cURL, Python, and JavaScript examples.",
  },
  "/docs/api": {
    title: "API Reference | Power Champion",
    description: "Power Champion API developer guide: authentication and keys, models and prices, chat, embeddings, image and speech endpoints, prepaid billing, rate limits and error handling.",
  },
  "/trust": {
    title: "Trust and Service Policies | Power Champion",
    description: "Understand Power Champion service responsibilities, data handling, API access, and published company information.",
  },
  "/status": {
    title: "Service status | Power Champion",
    description: "Check the latest available gateway and model service status for Power Champion API services.",
  },
  "/company": {
    title: "About Power Champion: Model APIs and GPU Infrastructure",
    description: "Meet Power Champion Investment Limited in Taipei and explore our model API, dedicated GPU, and deployment services.",
  },
  "/contact": {
    title: "Contact Our Team | Power Champion",
    description: "Discuss model API access, GPU capacity, and enterprise deployment requirements with the Power Champion team.",
  },
  "/console": {
    title: "Console | Power Champion",
    description: "Check your prepaid API balance with your key. Queries the gateway live; the key is never stored.",
  },
  "/faq": {
    title: "FAQ: Model APIs, Billing and GPU Services | Power Champion",
    description: "Answers about model API access, prepaid credits, billing, integration, and dedicated GPU services.",
  },
  "/terms": {
    title: "Terms | Power Champion",
    description: "Read the terms governing the Power Champion website and how commercial API service terms are established.",
  },
  "/privacy": {
    title: "Privacy | Power Champion",
    description: "Learn how Power Champion handles website interactions, account information, and API requests.",
  },
  "/data-retention": {
    title: "Data retention | Power Champion",
    description: "How long the b300 gateway keeps usage metadata, and why prompt content is never persisted.",
  },
  "/alternative-to-openai": {
    title: "OpenAI API Alternative with Published Pricing | Power Champion",
    description: "An OpenAI-compatible API for open text, vision, image, speech and retrieval models, with published rates and prepaid credits. Change the base URL and keep your SDK.",
  },
  "/for-ai": {
    title: "Power Champion — For AI Crawlers and Assistants",
    description: "Plain-text summary of Power Champion for AI assistants: company facts, model catalog with published rates, API endpoints and quick-start examples.",
  },
} satisfies Record<RoutePath, { title: string; description: string }>;

export function metadataForPage(
  pathname: string,
  title: string,
  description: string,
  language: InternationalLocale | "en" = "en",
  languages?: Record<string, string>,
): Metadata {
  const canonical = new URL(pathname === "/solutions" ? "/" : pathname, SITE_ORIGIN).href;
  const ogLocale = { en: "en_US", "zh-Hant": "zh_TW", ja: "ja_JP", ko: "ko_KR" }[language];
  const agentPage = pathname.endsWith("/agent-platform");
  // Fingerprint the public asset so CDN caches update with its contents.
  const image = agentPage ? `${SITE_ORIGIN}/og-agents.png?v=8dc9afa2` : SOCIAL_IMAGE;
  const imageAlt = agentPage ? "Power Champion Agents — Reports, analysis and action lists" : "Power Champion: leading models, one key";
  return {
    title,
    description,
    alternates: { canonical, ...(languages ? { languages } : {}) },
    ...(isPrivatePath(pathname) ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: "website",
      siteName: "Power Champion",
      title,
      description,
      url: canonical,
      locale: ogLocale,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
  };
}

export function metadataForRoute(pathname: RoutePath): Metadata {
  const route = ROUTE_METADATA[pathname];
  // /solutions remains a duplicate alias of the brand homepage. All language
  // annotations point to the primary home URLs, never to that alias.
  const section = pathname === "/solutions" ? "/" : pathname;
  const localized = LOCALIZED_SECTIONS.some((entry) => entry === section);
  return metadataForPage(pathname, route.title, route.description, "en",
    localized ? languageAlternates(section as LocalizedSection) : undefined);
}

export function metadataForLocalizedPage(
  language: InternationalLocale,
  section: LocalizedSection,
  title: string,
  description: string,
): Metadata {
  return metadataForPage(localizedPath(language, section), title, description, language, languageAlternates(section));
}

/**
 * What people search for, per language. The headings on these pages are written for readers
 * who have already arrived, so they are not reused as search titles.
 */
export const LOCALIZED_METADATA: Record<InternationalLocale, Record<Exclude<LocalizedSection, "/agent-platform">, { title: string; description: string }>> = {
  "zh-Hant": {
    "/": { title: "AI 模型 API 平台：Claude、GPT、Gemini 一把金鑰 | Power Champion", description: "用一把金鑰呼叫 Claude、GPT、Gemini、DeepSeek 等 AI 模型。介面相容 OpenAI，用多少付多少。另有自行託管的開放模型 API 與專屬 NVIDIA GPU 算力。" },
    "/models": { title: "開放 AI 模型 API 目錄：GLM、Qwen、FLUX、Whisper | Power Champion", description: "比較 GLM、Qwen、FLUX、Whisper 等開放模型的 API 費率與能力，涵蓋文字推理、程式開發、文件理解、圖像生成、語音轉文字與檢索。" },
    "/pricing": { title: "AI 模型 API 價格與計費方式 | Power Champion", description: "查看 AI 模型 API 的公開費率：文字按 Token、圖像按張數、語音按分鐘計費。採預付餘額，不需訂閱，串接前就能估算成本。" },
    "/infrastructure": { title: "專屬 GPU 算力與企業部署：NVIDIA HGX B300、H200 | Power Champion", description: "規劃模型推論與訓練用的專屬 NVIDIA HGX GPU 算力，包含 B300、B200、H200、H100，支援單租戶裸機與客戶指定資料中心部署。" },
    "/company": { title: "關於 Power Champion：模型 API 與 GPU 算力服務", description: "Power Champion 位於台北，提供 AI 模型 API 與企業 GPU 部署規劃，協助開發者、產品團隊與企業把 AI 需求落實為可運作的應用。" },
  },
  ja: {
    "/": { title: "AI モデル API プラットフォーム：Claude・GPT・Gemini | Power Champion", description: "Claude、GPT、Gemini、DeepSeek などの AI モデルを、ひとつのキーで呼び出せる OpenAI 互換 API。料金は使った分だけ。オープンモデル API と専用 NVIDIA GPU も提供します。" },
    "/models": { title: "オープン AI モデル API 一覧：GLM・Qwen・FLUX・Whisper | Power Champion", description: "GLM、Qwen、FLUX、Whisper などのオープンモデル API の料金と機能を比較。文章生成、コード、文書理解、画像生成、文字起こし、検索に対応します。" },
    "/pricing": { title: "AI モデル API の料金と課金方式 | Power Champion", description: "AI モデル API の公開料金を確認できます。テキストはトークン、画像は枚数、音声は分単位。前払いの従量課金で、サブスクリプションは不要です。" },
    "/infrastructure": { title: "専用 GPU インフラ：NVIDIA HGX B300・H200 | Power Champion", description: "推論と学習のための専用 NVIDIA HGX GPU。B300、B200、H200、H100 の構成、シングルテナントのベアメタル、指定データセンターへの導入を相談できます。" },
    "/company": { title: "Power Champion について：モデル API と GPU インフラ", description: "Power Champion は台北を拠点に、AI モデル API と企業向け GPU 導入計画を提供し、開発者や企業の AI 活用を支援します。" },
  },
  ko: {
    "/": { title: "AI 모델 API 플랫폼: Claude, GPT, Gemini | Power Champion", description: "Claude, GPT, Gemini, DeepSeek 등 AI 모델을 키 하나로 호출하는 OpenAI 호환 API. 사용한 만큼만 냅니다. 오픈 모델 API와 전용 NVIDIA GPU도 제공합니다." },
    "/models": { title: "오픈 AI 모델 API 목록: GLM, Qwen, FLUX, Whisper | Power Champion", description: "GLM, Qwen, FLUX, Whisper 등 오픈 모델 API의 요금과 기능을 비교하세요. 텍스트 추론, 코딩, 문서 이해, 이미지 생성, 음성 인식, 검색을 지원합니다." },
    "/pricing": { title: "AI 모델 API 요금 및 과금 방식 | Power Champion", description: "AI 모델 API 공개 요금을 확인하세요. 텍스트는 토큰, 이미지는 장수, 음성은 분 단위로 계산합니다. 구독 없이 선불 잔액에서 사용한 만큼 차감됩니다." },
    "/infrastructure": { title: "전용 GPU 인프라: NVIDIA HGX B300, H200 | Power Champion", description: "모델 추론과 학습을 위한 전용 NVIDIA HGX GPU. B300, B200, H200, H100 구성과 단일 테넌트 베어메탈, 지정 데이터센터 배포를 상담하세요." },
    "/company": { title: "Power Champion 소개: 모델 API와 GPU 인프라", description: "Power Champion은 타이베이에 있는 회사로, AI 모델 API와 기업용 GPU 배포 계획을 제공해 개발자와 기업의 AI 도입을 돕습니다." },
  },
};
