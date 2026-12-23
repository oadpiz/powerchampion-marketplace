import type { InternationalLanguage } from "./languages";

export type HomeLanguage = InternationalLanguage | "en";

const EN = {
  devTitle: "Switch models by changing one string.",
  devLead: "The API works with the OpenAI SDK you already use. Swap the base URL and key, and the rest of your code stays as it is.",
  codeLanguage: "Code language",
  copyCode: "Copy code",
  copied: "Copied ✓",
  codeExample: "integration example",
  copyError: "Copy unavailable. Select and copy the code above.",
  keyNote: "Use the key from your AI API platform account.",
  copySuccess: "Code copied to clipboard",
  samplePrompt: "Let us build something extraordinary.",
  infraTitle: "Need your own compute?",
  infraLead:
    "Plan NVIDIA HGX-based infrastructure around your workload, from dedicated B300 compute to custom model deployments.",
  exploreInfrastructure: "Explore GPU infrastructure",
  infraNote:
    "Configuration, capacity, and delivery are scoped to your project.",
  companyTitle: "About Power\u00a0Champion",
  companyLead:
    "From Taipei, we provide GPU infrastructure, custom agents and an AI API platform, helping teams move from experiments to working applications.",
  meet: "Meet Power Champion",
  project: "Talk about your project",
  faqTitle: "Common questions",
  moreFaq: "More answers",
  faqs: [
    [
      "Where can I use Claude, GPT and Gemini?",
      "On our AI API platform at www.power-champion.ai. One key covers Claude, GPT, Gemini, DeepSeek and other leading models. You create your account, API keys and payments there.",
    ],
    [
      "What does Power Champion offer on this site?",
      "Dedicated NVIDIA GPU infrastructure and custom AI agents, planned with you for each project. For model APIs, this site links to our AI API platform.",
    ],
    [
      "Can I use my existing OpenAI SDK?",
      "Yes. Set the base URL to https://www.power-champion.ai/v1 and use a key from your AI API platform account. Check the platform for the current model names.",
    ],
    [
      "How does pricing work?",
      "Model usage is billed on the AI API platform at the prices listed there. Dedicated GPUs and custom agents are quoted for each project.",
    ],
    [
      "Do you offer dedicated GPU infrastructure?",
      "Yes. Talk to us about dedicated GPU clusters, single-tenant infrastructure, and custom model deployments. Hardware, location, capacity, and service terms are confirmed for your workload.",
    ],
  ],
  ctaTitle: "Connect today",
  talk: "Talk to our team",
};

