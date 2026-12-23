import { API_PLATFORM_LINKS } from "./api-platform";
import type { Locale } from "./content";

type ServiceLink = { label: string; href: string };
type ServiceItem = {
  id: string;
  title: string;
  audience: string;
  description: string;
  deliverables: string[];
  access: string;
  link: ServiceLink;
};
type Workload = {
  id: string;
  title: string;
  audience: string;
  description: string;
  link: ServiceLink;
};
type ServiceContent = {
  company: { kicker: string; title: string; lead: string; statement: string };
  infrastructure: {
    kicker: string;
    title: string;
    lead: string;
    overviewTitle: string;
    overviewLead: string;
    overviewNote: string;
    workloadTitle: string;
    workloads: { title: string; description: string; questions: string[] }[];
    workloadHint: string;
    questionsTitle: string;
    processTitle: string;
    processLead: string;
    process: { title: string; description: string }[];
    inputLead: string;
    inputs: string[];
    evidenceLead: string;
  };
  heroLinks: ServiceLink[];
  serviceTitle: string;
  serviceLead: string;
  deliverablesLabel: string;
  accessLabel: string;
  services: ServiceItem[];
  workloadTitle: string;
  workloadLead: string;
  workloads: Workload[];
  catalogNote: string;
  catalogLink: string;
  platformNote: string;
  nextGenerationPlatform: { category: string; platform: string; useCase: string };
  approachTitle: string;
  approachLead: string;
  approach: { title: string; description: string }[];
};

