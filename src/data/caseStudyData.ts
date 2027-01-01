export interface ScreenshotItem {
  id: string;
  src: string;
  alt: string;
  label: string;
  caption: string;
  context: string;
}

export const PDF_DOWNLOAD_URL = '/assets/aistudio/AI_____________ead2903d.pdf';

export const SCREENSHOTS: Record<string, ScreenshotItem> = {
  home: {
    id: 'home',
    src: '/assets/screens/screen_home.png',
    alt: 'AI 公文代理人實機產品首頁，顯示歡迎標題、最近編輯清單與檔案上傳輸入區',
    label: '實機產品首頁',
    caption: 'AI 公文代理人｜實機產品首頁（操作教育訓練資料）',
    context: '雲林縣政府導入版本 · 支援直接輸入需求或上傳既有公文（DOCX、PDF、TXT、HTML，單檔最大 50 MB）',
  },
  nlInput: {
    id: 'nlInput',
    src: '/assets/screens/screen_nl_input.png',
    alt: '自然語言需求輸入介面，範例為借用一樓簡報室與設備清單',
    label: '01 自然語言輸入',
    caption: '實機操作｜輸入案件需求，可一併上傳參考文件',
    context: '承辦人可用口語列出地點、設備、時間與目的，降低起稿門檻。',
  },
  followup: {
    id: 'followup',
    src: '/assets/screens/screen_followup.png',
    alt: 'AI 公文大腦針對採購印表機公文主動追問五項缺失資訊與填寫範例',
    label: '02 需求追問與確認',
    caption: '實機產品簡報｜針對案件缺漏資訊提問（示例）',
    context: '主動確認採購原因、法源依據、規格數量、預算來源與執行期程，並附填寫範例。',
  },
  draftLeft: {
    id: 'draftLeft',
    src: '/assets/screens/screen_draft_left.png',
    alt: '左側對話視窗顯示思考過程與查看草案按鈕',
    label: '03 左側對話脈絡',
    caption: '實機｜生成完成與查看草案',
    context: '左側保留完整問答與需求脈絡，可展開檢視思考過程並點擊開啟右側預覽。',
  },
  draftRight: {
    id: 'draftRight',
    src: '/assets/screens/screen_draft_right.png',
    alt: '右側正式公文預覽畫面，具備主旨、說明、擬辦等正式結構',
    label: '03 右側正式文件結構',
    caption: '實機示例｜正式文件結構',
    context: '右側呈現正式公文格式（密等、主旨、說明、擬辦），方便與左側需求逐項對照。',
  },
  inlineEdit: {
    id: 'inlineEdit',
    src: '/assets/screens/screen_inline_edit.png',
    alt: '公文草稿選取特定段落後出現精簡、擴寫、改寫、潤飾工具列',
    label: '04 選取文字編修',
    caption: '操作教學實機｜選取指定段落，快速啟用編修工具',
    context: '局部修改取代全篇重新生成，完整保留已確認的內容與文件結構。',
  },
  uploadRevise: {
    id: 'uploadRevise',
    src: '/assets/screens/screen_upload_revise.png',
    alt: '上傳既有公文範本 docx 後交代修改需求並檢視修訂草稿',
    label: '05 歷稿上傳與修訂',
    caption: '產品簡報實機示例｜上傳公文檔案、交代修改需求並查看草稿',
    context: '主要支援已掌握既有公文範本的資深承辦人，減少重複輸入與重新核對。',
  },
  extIdle: {
    id: 'extIdle',
    src: '/assets/screens/screen_ext_idle.png',
    alt: 'AI 公文代理人外掛版雙欄畫面，左側為正式公文編輯區，右側為內嵌公文助手對話側邊欄',
    label: '外掛版｜雙欄側邊欄',
    caption: '外掛版實機｜左側正式公文系統，右側常駐公文助手側邊欄',
    context: '無須切換視窗，在既有公文系統旁直接啟用 AI 助手進行查詢與起草。',
  },
  extSync: {
    id: 'extSync',
    src: '/assets/screens/screen_ext_sync.png',
    alt: '右側公文助手點擊匯出後，一鍵將主旨、說明、擬辦同步填入左側正式公文系統表單',
    label: '外掛版｜一鍵同步匯入',
    caption: '外掛版實機｜點擊匯出即可一鍵同步填入主旨、說明與擬辦',
    context: '右側助手確認完稿後直接回填左側公文欄位，省去反覆複製貼上與格式跑版。',
  },
  dualComposite: {
    id: 'dualComposite',
    src: '/assets/screens/dual_ui_composite.png',
    alt: '以 AI 公文代理人外掛版首頁為主體，搭配縮小浮疊於左下角的網頁版首頁，無背景且完整呈現',
    label: '網頁版與外掛版情境圖',
    caption: 'AI 公文代理人｜外掛版首頁與網頁版首頁',
    context: '呈現嵌於正式公文系統旁的外掛版首頁，以及獨立網頁版工作台首頁。',
  },
  uiPrimary: {
    id: 'uiPrimary',
    src: '/assets/aistudio/_______2026-12-31_123157_ed2d91e2.png',
    alt: 'AI 公文代理人實機介面：左側正式公文編輯器與擬辦區，右側為常駐 AI 助手對話側邊欄',
    label: '介面 01 · 編輯與 AI 助理',
    caption: 'AI 公文代理人｜實機介面（左側公文編輯與右側 AI 助手）',
    context: '結合正式公文編修環境與對話式 AI 助手，支援快速上傳附件與文稿查詢。',
  },
  uiWorkflow: {
    id: 'uiWorkflow',
    src: '/assets/aistudio/_______2026-12-31_122137_1c36a892.png',
    alt: 'AI 公文代理人對話生成介面：左側對話脈絡與草案預覽，右側正式公文格式預覽',
    label: '介面 02 · 對話生成與正式公文結構',
    caption: 'AI 公文代理人｜對話生成與正式公文預覽',
    context: '透過左側對話與追問完成草案後，右側即時生成符合政府規範的正式公文結構。',
  },
};

