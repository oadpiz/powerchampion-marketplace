import type { InternationalLanguage } from "./languages";

export type HomeLanguage = InternationalLanguage | "en";
export type HomeCategory =
  "featured" | "text" | "vision" | "creative" | "retrieval";

const EN = {
  categories: {
    featured: "Featured models",
    text: "Text & reasoning",
    vision: "Vision",
    creative: "Image & audio",
    retrieval: "Search & retrieval",
  } as Record<HomeCategory, string>,
  cardCategories: {
    image: "Image generation",
    audio: "Speech and audio",
    embedding: "Search and retrieval",
    vision: "Vision and language",
    text: "Text and reasoning",
  },
  units: {
    image: "/ image",
    audio: "/ audio min",
    tokens: "/ 1M input tokens",
  },
  workspaceNote:
    "Interactive developer tools, model details, and documentation are available in English and Traditional Chinese.",
  modelTitle: "Open models we host",
  modelLead:
    "Text, vision, image, speech and retrieval models behind one OpenAI-compatible endpoint. Pay per use from a prepaid balance.",
  allModels: "Explore all {count} models",
  filterModels: "Filter models",
  modelRates: "Rates in USD. See pricing for full input and output rates.",
  checkStatus: "Check service availability",
  explore: "Explore",
  devTitle: "Switch models by changing one string.",
  devLead: "The API works with the OpenAI SDK you already use. Swap the base URL and key, and the rest of your code stays as it is.",
  docs: "Explore documentation",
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
  dedicated: "Dedicated compute",
  custom: "Custom deployment",
  exploreInfrastructure: "Explore GPU infrastructure",
  infraNote:
    "Configuration, capacity, and delivery are scoped to your project.",
  infraVisual: "Conceptual dedicated GPU cluster illustration",
  companyTitle: "About Power\u00a0Champion",
  companyLead:
    "We provide model services and AI infrastructure from Taipei, helping developers and enterprises move from experiments to working applications.",
  meet: "Meet Power Champion",
  project: "Talk about your project",
  faqTitle: "Common questions",
  moreFaq: "More answers",
  faqs: [
    ["What is the difference between the AI API platform and this site?","The AI API platform at www.power-champion.ai gives you one key for commercial models such as Claude, GPT and Gemini. This site covers the open models we host ourselves, dedicated GPU infrastructure and custom agents. Accounts, API keys and balances are separate."],
    [
      "What can I build with Power Champion?",
      "Build with model APIs for reasoning, vision, image generation, speech, and retrieval. For workloads that need dedicated resources, we also offer enterprise GPU infrastructure and custom deployment planning.",
    ],
    [
      "Can I use my existing OpenAI SDK?",
      "Yes, on both services. For Claude, GPT and Gemini, set your base URL to https://www.power-champion.ai/v1 and use an AI API platform key. For the open models we host, set it to https://b300.powerchampion.ai/v1 and use your Power Champion API key and a supported model ID. Check the documentation for each model's supported capabilities.",
    ],
    [
      "How does model pricing work?",
      "The open models we host use a prepaid balance and you pay for usage. Text and retrieval use token-based rates, images are billed per image, and audio is billed per minute. See the pricing page for full rates and top-up options. The AI API platform has its own balance and price list.",
    ],
    [
      "Do you offer dedicated GPU infrastructure?",
      "Yes. Talk to us about dedicated GPU clusters, single-tenant infrastructure, and custom model deployments. Hardware, location, capacity, and service terms are confirmed for your workload.",
    ],
  ],
  ctaTitle: "Connect today",
  access: "Get hosted model access",
  talk: "Talk to our team",
};