export type HomeCopy = typeof EN;
export const HOME_COPY: Record<HomeLanguage, HomeCopy> = {
  en: EN,
  "zh-Hant": {
    devTitle: "換模型，只改一個字串",
    devLead: "相容 OpenAI 的介面。你原本的程式不用重寫，換掉網址和金鑰就能用。",
    codeLanguage: "程式碼語言",
    copyCode: "複製程式碼",
    copied: "已複製 ✓",
    codeExample: "整合範例",
    copyError: "無法自動複製，請選取上方程式碼複製。",
    keyNote: "請使用 AI API 平台帳號的金鑰。",
    copySuccess: "程式碼已複製",
    samplePrompt: "一起打造出色的產品。",
    infraTitle: "需要自己的算力？",
    infraLead:
      "以 NVIDIA HGX 為基礎，依你的工作負載規劃，從 B300 專用算力到客製模型部署。",
    exploreInfrastructure: "探索算力服務",
    infraNote: "配置、容量與交付條件依專案確認。",
    companyTitle: "關於 Power\u00a0Champion",
    companyLead:
      "我們在台北提供 GPU 算力、客製智能體與 AI API 平台，協助團隊把實驗中的想法推進到實際應用。",
    meet: "認識我們",
    project: "討論你的專案",
    faqTitle: "常見問題",
    moreFaq: "更多常見問題",
    faqs: [
      [
        "要在哪裡使用 Claude、GPT 與 Gemini？",
        "在我們的 AI API 平台 www.power-champion.ai。一把金鑰就能使用 Claude、GPT、Gemini、DeepSeek 等主流模型，註冊、金鑰與付款都在那裡完成。",
      ],
      [
        "Power Champion 在本網站提供什麼？",
        "專屬 NVIDIA GPU 算力與客製智能體，依每個專案和你一起規劃。需要模型 API 時，本網站會帶你前往 AI API 平台。",
      ],
      [
        "可以使用既有的 OpenAI SDK 嗎？",
        "可以。把 Base URL 設為 https://www.power-champion.ai/v1，並使用 AI API 平台帳號的金鑰。模型名稱以平台目前列出的為準。",
      ],
      [
        "費用怎麼計算？",
        "模型用量在 AI API 平台上依列出的價格計費。專屬 GPU 與客製智能體依專案報價。",
      ],
      [
        "能否使用專屬 GPU 或客製部署？",
        "可以洽詢專用 GPU 叢集、單一租戶及客製模型部署。硬體、地點、容量與服務條件會依工作負載個別確認。",
      ],
    ],
    ctaTitle: "現在就接上",
    talk: "與我們聊聊",
  },

  ja: {
    devTitle: "モデルの切り替えは、文字列ひとつ。",
    devLead: "OpenAI 互換の API です。Base URL とキーを替えるだけで、今のコードをそのまま使えます。",
    codeLanguage: "コードの言語",
    copyCode: "コードをコピー",
    copied: "コピー済み ✓",
    codeExample: "接続例",
    copyError:
      "コピーできません。上のコードを選択して手動でコピーしてください。",
    keyNote: "AI API プラットフォームのアカウントで発行したキーを使用してください。",
    copySuccess: "コードをコピーしました",
    samplePrompt: "一緒に優れた製品を作りましょう。",
    infraTitle: "専用の計算資源が必要ですか？",
    infraLead:
      "NVIDIA HGX を基盤に、専用 B300 から個別モデルの導入まで、ワークロードに合わせて計画します。",
    exploreInfrastructure: "GPU インフラを見る",
    infraNote: "構成、容量、提供条件はプロジェクトごとに確認します。",
    companyTitle: "Power\u00a0Champion について",
    companyLead:
      "台北を拠点に、GPU インフラ、カスタムエージェント、AI API プラットフォームを提供し、実験から実用への移行を支援しています。",
    meet: "Power Champion を知る",
    project: "プロジェクトを相談",
    faqTitle: "よくある質問",
    moreFaq: "その他の質問",
    faqs: [
      [
        "Claude、GPT、Gemini はどこで使えますか？",
        "AI API プラットフォーム（www.power-champion.ai）で利用できます。ひとつのキーで Claude、GPT、Gemini、DeepSeek などの主要モデルを使えます。登録、キーの発行、お支払いもそちらで行います。",
      ],
      [
        "このサイトでは何を提供していますか？",
        "専用の NVIDIA GPU インフラとカスタム AI エージェントを、案件ごとに計画します。モデル API については AI API プラットフォームへご案内します。",
      ],
      [
        "既存の OpenAI SDK を使えますか？",
        "はい。Base URL を https://www.power-champion.ai/v1 に設定し、AI API プラットフォームのアカウントで発行したキーを使います。モデル名はプラットフォームの最新の一覧でご確認ください。",
      ],
      [
        "料金はどのように決まりますか？",
        "モデルの使用料は、AI API プラットフォームに掲載された料金で課金されます。専用 GPU とカスタムエージェントは案件ごとにお見積もりします。",
      ],
      [
        "専用 GPU や個別の導入に対応していますか？",
        "専用 GPU クラスタ、シングルテナント環境、個別モデルの導入をご相談いただけます。ハードウェア、場所、容量、サービス条件はワークロードに合わせて確認します。",
      ],
    ],
    ctaTitle: "今すぐつなぐ",
    talk: "チームに相談",
  },
  ko: {
    devTitle: "모델을 바꿀 때는 문자열 하나만",
    devLead: "OpenAI 호환 API입니다. Base URL과 키만 바꾸면 기존 코드를 그대로 쓸 수 있습니다.",
    codeLanguage: "코드 언어",
    copyCode: "코드 복사",
    copied: "복사됨 ✓",
    codeExample: "연동 예제",
    copyError: "자동으로 복사할 수 없습니다. 위 코드를 선택해 직접 복사하세요.",
    keyNote: "AI API 플랫폼 계정에서 발급한 키를 사용하세요.",
    copySuccess: "코드를 복사했습니다",
    samplePrompt: "함께 좋은 제품을 만들어 봅시다.",
    infraTitle: "전용 컴퓨팅이 필요하신가요?",
    infraLead:
      "NVIDIA HGX를 기반으로 전용 B300부터 맞춤형 모델 구축까지 워크로드에 맞춰 계획합니다.",
    exploreInfrastructure: "GPU 인프라 살펴보기",
    infraNote: "구성, 용량, 제공 조건은 프로젝트별로 확인합니다.",
    companyTitle: "Power\u00a0Champion 소개",
    companyLead:
      "타이베이에서 GPU 인프라, 맞춤형 에이전트, AI API 플랫폼을 제공하며, 팀이 실험을 실제 애플리케이션으로 발전시키도록 돕습니다.",
    meet: "Power Champion 알아보기",
    project: "프로젝트 상담",
    faqTitle: "자주 묻는 질문",
    moreFaq: "더 많은 답변",
    faqs: [
      [
        "Claude, GPT, Gemini는 어디에서 쓸 수 있나요?",
        "AI API 플랫폼(www.power-champion.ai)에서 쓸 수 있습니다. 키 하나로 Claude, GPT, Gemini, DeepSeek 등 주요 모델을 이용하며, 가입, 키 발급, 결제도 그곳에서 합니다.",
      ],
      [
        "이 사이트에서는 무엇을 제공하나요?",
        "전용 NVIDIA GPU 인프라와 맞춤형 AI 에이전트를 프로젝트별로 함께 계획합니다. 모델 API가 필요하면 AI API 플랫폼으로 안내합니다.",
      ],
      [
        "기존 OpenAI SDK를 사용할 수 있나요?",
        "네. Base URL을 https://www.power-champion.ai/v1로 설정하고 AI API 플랫폼 계정의 키를 사용하세요. 모델 이름은 플랫폼의 최신 목록에서 확인하세요.",
      ],
      [
        "요금은 어떻게 계산하나요?",
        "모델 사용량은 AI API 플랫폼에 표시된 요금으로 과금됩니다. 전용 GPU와 맞춤형 에이전트는 프로젝트별로 견적을 드립니다.",
      ],
      [
        "전용 GPU와 맞춤 구축도 제공하나요?",
        "전용 GPU 클러스터, 단일 고객 전용 환경, 맞춤형 모델 구축을 상담할 수 있습니다. 하드웨어, 위치, 용량, 서비스 조건은 워크로드에 따라 확인합니다.",
      ],
    ],
    ctaTitle: "지금 연결하세요",
    talk: "팀에 문의",
  },
};
