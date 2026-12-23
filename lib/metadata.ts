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
  description: "Use Claude, GPT, Gemini and DeepSeek through one OpenAI-compatible API and pay for what you use. We also plan dedicated NVIDIA GPUs and build custom AI agents.",
};

export const ROUTE_METADATA = {
  "/agent-platform": {
    title: "AI Agents for Reports, Analysis & Action Lists | Power Champion",
    description: "Custom AI agents that turn CSV data, proposals and meeting notes into editable Word reports, decision briefs and action lists, built around your team's workflow.",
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
  "/login": { title: "Administrator Sign-in | Power Champion", description: "Sign in to Power Champion administration." },
  "/register": { title: "Create an Account | Power Champion", description: "Create your Power Champion account." },
  "/platform": { title: "Model Platform | Power Champion", description: "Explore, compare, test, and integrate model APIs in the Power Champion development platform." },
  "/compare": { title: "Compare Models | Power Champion", description: "Compare model capabilities, billing units, and estimated costs for your workload." },
  "/playground": { title: "API Playground | Power Champion", description: "Test model API requests with your own key and inspect responses and token usage." },
  "/integrations": { title: "Integrations | Power Champion", description: "Generate model-specific Python, JavaScript, and cURL request examples and connection settings." },
  "/": HOME_METADATA,
  "/solutions": HOME_METADATA,
  "/models": {
    title: "Claude, GPT, Gemini and DeepSeek Models on One API | Power Champion",
    description: "Browse Claude, GPT, Gemini, DeepSeek, Kimi, GLM, MiniMax and Seedance models on the Power Champion AI API platform, and connect with one OpenAI-compatible API.",
  },
  "/pricing": {
    title: "AI Model API, GPU and Agent Pricing | Power Champion",
    description: "How Power Champion services are billed: pay-per-use model APIs with prices listed on the AI API platform, and project quotes for dedicated GPUs and custom agents.",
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
    description: "How this website handles data, where Power Champion's published figures come from, and which terms are confirmed in a written proposal.",
  },
  "/status": {
    title: "Service status | Power Champion",
    description: "Check the latest available gateway and model service status for Power Champion API services.",
  },
  "/company": {
    title: "About Power Champion: GPU Infrastructure and AI Agents",
    description: "Meet Power Champion Investment Limited in Taipei: dedicated GPU infrastructure, custom AI agents and an AI API platform for leading models.",
  },
  "/contact": {
    title: "Contact Our Team | Power Champion",
    description: "Talk to the Power Champion team about dedicated GPU capacity, custom AI agents, enterprise deployment and the AI API platform.",
  },
  "/console": {
    title: "Console | Power Champion",
    description: "Check your prepaid API balance with your key. Queries the gateway live; the key is never stored.",
  },
  "/faq": {
    title: "FAQ: API Keys, GPU Quotes and Custom Agents | Power Champion",
    description: "Answers about API keys and model prices, dedicated GPU quotes, custom AI agents, and how this website handles your information.",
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
    "/": { title: "AI 模型 API 平台：Claude、GPT、Gemini 一把金鑰 | Power Champion", description: "用一把金鑰呼叫 Claude、GPT、Gemini、DeepSeek 等 AI 模型。介面相容 OpenAI，用多少付多少。另提供專屬 NVIDIA GPU 算力與客製智能體。" },
    "/models": { title: "Claude、GPT、Gemini、DeepSeek 模型，同一個 API | Power Champion", description: "查看 AI API 平台上的 Claude、GPT、Gemini、DeepSeek、Kimi、GLM、MiniMax 與 Seedance 模型，透過相容 OpenAI 的 API 開始使用。" },
    "/pricing": { title: "AI 模型 API、GPU 算力與智能體價格 | Power Champion", description: "了解各項服務的計費方式：模型 API 依用量付費，價格列在 AI API 平台；專屬 GPU 算力與客製智能體依專案報價。" },
    "/infrastructure": { title: "專屬 GPU 算力與企業部署：NVIDIA HGX B300、H200 | Power Champion", description: "規劃模型推論與訓練用的專屬 NVIDIA HGX GPU 算力，包含 B300、B200、H200、H100，支援單租戶裸機與客戶指定資料中心部署。" },
    "/company": { title: "關於 Power Champion：GPU 算力、智能體與 AI API 平台", description: "Power Champion 位於台北，提供專屬 GPU 算力、客製智能體與 AI API 平台，協助產品團隊與企業把 AI 需求落實為可運作的應用。" },
  },
  ja: {
    "/": { title: "AI モデル API プラットフォーム：Claude・GPT・Gemini | Power Champion", description: "Claude、GPT、Gemini、DeepSeek などの AI モデルを、ひとつのキーで呼び出せる OpenAI 互換 API。料金は使った分だけ。専用 NVIDIA GPU とカスタムエージェントも提供します。" },
    "/models": { title: "Claude・GPT・Gemini・DeepSeek をひとつの API で | Power Champion", description: "AI API プラットフォームで使える Claude、GPT、Gemini、DeepSeek、Kimi、GLM、MiniMax、Seedance のモデルを確認し、OpenAI 互換 API で使い始められます。" },
    "/pricing": { title: "AI モデル API・GPU・エージェントの料金 | Power Champion", description: "サービスごとの料金体系をご案内します。モデル API は従量課金で、料金は AI API プラットフォームに掲載。専用 GPU とカスタムエージェントは案件ごとに見積もります。" },
    "/infrastructure": { title: "専用 GPU インフラ：NVIDIA HGX B300・H200 | Power Champion", description: "推論と学習のための専用 NVIDIA HGX GPU。B300、B200、H200、H100 の構成、シングルテナントのベアメタル、指定データセンターへの導入を相談できます。" },
    "/company": { title: "Power Champion について：GPU インフラと AI エージェント", description: "Power Champion は台北を拠点に、専用 GPU、カスタムエージェント、AI API プラットフォームを提供し、製品チームと企業の AI 活用を支援します。" },
  },
  ko: {
    "/": { title: "AI 모델 API 플랫폼: Claude, GPT, Gemini | Power Champion", description: "Claude, GPT, Gemini, DeepSeek 등 AI 모델을 키 하나로 호출하는 OpenAI 호환 API. 사용한 만큼만 냅니다. 전용 NVIDIA GPU와 맞춤형 에이전트도 제공합니다." },
    "/models": { title: "Claude, GPT, Gemini, DeepSeek를 API 하나로 | Power Champion", description: "AI API 플랫폼에서 쓸 수 있는 Claude, GPT, Gemini, DeepSeek, Kimi, GLM, MiniMax, Seedance 모델을 살펴보고 OpenAI 호환 API로 시작하세요." },
    "/pricing": { title: "AI 모델 API, GPU, 에이전트 요금 | Power Champion", description: "서비스별 과금 방식을 안내합니다. 모델 API는 사용한 만큼 결제하며 요금은 AI API 플랫폼에 있습니다. 전용 GPU와 맞춤형 에이전트는 프로젝트별로 견적을 드립니다." },
    "/infrastructure": { title: "전용 GPU 인프라: NVIDIA HGX B300, H200 | Power Champion", description: "모델 추론과 학습을 위한 전용 NVIDIA HGX GPU. B300, B200, H200, H100 구성과 단일 테넌트 베어메탈, 지정 데이터센터 배포를 상담하세요." },
    "/company": { title: "Power Champion 소개: GPU 인프라와 AI 에이전트", description: "Power Champion은 타이베이에서 전용 GPU, 맞춤형 에이전트, AI API 플랫폼을 제공하며 제품 팀과 기업의 AI 활용을 돕습니다." },
  },
};
