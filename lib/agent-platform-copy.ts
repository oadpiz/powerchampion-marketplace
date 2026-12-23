import type { HomeLanguage } from "./home-copy";

export type AgentPlatformOutcome = {
  title: string;
  audience: string;
  input: string;
  output: string;
  benefit: string;
};

export type AgentPlatformCopy = {
  title: [string, string];
  lead: string;
  contactCta: string;
  pause: string;
  resume: string;
  previewCta: string;
  outcomesTitle: string;
  outcomesLead: string;
  inputLabel: string;
  outputLabel: string;
  outcomes: AgentPlatformOutcome[];
  heroVisual: {
    label: string;
    brief: string;
    material: string;
    deliverable: string;
    filename: string;
    sections: Array<{ title: string; body: string }>;
  };
  capabilitiesTitle: string;
  capabilitiesLead: string;
  capabilities: Array<{ title: string; body: string }>;
  fileLabel: string;
  fileNote: string;
  workflowTitle: string;
  workflow: Array<{ title: string; body: string }>;
  serviceTitle: string;
  serviceLead: string;
  serviceItems: string[];
  serviceNote: string;
  faqTitle: string;
  faqs: Array<{ question: string; answer: string }>;
  closingTitle: string;
  closingLead: string;
};

export const agentPlatformCopy: Record<HomeLanguage, AgentPlatformCopy> = {
  en: {
    title: [
      "Give AI your data.",
      "Get reports and action lists."
    ],
    lead: "We build custom agents that turn CSVs, proposals and meeting notes into editable reports and action lists. Your team reviews the files before using them.",
    contactCta: "Discuss a custom agent",
    pause: "Pause page motion",
    resume: "Resume page motion",
    heroVisual: {
      label: "Illustrative deliverable example",
      brief: "Prepare this week’s operations review",
      material: "Weekly figures + reference notes",
      deliverable: "Weekly operations review",
      filename: "weekly-review.docx",
      sections: [
        {
          title: "This week’s summary",
          body: "Summarize supplied figures and notable changes."
        },
        {
          title: "Checks to follow up",
          body: "Flag data gaps and changes that need verification."
        },
        {
          title: "Next week’s actions",
          body: "List follow-ups; mark missing owners or dates."
        }
      ]
    },
    capabilitiesTitle: "Let the agent prepare. Keep the decisions.",
    capabilitiesLead: "Bring the source material and define the result. The agent helps organize the work; you can follow, guide, and review it.",
    capabilities: [
      {
        title: "Bring scattered material together",
        body: "Turn selected references into a focused summary for the question you need to answer."
      },
      {
        title: "Make a table easier to discuss",
        body: "Analyze supplied CSV data and prepare findings alongside the figures they describe."
      },
      {
        title: "Add a source when it matters",
        body: "Approve limited reads of HTTPS sources when your task needs external reference material."
      },
      {
        title: "Know where the work stands",
        body: "See the plan and progress, so you can follow the steps behind the result."
      },
      {
        title: "Change course while it works",
        body: "Pause, add guidance, or cancel when the brief or priorities change."
      },
      {
        title: "Keep working in familiar files",
        body: "Download editable documents and data files, then review and refine them in your own tools."
      }
    ],
    fileLabel: "DELIVERABLES YOU CAN KEEP EDITING",
    fileNote: "Agents can prepare TXT, MD, CSV, JSON or DOCX files. Check the content, make your edits, and share when it is ready.",
    workflowTitle: "From a recurring task to a working agent",
    workflow: [
      {
        title: "Describe the task",
        body: "Show us the recurring work, the source material and the result you expect."
      },
      {
        title: "Agree on the scope",
        body: "We confirm data access, integrations, review steps, deliverables and price before building."
      },
      {
        title: "Test and hand over",
        body: "Check the agent against your own examples, then agree on deployment and support."
      }
    ],
    serviceTitle: "Your recurring work. Your company’s agent.",
    serviceLead: "Turn recurring reports, proposal reviews, or handovers into an agent built around your team. We agree on the workflow, data access, and deliverables before we build.",
    serviceItems: [
      "Define the recurring task, expected outputs, and acceptance criteria",
      "Confirm source data, permissions, and any required connections",
      "Agree on deliverables, deployment, and handover"
    ],
    serviceNote: "Integrations and deployment are assessed and priced for each project.",
    faqTitle: "Before we start.",
    faqs: [
      {
        question: "What do you need from us to start?",
        answer: "A description of the recurring task, a few examples of the source material, and the result you expect. We then discuss data access, integrations and acceptance criteria."
      },
      {
        question: "What kind of work suits an agent?",
        answer: "Work that starts from reference material and ends in a file: analysing CSV data, comparing proposals, summarising notes, and preparing reports or action lists."
      },
      {
        question: "Can an agent connect to our systems?",
        answer: "Integrations are assessed for each project. Before building, we agree on the systems, the permissions, and the actions that need a person’s approval."
      },
      {
        question: "How is a custom agent priced?",
        answer: "Each project gets its own quote, based on the workflow, data access, integrations and deployment."
      }
    ],
    closingTitle: "What would you like to take off your desk?",
    closingLead: "Tell us about a report, review or handover your team repeats. We will discuss what an agent could prepare for you.",
    previewCta: "See example deliverables",
    outcomesTitle: "Your material in. Useful files out.",
    outcomesLead: "These are three common starting points. We shape the material, checks and files around how your team works.",
    inputLabel: "You provide",
    outputLabel: "You take away",
    outcomes: [
      {
        title: "From CSV to report.",
        audience: "Operations and analysis",
        input: "Your CSV, the metrics that matter, and the question to answer.",
        output: "A summary CSV and Word report with findings, limitations, and next steps.",
        benefit: "Keep the numbers and their explanation together for review."
      },
      {
        title: "Compare before you decide.",
        audience: "Purchasing and project owners",
        input: "Named proposal references with scope, quoted costs, and constraints.",
        output: "A Word decision brief comparing scope, costs, and unanswered questions.",
        benefit: "Review the trade-offs and missing facts in one place."
      },
      {
        title: "Clear notes. Clear next steps.",
        audience: "Project leads and teams",
        input: "Meeting notes with decisions, owners, and dates where known.",
        output: "A Markdown handover brief and action-item CSV with owners and deadlines.",
        benefit: "Make the next steps clear; missing owners or dates stay marked."
      }
    ],
  },
  "zh-Hant": {
    title: [
      "把資料交給 AI，",
      "帶走報告與行動清單。"
    ],
    lead: "我們依團隊需求打造智能體，把 CSV、提案與會議紀錄整理成可編輯的報告與行動清單。成果由你審閱後使用。",
    contactCta: "洽詢智能體客製服務",
    pause: "暫停頁面動態",
    resume: "繼續頁面動態",
    heroVisual: {
      label: "交付成果示意範例",
      brief: "整理本週營運資料，準備下週行動",
      material: "本週數據 + 參考紀錄",
      deliverable: "營運週報",
      filename: "weekly-review.docx",
      sections: [
        {
          title: "本週摘要",
          body: "彙總提供的本週數據與重要變化。"
        },
        {
          title: "待查異常",
          body: "列出需要查核的資料差異與缺漏。"
        },
        {
          title: "下週行動",
          body: "列出下週行動，缺少資訊標示待補。"
        }
      ]
    },
    capabilitiesTitle: "讓智能體整理，由你掌握決策。",
    capabilitiesLead: "提供資料、說清楚想拿到什麼。智能體協助梳理與產出，你能看進度、補充方向並檢查結果。",
    capabilities: [
      {
        title: "把分散資料，集中成重點",
        body: "依照你要回答的問題，閱讀選定的參考資料並整理相關內容。"
      },
      {
        title: "把表格，變成可討論的結論",
        body: "分析你提供的 CSV，將數據與主要發現一起整理，方便對照。"
      },
      {
        title: "有需要，再補上外部參考",
        body: "任務需要網頁資料時，經你核准後，在限定範圍內讀取 HTTPS 來源。"
      },
      {
        title: "看清楚工作做到哪裡",
        body: "查看計畫與進度，知道目前的步驟與工作如何推進。"
      },
      {
        title: "方向變了，當下調整",
        body: "需求或優先順序改變時，可以暫停、補充指示或取消任務。"
      },
      {
        title: "接回你慣用的工作方式",
        body: "下載可編輯的文件與資料檔，在自己的工具中檢查、修改、接著用。"
      }
    ],
    fileLabel: "可以接著編輯的交付檔案",
    fileNote: "智能體可以產出 TXT、MD、CSV、JSON 或 DOCX 檔案。確認內容、完成修改，再交付或分享。",
    workflowTitle: "從重複的工作，到可用的智能體",
    workflow: [
      {
        title: "說明工作內容",
        body: "告訴我們哪些工作一再重複、資料從哪裡來，以及你期待的成果。"
      },
      {
        title: "確認專案範圍",
        body: "動工前，先確認資料存取、系統串接、審核步驟、交付項目與報價。"
      },
      {
        title: "測試與交接",
        body: "用你自己的案例檢查智能體，再約定部署方式與後續支援。"
      }
    ],
    serviceTitle: "把重複工作，做成企業自己的智能體。",
    serviceLead: "從定期彙報、提案審閱或跨團隊交接開始，打造符合團隊流程的智能體。動工前，先確認工作流程、資料存取與交付成果。",
    serviceItems: [
      "定義重複任務、預期成果與驗收條件",
      "確認資料來源、權限與必要串接範圍",
      "約定交付項目、部署方式與交接內容"
    ],
    serviceNote: "系統串接與部署條件，依專案評估與報價。",
    faqTitle: "開始之前，常見的問題。",
    faqs: [
      {
        question: "開始前需要提供什麼？",
        answer: "請說明重複的工作、附上幾份資料範例，以及你期待的成果。接著我們會討論資料存取、系統串接與驗收條件。"
      },
      {
        question: "哪些工作適合交給智能體？",
        answer: "從參考資料開始、以檔案結束的工作：分析 CSV、比較提案、彙整紀錄，以及準備報告或行動清單。"
      },
      {
        question: "智能體可以連接公司的系統嗎？",
        answer: "系統串接依專案評估。動工前，我們會先約定要連接的系統、權限，以及哪些動作需要人工核准。"
      },
      {
        question: "客製智能體怎麼計價？",
        answer: "依專案報價，取決於工作流程、資料存取、系統串接與部署方式。"
      }
    ],
    closingTitle: "下一份報告，從你手上的資料開始。",
    closingLead: "告訴我們團隊反覆在做的報告、審閱或交接，一起討論智能體能幫你準備什麼。",
    previewCta: "看交付成果範例",
    outcomesTitle: "交入資料，帶走可用的檔案。",
    outcomesLead: "這是三種常見的起點。資料、檢查方式與交付檔案，都依團隊的工作方式調整。",
    inputLabel: "你提供",
    outputLabel: "你帶走",
    outcomes: [
      {
        title: "數據，變成分析報告。",
        audience: "營運與資料分析",
        input: "一份 CSV、關心的欄位或指標，以及這次要回答的問題。",
        output: "摘要 CSV，以及包含發現、限制與下一步的 Word 分析報告。",
        benefit: "數字與解讀放在一起，方便檢查，也方便拿來討論。"
      },
      {
        title: "提案，變成決策摘要。",
        audience: "採購與專案負責人",
        input: "具名的提案參考資料，包含工作範圍、報價與限制。",
        output: "比較成本、範圍與待釐清問題的 Word 決策摘要。",
        benefit: "一次看見方案取捨與缺少的資訊，再決定下一步。"
      },
      {
        title: "紀錄，變成行動清單。",
        audience: "專案管理與團隊交接",
        input: "會議紀錄，以及其中已確認的決議、負責人與日期。",
        output: "Markdown 交接摘要，以及含負責人、期限的 CSV 待辦清單。",
        benefit: "把已定事項和下一步分開；缺少的負責人與日期保留待補。"
      }
    ],
  },

  ja: {
    title: [
      "資料を AI に渡して、",
      "レポートと行動リストを手元に。"
    ],
    lead: "CSV、提案書、会議メモを、編集できるレポートと行動リストに整えるエージェントを開発します。内容を確認してからお使いいただけます。",
    contactCta: "カスタム開発を相談",
    pause: "ページの動きを停止",
    resume: "ページの動きを再開",
    heroVisual: {
      label: "成果物の構成例",
      brief: "今週の業務を振り返り、来週の行動を整理",
      material: "今週のデータ ＋ 参考メモ",
      deliverable: "業務週報",
      filename: "weekly-review.docx",
      sections: [
        {
          title: "今週の要約",
          body: "提供された数値と主な変化をまとめる。"
        },
        {
          title: "確認が必要な点",
          body: "検証が必要な差異やデータの欠落を挙げる。"
        },
        {
          title: "来週の行動",
          body: "次の行動と、未定の担当者・期限を記載。"
        }
      ]
    },
    capabilitiesTitle: "準備はエージェントに。判断はあなたに。",
    capabilitiesLead: "資料と欲しい成果物を伝えれば、エージェントが整理を支援。過程を確認し、方向を調整しながら進められます。",
    capabilities: [
      {
        title: "散らばった資料を要点にまとめる",
        body: "選んだ参考資料を読み、答えたい問いに関係する情報を整理します。"
      },
      {
        title: "表を、話し合える分析結果へ",
        body: "提供された CSV を分析し、数値と主な発見を並べて確認できる形にします。"
      },
      {
        title: "必要なときに外部資料を加える",
        body: "タスクに外部資料が必要な場合、承認後に HTTPS の情報源を限定的に読み取ります。"
      },
      {
        title: "作業がどこまで進んだか分かる",
        body: "計画と進捗を見ながら、結果に至る手順を確認できます。"
      },
      {
        title: "途中で変わった要件にも指示を",
        body: "要件や優先順位が変わったら、一時停止、指示の追加、キャンセルができます。"
      },
      {
        title: "いつものツールで続きを進める",
        body: "編集できる文書やデータをダウンロードし、ご自身のツールで確認・修正できます。"
      }
    ],
    fileLabel: "引き続き編集できる成果物",
    fileNote: "エージェントは TXT、MD、CSV、JSON、DOCX のファイルを作成できます。内容を確認・修正し、準備ができてから共有できます。",
    workflowTitle: "繰り返す業務から、使えるエージェントへ",
    workflow: [
      {
        title: "業務を共有",
        body: "繰り返す業務、資料の出典、期待する成果物をお聞かせください。"
      },
      {
        title: "範囲を合意",
        body: "データへのアクセス、システム連携、確認の手順、成果物、費用を開発前に確認します。"
      },
      {
        title: "検証して引き渡し",
        body: "実際の事例でエージェントを確認し、導入方法と支援の内容を決めます。"
      }
    ],
    serviceTitle: "繰り返す仕事を、自社のエージェントに。",
    serviceLead: "定期レポート、提案の検討、部署間の引き継ぎなど、チームの手順に合わせたエージェントを開発します。業務手順、データへのアクセス、成果物は、開発前に合意します。",
    serviceItems: [
      "繰り返す仕事、期待する成果物、受入条件を定義",
      "データ源、権限、必要な接続の範囲を確認",
      "納品物、導入方法、引き継ぎ内容を合意"
    ],
    serviceNote: "システム連携と導入条件は、案件ごとに評価し、お見積もりします。",
    faqTitle: "ご相談の前に。",
    faqs: [
      {
        question: "相談の前に何を用意すればよいですか？",
        answer: "繰り返している業務の説明、資料の例をいくつか、期待する成果物をご用意ください。その後、データへのアクセス、システム連携、受入条件を話し合います。"
      },
      {
        question: "どのような業務に向いていますか？",
        answer: "参考資料から始まり、ファイルで終わる業務です。CSV の分析、提案の比較、メモの要約、レポートや行動リストの作成などが当てはまります。"
      },
      {
        question: "社内システムと連携できますか？",
        answer: "連携は案件ごとに評価します。開発前に、対象のシステム、権限、人の承認が必要な操作を合意します。"
      },
      {
        question: "料金はどのように決まりますか？",
        answer: "業務手順、データへのアクセス、システム連携、導入方法をもとに、案件ごとにお見積もりします。"
      }
    ],
    closingTitle: "次のレポートは、手元の資料から。",
    closingLead: "チームで繰り返しているレポート、確認作業、引き継ぎをお聞かせください。エージェントに任せられる準備を一緒に考えます。",
    previewCta: "成果物の例を見る",
    outcomesTitle: "手元の資料を、使えるファイルへ。",
    outcomesLead: "よくある 3 つの出発点です。資料、確認の手順、成果物は、チームの進め方に合わせて決めます。",
    inputLabel: "用意するもの",
    outputLabel: "受け取るもの",
    outcomes: [
      {
        title: "データから分析レポートへ。",
        audience: "集計・報告を担当する方",
        input: "分析する CSV、注目する指標、答えを知りたい問い。",
        output: "集計 CSV と、分析結果・限界・次の手順をまとめた Word レポート。",
        benefit: "集計結果とその解釈を、合わせて確認・検討できます。"
      },
      {
        title: "提案から判断用の要約へ。",
        audience: "購買・プロジェクトの責任者",
        input: "対象範囲、見積金額、制約を含む、出典名付きの提案資料。",
        output: "費用・対象範囲・未確認事項を比較する Word の判断用サマリー。",
        benefit: "選択肢の違いと、追加で確認する点を一か所で把握できます。"
      },
      {
        title: "メモから行動リストへ。",
        audience: "会議後の共有・引き継ぎを担う方",
        input: "決定事項や、判明している担当者・日付を含む会議メモ。",
        output: "Markdown の引き継ぎ要約と、担当者・期限を含むアクション一覧 CSV。",
        benefit: "決定事項と次の行動を分け、不明な担当者や日付は未確認として残します。"
      }
    ],
  },
  ko: {
    title: [
      "자료를 AI에 맡기고,",
      "보고서와 할 일 목록을 받으세요."
    ],
    lead: "CSV, 제안서, 회의 메모를 편집 가능한 보고서와 실행 목록으로 정리하는 맞춤형 에이전트를 개발합니다. 결과는 직접 검토한 뒤 사용하세요.",
    contactCta: "맞춤 에이전트 상담",
    pause: "페이지 움직임 일시 정지",
    resume: "페이지 움직임 다시 시작",
    heroVisual: {
      label: "결과물 구성 예시",
      brief: "이번 주 운영 자료와 다음 주 할 일 정리",
      material: "주간 데이터 + 참고 메모",
      deliverable: "주간 운영 보고서",
      filename: "weekly-review.docx",
      sections: [
        {
          title: "이번 주 요약",
          body: "제공된 데이터와 주요 변화를 정리합니다."
        },
        {
          title: "확인이 필요한 사항",
          body: "검증할 데이터 차이와 누락을 표시합니다."
        },
        {
          title: "다음 주 할 일",
          body: "다음 행동과 미정인 담당자·기한을 표시합니다."
        }
      ]
    },
    capabilitiesTitle: "준비는 에이전트와. 판단은 직접.",
    capabilitiesLead: "자료와 원하는 결과를 알려주세요. 에이전트의 정리 과정을 확인하고 방향을 안내하며 결과를 검토할 수 있습니다.",
    capabilities: [
      {
        title: "흩어진 자료를 핵심으로 모으기",
        body: "선택한 참고 자료를 읽고 답을 찾고 싶은 질문에 필요한 내용을 정리합니다."
      },
      {
        title: "표를 논의할 수 있는 분석으로",
        body: "제공한 CSV를 분석하고 수치와 주요 발견을 함께 검토할 수 있도록 준비합니다."
      },
      {
        title: "필요할 때 외부 참고 자료 추가",
        body: "작업에 웹 자료가 필요하면 승인 후 정해진 범위에서 HTTPS 자료를 읽습니다."
      },
      {
        title: "업무가 어디까지 왔는지 확인",
        body: "계획과 진행 상황을 보며 결과에 이르는 단계를 따라갈 수 있습니다."
      },
      {
        title: "방향이 바뀌면 바로 조정",
        body: "요구사항이나 우선순위가 바뀌면 일시 정지, 지시 추가, 취소가 가능합니다."
      },
      {
        title: "익숙한 도구에서 계속 작업",
        body: "편집 가능한 문서와 데이터 파일을 내려받아 자신의 도구에서 검토하고 수정하세요."
      }
    ],
    fileLabel: "계속 편집할 수 있는 결과물",
    fileNote: "에이전트는 TXT, MD, CSV, JSON, DOCX 파일을 만들 수 있습니다. 내용을 검토하고 수정한 뒤 준비되면 공유하세요.",
    workflowTitle: "반복 업무에서 실제로 쓰는 에이전트로",
    workflow: [
      {
        title: "업무 설명",
        body: "반복되는 업무, 자료의 출처, 기대하는 결과를 알려주세요."
      },
      {
        title: "범위 합의",
        body: "개발 전에 데이터 접근, 시스템 연동, 검토 단계, 결과물, 비용을 확인합니다."
      },
      {
        title: "검증과 인계",
        body: "실제 사례로 에이전트를 확인한 뒤 배포 방식과 지원 범위를 정합니다."
      }
    ],
    serviceTitle: "반복 업무를 우리 회사의 에이전트로.",
    serviceLead: "정기 보고, 제안 검토, 팀 간 인수인계를 팀의 절차에 맞는 에이전트로 만드세요. 개발 전에 업무 흐름, 데이터 접근, 결과물을 협의합니다.",
    serviceItems: [
      "반복 업무, 기대 결과물, 검수 기준 정의",
      "자료 출처, 권한, 필요한 연결 범위 확인",
      "제공 결과물, 배포 방식, 인수인계 내용 합의"
    ],
    serviceNote: "시스템 연동과 배포 조건은 프로젝트마다 검토하고 견적을 드립니다.",
    faqTitle: "시작하기 전에.",
    faqs: [
      {
        question: "상담 전에 무엇을 준비해야 하나요?",
        answer: "반복되는 업무 설명, 자료 예시 몇 개, 기대하는 결과를 준비해 주세요. 이후 데이터 접근, 시스템 연동, 인수 기준을 함께 논의합니다."
      },
      {
        question: "어떤 업무에 적합한가요?",
        answer: "참고 자료에서 시작해 파일로 끝나는 업무입니다. CSV 분석, 제안 비교, 메모 요약, 보고서나 실행 목록 작성이 해당합니다."
      },
      {
        question: "사내 시스템과 연결할 수 있나요?",
        answer: "연동은 프로젝트마다 검토합니다. 개발 전에 연결할 시스템, 권한, 사람의 승인이 필요한 작업을 합의합니다."
      },
      {
        question: "비용은 어떻게 정해지나요?",
        answer: "업무 흐름, 데이터 접근, 시스템 연동, 배포 방식에 따라 프로젝트별로 견적을 드립니다."
      }
    ],
    closingTitle: "다음 보고서는 내 자료에서 시작하세요.",
    closingLead: "팀에서 반복하는 보고, 검토, 인수인계를 알려주세요. 에이전트가 무엇을 준비할 수 있을지 함께 논의합니다.",
    previewCta: "결과물 예시 보기",
    outcomesTitle: "내 자료를, 쓸 수 있는 파일로.",
    outcomesLead: "자주 시작하는 세 가지 업무입니다. 자료, 확인 절차, 결과 파일은 팀의 업무 방식에 맞춥니다.",
    inputLabel: "제공할 자료",
    outputLabel: "받을 결과물",
    outcomes: [
      {
        title: "데이터를 분석 보고서로.",
        audience: "운영 및 데이터 분석 담당자",
        input: "분석할 CSV, 관심 있는 지표, 답을 찾고 싶은 질문.",
        output: "요약 CSV와 분석 결과·한계·다음 단계를 담은 Word 보고서.",
        benefit: "집계 결과와 해석을 함께 검토하고 논의할 수 있습니다."
      },
      {
        title: "제안을 의사결정 요약으로.",
        audience: "구매 및 프로젝트 책임자",
        input: "범위, 견적 비용, 제약 사항을 담은 출처 이름이 있는 제안 자료.",
        output: "비용·범위·확인할 질문을 비교한 Word 의사결정 요약서.",
        benefit: "선택지의 차이와 추가로 확인할 정보를 한곳에서 살펴보세요."
      },
      {
        title: "메모를 할 일 목록으로.",
        audience: "프로젝트 관리 및 팀 인수인계 담당자",
        input: "결정 사항과 확인된 담당자·날짜가 담긴 회의 메모.",
        output: "Markdown 인수인계 요약과 담당자·기한을 포함한 CSV 할 일 목록.",
        benefit: "결정과 다음 할 일을 구분하고, 없는 담당자나 날짜는 미정으로 남깁니다."
      }
    ],
  }
};