export const SCREENSHOT_ORDER: ScreenshotItem[] = [
  SCREENSHOTS.home,
  SCREENSHOTS.extIdle,
  SCREENSHOTS.extSync,
  SCREENSHOTS.nlInput,
  SCREENSHOTS.followup,
  SCREENSHOTS.draftLeft,
  SCREENSHOTS.draftRight,
  SCREENSHOTS.inlineEdit,
  SCREENSHOTS.uploadRevise,
];

export const HERO_METRICS = [
  {
    value: '248',
    unit: '位',
    label: '實際產文使用者',
    detail: '一個月內實際產出草稿公務員',
  },
  {
    value: '1,032',
    unit: '篇',
    label: '累積公文草稿',
    detail: '雲林場域一個月累積產出量',
  },
  {
    value: '73.9',
    unit: '%',
    label: '再次產文率',
    detail: '以實際產文者為分母計算',
  },
  {
    value: '7.4',
    unit: '/ 10',
    label: '滿意度中位數',
    detail: '試用期回饋中位數表現',
  },
];

export interface RecognitionLink {
  source: string;
  title: string;
  url: string;
}

export const RECOGNITION_ANNOUNCEMENTS: RecognitionLink[] = [
  {
    source: '鴻海科技集團',
    title: '公文大腦智慧服務',
    url: 'https://www.foxconn.com/zh-tw/press-center/events/csr-events/2098',
  },
  {
    source: '雲林縣政府',
    title: 'AI 公文產品正式導入與模型交叉驗證',
    url: 'https://www.yunlin.gov.tw/News_Content.aspx?n=1244&s=616983',
  },
  {
    source: '政府服務獎',
    title: '第 9 屆政府服務獎獲獎公告',
    url: 'https://dsh.yunlin.gov.tw/News_Content.aspx?n=7200&s=617389',
  },
];

export const RECOGNITION_PRESS: RecognitionLink[] = [
  {
    source: '聯合報',
    title: '雲林縣政府與鴻海 攜手打造「公文大腦」智慧服務',
    url: 'https://udn.com/news/story/7326/9718046',
  },
  {
    source: '經濟日報',
    title: '雲林縣政府與鴻海攜手打造「公文大腦」智慧服務',
    url: 'https://money.udn.com/money/amp/story/5612/9718046',
  },
  {
    source: '工商時報',
    title: '鴻海攜手雲林縣府 打造「公文大腦」智慧服務',
    url: 'https://www.ctee.com.tw/news/20260829700492-430201',
  },
  {
    source: '中央社',
    title: '張麗善就職 7 週年 宣布 2 項 AI 治理雲林系統上路',
    url: 'https://www.cna.com.tw/news/aloc/202512240217.aspx',
  },
  {
    source: '自由時報',
    title: '公文從 20 分鐘縮至 2 分鐘！雲林縣府 23 局處全面啟用「公文大腦」',
    url: 'https://news.ltn.com.tw/news/politics/breakingnews/5549404',
  },
  {
    source: '自由財經',
    title: '鴻海 AI「公文大腦」導入 提升雲林縣府行政效率',
    url: 'https://ec.ltn.com.tw/article/breakingnews/5554447',
  },
  {
    source: '中時新聞網',
    title: '鴻海攜手雲林縣府 打造「公文大腦」智慧服務',
    url: 'https://www.chinatimes.com/realtimenews/20260829001860-260410',
  },
  {
    source: '鉅亨網',
    title: '鴻海攜手雲林縣政府 打造「公文大腦」智慧代理人服務',
    url: 'https://m.cnyes.com/news/id/6589230',
  },
];

