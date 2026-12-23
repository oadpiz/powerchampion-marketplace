import type { InternationalLanguage } from "./languages";

/**
 * The Power Champion AI API platform is a separate service on its own domain.
 * It has its own accounts, keys and balance; nothing here shares state with it.
 */
export const API_PLATFORM_ORIGIN = "https://www.power-champion.ai";
export const API_PLATFORM_LINKS = {
  home: `${API_PLATFORM_ORIGIN}/`,
  models: `${API_PLATFORM_ORIGIN}/pricing`,
  signUp: `${API_PLATFORM_ORIGIN}/sign-up`,
  signIn: `${API_PLATFORM_ORIGIN}/sign-in`,
  baseUrl: `${API_PLATFORM_ORIGIN}/v1`,
} as const;

/** This site's own gateway, which serves the open models we host. */
export const HOSTED_BASE_URL = "https://b300.powerchampion.ai/v1";

/**
 * Vendors in the platform's public catalogue, checked 2026-12-23. `filter` is the vendor's
 * exact name there, because the platform matches it literally.
 */
export const API_PLATFORM_VENDORS = [
  { id: "anthropic", filter: "Anthropic", family: "Claude", models: ["Opus 5.5", "Sonnet 5.5", "Haiku 5.5"], kind: "text", colour: "#ff7a3d" },
  { id: "openai", filter: "OpenAI", family: "GPT", models: ["GPT-5.5", "GPT-5.4", "GPT-5.2"], kind: "text", colour: "#14c79a" },
  { id: "google", filter: "Google", family: "Gemini", models: ["Gemini 4 Argon", "Hydrogen", "Carbon"], kind: "text", colour: "#3f7bff" },
  { id: "deepseek", filter: "DeepSeek", family: "DeepSeek", models: ["V4 Pro", "V4 Flash"], kind: "text", colour: "#4d5bff" },
  { id: "moonshot", filter: "Moonshot", family: "Kimi", models: ["K3.1 Pro", "K3", "K2.7 Code"], kind: "text", colour: "#8a8fb0" },
  { id: "zhipu", filter: "智谱", family: "GLM", models: ["GLM-5.3 Flash", "GLM-5.2"], kind: "text", colour: "#1f9dff" },
  { id: "minimax", filter: "MiniMax", family: "MiniMax", models: ["M3", "M2.7"], kind: "text", colour: "#ff3d71" },
  { id: "bytedance", filter: "字节跳动", family: "Seedance", models: ["Seedance 2.0"], kind: "video", colour: "#a24bff" },
] as const;

/** Model names offered in the homepage code sample, as the platform spells them. */
export const API_PLATFORM_SAMPLE_MODELS = [
  { family: "Claude", id: "claude-opus-5-5", colour: "#a83c0c" },
  { family: "GPT", id: "gpt-5.5", colour: "#0b6b51" },
  { family: "Gemini", id: "gemini-4-argon", colour: "#2355c9" },
  { family: "DeepSeek", id: "deepseek-v4-pro-0813", colour: "#4344cf" },
] as const;

/** The platform's model list, filtered to one vendor. */
export function vendorModelsUrl(vendor: { filter: string }) {
  return `${API_PLATFORM_LINKS.models}?vendor=${encodeURIComponent(vendor.filter)}`;
}
export type ApiPlatformVendor = (typeof API_PLATFORM_VENDORS)[number];

type Language = InternationalLanguage | "en";
type Row = { label: string; platform: string; hosted: string };
export type ApiPlatformCopy = {
  /** Short name used in navigation. */
  name: string;
  title: readonly [string, string];
  lead: string;
  open: string;
  start: string;
  prices: string;
  haveAccount: string;
  signIn: string;
  vendorsTitle: string;
  video: string;
  pause: string;
  play: string;
  switchModel: string;
  vendors: Record<ApiPlatformVendor["id"], string>;
  seeModels: string;
  chooseTitle: string;
  chooseLead: string;
  compareLabel: string;
  platformColumn: string;
  hostedColumn: string;
  rows: readonly Row[];
  baseUrl: string;
  signUp: string;
  hostedAction: string;
  separateNote: string;
  devPlatformNote: string;
};

