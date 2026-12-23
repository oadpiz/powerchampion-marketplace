import type { Locale } from "./content";
import { COMPANY_CAPACITY_MW } from "./company";
import type { GatewayStatus } from "./gateway-status";

export type ReadinessState =
  | "ready"
  | "degraded"
  | "unknown"
  | "preview"
  | "preparation"
  | "not-ready";

export type ServiceReadiness = {
  website: ReadinessState;
  manifest: ReadinessState;
  inference: ReadinessState;
  usageAccounting: ReadinessState;
  payments: ReadinessState;
  enterpriseReview: ReadinessState;
};

/**
 * Static baseline: only what THIS site can vouch for without asking the
 * gateway. Backend-facing rows default to "unknown" and are replaced at
 * render time by deriveGatewayReadiness() from the live /status.json feed —
 * a static "ready" here would keep claiming readiness through an outage.
 */
export const SERVICE_READINESS: ServiceReadiness = {
  website: "ready",
  manifest: "unknown",
  inference: "unknown",
  usageAccounting: "unknown",
  payments: "unknown",
  enterpriseReview: "preparation",
};

/**
 * Derive backend readiness from the gateway's live status payload.
 *
 * - inference follows the gateway's own status field (ok→ready,
 *   warn→degraded, down→not-ready, unreachable→unknown).
 * - usage accounting / payments / manifest have no probe in /status.json;
 *   they stay "unknown" (unverified from this site) rather than "ready".
 */
export function deriveGatewayReadiness(
  gateway: GatewayStatus | null,
): Pick<ServiceReadiness, "manifest" | "inference" | "usageAccounting" | "payments"> {
  if (!gateway) {
    return {
      manifest: "unknown",
      inference: "unknown",
      usageAccounting: "unknown",
      payments: "unknown",
    };
  }
  const inference: ReadinessState =
    gateway.status === "ok" ? "ready"
      : gateway.status === "warn" ? "degraded"
        : "not-ready";
  return {
    manifest: "unknown",
    inference,
    usageAccounting: "unknown",
    payments: "unknown",
  };
}

export function isReady(state: ReadinessState | undefined): boolean {
  return state === "ready";
}

export type EditorialSection = {
  id: string;
  title: string;
  body: string[];
};

export type FaqEntry = {
  id: string;
  question: string;
  answer: string;
  href?: string;
  linkLabel?: string;
};

export type PolicyLocaleContent = {
  privacy: { kicker: string; title: string; lead: string; sections: EditorialSection[] };
  terms: { kicker: string; title: string; lead: string; sections: EditorialSection[] };
  dataRetention: { kicker: string; title: string; lead: string; sections: EditorialSection[] };
  faq: FaqEntry[];
};

export type TrustLocaleContent = {
  kicker: string;
  title: string;
  lead: string;
  releaseBoundary: string;
  sections: EditorialSection[];
  infrastructure: {
    capacityStage: string;
    checklistTitle: string;
    checklist: string[];
  };
  status: {
    kicker: string;
    title: string;
    lead: string;
    labels: Record<keyof ServiceReadiness, string>;
    states: Record<ReadinessState, string>;
  };
  deploymentReview: string;
};