export const WORKFLOW_STAGES = [
  {
    step: '01',
    title: '確認業務',
    short: '確認案件及文種',
    detail: '承接案件後，需先判斷行政程序、適用函或簽等文種，以及對應的受文與發文對象。新人在此階段最容易缺乏判斷依據。',
    signal: '新人痛點：不確定行政流程與正確文種',
  },
  {
    step: '02',
    title: '查找前例',
    short: '前文、法規',
    detail: '公務員高度仰賴已核准的舊公文與學長姐經驗。總務受訪者經常沿用前輩採購範本；測量科約七至八成公文屬於改寫既有文件。',
    signal: '核心發現：歷稿再利用是高頻剛需',
  },
  {
    step: '03',
    title: '整理資料',
    short: '事實及附件',
    detail: '彙整地號、面積、預算來源、附件標示與相關法規依據。社政裁罰與法制業務對此階段的正確性要求極高。',
    signal: '風險點：缺漏關鍵事實將直接導致退件',
  },
  {
    step: '04',
    title: '撰寫修訂',
    short: '撰寫或沿用歷稿',
    detail: '依機關書寫慣例組織主旨、說明與擬辦。對熟手而言，從零重新生成整份公文反而會額外增加逐字核對成本。',
    signal: '設計轉折：需支援局部修改而非整篇重寫',
  },
  {
    step: '05',
    title: '送審',
    short: '主管檢核',
    detail: '主管把關辦理依據、論述合理性、公文格式與內容完整性。AI 應在送審前協助發現風險，並保留最終人工核可。',
    signal: '品質底線：正確性永遠優先於文字流暢',
  },
];

export const RESEARCH_INSIGHTS = [
  {
    index: 'Insight 01',
    title: '行政知識仰賴經驗傳承',
    body: '公務員習慣參考已核准的舊公文與學長姐的經驗。總務受訪者經常沿用前輩的採購範本；不熟悉業務的人則需要先理解程序、資料缺口與公文結構，才知道如何下筆。',
  },
  {
    index: 'Insight 02',
    title: '例行公文不從零開始',
    body: '六位受測者皆提及歷稿再利用需求。測量科受訪者自述約七至八成公文是改寫既有文件，例如更正地號、面積等數字。對熟悉業務者，重新生成整份公文可能反而增加核對成本。',
  },
  {
    index: 'Insight 03',
    title: '正確性比文字流暢更重要',
    body: '社政裁罰重視附件標示與法規位置，法制業務則重視完整的法律論述及收發文對象。即使文字流暢，文種、依據或格式錯誤仍可能無法送審。AI 必須協助降低品質風險，而非單純產出文章。',
  },
];

export const ARCH_VARIANTS = [
  {
    version: 'V0',
    name: '無追問',
    flow: '輸入 → 直接生成',
    desc: '技術基準，容易缺少關鍵事實。',
    tone: 'neutral' as const,
  },
  {
    version: 'V1',
    name: '單一代理人',
    flow: '輸入 → 追問 + 撰寫',
    desc: '由同一代理人同時負責追問與生成。',
    tone: 'indigo' as const,
  },
  {
    version: 'V2',
    name: '多代理人',
    flow: '追問 → 撰寫 → 檢核',
    desc: '將工作拆成三種專責任務，模擬真實分工。',
    tone: 'teal' as const,
  },
];

export interface ParticipantResult {
  id: string;
  unitShort: string;
  role: string;
  task: string;
  sus: number;
  choice: 'V2' | 'V1';
  choiceLabel: string;
  observation: string;
}