export const SERVICE_CONTENT: Record<Locale, ServiceContent> = {
  en: {
    company: {
      kicker: "Power Champion / Company & services",
      title: "AI models to build with. Infrastructure to grow on.",
      lead: "Power Champion plans dedicated GPU infrastructure, builds custom agents, and runs an AI API platform for leading models. Use the platform right away, or talk to us when your project needs an environment of its own.",
      statement: "For product builders, engineering teams, and enterprises turning AI experiments into working applications.",
    },
    infrastructure: {
      kicker: "Power Champion / GPU infrastructure",
      title: "Compute, shaped around your workload.",
      lead: "Define the model, data, and performance requirements first. Explore dedicated GPUs, enterprise clusters, and custom data-centre deployment through a scoped infrastructure review.",
      overviewTitle: "Choose a GPU platform for the job.",
      overviewLead: "Use the platform families below as a starting point for a configuration discussion. Model size, memory needs, concurrency, and interconnect requirements determine the appropriate system.",
      overviewNote: "GPU allocation, memory, node count, network, storage, region, pricing, and delivery timing require a project-specific proposal. Platform listings are discussion options and do not represent immediately reservable inventory.",
      workloadTitle: "What the infrastructure needs to support",
      workloadHint: "Select a workload to see the requirements worth preparing.",
      questionsTitle: "Bring these details to the discussion",
      workloads: [
        { title: "Production inference", description: "Discuss model loading, peak concurrency, context length, and response-time targets for application APIs and agent workloads.", questions: ["Which models and precision will you serve?", "What are the typical and peak concurrent requests?", "What context length and latency targets must the service meet?"] },
        { title: "Training & fine-tuning", description: "Scope dataset size, checkpoint storage, framework compatibility, and GPU-to-GPU communication for your training approach.", questions: ["Are you pretraining, fine-tuning, or adapting an existing model?", "Which framework, dataset size, and precision will you use?", "How long should a training run take, and how often must checkpoints be saved?"] },
        { title: "Multimodal pipelines", description: "Plan compute for document understanding, image generation, transcription, and other workloads with different memory and processing profiles.", questions: ["Which image, document, or audio stages are in the pipeline?", "What input sizes and daily processing volumes do you expect?", "Which steps need real-time responses, and which can run in batches?"] },
        { title: "Batch processing & HPC", description: "Define job duration, scheduling, data movement, and numerical-computing requirements before choosing nodes and storage.", questions: ["Which applications and numerical precision do your jobs need?", "How large is each job, and what is the completion deadline?", "How much data must move between storage, nodes, and external systems?"] },
      ],
      processTitle: "From workload brief to deployment scope",
      processLead: "Each stage turns a requirement into something that can be reviewed. Capacity, service terms, and acceptance criteria are agreed for the specific project.",
      process: [
        { title: "Define the workload", description: "Share models, datasets, usage patterns, timing, and the constraints your team needs to meet." },
        { title: "Review the configuration", description: "Discuss GPU family, node count, memory, storage, connectivity, and the intended deployment location." },
        { title: "Agree on the scope", description: "Confirm availability, commercial terms, responsibilities, data handling, and measurable acceptance criteria in the proposal." },
        { title: "Plan validation & handover", description: "Set out workload checks, access arrangements, operating responsibilities, and the steps required before production use." },
      ],
      inputLead: "A short technical brief helps turn an initial conversation into a useful configuration discussion. Include the following where available.",
      inputs: [
        "Use case, framework, and expected outputs; distinguish inference, training, and batch jobs.",
        "Model names, parameter sizes, precision, context length, and any licensing constraints.",
        "Expected concurrency, requests or jobs per day, traffic peaks, and target latency.",
        "Preferred region or facility, networking needs, and data transfer constraints.",
        "Dataset volume, storage, retention, access controls, and any sensitive-data requirements.",
        "Target start date, budget range, validation criteria, and your team's operating responsibilities.",
      ],
      evidenceLead: "The public record below provides company and capacity context. It does not describe hardware you can reserve today.",
    },
    heroLinks: [
      { label: "See the models", href: "/models" },
      { label: "Discuss your project", href: "/contact" },
    ],
    serviceTitle: "Three ways to work with Power Champion",
    serviceLead: "Choose the service that fits your project.",
    deliverablesLabel: "What to work with",
    accessLabel: "Access path",
    services: [
      {
        id: "dedicated-gpu", title: "Dedicated GPU", audience: "For teams running their own workloads",
        description: "Dedicated compute for a model stack, training job or inference service, including deployment in a facility you specify.",
        deliverables: ["Workload and GPU configuration review", "A scoped compute, network, and storage proposal", "Access and acceptance criteria defined for the project"],
        access: "Share a workload brief. Configuration, availability, and commercial terms are confirmed through review.",
        link: { label: "Explore GPU infrastructure", href: "/infrastructure" },
      },
      {
        id: "custom-agents", title: "Custom agents", audience: "For teams with recurring document work",
        description: "An agent built around your own workflow for reports, proposal reviews and handovers.",
        deliverables: ["The recurring task and expected result", "Data access, permissions and integrations", "Deliverables, deployment and handover"],
        access: "Tell us about the task. We agree on the scope and price before building.",
        link: { label: "See what agents can do", href: "/agent-platform" },
      },
      {
        id: "api-platform", title: "AI API platform", audience: "For application and AI teams",
        description: "Claude, GPT, Gemini, DeepSeek and other leading models through one OpenAI-compatible API.",
        deliverables: ["One key for every model on the platform", "Prices listed for each model", "Pay per use, with your account on the platform"],
        access: "Create an account on the platform. This website has no separate accounts.",
        link: { label: "Go to the API platform", href: API_PLATFORM_LINKS.home },
      },
    ],
    workloadTitle: "Start with what you want to build.",
    workloadLead: "Four common starting points, and where to go for each.",
    workloads: [
      { id: "applications", title: "AI applications", audience: "Product & engineering", description: "Build assistants, coding tools, and multi-step workflows with leading commercial models.", link: { label: "See the models", href: "/models" } },
      { id: "documents", title: "Reports and handovers", audience: "Operations & project teams", description: "Turn CSV data, proposals and meeting notes into documents your team can review and edit.", link: { label: "See what agents can do", href: "/agent-platform" } },
      { id: "serving", title: "Serving your own model", audience: "Platform & infrastructure teams", description: "Plan memory, node count and network around your model, context length and peak traffic.", link: { label: "Explore GPU infrastructure", href: "/infrastructure" } },
      { id: "training", title: "Training and fine-tuning", audience: "Data & research teams", description: "Discuss dataset size, checkpoint storage and communication between GPUs before choosing hardware.", link: { label: "Discuss your project", href: "/contact" } },
    ],
    catalogNote: "Current models and prices are listed on the AI API platform. GPU and agent projects are scoped individually.",
    catalogLink: "See models by brand",
    nextGenerationPlatform: { category: "Advanced AI workloads", platform: "NVIDIA HGX B300 / B200", useCase: "Large-model training and inference; configuration subject to project review" },
    platformNote: "GPU selection, memory, network, storage, and deployment availability are confirmed for each project. The platform overview is a starting point for review, not a capacity commitment.",
    approachTitle: "A practical path from idea to integration",
    approachLead: "Start with the application requirement, then choose the model and infrastructure scope that support it.",
    approach: [
      { title: "Match the capability", description: "Compare leading models on the AI API platform and test them on the task your application needs." },
      { title: "Plan the integration", description: "Define expected usage, data handling, and the checks that will make your pilot useful." },
      { title: "Scope dedicated resources", description: "When your requirements call for dedicated compute or custom deployment, bring the workload brief into an infrastructure discussion." },
    ],
  },
  zh: {
    company: {
      kicker: "Power Champion / 公司與服務",
      title: "以模型打造應用，以算力支撐成長。",
      lead: "Power Champion 規劃專屬 GPU 算力、打造客製智能體，並營運提供主流模型的 AI API 平台。你可以直接使用平台；專案需要自己的環境時，再與我們討論。",
      statement: "為產品開發者、工程團隊與企業，將 AI 實驗推進到實際應用。",
    },
    infrastructure: {
      kicker: "Power Champion / GPU 基礎設施",
      title: "從工作負載出發，規劃合適算力。",
      lead: "先釐清模型、資料與效能需求，再透過具體的基礎設施審查，評估專屬 GPU、企業叢集與客製資料中心部署。",
      overviewTitle: "依工作需求，選擇 GPU 平台。",
      overviewLead: "以下平台系列可作為配置討論的起點。模型大小、記憶體需求、併發量與互連需求，將決定適合的系統組合。",
      overviewNote: "GPU 配置、記憶體、節點數、網路、儲存、區域、價格與交付時程，皆須依專案提案確認。平台列表僅供方案討論，不代表可立即預訂的庫存。",
      workloadTitle: "基礎設施需要支援哪些工作",
      workloadHint: "選擇工作負載，查看適合先準備的需求資訊。",
      questionsTitle: "帶著這些資訊開始討論",
      workloads: [
        { title: "正式環境推論", description: "為應用 API 與代理工作負載，討論模型載入、尖峰併發量、上下文長度與回應時間目標。", questions: ["預計提供哪些模型與運算精度？", "一般與尖峰時段的同時請求數是多少？", "服務需要滿足多大的上下文長度與延遲目標？"] },
        { title: "訓練與微調", description: "依訓練方式，釐清資料集規模、檢查點儲存、框架相容性與 GPU 間通訊需求。", questions: ["是預訓練、微調，還是調整既有模型？", "將使用哪些框架、資料集規模與運算精度？", "預期訓練多久完成，以及多久儲存一次檢查點？"] },
        { title: "多模態處理流程", description: "為文件理解、圖像生成、音訊轉錄等不同的記憶體與運算需求，規劃適合的資源。", questions: ["流程包含哪些圖像、文件或音訊處理階段？", "預期的輸入大小與每日處理量是多少？", "哪些步驟需要即時回應，哪些可採批次處理？"] },
        { title: "批次處理與 HPC", description: "先定義作業時間、排程、資料搬移與科學運算需求，再選擇運算節點及儲存配置。", questions: ["作業需要哪些應用程式與運算精度？", "每個作業的規模與完成期限是什麼？", "儲存、節點及外部系統間需要搬移多少資料？"] },
      ],
      processTitle: "從工作負載簡報，到具體部署範圍",
      processLead: "每個階段都將需求轉為可檢視的內容。容量、服務條件與驗收標準，皆依個別專案確認。",
      process: [
        { title: "釐清工作負載", description: "提供模型、資料集、使用模式、時程，以及團隊必須滿足的限制條件。" },
        { title: "檢視系統配置", description: "討論 GPU 系列、節點數、記憶體、儲存、連線方式與預計部署地點。" },
        { title: "確認專案範圍", description: "在提案中確認供應情況、商業條款、責任分工、資料處理方式與可量測的驗收標準。" },
        { title: "規劃驗證與交接", description: "列出工作負載測試、存取安排、維運責任，以及進入正式使用前需要完成的步驟。" },
      ],
      inputLead: "一份簡短的技術需求說明，能讓初次討論更快聚焦到配置。請盡可能準備以下資訊。",
      inputs: [
        "應用場景、使用框架與預期輸出，並區分推論、訓練或批次作業。",
        "模型名稱、參數規模、精度、上下文長度與授權限制。",
        "預期併發量、每日請求或作業數、尖峰流量與延遲目標。",
        "偏好區域或機房、網路連線需求與資料傳輸限制。",
        "資料集規模、儲存、保留期限、存取控制與敏感資料需求。",
        "預計開始日期、預算範圍、驗收標準與團隊的維運責任。",
      ],
      evidenceLead: "下方公開記錄提供公司與容量脈絡，不代表目前可以預訂的硬體。",
    },
    heroLinks: [
      { label: "查看模型", href: "/models" },
      { label: "討論你的專案", href: "/contact" },
    ],
    serviceTitle: "三種服務，對應不同階段的需求",
    serviceLead: "依專案需求，選擇合適的服務。",
    deliverablesLabel: "可檢視的內容",
    accessLabel: "如何開始",
    services: [
      {
        id: "dedicated-gpu", title: "專屬 GPU", audience: "適合自行執行工作負載的團隊",
        description: "為模型服務、訓練作業或推論系統規劃專屬運算，也可以部署在你指定的機房。",
        deliverables: ["工作負載與 GPU 配置評估", "明確範圍的運算、網路與儲存提案", "依專案定義的存取方式與驗收標準"],
        access: "提供工作負載需求，由審查流程確認配置、可用性與商業條件。",
        link: { label: "探索 GPU 基礎設施", href: "/infrastructure" },
      },
      {
        id: "custom-agents", title: "客製智能體", audience: "適合經常處理文件的團隊",
        description: "依你的工作流程打造智能體，用於報告、提案審閱與交接。",
        deliverables: ["重複的工作與期待的成果", "資料存取、權限與系統串接", "交付項目、部署方式與交接"],
        access: "告訴我們工作內容。動工前，先確認範圍與報價。",
        link: { label: "看智能體能做什麼", href: "/agent-platform" },
      },
      {
        id: "api-platform", title: "AI API 平台", audience: "適合應用開發與 AI 團隊",
        description: "透過一個相容 OpenAI 的 API，使用 Claude、GPT、Gemini、DeepSeek 等主流模型。",
        deliverables: ["一把金鑰，使用平台上的所有模型", "每個模型都列出價格", "依用量付費，帳號在平台上管理"],
        access: "在平台上註冊帳號。本網站沒有另外的帳號。",
        link: { label: "前往 AI API 平台", href: API_PLATFORM_LINKS.home },
      },
    ],
    workloadTitle: "先決定，你想打造什麼。",
    workloadLead: "四種常見的起點，以及各自該往哪裡走。",
    workloads: [
      { id: "applications", title: "AI 應用", audience: "產品與工程團隊", description: "用主流商用模型，打造助理、程式開發工具與多步驟工作流程。", link: { label: "查看模型", href: "/models" } },
      { id: "documents", title: "報告與交接", audience: "營運與專案團隊", description: "把 CSV、提案與會議紀錄，整理成團隊能審閱與修改的文件。", link: { label: "看智能體能做什麼", href: "/agent-platform" } },
      { id: "serving", title: "執行自己的模型", audience: "平台與基礎設施團隊", description: "依模型、上下文長度與尖峰流量，規劃記憶體、節點數與網路。", link: { label: "探索 GPU 基礎設施", href: "/infrastructure" } },
      { id: "training", title: "訓練與微調", audience: "資料與研究團隊", description: "選擇硬體前，先討論資料集規模、檢查點儲存與 GPU 間的通訊需求。", link: { label: "討論你的專案", href: "/contact" } },
    ],
    catalogNote: "目前的模型與價格列在 AI API 平台上。GPU 與智能體專案，個別確認範圍。",
    catalogLink: "依品牌查看模型",
    nextGenerationPlatform: { category: "進階 AI 工作負載", platform: "NVIDIA HGX B300 / B200", useCase: "大型模型訓練與推論；實際配置依專案審查確認" },
    platformNote: "GPU 選型、記憶體、網路、儲存與部署可用性，皆依個別專案確認。平台概覽供評估討論使用，不構成容量承諾。",
    approachTitle: "從構想到串接，循序落實",
    approachLead: "從應用需求開始，再選擇能支援需求的模型與基礎設施範圍。",
    approach: [
      { title: "找到所需能力", description: "在 AI API 平台上比較主流模型，並用應用的實際任務測試。" },
      { title: "規劃串接方式", description: "定義預期用量、資料處理方式，以及先導測試需要確認的項目。" },
      { title: "評估專屬資源", description: "當需求需要專屬運算或客製部署時，將工作負載說明帶入基礎設施方案討論。" },
    ],
  },
};
