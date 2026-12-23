import type { InternationalLanguage } from "./languages";

export type StoryLanguage = InternationalLanguage | "en";
type TextPair = readonly [string, string];
type StoryCopy = {
  serviceHeading: string;
  serviceAside: string;
  pricingLink: string;
  inclusions: readonly TextPair[];
  requestAccess: string;
  checkBalance: string;
  starterPack: string;
  creditAmount: string;
  selectModel: string;
  inputTokens: string;
  outputTokens: string;
  exampleCost: string;
  exampleNote: string;
  gettingStarted: string;
  steps: readonly TextPair[];
};

export const PLATFORM_STORY_COPY: Record<StoryLanguage, StoryCopy> = {
  en: {
    serviceHeading: "Prepaid credit at published rates",
    serviceAside:
      "Plan credit for hosted model API usage. Start with a small experiment and discuss funding with our team as your product takes shape.",
    pricingLink: "View all rates & credit packs",
    inclusions: [
      [
        "Access to a curated model catalog",
        "A customer-specific API key for supported text, vision, image, speech, and retrieval endpoints. Availability depends on the selected model and gateway.",
      ],
      [
        "Prepaid usage, with manual funding",
        "Review published usage rates and submit a credit request for manual review. Request approval does not process payment or automatically add gateway balance.",
      ],
      [
        "Documentation and integration support",
        "Model IDs, request examples, and endpoint guidance. Talk to our team when your application needs a more tailored setup.",
      ],
    ],
    requestAccess: "Request model API access",
    checkBalance: "Check API balance",
    starterPack: "Starter credit pack",
    creditAmount: "US${amount} in API credit",
    selectModel: "Select a model to see an example",
    inputTokens: "1,000,000 input tokens",
    outputTokens: "250,000 output tokens",
    exampleCost: "Example usage cost",
    exampleNote:
      "Calculated from published rates, not a live account balance. Actual cost depends on model and usage; images and audio have separate billing units.",
    gettingStarted: "From request to first call",
    steps: [
      [
        "Request access",
        "Share your use case and expected volume. Confirm API key access with our team.",
      ],
      [
        "Arrange API credit",
        "Choose a published pack and submit a credit request. Funding is confirmed manually.",
      ],
      [
        "Connect a model",
        "Set your endpoint and model ID, check service status, and make a documented API request.",
      ],
      [
        "Check and refill",
        "Check your available balance and contact the team to arrange additional credit.",
      ],
    ],
  },
  "zh-Hant": {
    serviceHeading: "預付餘額，費率公開",
    serviceAside:
      "規劃託管模型 API 的使用額度，從小額測試開始，隨產品需求與團隊確認加值方式。",
    pricingLink: "查看所有費率與儲值方案",
    inclusions: [
      [
        "精選模型存取",
        "以客戶專屬 API 金鑰，使用支援的文字、視覺、圖像、語音與檢索端點。可用性依所選模型與閘道狀態而定。",
      ],
      [
        "預付用量，人工確認加值",
        "查看已刊登的用量費率，並提出儲值申請供人工審核。核准申請不會處理付款，也不會自動增加閘道餘額。",
      ],
      [
        "文件與整合支援",
        "提供模型識別碼、範例請求與端點說明；有特殊需求可直接與團隊討論。",
      ],
    ],
    requestAccess: "申請自有模型 API",
    checkBalance: "查詢 API 餘額",
    starterPack: "入門儲值方案",
    creditAmount: "取得 US${amount} API 額度",
    selectModel: "選擇模型查看範例",
    inputTokens: "1,000,000 個輸入 Token",
    outputTokens: "250,000 個輸出 Token",
    exampleCost: "範例使用費用",
    exampleNote:
      "依已刊登費率試算，並非即時帳戶資料。實際費用取決於模型與用量；圖像、音訊採各自的計費單位。",
    gettingStarted: "從申請到第一次呼叫",
    steps: [
      ["申請存取", "提供用途與預估用量，與團隊確認 API 金鑰使用權限。"],
      ["安排 API 額度", "選擇已刊登方案並提出儲值申請，加值由團隊人工確認。"],
      ["串接模型", "設定端點與模型 ID，確認服務狀態，再依文件送出請求。"],
      ["查看並補充餘額", "查詢可用金額，並聯絡團隊安排補充額度。"],
    ],
  },

  ja: {
    serviceHeading: "プリペイド残高、料金は公開",
    serviceAside:
      "ホスト型モデル API の利用クレジットを計画。小規模な検証から始め、開発の進展に合わせてチャージ方法をチームにご相談ください。",
    pricingLink: "料金とクレジットプランを見る",
    inclusions: [
      [
        "厳選されたモデルを利用",
        "お客様専用の API キーで、対応するテキスト、視覚、画像、音声、検索のエンドポイントを利用します。提供可否はモデルとゲートウェイの状況によります。",
      ],
      [
        "前払いの利用クレジット",
        "掲載料金を確認し、クレジット申請を送信して担当者の確認を受けられます。申請の承認だけでは、決済やゲートウェイ残高への自動加算は行われません。",
      ],
      [
        "ドキュメントと導入支援",
        "モデル ID、リクエスト例、エンドポイントの説明を提供。個別の構成が必要な場合は、チームにご相談ください。",
      ],
    ],
    requestAccess: "モデル API の利用を相談",
    checkBalance: "API 残高を確認",
    starterPack: "スタータークレジットプラン",
    creditAmount: "US${amount} 分の API クレジット",
    selectModel: "モデルを選んで試算例を見る",
    inputTokens: "入力 1,000,000 トークン",
    outputTokens: "出力 250,000 トークン",
    exampleCost: "利用料金の例",
    exampleNote:
      "掲載料金に基づく試算であり、実際のアカウント残高ではありません。実際の料金はモデルと利用量によって異なり、画像と音声にはそれぞれの課金単位が適用されます。",
    gettingStarted: "相談から、最初の API 呼び出しまで",
    steps: [
      [
        "利用を相談",
        "用途と想定利用量を共有し、API キーの利用条件をチームに確認します。",
      ],
      [
        "クレジットを手配",
        "掲載プランを選び、クレジット申請を送信。チャージは担当者が確認します。",
      ],
      [
        "モデルを接続",
        "エンドポイントとモデル ID を設定し、サービス状況を確認して、ドキュメントに沿ったリクエストを送信します。",
      ],
      [
        "残高を確認・追加",
        "利用可能残高を確認し、追加クレジットはチームにご相談ください。",
      ],
    ],
  },
  ko: {
    serviceHeading: "선불 잔액, 공개된 요금",
    serviceAside:
      "호스팅 모델 API에 필요한 크레딧을 계획하세요. 소규모 실험부터 시작하고, 제품 개발에 맞춰 팀과 충전 방법을 상의할 수 있습니다.",
    pricingLink: "전체 요금 및 크레딧 플랜 보기",
    inclusions: [
      [
        "엄선된 모델 카탈로그 이용",
        "고객 전용 API 키로 지원되는 텍스트, 시각, 이미지, 음성, 검색 엔드포인트를 이용합니다. 이용 가능 여부는 선택한 모델과 게이트웨이 상태에 따라 달라집니다.",
      ],
      [
        "선불 크레딧과 수동 충전 확인",
        "공개된 사용 요금을 확인하고 크레딧 신청을 제출하면 담당자가 검토합니다. 신청 승인만으로 결제가 처리되거나 게이트웨이 잔액이 자동으로 늘어나지는 않습니다.",
      ],
      [
        "문서 및 통합 지원",
        "모델 ID, 요청 예제, 엔드포인트 안내를 제공합니다. 애플리케이션에 맞춘 구성이 필요하면 팀과 상의하세요.",
      ],
    ],
    requestAccess: "모델 API 이용 문의",
    checkBalance: "API 잔액 확인",
    starterPack: "스타터 크레딧 플랜",
    creditAmount: "US${amount}의 API 크레딧",
    selectModel: "모델을 선택해 예시 확인",
    inputTokens: "입력 토큰 1,000,000개",
    outputTokens: "출력 토큰 250,000개",
    exampleCost: "예상 사용 요금",
    exampleNote:
      "공개된 요금으로 계산한 예시이며 실시간 계정 잔액이 아닙니다. 실제 요금은 모델과 사용량에 따라 달라지며, 이미지와 오디오는 별도 과금 단위를 적용합니다.",
    gettingStarted: "이용 문의부터 첫 API 호출까지",
    steps: [
      [
        "이용 문의",
        "용도와 예상 사용량을 공유하고 API 키 이용 조건을 팀과 확인하세요.",
      ],
      [
        "API 크레딧 준비",
        "공개된 플랜을 선택해 크레딧 신청을 제출하면 담당자가 충전을 확인합니다.",
      ],
      [
        "모델 연결",
        "엔드포인트와 모델 ID를 설정하고 서비스 상태를 확인한 뒤 문서에 따라 요청을 보내세요.",
      ],
      [
        "잔액 확인 및 추가",
        "사용 가능한 잔액을 확인하고 추가 크레딧은 팀에 문의하세요.",
      ],
    ],
  },
};