export const PARTICIPANT_RESULTS: ParticipantResult[] = [
  {
    id: 'survey',
    unitShort: '測量',
    role: '測量科',
    task: '地籍面積更正',
    sus: 93,
    choice: 'V2',
    choiceLabel: 'V2 多代理人',
    observation: '能精準理解「不需回覆期限」並移除段落；受測者估計 V2 僅需修改約 20%，V1 約 40%。仍希望可沿用舊檔。',
  },
  {
    id: 'procurement',
    unitShort: '採購',
    role: '總務採購',
    task: '採購簽辦',
    sus: 88,
    choice: 'V2',
    choiceLabel: 'V2 多代理人',
    observation: 'V1 曾混淆函與簽；V2 的時間、地點、預算分類更有條理，結構較符合機關嚴謹的寫作需求。',
  },
  {
    id: 'social',
    unitShort: '社政',
    role: '社政裁罰',
    task: '陳述意見通知',
    sus: 80,
    choice: 'V2',
    choiceLabel: 'V2 多代理人',
    observation: 'V2 產生更接近實務的裁罰用語，並提出其他可能相關的法規依據；仍須人工核對引用與附件格式。',
  },
  {
    id: 'police',
    unitShort: '警政',
    role: '警政研考',
    task: '活動籌辦',
    sus: 82,
    choice: 'V2',
    choiceLabel: 'V2 多代理人',
    observation: '主動補問人數、預算及科室分工，產出比預期更完整。',
  },
  {
    id: 'it',
    unitShort: '資訊',
    role: '資訊管理',
    task: '系統維護續約',
    sus: 79,
    choice: 'V2',
    choiceLabel: 'V2 多代理人',
    observation: '雖較喜歡 V1 精簡文風，仍選 V2，因其追問原合約文號、預算來源與法規，資訊較充足。',
  },
  {
    id: 'legal',
    unitShort: '法制',
    role: '消防法制',
    task: '強制執行',
    sus: 76,
    choice: 'V1',
    choiceLabel: 'V1 單一代理人',
    observation: '能協助整理法規引用與執行要件作為初稿參考，微調段落銜接後即可符合機關書寫慣例。',
  },
];

export const FIELD_PATHS = [
  {
    category: '同案續辦',
    audience: '資深承辦人',
    tone: 'teal' as const,
    finding: '水利工程業務需找到「同一工程」的前文文號及附件，而非五篇字面相似的公文。對已有成熟原稿的案件，優先保留原格式並修改必要欄位，才有機會減少查找、重寫與核對成本。',
    direction: '找對同一工程的歷稿 → 直接修改必要欄位',
  },
  {
    category: '類案新稿',
    audience: '新人承辦人',
    tone: 'indigo' as const,
    finding: '財政公有財產業務反映：類案不完全相同，新進承辦人可能不熟悉辦理程序、法規、公文用語。AI 可先協助起草，再由承辦人與主管核對依據；但稿件是否符合該局處流程，仍須用真實案件驗證。',
    direction: '理解辦理程序 → 提供可核對的公文初稿',
  },
  {
    category: '全新／疑義案件',
    audience: '跨 TA',
    tone: 'ochre' as const,
    finding: '建設處反映法規適用前提可能有疑義；文觀處曾遇到要求回函卻產出簽的問題。當案件方向或文種不明時，AI 應先釐清目的、提供可核對的資訊，再協助撰寫。',
    direction: '先釐清案件方向與文種 → 必要時追問',
  },
];

export const AB_CROSSOVER_STAGES = [
  {
    phase: '基準觀察期',
    period: '第 1–2 週',
    groupA: 'Gemma 4',
    groupB: 'Gemma 4',
    note: '確認基線行為與問卷回收穩定度',
  },
  {
    phase: '第一階段',
    period: '第 3–4 週',
    groupA: 'FoxBrain',
    groupB: 'Gemma 4',
    note: 'A 組切換為鴻海自研模型對照',
  },
  {
    phase: '交叉交換',
    period: '第 5–6 週',
    groupA: 'Gemma 4',
    groupB: 'FoxBrain',
    note: '同組交換模型以降低個人及業務差異的影響',
  },
];

export const OFFLINE_BENCHMARK_SUMMARY = {
  totalCases: '50 題（函 25 篇・簽 25 篇）',
  l2PassRate: '100% 通過（0 筆格式失敗）',
  avgScore: '87.8 / 100（最高 100 · 標準差 11.45）',
  avgTokens: '1,579.1 tokens / 篇（Agent 模式）',
  topL3Focus: '結束語 (27) · 起首語 (21) · 主旨目的明確度 (14)',
};