export type HomeCopy = typeof EN;
export const HOME_COPY: Record<HomeLanguage, HomeCopy> = {
  en: EN,
  "zh-Hant": {
    categories: {
      featured: "精選模型",
      text: "文字與推理",
      vision: "視覺理解",
      creative: "圖像與音訊",
      retrieval: "搜尋與檢索",
    },
    cardCategories: {
      image: "圖像生成",
      audio: "語音與音訊",
      embedding: "搜尋與檢索",
      vision: "視覺理解",
      text: "文字與推理",
    },
    units: {
      image: "／張圖片",
      audio: "／音訊分鐘",
      tokens: "／百萬輸入 Token",
    },
    workspaceNote: "互動開發工具、模型詳情及技術文件提供英文與繁體中文。",
    modelTitle: "我們自行託管的開放模型",
    modelLead:
      "文字、視覺、圖像、語音與檢索模型，共用一個相容 OpenAI 的端點。預付餘額，用多少扣多少。",
    allModels: "查看全部 {count} 個模型",
    filterModels: "篩選模型",
    modelRates: "以美元計價。完整輸入／輸出費率請見價格頁。",
    checkStatus: "查看即時服務狀態",
    explore: "查看",
    devTitle: "換模型，只改一個字串",
    devLead: "相容 OpenAI 的介面。你原本的程式不用重寫，換掉網址和金鑰就能用。",
    docs: "查看開發文件",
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
    dedicated: "專用算力",
    custom: "客製部署",
    exploreInfrastructure: "探索算力服務",
    infraNote: "配置、容量與交付條件依專案確認。",
    infraVisual: "專用 GPU 叢集概念圖",
    companyTitle: "關於 Power\u00a0Champion",
    companyLead:
      "我們在台北提供模型服務與 AI 基礎設施，協助開發者與企業把實驗中的想法推進到實際應用。",
    meet: "認識我們",
    project: "討論你的專案",
    faqTitle: "常見問題",
    moreFaq: "更多常見問題",
    faqs: [
    ["AI API 平台和本站有什麼不同？","AI API 平台（www.power-champion.ai）讓你用一把金鑰呼叫 Claude、GPT、Gemini 等商用模型。本站提供我們自行託管的開放模型、專屬 GPU 算力與客製智能體。兩邊的帳號、API 金鑰與餘額各自獨立。"],
      [
        "Power Champion 提供哪些服務？",
        "我們以模型 API 服務為核心，提供文字推理、視覺理解、圖像生成、語音及檢索模型；同時提供 B300 等企業 GPU 算力與專用部署規劃。",
      ],
      [
        "可以使用既有的 OpenAI SDK 嗎？",
        "兩邊都可以。使用 Claude、GPT、Gemini 時，將 Base URL 設為 https://www.power-champion.ai/v1，並使用 AI API 平台的金鑰；使用本站自行託管的模型時，設為 https://b300.powerchampion.ai/v1，並使用 Power Champion 的 API 金鑰與支援的模型 ID。各模型支援的功能請參考文件。",
      ],
      [
        "模型服務如何計費？",
        "本站自行託管的模型採預付餘額、按使用量扣款。文字與檢索依 Token 計費，圖像依張數、音訊依分鐘計費；完整費率與儲值方式可在價格頁查看。AI API 平台的餘額與價格另外計算。",
      ],
      [
        "能否使用專屬 GPU 或客製部署？",
        "可以洽詢專用 GPU 叢集、單一租戶及客製模型部署。硬體、地點、容量與服務條件會依工作負載個別確認。",
      ],
    ],
    ctaTitle: "現在就接上",
    access: "申請自有模型使用權",
    talk: "與我們聊聊",
  },

  ja: {
    categories: {
      featured: "注目のモデル",
      text: "テキスト・推論",
      vision: "画像理解",
      creative: "画像・音声",
      retrieval: "検索・取得",
    },
    cardCategories: {
      image: "画像生成",
      audio: "音声処理",
      embedding: "検索・情報取得",
      vision: "画像と言語の理解",
      text: "テキスト・推論",
    },
    units: {
      image: "／画像 1 枚",
      audio: "／音声 1 分",
      tokens: "／100 万入力トークン",
    },
    workspaceNote:
      "開発ツール、モデル詳細、技術ドキュメントは英語と繁体字中国語で提供しています。",
    modelTitle: "自社でホストするオープンモデル",
    modelLead:
      "テキスト、画像理解、画像生成、音声、検索のモデルを、OpenAI 互換のひとつのエンドポイントで。プリペイド残高から使った分だけ課金されます。",
    allModels: "全 {count} モデルを見る",
    filterModels: "モデルを絞り込む",
    modelRates:
      "料金は米ドル建てです。入力・出力の全料金は料金ページをご覧ください。",
    checkStatus: "サービス状況を確認",
    explore: "詳細を見る",
    devTitle: "モデルの切り替えは、文字列ひとつ。",
    devLead: "OpenAI 互換の API です。Base URL とキーを替えるだけで、今のコードをそのまま使えます。",
    docs: "開発ドキュメントを見る",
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
    dedicated: "専用コンピュート",
    custom: "個別導入",
    exploreInfrastructure: "GPU インフラを見る",
    infraNote: "構成、容量、提供条件はプロジェクトごとに確認します。",
    infraVisual: "専用 GPU クラスタの概念図",
    companyTitle: "Power\u00a0Champion について",
    companyLead:
      "台北を拠点に、モデルサービスと AI インフラを提供し、開発者や企業が実験から実用へ進むことを支援しています。",
    meet: "Power Champion を知る",
    project: "プロジェクトを相談",
    faqTitle: "よくある質問",
    moreFaq: "その他の質問",
    faqs: [
    ["AI API プラットフォームとこのサイトの違いは何ですか？","AI API プラットフォーム（www.power-champion.ai）では、Claude、GPT、Gemini などの商用モデルをひとつのキーで利用できます。このサイトでは、当社がホストするオープンモデル、専用 GPU インフラ、カスタムエージェントを提供しています。アカウント、API キー、残高はそれぞれ別です。"],
      [
        "Power Champion で何を作れますか？",
        "推論、画像理解、画像生成、音声、情報検索のモデル API を利用できます。専用リソースが必要な場合は、企業向け GPU インフラや個別導入の計画もご相談いただけます。",
      ],
      [
        "既存の OpenAI SDK を使えますか？",
        "はい、どちらのサービスでも使えます。Claude、GPT、Gemini は Base URL を https://www.power-champion.ai/v1 に設定し、AI API プラットフォームのキーを使います。当社がホストするモデルは Base URL を https://b300.powerchampion.ai/v1 に変更し、Power Champion の API キーと対応モデル ID を設定してください。各モデルの対応機能はドキュメントをご確認ください。",
      ],
      [
        "モデルの料金はどのように計算されますか？",
        "当社がホストするモデルは、プリペイド残高から使用量に応じて課金されます。テキストと検索はトークン単位、画像は枚数、音声は分単位です。全料金とチャージ方法は料金ページをご覧ください。AI API プラットフォームの残高と料金は別です。",
      ],
      [
        "専用 GPU や個別の導入に対応していますか？",
        "専用 GPU クラスタ、シングルテナント環境、個別モデルの導入をご相談いただけます。ハードウェア、場所、容量、サービス条件はワークロードに合わせて確認します。",
      ],
    ],
    ctaTitle: "今すぐつなぐ",
    access: "自社ホストモデルの利用を申請",
    talk: "チームに相談",
  },
  ko: {
    categories: {
      featured: "추천 모델",
      text: "텍스트·추론",
      vision: "이미지 이해",
      creative: "이미지·음성",
      retrieval: "검색·정보 탐색",
    },
    cardCategories: {
      image: "이미지 생성",
      audio: "음성 처리",
      embedding: "검색·정보 탐색",
      vision: "이미지·언어 이해",
      text: "텍스트·추론",
    },
    units: {
      image: "／이미지 1장",
      audio: "／음성 1분",
      tokens: "／입력 100만 토큰",
    },
    workspaceNote:
      "개발 도구, 모델 상세, 기술 문서는 영어와 번체 중국어로 제공됩니다.",
    modelTitle: "직접 호스팅하는 오픈 모델",
    modelLead:
      "텍스트, 이미지 이해, 이미지 생성, 음성, 검색 모델을 OpenAI 호환 엔드포인트 하나로 제공합니다. 선불 잔액에서 사용한 만큼 차감됩니다.",
    allModels: "전체 {count}개 모델 보기",
    filterModels: "모델 필터",
    modelRates:
      "요금은 미국 달러 기준입니다. 전체 입력·출력 요금은 요금 페이지를 확인하세요.",
    checkStatus: "서비스 상태 확인",
    explore: "자세히 보기",
    devTitle: "모델을 바꿀 때는 문자열 하나만",
    devLead: "OpenAI 호환 API입니다. Base URL과 키만 바꾸면 기존 코드를 그대로 쓸 수 있습니다.",
    docs: "개발 문서 보기",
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
    dedicated: "전용 컴퓨팅",
    custom: "맞춤 구축",
    exploreInfrastructure: "GPU 인프라 살펴보기",
    infraNote: "구성, 용량, 제공 조건은 프로젝트별로 확인합니다.",
    infraVisual: "전용 GPU 클러스터 개념도",
    companyTitle: "Power\u00a0Champion 소개",
    companyLead:
      "타이베이에서 모델 서비스와 AI 인프라를 제공하며, 개발자와 기업이 실험을 실제 애플리케이션으로 발전시키도록 돕습니다.",
    meet: "Power Champion 알아보기",
    project: "프로젝트 상담",
    faqTitle: "자주 묻는 질문",
    moreFaq: "더 많은 답변",
    faqs: [
    ["AI API 플랫폼과 이 사이트는 어떻게 다른가요?","AI API 플랫폼(www.power-champion.ai)에서는 Claude, GPT, Gemini 등의 상용 모델을 키 하나로 이용할 수 있습니다. 이 사이트는 직접 호스팅하는 오픈 모델, 전용 GPU 인프라, 맞춤형 에이전트를 제공합니다. 계정, API 키, 잔액은 서로 분리되어 있습니다."],
      [
        "Power Champion으로 무엇을 만들 수 있나요?",
        "추론, 이미지 이해, 이미지 생성, 음성, 검색 모델 API를 활용할 수 있습니다. 전용 자원이 필요한 작업에는 기업용 GPU 인프라와 맞춤 구축 계획도 지원합니다.",
      ],
      [
        "기존 OpenAI SDK를 사용할 수 있나요?",
        "네, 두 서비스 모두 가능합니다. Claude, GPT, Gemini는 Base URL을 https://www.power-champion.ai/v1로 설정하고 AI API 플랫폼 키를 사용하세요. 직접 호스팅하는 모델은 Base URL을 https://b300.powerchampion.ai/v1로 설정하고 Power Champion API 키와 지원 모델 ID를 사용하세요. 모델별 기능은 문서에서 확인하세요.",
      ],
      [
        "모델 요금은 어떻게 계산하나요?",
        "직접 호스팅하는 모델은 선불 잔액에서 사용량에 따라 차감됩니다. 텍스트와 검색은 토큰 단위, 이미지는 장수, 음성은 분 단위로 과금됩니다. 전체 요금과 충전 방법은 요금 페이지를 확인하세요. AI API 플랫폼의 잔액과 요금은 별도입니다.",
      ],
      [
        "전용 GPU와 맞춤 구축도 제공하나요?",
        "전용 GPU 클러스터, 단일 고객 전용 환경, 맞춤형 모델 구축을 상담할 수 있습니다. 하드웨어, 위치, 용량, 서비스 조건은 워크로드에 따라 확인합니다.",
      ],
    ],
    ctaTitle: "지금 연결하세요",
    access: "자체 호스팅 모델 이용 신청",
    talk: "팀에 문의",
  },
};