export const TRUST_CONTENT: Record<Locale, TrustLocaleContent> = {
  en: {
    kicker: "Enterprise review",
    title: "Evidence before promises.",
    lead: "See what this website does, where our figures come from, and what we confirm in writing.",
    releaseBoundary: "This website describes our services. Model APIs, accounts and payments are on the AI API platform at www.power-champion.ai. GPU and agent projects are agreed in a proposal.",
    sections: [
      { id: "data", title: "Data on this website", body: ["This website has no customer accounts and takes no payments. It remembers your language choice in your browser. The contact form opens an email draft, and nothing is sent until you send it."] },
      { id: "provenance", title: "Models and providers", body: ["Models are offered on the AI API platform, which shows the provider and price of each one."] },
      { id: "controls", title: "Project commitments", body: ["GPU capacity, delivery dates and service terms are confirmed in a written proposal. Figures on this website do not reserve hardware."] },
      { id: "policies", title: "Policies and sources", body: ["The Privacy, Terms and Company pages set out our policies and cite the sources we use."] },
    ],
    infrastructure: {
      capacityStage: "Counterparty-reported expected hosting capacity; not live or completed deployment.",
      checklistTitle: "Deployment review inputs",
      checklist: ["Workload", "Model requirements", "Usage profile", "Deployment region", "Data handling", "Service-readiness gates"],
    },
    status: {
      kicker: "Public status",
      title: "Service status",
      lead: "Website and live service readiness are reported separately.",
      labels: { website: "Website", manifest: "Provider manifest", inference: "Inference API", usageAccounting: "Usage accounting", payments: "Payments", enterpriseReview: "Enterprise review" },
      states: { ready: "Ready", degraded: "Degraded", unknown: "Not verified", preview: "Preview", preparation: "In preparation", "not-ready": "Not ready" },
    },
    deploymentReview: "Deployment review",
  },
  zh: {
    kicker: "企業審查",
    title: "先看證據，再談承諾。",
    lead: "說明本網站做什麼、數字從哪裡來，以及哪些條件會以書面確認。",
    releaseBoundary: "本網站介紹我們的服務。模型 API、帳號與付款都在 AI API 平台 www.power-champion.ai；GPU 與智能體專案以提案約定。",
    sections: [
      { id: "data", title: "本網站的資料處理", body: ["本網站沒有客戶帳號，也不收款。你選擇的語言會記在自己的瀏覽器裡。聯絡表單會開啟 email 草稿，在你寄出之前不會傳送任何內容。"] },
      { id: "provenance", title: "模型與供應商", body: ["模型在 AI API 平台上提供，平台會列出每個模型的供應商與價格。"] },
      { id: "controls", title: "專案承諾", body: ["GPU 容量、交付日期與服務條件，都以書面提案確認。本網站上的數字不代表保留硬體。"] },
      { id: "policies", title: "政策與來源", body: ["隱私權、條款與公司頁面說明我們的政策，並列出引用來源。"] },
    ],
    infrastructure: {
      capacityStage: "交易對手報告的預期託管容量；並非即時或已完成部署。",
      checklistTitle: "部署審查輸入",
      checklist: ["工作負載", "模型需求", "用量輪廓", "部署區域", "資料處理", "服務就緒門檻"],
    },
    status: {
      kicker: "公開狀態",
      title: "服務狀態",
      lead: "網站與即時服務的就緒狀態分開呈現。",
      labels: { website: "網站", manifest: "供應商 Manifest", inference: "推論 API", usageAccounting: "用量計算", payments: "付款", enterpriseReview: "企業審查" },
      states: { ready: "已就緒", degraded: "部分可用", unknown: "未驗證", preview: "預覽", preparation: "準備中", "not-ready": "尚未就緒" },
    },
    deploymentReview: "部署審查",
  },
};