export const AGENTS = [
  {
    step: '01',
    name: '需求追問代理人',
    shortTitle: '需求追問',
    persona: '模擬資深承辦人',
    tone: 'teal' as const,
    mission: '接收自然語言需求，辨識案件目的、對象、文種、時間、金額及必要依據，針對缺漏資訊追問，不自行填入未確認的事實。',
    example: '例如辦理活動時，主動確認參與對象、經費來源及協辦分工，協助承辦人發現原本未交代的關鍵條件。',
    output: '已確認的結構化需求及待補充項目',
    guardrail: '禁止幻覺臆測：未經確認的文號、日期與金額必須停下來向承辦人確認。',
  },
  {
    step: '02',
    name: '公文撰寫代理人',
    shortTitle: '公文撰寫',
    persona: '模擬承辦人',
    tone: 'indigo' as const,
    mission: '依已確認需求及參考公文，模擬承辦人的寫作方式，按文種組織主旨、說明與擬辦，將口語需求轉成正式行政文字。',
    example: '例如活動簽呈聚焦辦理目的、經費與執行方式，維持機關慣用的正式語體與階層格式。',
    output: '依正式文種撰寫、供承辦人編修的公文草稿',
    guardrail: '嚴格區分函與簽等文種規範，確保產出可供後續局部選取編修。',
  },
  {
    step: '03',
    name: '品質檢核代理人',
    shortTitle: '品質檢核',
    persona: '模擬主管',
    tone: 'ochre' as const,
    mission: '以主管視角檢視是否缺少必要資訊、辦理理由是否合理、文種及格式是否正確、引用依據是否需要確認。',
    example: '例如活動草稿若缺經費來源，提出補充提醒而非自行推定，協助降低送審後的退件風險。',
    output: '檢核意見與待確認事項',
    guardrail: '備註：檢核代理人為產品與提示設計架構，尚未宣稱為已獨立上線的介面。',
  },
  {
    step: '04',
    name: '人工確認與送審',
    shortTitle: '人工確認',
    persona: '承辦人與主管',
    tone: 'neutral' as const,
    mission: '承辦人擁有草稿的完整掌控權，檢視引用依據與事實細節，必要時進行局部編修後再依正式程序送交主管審核。',
    example: '確保 AI 始終位於輔助與風險預警位置，行政裁量與最終決策權完全保留在公務人員手中。',
    output: '經承辦人核對完成、可正式陳核的公文定稿',
    guardrail: 'Human-in-the-Loop：不取代主管審核與機關法定簽核流程。',
  },
];

export interface InlineEditMode {
  key: 'concise' | 'expand' | 'rewrite' | 'polish';
  label: string;
  desc: string;
  result: string;
  note: string;
}

export const INLINE_EDIT_ORIGINAL =
  '四、活動當天會提早到現場，先確認電腦、麥克風等設備是否正常，並看一下場地是否都準備好。';

export const INLINE_EDIT_MODES: InlineEditMode[] = [
  {
    key: 'concise',
    label: '精簡',
    desc: '刪除冗語',
    result: '四、活動當日將提前到場，完成設備測試與場地確認。',
    note: '示意範例：保留時間、設備與場地確認重點，縮減口語贅詞。',
  },
  {
    key: 'expand',
    label: '擴寫',
    desc: '補充說明',
    result:
      '四、活動當日將指派人員提前進場，逐項測試電腦、簡報筆、麥克風及無線網路連線狀態，並確認座位與動線配置無誤，俾利課程順利進行。',
    note: '示意範例：補充檢查項目與目的說明，使其符合正式公文之完整性。',
  },
  {
    key: 'rewrite',
    label: '改寫',
    desc: '指定修改方向',
    result: '四、為避免影響課程進行，本機關同仁將於活動開始前到場協助設備檢測與場地複核事宜。',
    note: '示意範例：依「強調行政協力與風險預防」方向調整句型與主詞。',
  },
  {
    key: 'polish',
    label: '潤飾',
    desc: '正式公文用語',
    result: '四、活動當日本機關將提前派員赴現場，辦理電腦及麥克風等設備檢測與場地整備確認事宜。',
    note: '示意範例：將口語表述轉換為標準行政公文慣用語體。',
  },
];

export const TA_ALIGNMENT_ROWS = [
  {
    need: '新人不知道如何下筆',
    feature: '自然語言輸入、必要資訊追問、正式公文起草',
  },
  {
    need: '資深承辦人要節省時間',
    feature: '上傳歷稿結合公文系統文案搜尋、快速帶入文號與段落局部編修',
  },
  {
    need: '主管重視品質及合規',
    feature: '檢核代理人輔助辨識風險，保留人工審核',
  },
];