const VENDORS_LATIN = {
  anthropic: "Anthropic",
  openai: "OpenAI",
  google: "Google",
  deepseek: "DeepSeek",
  moonshot: "Moonshot AI",
  zhipu: "Zhipu AI",
  minimax: "MiniMax",
  bytedance: "ByteDance",
};

export const API_PLATFORM_COPY: Record<Language, ApiPlatformCopy> = {
  en: {
    name: "AI API platform",
    title: ["Leading models.", "One key."],
    lead: "Claude, GPT, Gemini and DeepSeek, all on the same API. Pay for what you use.",
    open: "Go to the API platform",
    start: "Get started",
    prices: "See models and prices",
    haveAccount: "Already have an account?",
    signIn: "Sign in",
    vendorsTitle: "Pick one and start",
    video: "video generation",
    pause: "Pause animation",
    play: "Play animation",
    switchModel: "Switch the model",
    vendors: VENDORS_LATIN,
    seeModels: "See all models and prices",
    chooseTitle: "Two services. Pick the one that fits.",
    chooseLead: "Use the API platform to reach many commercial models with one key. Use our own hosting when you need open models or dedicated GPUs.",
    compareLabel: "Comparison of the two services",
    platformColumn: "AI API platform",
    hostedColumn: "Hosted open models and GPUs",
    rows: [
      { label: "Models", platform: "Claude, GPT, Gemini, DeepSeek, Kimi, GLM, MiniMax, Seedance", hosted: "GLM, Qwen, FLUX, Whisper, BGE and other open models" },
      { label: "Good for", platform: "Comparing and switching between model providers", hosted: "Open models, dedicated GPUs and custom deployments" },
      { label: "Billing", platform: "Pay per use, at the rates listed on the platform", hosted: "Prepaid balance, pay per use. Dedicated GPUs are quoted per project" },
    ],
    baseUrl: "Base URL",
    signUp: "Create a platform account",
    hostedAction: "Browse hosted models",
    separateNote: "The two services use separate accounts, API keys and balances.",
    devPlatformNote: "Looking for Claude, GPT or Gemini? Use the AI API platform instead.",
  },
  "zh-Hant": {
    name: "AI API 平台",
    title: ["主流模型，", "一把金鑰。"],
    lead: "Claude、GPT、Gemini、DeepSeek，全部接在同一個 API 上。用多少，付多少。",
    open: "前往 AI API 平台",
    start: "開始使用",
    prices: "看模型與價格",
    haveAccount: "已經有帳號？",
    signIn: "登入",
    vendorsTitle: "選一個，馬上開始",
    video: "影片生成",
    pause: "暫停動畫",
    play: "播放動畫",
    switchModel: "切換模型",
    vendors: { ...VENDORS_LATIN, zhipu: "智譜 AI", bytedance: "字節跳動" },
    seeModels: "查看全部模型與價格",
    chooseTitle: "兩種服務，依需求選擇",
    chooseLead: "想用一把金鑰呼叫多家商用模型，請用 AI API 平台。需要開放模型或專屬 GPU，請用我們自行託管的服務。",
    compareLabel: "兩種服務比較",
    platformColumn: "AI API 平台",
    hostedColumn: "自有開放模型與 GPU",
    rows: [
      { label: "模型", platform: "Claude、GPT、Gemini、DeepSeek、Kimi、GLM、MiniMax、Seedance", hosted: "GLM、Qwen、FLUX、Whisper、BGE 等開放模型" },
      { label: "適合", platform: "比較並切換多家模型供應商", hosted: "開放模型、專屬 GPU 與客製部署" },
      { label: "計費", platform: "依用量付費，費率列在平台上", hosted: "預付餘額、依用量扣款；專屬 GPU 依專案報價" },
    ],
    baseUrl: "API 網址",
    signUp: "註冊平台帳號",
    hostedAction: "瀏覽自有模型",
    separateNote: "兩種服務的帳號、API 金鑰與餘額各自獨立。",
    devPlatformNote: "要用 Claude、GPT 或 Gemini？請改用 AI API 平台。",
  },
  ja: {
    name: "AI API プラットフォーム",
    title: ["主要な AI モデルを、", "ひとつのキーで。"],
    lead: "Claude、GPT、Gemini、DeepSeek を同じ API から。料金は使った分だけ。",
    open: "AI API プラットフォームへ",
    start: "使ってみる",
    prices: "モデルと料金を見る",
    haveAccount: "アカウントをお持ちの方は",
    signIn: "ログイン",
    vendorsTitle: "選んで、すぐ始める",
    video: "動画生成",
    pause: "アニメーションを停止",
    play: "アニメーションを再生",
    switchModel: "モデルを切り替える",
    vendors: VENDORS_LATIN,
    seeModels: "全モデルと料金を見る",
    chooseTitle: "2 つのサービスから選べます",
    chooseLead: "多くの商用モデルをひとつのキーで使うなら AI API プラットフォーム。オープンモデルや専用 GPU が必要なら、当社のホスティングをご利用ください。",
    compareLabel: "2 つのサービスの比較",
    platformColumn: "AI API プラットフォーム",
    hostedColumn: "自社ホストのオープンモデルと GPU",
    rows: [
      { label: "モデル", platform: "Claude、GPT、Gemini、DeepSeek、Kimi、GLM、MiniMax、Seedance", hosted: "GLM、Qwen、FLUX、Whisper、BGE などのオープンモデル" },
      { label: "用途", platform: "複数のモデル提供元の比較と切り替え", hosted: "オープンモデル、専用 GPU、個別導入" },
      { label: "料金", platform: "従量課金。料金はプラットフォームに掲載", hosted: "プリペイド残高からの従量課金。専用 GPU は案件ごとに見積もり" },
    ],
    baseUrl: "Base URL",
    signUp: "プラットフォームに登録",
    hostedAction: "自社ホストのモデル一覧",
    separateNote: "2 つのサービスは、アカウント、API キー、残高がそれぞれ別です。",
    devPlatformNote: "Claude、GPT、Gemini を使う場合は、AI API プラットフォームをご利用ください。",
  },
  ko: {
    name: "AI API 플랫폼",
    title: ["주요 AI 모델을", "키 하나로."],
    lead: "Claude, GPT, Gemini, DeepSeek를 같은 API에서 쓰세요. 사용한 만큼만 냅니다.",
    open: "AI API 플랫폼으로 이동",
    start: "시작하기",
    prices: "모델과 요금 보기",
    haveAccount: "이미 계정이 있나요?",
    signIn: "로그인",
    vendorsTitle: "골라서 바로 시작하세요",
    video: "동영상 생성",
    pause: "애니메이션 일시정지",
    play: "애니메이션 재생",
    switchModel: "모델 바꾸기",
    vendors: VENDORS_LATIN,
    seeModels: "전체 모델과 요금 보기",
    chooseTitle: "두 가지 서비스 중에서 선택하세요",
    chooseLead: "키 하나로 여러 상용 모델을 쓰려면 AI API 플랫폼을, 오픈 모델이나 전용 GPU가 필요하면 자체 호스팅 서비스를 이용하세요.",
    compareLabel: "두 서비스 비교",
    platformColumn: "AI API 플랫폼",
    hostedColumn: "자체 호스팅 오픈 모델과 GPU",
    rows: [
      { label: "모델", platform: "Claude, GPT, Gemini, DeepSeek, Kimi, GLM, MiniMax, Seedance", hosted: "GLM, Qwen, FLUX, Whisper, BGE 등 오픈 모델" },
      { label: "용도", platform: "여러 모델 제공사 비교와 전환", hosted: "오픈 모델, 전용 GPU, 맞춤 구축" },
      { label: "요금", platform: "사용량 기반. 요금은 플랫폼에 표시", hosted: "선불 잔액에서 사용량만큼 차감. 전용 GPU는 프로젝트별 견적" },
    ],
    baseUrl: "Base URL",
    signUp: "플랫폼 계정 만들기",
    hostedAction: "자체 호스팅 모델 목록",
    separateNote: "두 서비스는 계정, API 키, 잔액이 서로 분리되어 있습니다.",
    devPlatformNote: "Claude, GPT, Gemini를 쓰려면 AI API 플랫폼을 이용하세요.",
  },
};
