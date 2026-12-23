import { API_PLATFORM_LINKS } from "./api-platform";
import type { InternationalLanguage } from "./languages";

type Story = { title: string; body: string };
type Service = Story & { terms: string; link: string };
export type ModelPagesCopy = {
  models: {
    title: string;
    lead: string;
    chooseLab: string;
    showAll: string;
    kinds: { text: string; video: string };
    prices: string;
    note: string;
    stepsTitle: string;
    steps: [Story, Story, Story];
    ownTitle: string;
    ownLead: string;
    /** Dedicated GPUs, then custom agents. */
    own: [Story, Story];
    closingTitle: string;
  };
  pricing: {
    title: string;
    lead: string;
    quote: string;
    findTitle: string;
    findNote: string;
    servicesTitle: string;
    /** Model API, dedicated GPUs, custom agents. */
    services: [Service, Service, Service];
    briefTitle: string;
    briefLead: string;
    /** Dedicated GPUs, then custom agents. */
    briefs: [{ title: string; items: string[] }, { title: string; items: string[] }];
    faqTitle: string;
    faqs: { question: string; answer: string }[];
    closingTitle: string;
    closingLead: string;
  };
};

/** Vendor and model names come from API_PLATFORM_VENDORS; prices stay on the platform. */
export const MODEL_PAGES_COPY: Record<InternationalLanguage | "en", ModelPagesCopy> = {
  en: {
    models: {
      title: "Models from eight labs, on one API.",
      lead: "Pick a lab to see its models. Prices, accounts and API keys are on our AI API platform.",
      chooseLab: "Choose an AI lab",
      showAll: "Show all eight labs",
      kinds: { text: "Text and reasoning", video: "Video generation" },
      prices: "See prices",
      note: "This is a selection, checked on 23 December 2026. The platform has the full, current list.",
      stepsTitle: "From sign-up to your first request",
      steps: [
        { title: "Create an account", body: "Sign up on the AI API platform. This website has no accounts of its own." },
        { title: "Create a key", body: "Create an API key in your platform account and keep it on your server." },
        { title: "Change the base URL", body: `Set your OpenAI SDK to ${API_PLATFORM_LINKS.baseUrl} and use a model name from the platform.` },
      ],
      ownTitle: "Need a setup of your own?",
      ownLead: "When a shared API is not the right fit, we plan it with you.",
      own: [
        { title: "Dedicated GPUs", body: "Run your own models on NVIDIA HGX hardware, configured for your workload." },
        { title: "Custom agents", body: "Turn recurring reports, reviews and handovers into an agent built around your team." },
      ],
      closingTitle: "Start with one model",
    },
    pricing: {
      title: "Pay per use for models. Get a quote for GPUs.",
      lead: "Model prices are listed on the AI API platform. We quote dedicated GPUs and custom agents for each project.",
      quote: "Request a quote",
      findTitle: "Check a model’s price",
      findNote: "Opens the current price list on the AI API platform.",
      servicesTitle: "How each service is billed",
      services: [
        { title: "Model API", terms: "Pay per use", body: "Usage is charged at the prices listed on the AI API platform. You pay there, with your platform account.", link: "See models and prices" },
        { title: "Dedicated GPUs", terms: "Quoted per project", body: "The quote depends on the GPU, number of nodes, network, storage, location and schedule.", link: "Explore GPU infrastructure" },
        { title: "Custom agents", terms: "Quoted per project", body: "The quote depends on the workflow, data access, integrations and deployment.", link: "See what agents can do" },
      ],
      briefTitle: "What to send for a quote",
      briefLead: "A few lines on each point is enough to start.",
      briefs: [
        { title: "For dedicated GPUs", items: ["Model, precision and framework", "Daily volume and peak concurrency", "Data size, storage and location limits", "Start date, budget range and acceptance criteria"] },
        { title: "For a custom agent", items: ["The recurring task and the result you expect", "Source data and who may access it", "Systems the agent needs to connect to", "Deployment and handover needs"] },
      ],
      faqTitle: "Billing questions",
      faqs: [
        { question: "Where do I pay for model usage?", answer: "On the AI API platform at www.power-champion.ai. Accounts, API keys and payment are handled there. This website does not take payments." },
        { question: "Why are model prices not shown here?", answer: "Prices can change. We link to the current list on the platform so you always see the price that applies." },
        { question: "Does a quote reserve hardware?", answer: "No. Availability, delivery and commercial terms are confirmed in the project proposal." },
      ],
      closingTitle: "Tell us what you need to run",
      closingLead: "Send the workload, the timeline and any limits. We reply by email.",
    },
  },
  "zh-Hant": {
    models: {
      title: "八家模型，接在同一個 API。",
      lead: "選一個品牌，看看有哪些模型。價格、帳號與金鑰都在我們的 AI API 平台。",
      chooseLab: "選擇模型品牌",
      showAll: "顯示全部八個品牌",
      kinds: { text: "文字與推理", video: "影片生成" },
      prices: "查看價格",
      note: "這裡列出部分模型，核對日期為 2026 年 12 月 23 日。完整清單以平台目前顯示的為準。",
      stepsTitle: "從註冊，到送出第一個請求",
      steps: [
        { title: "註冊帳號", body: "在 AI API 平台註冊。本網站沒有另外的帳號。" },
        { title: "建立金鑰", body: "在平台帳號裡建立 API 金鑰，並保存在你的伺服器端。" },
        { title: "換掉網址", body: `把 OpenAI SDK 的網址改成 ${API_PLATFORM_LINKS.baseUrl}，再填入平台上的模型名稱。` },
      ],
      ownTitle: "需要自己的環境？",
      ownLead: "共用的 API 不合適時，我們和你一起規劃。",
      own: [
        { title: "專屬 GPU 算力", body: "用 NVIDIA HGX 硬體執行自己的模型，依工作負載配置。" },
        { title: "客製智能體", body: "把定期報告、審閱與交接，做成符合團隊流程的智能體。" },
      ],
      closingTitle: "先從一個模型開始",
    },
    pricing: {
      title: "模型用多少付多少，算力依專案報價。",
      lead: "模型價格列在 AI API 平台上。專屬 GPU 與客製智能體，由我們依專案報價。",
      quote: "索取報價",
      findTitle: "查模型價格",
      findNote: "點選後會開啟 AI API 平台目前的價格表。",
      servicesTitle: "每項服務怎麼計費",
      services: [
        { title: "模型 API", terms: "依用量付費", body: "依 AI API 平台列出的價格計算用量，並用平台帳號在平台上付款。", link: "看模型與價格" },
        { title: "專屬 GPU", terms: "依專案報價", body: "報價取決於 GPU 型號、節點數、網路、儲存、地點與時程。", link: "了解 GPU 算力" },
        { title: "客製智能體", terms: "依專案報價", body: "報價取決於工作流程、資料存取、系統串接與部署方式。", link: "看智能體能做什麼" },
      ],
      briefTitle: "索取報價前，準備這些",
      briefLead: "每一項寫幾句話，就能開始討論。",
      briefs: [
        { title: "專屬 GPU", items: ["模型、運算精度與使用框架", "每日工作量與尖峰併發數", "資料量、儲存需求與地點限制", "開始日期、預算範圍與驗收條件"] },
        { title: "客製智能體", items: ["重複的工作，以及期待的成果", "資料來源，以及誰可以存取", "需要串接的系統", "部署與交接需求"] },
      ],
      faqTitle: "計費常見問題",
      faqs: [
        { question: "模型用量要在哪裡付款？", answer: "在 AI API 平台 www.power-champion.ai。帳號、API 金鑰與付款都在那裡處理，本網站不收款。" },
        { question: "為什麼這裡沒有列出模型價格？", answer: "價格可能調整。我們直接連到平台目前的價格表，讓你看到的就是適用的價格。" },
        { question: "取得報價，就代表保留硬體嗎？", answer: "不代表。供應情況、交付方式與商業條件，都在專案提案中確認。" },
      ],
      closingTitle: "告訴我們，你要執行什麼",
      closingLead: "寫下工作負載、時程與限制，我們會以 email 回覆。",
    },
  },
  ja: {
    models: {
      title: "8 社のモデルを、ひとつの API で。",
      lead: "ブランドを選ぶと、主なモデルが表示されます。料金、アカウント、API キーは AI API プラットフォームで管理します。",
      chooseLab: "モデルのブランドを選ぶ",
      showAll: "8 ブランドすべてを表示",
      kinds: { text: "テキスト・推論", video: "動画生成" },
      prices: "料金を見る",
      note: "2026 年 12 月 23 日に確認した一部のモデルです。最新の一覧はプラットフォームでご確認ください。",
      stepsTitle: "登録から、最初のリクエストまで",
      steps: [
        { title: "アカウントを作成", body: "AI API プラットフォームで登録します。このサイト独自のアカウントはありません。" },
        { title: "キーを発行", body: "プラットフォームのアカウントで API キーを発行し、サーバー側で保管します。" },
        { title: "Base URL を変更", body: `OpenAI SDK の Base URL を ${API_PLATFORM_LINKS.baseUrl} に変え、プラットフォームに表示されたモデル名を指定します。` },
      ],
      ownTitle: "専用の環境が必要ですか？",
      ownLead: "共用の API が合わない場合は、一緒に計画します。",
      own: [
        { title: "専用 GPU", body: "ワークロードに合わせて構成した NVIDIA HGX で、独自のモデルを動かせます。" },
        { title: "カスタムエージェント", body: "定期レポート、確認作業、引き継ぎを、チームの手順に合うエージェントにします。" },
      ],
      closingTitle: "まずは、ひとつのモデルから。",
    },
    pricing: {
      title: "モデルは従量課金、GPU は個別見積もり。",
      lead: "モデルの料金は AI API プラットフォームに掲載しています。専用 GPU とカスタムエージェントは、案件ごとにお見積もりします。",
      quote: "見積もりを依頼",
      findTitle: "モデルの料金を調べる",
      findNote: "AI API プラットフォームの最新の料金表を開きます。",
      servicesTitle: "サービスごとの料金体系",
      services: [
        { title: "モデル API", terms: "従量課金", body: "AI API プラットフォームに掲載された料金で、使用量に応じて課金されます。お支払いもプラットフォームで行います。", link: "モデルと料金を見る" },
        { title: "専用 GPU", terms: "案件ごとに見積もり", body: "GPU の種類、ノード数、ネットワーク、ストレージ、場所、時期によって決まります。", link: "GPU インフラを見る" },
        { title: "カスタムエージェント", terms: "案件ごとに見積もり", body: "業務手順、データへのアクセス、システム連携、導入方法によって決まります。", link: "エージェントの活用例を見る" },
      ],
      briefTitle: "見積もりに必要な情報",
      briefLead: "それぞれ数行で構いません。",
      briefs: [
        { title: "専用 GPU", items: ["モデル、精度、フレームワーク", "1 日の処理量とピーク時の同時実行数", "データ量、ストレージ、場所の制約", "開始希望日、予算、受入条件"] },
        { title: "カスタムエージェント", items: ["繰り返す業務と、期待する成果物", "データの出典と、アクセスできる人", "連携が必要なシステム", "導入と引き渡しの要件"] },
      ],
      faqTitle: "料金についての質問",
      faqs: [
        { question: "モデルの使用料はどこで支払いますか？", answer: "AI API プラットフォーム（www.power-champion.ai）です。アカウント、API キー、お支払いはすべてそちらで扱います。このサイトでは決済を行いません。" },
        { question: "なぜモデルの料金を掲載していないのですか？", answer: "料金は変わることがあります。適用される料金を確認できるよう、プラットフォームの最新の料金表へ直接ご案内しています。" },
        { question: "見積もりでハードウェアは確保されますか？", answer: "いいえ。提供可否、納品方法、商務条件は、個別の提案書で確認します。" },
      ],
      closingTitle: "動かしたいものを、お聞かせください。",
      closingLead: "ワークロード、時期、制約をお送りください。メールでお返事します。",
    },
  },
  ko: {
    models: {
      title: "8개 회사의 모델을 API 하나로.",
      lead: "브랜드를 고르면 주요 모델을 볼 수 있습니다. 요금, 계정, API 키는 AI API 플랫폼에서 관리합니다.",
      chooseLab: "모델 브랜드 선택",
      showAll: "8개 브랜드 모두 보기",
      kinds: { text: "텍스트·추론", video: "동영상 생성" },
      prices: "요금 보기",
      note: "2026년 12월 23일에 확인한 일부 모델입니다. 전체 최신 목록은 플랫폼에서 확인하세요.",
      stepsTitle: "가입부터 첫 요청까지",
      steps: [
        { title: "계정 만들기", body: "AI API 플랫폼에서 가입하세요. 이 사이트에는 별도 계정이 없습니다." },
        { title: "키 만들기", body: "플랫폼 계정에서 API 키를 만들고 서버에 보관하세요." },
        { title: "Base URL 바꾸기", body: `OpenAI SDK의 Base URL을 ${API_PLATFORM_LINKS.baseUrl}로 바꾸고 플랫폼에 표시된 모델 이름을 사용하세요.` },
      ],
      ownTitle: "전용 환경이 필요하신가요?",
      ownLead: "공용 API가 맞지 않을 때는 함께 계획합니다.",
      own: [
        { title: "전용 GPU", body: "워크로드에 맞게 구성한 NVIDIA HGX 하드웨어에서 자체 모델을 실행하세요." },
        { title: "맞춤형 에이전트", body: "정기 보고, 검토, 인수인계를 팀의 절차에 맞는 에이전트로 만드세요." },
      ],
      closingTitle: "모델 하나로 시작하세요",
    },
    pricing: {
      title: "모델은 사용한 만큼, GPU는 프로젝트별 견적으로.",
      lead: "모델 요금은 AI API 플랫폼에 있습니다. 전용 GPU와 맞춤형 에이전트는 프로젝트마다 견적을 드립니다.",
      quote: "견적 요청",
      findTitle: "모델 요금 찾기",
      findNote: "AI API 플랫폼의 최신 요금표가 열립니다.",
      servicesTitle: "서비스별 과금 방식",
      services: [
        { title: "모델 API", terms: "사용한 만큼 결제", body: "AI API 플랫폼에 표시된 요금으로 사용량을 계산하며, 플랫폼 계정으로 그곳에서 결제합니다.", link: "모델과 요금 보기" },
        { title: "전용 GPU", terms: "프로젝트별 견적", body: "GPU 종류, 노드 수, 네트워크, 저장소, 위치, 일정에 따라 달라집니다.", link: "GPU 인프라 살펴보기" },
        { title: "맞춤형 에이전트", terms: "프로젝트별 견적", body: "업무 흐름, 데이터 접근, 시스템 연동, 배포 방식에 따라 달라집니다.", link: "에이전트 활용 보기" },
      ],
      briefTitle: "견적 요청 전에 준비할 내용",
      briefLead: "항목마다 몇 줄이면 충분합니다.",
      briefs: [
        { title: "전용 GPU", items: ["모델, 정밀도, 프레임워크", "일일 처리량과 최대 동시 처리 수", "데이터 크기, 저장소, 위치 제약", "시작일, 예산 범위, 인수 기준"] },
        { title: "맞춤형 에이전트", items: ["반복 업무와 기대하는 결과물", "자료 출처와 접근할 수 있는 사람", "연동이 필요한 시스템", "배포와 인수인계 요건"] },
      ],
      faqTitle: "요금 관련 질문",
      faqs: [
        { question: "모델 사용 요금은 어디에서 결제하나요?", answer: "AI API 플랫폼(www.power-champion.ai)에서 결제합니다. 계정, API 키, 결제는 모두 그곳에서 처리하며 이 사이트에서는 결제를 받지 않습니다." },
        { question: "왜 모델 요금이 여기에 없나요?", answer: "요금은 바뀔 수 있습니다. 실제 적용되는 요금을 볼 수 있도록 플랫폼의 최신 요금표로 바로 연결합니다." },
        { question: "견적을 받으면 하드웨어가 예약되나요?", answer: "아니요. 제공 가능 여부, 인도 방식, 거래 조건은 프로젝트 제안서에서 확인합니다." },
      ],
      closingTitle: "무엇을 실행할지 알려주세요",
      closingLead: "워크로드, 일정, 제약 사항을 보내주시면 이메일로 답변드립니다.",
    },
  },
};