export const POLICY_CONTENT: Record<Locale, PolicyLocaleContent> = {
  en: {
    privacy: {
      kicker: "Privacy",
      title: "Privacy boundary",
      lead: "How the website, accounts, AI workspace, and model requests handle data.",
      sections: [
        { id: "current-interactions", title: "What this site processes", body: ["Comparison, pricing estimates, and integration configuration run in your browser. API keys and request inputs are forwarded through this site’s server to the fixed Power Champion gateway when you explicitly check a balance, send a playground request, or send a chat message. These tools hold keys in page memory and do not save them in browser storage; the proxy code does not log request bodies or API keys. Playground responses, chat history, and token counts remain in page memory until navigation or reload. Chat history and customer API keys entered into these tools are not saved to the account database. Sending a chat includes its conversation history and any selected agent instructions or reference text; the model gateway processes that content. Choosing Export chat downloads a copy to your device."] },
        { id: "agent-drafts", title: "Agent drafts and test transfers", body: ["Editing an agent does not automatically save it. Choosing Save draft stores its name, purpose, selected model, instructions, tone, reference text, and sample prompt in this browser’s localStorage until you delete the saved draft or clear site data. Choosing Test in chat writes a separate copy to this tab’s sessionStorage; the application accepts that transfer for 30 minutes. Expiry prevents reloading the transfer but does not erase a draft already loaded into page memory, and the stored copy may remain until the tab closes or site data is cleared. Deleting a saved draft does not clear an active conversation or its separate test transfer. Copying instructions or exporting JSON creates a copy under your control."] },
        { id: "public-trial", title: "Optional public trial", body: ["Public trial is disabled by default. It becomes available only when an operator enables it, configures a server-side trial API key, and sets a positive site-wide daily request cap. If enabled, opening the workspace can set an essential HttpOnly trial cookie lasting up to seven days. The account service stores a hash of that trial token, session creation and expiry times, and request identifiers, UTC dates, reservation and completion timestamps, and outcomes to enforce daily limits for the session and the site. A request consumes a trial slot before the gateway is called; failed or cancelled requests also count. These trial records do not contain prompts, conversation history, model responses, or API keys. The gateway still receives and processes the model request."] },
        { id: "site-measurement", title: "Site measurement", body: ["Public pages may load Cloudflare Web Analytics when the operator enables it for the deployment. It sets no cookie, stores no identifier in your browser, and does not follow you across sites; it reports aggregate page views, referrers, country, and page performance. Signed-in areas — the account workspace, administration, sign-in and registration — never load it, and neither do preview deployments. Nothing measured here is joined to an account, an API key, or a request you send to a model."] },
        { id: "account-data", title: "Account and session data", body: ["When you register, the account service stores your name, email address, account role, and a salted scrypt password hash. It does not store your password in plain text. An essential HttpOnly cookie keeps you signed in, with a default lifetime of 12 hours; the server stores a hash of its session token, the account association, and creation and expiry times. Signing out invalidates that session. Account activity and authentication-protection records are retained by the account service."] },
        { id: "account-records", title: "Key ownership and credit requests", body: ["The account service stores the ownership, label, visible prefix, status, and timestamps of API keys managed through the workspace. It also stores credit-request amounts, reference text, review decisions and notes, reviewer identifiers, timestamps, and audit events. A credit request is a record for manual review: submitting or approving it does not process a payment or automatically add funds to the inference gateway."] },
        { id: "account-recovery", title: "Account support", body: ["For account recovery or questions about account records, contact info@powerchampion.org. Recovery is handled by an operator after checking the request; there is no self-service password-reset email flow. An operator password reset revokes existing account sessions. Do not send your password or a complete API key by email."] },
        { id: "api-usage-data", title: "API usage data", body: ["Requests to the API itself are metered by the b300 gateway for billing (tokens, timestamps, model). This is operational billing data for the service you call — see the data-retention policy at powerchampion.ai/data-retention."] },
        { id: "agent-tasks", title: "Background Agent tasks", body: ["When enabled, Agent tasks are a separate signed-in service. Starting a task saves its goal, references, selected agent configuration, instructions, progress, model and tool messages, and generated files to your account. Relevant content is sent to the selected model through the fixed Power Champion gateway. Task history is retained across page reloads and bounded to 50 tasks per account. Your explicitly supplied model API key is encrypted on the server so the task can continue after you close the page. The current encrypted key is cleared when the task completes, fails, or is cancelled; paused tasks retain it to resume. Access-controlled backups may retain earlier records. Keys are not saved in browser storage. Public web reads require approval of the exact URL and send no account cookies or model credentials to that website. Contact support for account data removal requests."] },
        { id: "future-changes", title: "Future changes", body: ["If a future release changes data handling, the public privacy notice and the relevant service controls will be updated before that release."] },
      ],
    },
    terms: {
      kicker: "Terms",
      title: "Site terms",
      lead: "This site provides an AI workspace and service information; commercial terms for API usage are formed when a key is issued.",
      sections: [
        { id: "informational-site", title: "Site scope", body: ["The website provides interactive tools and public service information. Requests sent to the API gateway at b300.powerchampion.ai depend on current model availability and are subject to measured usage billing. An interface or a pre-written example does not establish that a live request has succeeded."] },
        { id: "api-access", title: "API access", body: ["The workspace supports account registration and credit requests for manual review. API key provisioning and usage retrieval require a configured gateway connection; contact info@powerchampion.org when these services are unavailable. Published catalog rates and estimates describe the listed pricing, not a live reading of the gateway meter. Credit-request approval does not process payment or automatically fund gateway usage."] },
        { id: "external-sources", title: "External sources", body: ["Company and capacity context is qualified by the cited external sources and does not create a promise of deployment, capacity, or service."] },
      ],
    },
    dataRetention: {
      kicker: "Data retention",
      title: "Data Retention Policy",
      lead: "Prompt content is not persisted. The usage metadata that billing needs is retained only as long as necessary, and this policy explains its purpose and scope.",
      sections: [
        { id: "scope", title: "Scope", body: ["This policy supplements our Privacy Policy and describes how data is retained for the inference API at b300.powerchampion.ai."] },
        { id: "prompt-content", title: "Prompt and output content", body: ["Prompt content and model output are processed only to complete the inference request. They are released when request processing finishes and are not written to persistent storage. Conversation content is not kept in billing records or operational usage logs."] },
        { id: "usage-metadata", title: "Usage metadata", body: ["We retain metering metadata such as timestamps, API-key identifiers, model identifiers, measured token or media usage, a billing record identifier, and an operational status note when needed, only as long as needed for billing and reconciliation purposes. These records do not contain prompt or output content."] },
        { id: "no-training", title: "No training use", body: ["Prompt content and model output are not used to train, fine-tune, or evaluate machine-learning models."] },
        { id: "deletion", title: "Deletion and legal obligations", body: ["When records are no longer needed for their stated billing, accounting, security, or legal purpose, they are deleted or de-identified. If applicable law requires a record to be preserved, we keep only the minimum required scope for the required period."] },
        { id: "contact", title: "Contact", body: ["Power Champion Investment Limited — info@powerchampion.org"] },
      ],
    },
    faq: [
      { id: "api-key", question: "Where do I get an API key?", answer: "On our AI API platform at www.power-champion.ai. Create an account there, then create a key. This website does not issue keys." },
      { id: "model-prices", question: "Where can I see model prices?", answer: "The AI API platform lists the current price of each model. The pricing page on this website links to the list for each brand." },
      { id: "earlier-account", question: "I had an account on this website. What happens now?", answer: "Customer sign-in on this website is closed. For new accounts, keys and payments, use the AI API platform. If you have a question about an earlier account or balance, write to info@powerchampion.org." },
      { id: "entered-information", question: "What happens to information entered here?", answer: "The contact form opens a draft in your own email app, and nothing is sent until you send it. Information you enter on the AI API platform is handled there.", href: "/privacy", linkLabel: "Read the privacy notice" },
      { id: "gpu-quote", question: "How do I get a GPU quote?", answer: "Send us the model, precision, expected traffic, location and start date. Configuration, availability and price are confirmed in a proposal.", href: "/contact", linkLabel: "Request a quote" },
      { id: "capacity-deployed", question: `Is ${COMPANY_CAPACITY_MW} already deployed?`, answer: "No. The figure is counterparty-reported expected capacity, not completed deployment.", href: "/company", linkLabel: "Read company context" },
      { id: "deployment-review", question: "What is a deployment review?", answer: "It is a non-binding channel for discussing deployment inputs; it does not reserve capacity or create a service commitment." },
      { id: "agent-tools", question: "Can a custom agent connect to our systems?", answer: "Integrations are assessed for each project. Before building, we agree on the systems, the permissions, and the actions that need a person’s approval.", href: "/agent-platform", linkLabel: "See what agents can do" },
    ],
  },
  zh: {
    privacy: {
      kicker: "隱私權",
      title: "隱私權邊界",
      lead: "網站、帳號、AI 工作區與模型請求如何處理資料。",
      sections: [
        { id: "current-interactions", title: "本站處理的資料", body: ["模型比較、費用試算與串接設定在瀏覽器執行。當你主動查詢餘額、傳送模型測試請求或聊天訊息時，API 金鑰與請求內容會經由本站伺服器轉送至固定的 Power Champion 閘道。這些工具僅將金鑰留在頁面記憶體，不存入瀏覽器儲存空間；代理程式不記錄請求內容或金鑰。模型測試回覆、對話紀錄與 Token 數留在頁面記憶體，直到離開或重新整理；這些工具的對話紀錄與客戶輸入的 API 金鑰不會存入帳號資料庫。傳送聊天訊息時，會一併送出對話歷史、所選智能體的指令與參考文字，交由模型閘道處理。選擇匯出對話，會在你的裝置下載一份副本。"] },
        { id: "agent-drafts", title: "智能體草稿與測試移交", body: ["編輯智能體不會自動儲存。選擇儲存草稿，會將名稱、用途、所選模型、指令、語氣、參考文字與範例問題存入此瀏覽器的 localStorage，直到你刪除已存草稿或清除網站資料。選擇在對話中測試，會在目前分頁的 sessionStorage 寫入另一份副本，應用程式可在 30 分鐘內載入此設定。到期後不能重新載入該份測試設定，但不會清除已載入頁面記憶體的內容；儲存的副本可能保留到分頁關閉或網站資料清除為止。刪除已存草稿不會清除正在進行的對話或另一份測試設定。複製指令或匯出 JSON，則會產生由你管理的副本。"] },
        { id: "public-trial", title: "選用的公開試用", body: ["公開試用預設關閉。管理人員必須啟用試用、設定伺服器端試用 API 金鑰，並設定大於零的全站每日請求上限，才會開放。啟用後，開啟工作區可能會設定最長七天的必要 HttpOnly 試用 Cookie。帳號服務會儲存該試用憑證的雜湊、建立與到期時間，以及請求識別碼、UTC 日期、名額保留與完成時間、結果，用來管理單一試用階段及全站每日名額。請求會在呼叫閘道前占用名額，失敗或取消也會計入。這些試用紀錄不含提示詞、對話歷史、模型回覆或 API 金鑰；模型閘道仍會接收並處理請求內容。"] },
        { id: "site-measurement", title: "網站流量統計", body: ["公開頁面在管理人員為該部署啟用時，會載入 Cloudflare Web Analytics。它不設定 Cookie、不在瀏覽器存放識別碼，也不會跨網站追蹤你，只回報彙總後的頁面瀏覽次數、來源、國別與頁面效能。登入後的區域 —— 客戶工作區、管理後台、登入與註冊頁 —— 不會載入，預覽環境也不會。這裡量測到的資料不會與帳號、API 金鑰或你送給模型的請求連結。"] },
        { id: "agent-tasks", title: "背景智能體任務", body: ["啟用後，智能體任務是一項獨立的登入服務。開始任務會將目標、參考資料、所選智能體設定、追加指示、進度、模型與工具訊息及產出檔案儲存至帳號，並依任務需要經固定的 Power Champion 閘道傳送相關內容給所選模型。重新整理或關閉頁面後，任務紀錄仍會保留，每個帳號最多保留 50 個任務。為讓任務在關閉頁面後繼續執行，你明確提供的模型 API 金鑰會在伺服器加密保存；任務完成、失敗或取消時，會清除目前儲存的加密金鑰，暫停的任務則會保留以供繼續。受存取控制的備份可能保留較早的紀錄。金鑰不會存入瀏覽器儲存空間。讀取公開網頁前須批准確切網址，請求不會向該網站傳送帳號 Cookie 或模型金鑰。帳號資料刪除需求請聯繫支援。"] },
        { id: "account-data", title: "帳號與登入工作階段資料", body: ["註冊時，帳號服務會儲存姓名、電子郵件、帳號角色，以及使用隨機鹽值的 scrypt 密碼雜湊，不會以明文儲存密碼。必要的 HttpOnly Cookie 用來維持登入，預設有效期限為 12 小時；伺服器會儲存登入憑證的雜湊、所屬帳號、建立與到期時間。登出會使該次登入失效。帳號服務也會保留帳號操作及登入防護紀錄。"] },
        { id: "account-records", title: "金鑰歸屬與儲值申請", body: ["帳號服務會儲存工作區所管理 API 金鑰的歸屬、標籤、可見前綴、狀態與時間紀錄，也會儲存儲值申請金額、參考資訊、審核決定與備註、審核者識別碼、時間及稽核事件。儲值申請是供人工審核的紀錄；送出或核准申請，不會處理付款，也不會自動增加推論閘道的餘額。"] },
        { id: "account-recovery", title: "帳號協助", body: ["如需帳號復原或詢問帳號資料，請聯絡 info@powerchampion.org。復原由管理人員確認申請後處理，目前沒有自助寄送密碼重設信的流程。管理人員重設密碼後，既有登入工作階段會全部失效。請勿透過電子郵件傳送密碼或完整 API 金鑰。"] },
        { id: "api-usage-data", title: "API 用量資料", body: ["對 API 本身的請求會由 b300 閘道計量以供計費（Token 數、時間、模型）。這是你所呼叫服務的營運計費資料 — 詳見 powerchampion.ai/data-retention。"] },
        { id: "future-changes", title: "未來變更", body: ["若未來版本變更資料處理方式，會在發布前更新公開隱私權聲明與相關服務控制。"] },
      ],
    },
    terms: {
      kicker: "條款",
      title: "網站條款",
      lead: "本網站提供 AI 工作區與服務資訊；API 使用的商業條款於金鑰發放時成立。",
      sections: [
        { id: "informational-site", title: "網站範圍", body: ["網站提供互動工具與公開服務資訊。送往 b300.powerchampion.ai API 閘道的請求，依模型當前供應狀態處理，並適用按用量計費。介面或預寫範例不代表已成功完成即時請求。"] },
        { id: "api-access", title: "API 存取", body: ["工作區提供帳號註冊及人工審核的儲值申請。API 金鑰發放與用量查詢需要已設定的閘道連線；服務無法使用時，請聯絡 info@powerchampion.org。目錄費率與試算依刊登價格呈現，不是即時讀取閘道計費設定。核准儲值申請不會處理付款，也不會自動增加閘道的可用餘額。"] },
        { id: "external-sources", title: "外部來源", body: ["公司與容量脈絡受引用外部來源的限定，並不構成部署、容量或服務的承諾。"] },
      ],
    },
    dataRetention: {
      kicker: "資料保存",
      title: "資料保存政策",
      lead: "提示內容不落地保存；計費所需的使用中繼資料則僅於必要期間內保存，本政策說明其目的與範圍。",
      sections: [
        { id: "scope", title: "政策範圍", body: ["本政策為《隱私權政策》之補充，說明推理 API（b300.powerchampion.ai）之資料保存方式。"] },
        { id: "prompt-content", title: "提示內容與模型輸出", body: ["提示內容與模型輸出僅為完成該次推理請求而處理，請求處理完畢後即釋放，不寫入持久化儲存。對話內容不會保留於計費紀錄或營運用量日誌中。"] },
        { id: "usage-metadata", title: "使用中繼資料", body: ["我們保存計量中繼資料，例如時間戳記、API 金鑰識別碼、模型識別碼、實測 Token 或媒體用量、計費紀錄識別碼，以及必要時的營運狀態註記，且僅於計費與對帳所需期間內保存。這些紀錄不含提示或輸出內容。"] },
        { id: "no-training", title: "不用於訓練", body: ["提示內容與模型輸出不會被用於訓練、微調或評估任何機器學習模型。"] },
        { id: "deletion", title: "刪除與法定義務", body: ["當紀錄已無計費、會計、資安或法律目的之必要時，即予刪除或去識別化。若適用法律要求保存特定紀錄，我們僅於法定最小範圍與期間內保存。"] },
        { id: "contact", title: "聯絡我們", body: ["Power Champion Investment Limited — info@powerchampion.org"] },
      ],
    },
    faq: [
      { id: "api-key", question: "要在哪裡取得 API 金鑰？", answer: "在我們的 AI API 平台 www.power-champion.ai。註冊帳號後即可建立金鑰，本網站不發放金鑰。" },
      { id: "model-prices", question: "哪裡可以看到模型價格？", answer: "AI API 平台會列出每個模型目前的價格。本網站的價格頁可以依品牌直接連到對應的清單。" },
      { id: "earlier-account", question: "我之前在這個網站有帳號，現在怎麼辦？", answer: "本網站已關閉客戶登入。需要新帳號、金鑰或付款，請使用 AI API 平台。對先前的帳號或餘額有疑問，請寄信到 info@powerchampion.org。" },
      { id: "entered-information", question: "我在這裡輸入的資訊會怎麼處理？", answer: "聯絡表單會在你自己的郵件軟體開啟草稿，在你寄出之前不會傳送任何內容。在 AI API 平台輸入的資訊由平台處理。", href: "/privacy", linkLabel: "閱讀隱私權說明" },
      { id: "gpu-quote", question: "如何取得 GPU 報價？", answer: "請寄給我們模型、運算精度、預期流量、地點與開始日期。配置、供應情況與價格會在提案中確認。", href: "/contact", linkLabel: "索取報價" },
      { id: "capacity-deployed", question: `${COMPANY_CAPACITY_MW} 已經部署了嗎？`, answer: "沒有。該數字是交易對手報告的預期容量，並非已完成部署。", href: "/company", linkLabel: "閱讀公司脈絡" },
      { id: "deployment-review", question: "什麼是部署審查？", answer: "這是非約束性的洽談管道，用於討論部署輸入；不會預留容量或形成服務承諾。" },
      { id: "agent-tools", question: "客製智能體可以連接公司的系統嗎？", answer: "系統串接依專案評估。動工前，我們會先約定要連接的系統、權限，以及哪些動作需要人工核准。", href: "/agent-platform", linkLabel: "看智能體能做什麼" },
    ],
  },
};
