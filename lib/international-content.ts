import type { InternationalLanguage, InternationalSection } from "./languages";

type Story = { title: string; body: string };
type InternationalContent = {
  nav: Record<InternationalSection, string>;
  navigation: string;
  languages: string;
  skip: string;
  pages: Record<
    "agent-platform" | "infrastructure" | "company",
    { eyebrow: string; title: string; description: string }
  >;
  actions: { models: string; contact: string };
  footerNote: string;
  legalNote: string;
  footer: {
    company: string;
    resources: string;
    contact: string;
    faq: string;
    privacy: string;
    terms: string;
    trust: string;
  };
  services: { title: string; items: Story[] };
  infrastructure: {
    title: string;
    lead: string;
    options: Story[];
    note: string;
    requirementsTitle: string;
    requirements: string[];
    processTitle: string;
    process: Story[];
  };
  company: {
    title: string;
    body: string;
    approach: Story[];
    address: string;
    evidenceTitle: string;
    evidence: string;
    evidenceLink: string;
  };
  closing: { title: string; body: string };
};

export const INTERNATIONAL_CONTENT: Record<
  InternationalLanguage,
  InternationalContent
> = {
  "zh-Hant": {
    nav: {
      "agent-platform": "智能體",
      "": "首頁",
      models: "模型目錄",
      pricing: "價格",
      infrastructure: "GPU 算力",
      company: "關於我們",
    },
    navigation: "主要導覽",
    languages: "網站語言",
    skip: "跳至主要內容",
    pages: {
      "agent-platform": { eyebrow: "POWER CHAMPION / AGENTS", title: "AI 智能體：報告、分析與行動清單", description: "客製 AI 智能體，把 CSV、提案與會議紀錄整理成可編輯的 Word 報告、決策摘要與待辦清單，並依公司流程開發。" },
      infrastructure: {
        eyebrow: "專屬 GPU 與企業部署",
        title: "為你的工作負載，規劃算力。",
        description:
          "從模型尺寸、記憶體與併發需求出發，討論 NVIDIA HGX 平台、單租戶裸機與客戶指定資料中心部署。",
      },
      company: {
        eyebrow: "關於 POWER CHAMPION",
        title: "模型服務與算力，連成一條路。",
        description:
          "Power Champion 提供專屬 GPU 算力、客製智能體與 AI API 平台，協助產品團隊與企業把 AI 需求落實為可運作的應用。",
      },
    },
    actions: {
      models: "探索模型",
      contact: "洽談需求",
    },
    footerNote: "主流 AI 模型、專屬 GPU 算力與客製智能體，從你的需求開始。",
    legalNote: "政策頁與常見問題提供英文及繁體中文。",
    footer: {
      company: "公司與服務",
      resources: "資源",
      contact: "聯絡我們",
      faq: "常見問題",
      privacy: "隱私政策",
      terms: "使用條款",
      trust: "信任與服務說明",
    },
    services: {
      title: "三項服務，依需求選擇。",
      items: [
        {
          title: "專屬 GPU 算力",
          body: "為自有模型、持續推論或訓練工作，規劃獨立算力、節點配置、機房與運作責任。",
        },
        {
          title: "客製智能體",
          body: "把定期報告、提案審閱與交接，做成符合團隊流程的智能體。",
        },
        {
          title: "AI API 平台",
          body: "用一把金鑰使用 Claude、GPT、Gemini 等主流模型，依用量付費。帳號與付款都在平台上。",
        },
      ],
    },
    infrastructure: {
      title: "配置由需求決定。",
      lead: "GPU 系列是配置討論的起點；模型、精度與資料流決定合適的記憶體、節點數及互連。",
      options: [
        {
          title: "NVIDIA HGX B300 / B200",
          body: "討論新一代模型推論與訓練需求，依模型尺寸、記憶體和交付條件評估配置。",
        },
        {
          title: "NVIDIA H200 / H100 / A100",
          body: "依推論、微調與計算負載，比較記憶體需求、系統配置與專案預算。",
        },
        {
          title: "單租戶與指定機房",
          body: "討論裸機、專屬叢集、客戶指定 IDC 或共置，以及網路、儲存與存取責任。",
        },
      ],
      note: "平台清單為可討論的方案，不代表即時庫存。GPU、地區、400G／800G InfiniBand、儲存、價格與時程，均須以專案提案確認。",
      requirementsTitle: "洽談前，準備這些資訊。",
      requirements: [
        "模型、參數量、精度、上下文與開發框架",
        "每日工作量、尖峰併發、延遲或完成時間目標",
        "資料量、儲存、存取權限與地區限制",
        "開始日期、預算範圍、操作責任與驗收條件",
      ],
      processTitle: "把需求轉成可驗收的交付範圍。",
      process: [
        { title: "定義工作負載", body: "確認模型、資料、使用模式及必要限制。" },
        {
          title: "評估系統配置",
          body: "比較 GPU、節點、網路、儲存與機房條件。",
        },
        {
          title: "確認提案與責任",
          body: "約定可用性、商務條件、資料處理及驗收標準。",
        },
        {
          title: "規劃驗證與交付",
          body: "安排工作負載驗證、權限交接與正式使用前的檢查。",
        },
      ],
    },
    company: {
      title: "從實際應用出發。",
      body: "Power Champion Investment Limited 提供專屬 GPU 算力與客製智能體，並營運 AI API 平台。產品團隊可以直接在平台上使用主流模型；需要獨立算力的企業，則依自己的模型、資料與營運需求和我們討論部署。",
      approach: [
        {
          title: "需求先於配置",
          body: "先釐清要處理的資料、預期輸出與使用模式，再選擇模型或硬體。",
        },
        {
          title: "費用清楚",
          body: "模型價格列在 AI API 平台上；GPU 與智能體專案，依配置與交付範圍報價。",
        },
        {
          title: "條件寫進提案",
          body: "供應情況、交付時程與驗收條件，都在專案提案中確認。",
        },
      ],
      address: "台灣台北市中正區仁愛路一段 38-1 號 7 樓",
      evidenceTitle: "公開公司與基礎設施資訊",
      evidence:
        "2026 年 7 月 9 日，交易對手 Azio AI Holdings 於 SEC 附件揭露相關協議，描述約 3.1 MW 的預期初期託管容量，以及附帶條件的擴充可能。這些資訊屬交易對手預期與估計，不代表已完成部署、即時可售容量或 Power Champion 已收到營收。",
      evidenceLink: "閱讀交易對手 SEC 揭露",
    },
    closing: {
      title: "告訴我們，你需要什麼。",
      body: "寫下工作負載，或想交給智能體的工作，我們會以 email 回覆。",
    },
  },

  ja: {
    nav: {
      "agent-platform": "エージェント",
      "": "ホーム",
      models: "モデル一覧",
      pricing: "料金",
      infrastructure: "GPU インフラ",
      company: "企業情報",
    },
    navigation: "メインナビゲーション",
    languages: "表示言語",
    skip: "本文へ移動",
    pages: {
      "agent-platform": { eyebrow: "POWER CHAMPION / AGENTS", title: "AIエージェントでレポート・分析・タスク一覧を作成", description: "CSV、提案資料、議事録から、編集できるWordレポート、比較資料、タスク一覧を作成するカスタムAIエージェントを、業務手順に合わせて開発します。" },
      infrastructure: {
        eyebrow: "専用 GPU と企業向け導入",
        title: "用途から考える、GPU 構成。",
        description:
          "モデルのサイズ、メモリ、同時実行数をもとに、NVIDIA HGX、シングルテナントのベアメタル、お客様指定のデータセンターへの導入をご相談いただけます。",
      },
      company: {
        eyebrow: "POWER CHAMPION について",
        title: "モデルとインフラを、ひとつの道筋に。",
        description:
          "Power Champion は専用 GPU、カスタムエージェント、AI API プラットフォームを通じて、製品チームと企業の AI 活用を支えます。",
      },
    },
    actions: {
      models: "モデルを探す",
      contact: "相談する",
    },
    footerNote: "主要な AI モデル、専用 GPU、カスタムエージェント。必要なものから始められます。",
    legalNote: "ポリシーとよくある質問のページは、英語と繁体字中国語で提供しています。",
    footer: {
      company: "企業・サービス",
      resources: "リソース",
      contact: "お問い合わせ",
      faq: "よくある質問",
      privacy: "プライバシー",
      terms: "利用規約",
      trust: "サービスに関する情報",
    },
    services: {
      title: "必要に合わせて選べる、3 つのサービス。",
      items: [
        {
          title: "専用 GPU",
          body: "独自のモデル、継続的な推論、学習のために、専用の計算資源、ノード構成、設置場所、運用分担を計画します。",
        },
        {
          title: "カスタムエージェント",
          body: "定期レポート、提案の確認、引き継ぎを、チームの手順に合うエージェントにします。",
        },
        {
          title: "AI API プラットフォーム",
          body: "Claude、GPT、Gemini などの主要モデルを、ひとつのキーで使えます。料金は従量課金で、アカウントとお支払いはプラットフォームで管理します。",
        },
      ],
    },
    infrastructure: {
      title: "要件が、構成を決める。",
      lead: "GPU ファミリーは構成検討の出発点。モデル、精度、データの流れから、メモリ、ノード数、相互接続を検討します。",
      options: [
        {
          title: "NVIDIA HGX B300 / B200",
          body: "新世代モデルの推論・学習に向けて、モデルサイズ、メモリ、提供条件をもとに構成を検討します。",
        },
        {
          title: "NVIDIA H200 / H100 / A100",
          body: "推論、ファインチューニング、計算処理に応じ、メモリ要件、システム構成、予算を比較します。",
        },
        {
          title: "専用環境と指定施設",
          body: "ベアメタル、専用クラスタ、指定 IDC やコロケーションについて、ネットワーク、ストレージ、アクセスの責任範囲を確認します。",
        },
      ],
      note: "掲載プラットフォームは検討可能な選択肢で、即時利用できる在庫を示すものではありません。GPU、地域、400G／800G InfiniBand、ストレージ、料金、提供時期は個別提案で確認します。",
      requirementsTitle: "ご相談の前に、用意したい情報。",
      requirements: [
        "モデル、パラメータ数、精度、コンテキスト、開発フレームワーク",
        "日々の処理量、ピーク時の同時実行数、応答時間や完了期限",
        "データ量、ストレージ、アクセス権、地域の制約",
        "開始希望日、予算、運用分担、受入条件",
      ],
      processTitle: "要件を、確認できる提供範囲へ。",
      process: [
        {
          title: "用途を定義",
          body: "モデル、データ、利用パターンと必要な制約を整理します。",
        },
        {
          title: "構成を検討",
          body: "GPU、ノード、ネットワーク、ストレージ、施設条件を比較します。",
        },
        {
          title: "提案と役割を合意",
          body: "提供条件、商務条件、データ処理、受入基準を確認します。",
        },
        {
          title: "検証と引き渡しを計画",
          body: "ワークロードの検証、権限の受け渡し、本番利用前の確認を進めます。",
        },
      ],
    },
    company: {
      title: "実際に使う場面から、考える。",
      body: "Power Champion Investment Limited は、専用 GPU とカスタムエージェントを提供し、AI API プラットフォームを運営しています。製品チームはプラットフォームですぐに主要モデルを使えます。専用リソースが必要な企業は、モデル、データ、運用条件に合わせた導入をご相談いただけます。",
      approach: [
        {
          title: "要件を先に",
          body: "扱うデータ、必要な出力、利用パターンを明らかにしてから、モデルやハードウェアを選びます。",
        },
        {
          title: "わかりやすい費用",
          body: "モデルの料金は AI API プラットフォームに掲載しています。GPU とエージェントは、構成と提供範囲に基づき見積もります。",
        },
        {
          title: "条件は提案書で確認",
          body: "提供可否、納期、受入条件は、個別の提案書で確認します。",
        },
      ],
      address: "台湾 台北市中正区仁愛路一段 38-1 号 7 階",
      evidenceTitle: "企業・インフラに関する公開情報",
      evidence:
        "2026 年 7 月 9 日、取引相手の Azio AI Holdings は SEC 提出資料で関連契約を公表し、初期の予定ホスティング容量約 3.1 MW と条件付きの拡張可能性を説明しました。これは取引相手による見通しと見積もりであり、導入完了、即時販売可能な容量、Power Champion の収益受領を示しません。",
      evidenceLink: "取引相手の SEC 開示資料を読む",
    },
    closing: {
      title: "必要なことを、お聞かせください。",
      body: "ワークロードや、エージェントに任せたい業務をお送りください。メールでお返事します。",
    },
  },
  ko: {
    nav: {
      "agent-platform": "에이전트",
      "": "홈",
      models: "모델 카탈로그",
      pricing: "요금",
      infrastructure: "GPU 인프라",
      company: "회사 소개",
    },
    navigation: "주요 메뉴",
    languages: "언어 선택",
    skip: "본문으로 이동",
    pages: {
      "agent-platform": { eyebrow: "POWER CHAMPION / AGENTS", title: "보고서·분석·실행 목록을 만드는 AI 에이전트", description: "CSV, 제안서, 회의록을 편집 가능한 Word 보고서, 의사결정 요약, 실행 목록으로 정리하는 맞춤형 AI 에이전트를 업무 절차에 맞게 개발합니다." },
      infrastructure: {
        eyebrow: "전용 GPU와 기업 구축",
        title: "워크로드에서 시작하는 GPU 설계.",
        description:
          "모델 크기, 메모리, 동시 처리량을 바탕으로 NVIDIA HGX, 단일 고객 전용 베어메탈, 고객 지정 데이터센터 구축을 상담하세요.",
      },
      company: {
        eyebrow: "POWER CHAMPION 소개",
        title: "모델과 인프라를 하나의 여정으로.",
        description:
          "Power Champion은 전용 GPU, 맞춤형 에이전트, AI API 플랫폼으로 제품 팀과 기업의 AI 활용을 지원합니다.",
      },
    },
    actions: {
      models: "모델 살펴보기",
      contact: "상담하기",
    },
    footerNote: "주요 AI 모델, 전용 GPU, 맞춤형 에이전트. 필요한 것부터 시작하세요.",
    legalNote: "정책과 자주 묻는 질문 페이지는 영어와 번체 중국어로 제공됩니다.",
    footer: {
      company: "회사 및 서비스",
      resources: "자료",
      contact: "문의",
      faq: "자주 묻는 질문",
      privacy: "개인정보 처리방침",
      terms: "이용약관",
      trust: "서비스 안내",
    },
    services: {
      title: "필요에 따라 고르는 세 가지 서비스.",
      items: [
        {
          title: "전용 GPU",
          body: "자체 모델, 지속적인 추론, 학습을 위해 전용 자원, 노드 구성, 설치 장소, 운영 책임을 계획합니다.",
        },
        {
          title: "맞춤형 에이전트",
          body: "정기 보고, 제안 검토, 인수인계를 팀의 절차에 맞는 에이전트로 만듭니다.",
        },
        {
          title: "AI API 플랫폼",
          body: "Claude, GPT, Gemini 등 주요 모델을 키 하나로 사용한 만큼 결제하며 이용합니다. 계정과 결제는 플랫폼에서 관리합니다.",
        },
      ],
    },
    infrastructure: {
      title: "요건이 구성을 결정합니다.",
      lead: "GPU 제품군은 구성 논의의 출발점입니다. 모델, 정밀도, 데이터 흐름을 바탕으로 메모리, 노드 수, 상호 연결을 검토합니다.",
      options: [
        {
          title: "NVIDIA HGX B300 / B200",
          body: "차세대 모델 추론과 학습을 위해 모델 크기, 메모리, 제공 조건에 맞는 구성을 검토합니다.",
        },
        {
          title: "NVIDIA H200 / H100 / A100",
          body: "추론, 미세 조정, 계산 작업에 따라 메모리 요건, 시스템 구성, 프로젝트 예산을 비교합니다.",
        },
        {
          title: "전용 환경과 지정 시설",
          body: "베어메탈, 전용 클러스터, 고객 지정 IDC 또는 코로케이션을 검토하고 네트워크, 저장소, 접근 책임을 확인합니다.",
        },
      ],
      note: "플랫폼 목록은 상담 가능한 선택지이며 즉시 이용 가능한 재고를 뜻하지 않습니다. GPU, 지역, 400G／800G InfiniBand, 저장소, 요금, 제공 일정은 개별 제안에서 확인합니다.",
      requirementsTitle: "상담 전에 준비할 정보.",
      requirements: [
        "모델, 매개변수 수, 정밀도, 컨텍스트, 개발 프레임워크",
        "일일 작업량, 최대 동시 처리량, 지연 시간 또는 완료 목표",
        "데이터 규모, 저장소, 접근 권한, 지역 제한",
        "희망 시작일, 예산, 운영 책임, 인수 조건",
      ],
      processTitle: "요건을 확인 가능한 제공 범위로.",
      process: [
        {
          title: "워크로드 정의",
          body: "모델, 데이터, 사용 패턴과 필수 제약을 정리합니다.",
        },
        {
          title: "시스템 구성 검토",
          body: "GPU, 노드, 네트워크, 저장소, 시설 조건을 비교합니다.",
        },
        {
          title: "제안과 책임 합의",
          body: "가용성, 거래 조건, 데이터 처리, 인수 기준을 확인합니다.",
        },
        {
          title: "검증과 인계 계획",
          body: "워크로드 검증, 접근 권한 인계, 운영 전 확인 절차를 준비합니다.",
        },
      ],
    },
    company: {
      title: "실제 활용 장면에서 출발합니다.",
      body: "Power Champion Investment Limited는 전용 GPU와 맞춤형 에이전트를 제공하고 AI API 플랫폼을 운영합니다. 제품 팀은 플랫폼에서 바로 주요 모델을 쓸 수 있고, 전용 자원이 필요한 기업은 모델, 데이터, 운영 요건에 맞는 구축을 상담할 수 있습니다.",
      approach: [
        {
          title: "요건을 먼저",
          body: "처리할 데이터, 필요한 출력, 사용 패턴을 명확히 한 뒤 모델이나 하드웨어를 선택합니다.",
        },
        {
          title: "분명한 비용",
          body: "모델 요금은 AI API 플랫폼에 표시됩니다. GPU와 에이전트 프로젝트는 구성과 제공 범위를 바탕으로 견적을 드립니다.",
        },
        {
          title: "조건은 제안서로 확인",
          body: "제공 가능 여부, 일정, 인수 조건은 프로젝트 제안서에서 확인합니다.",
        },
      ],
      address: "대만 타이베이시 중정구 런아이로 1단 38-1호 7층",
      evidenceTitle: "회사·인프라 공개 정보",
      evidence:
        "2026년 7월 9일 거래 상대방 Azio AI Holdings는 SEC 제출 자료에서 관련 계약을 공개하며 약 3.1 MW의 예상 초기 호스팅 용량과 조건부 확장 가능성을 설명했습니다. 이는 거래 상대방의 예상과 추정이며, 구축 완료, 즉시 판매 가능한 용량, Power Champion의 매출 수령을 의미하지 않습니다.",
      evidenceLink: "거래 상대방의 SEC 공시 읽기",
    },
    closing: {
      title: "필요한 것을 알려주세요.",
      body: "워크로드나 에이전트에 맡기고 싶은 업무를 보내주시면 이메일로 답변드립니다.",
    },
  },
};
