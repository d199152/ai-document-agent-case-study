import { useState } from 'react';
import { ArrowRight, Check, FileText } from 'lucide-react';
import {
  INLINE_EDIT_MODES,
  INLINE_EDIT_ORIGINAL,
  SCREENSHOTS,
  TA_ALIGNMENT_ROWS,
  type InlineEditMode,
  type ScreenshotItem,
} from '../data/caseStudyData';
import { BrowserFrame } from './BrowserFrame';
import { ChapterHeaderRule, WavyCue } from './EditorialChrome';
import { Reveal } from './Reveal';
import { StageCurtain } from './StageCurtain';

interface ProductShowcaseProps {
  onInspect: (item: ScreenshotItem) => void;
}

const FOLLOWUP_CHECKLIST = [
  { num: '01', label: '採購原因與背景' },
  { num: '02', label: '法源依據' },
  { num: '03', label: '採購規格與數量' },
  { num: '04', label: '預算金額與經費來源' },
  { num: '05', label: '執行期程' },
];

type DiffSegment = { text: string; changed?: boolean };

const INLINE_EDIT_DIFFS: Record<InlineEditMode['key'], DiffSegment[]> = {
  concise: [
    { text: '四、活動當' },
    { text: '日將提前到場，完成', changed: true },
    { text: '設備' },
    { text: '測試與', changed: true },
    { text: '場地' },
    { text: '確認。', changed: true },
  ],
  expand: [
    { text: '四、活動當' },
    { text: '日將指派人員提前進場，逐項測試', changed: true },
    { text: '電腦、' },
    { text: '簡報筆、', changed: true },
    { text: '麥克風' },
    { text: '及無線網路連線狀態，', changed: true },
    { text: '並確認' },
    { text: '座位與動線配置無誤，俾利課程順利進行。', changed: true },
  ],
  rewrite: [
    { text: '四、' },
    { text: '為避免影響課程進行，本機關同仁將於活動開始前到場協助', changed: true },
    { text: '設備' },
    { text: '檢測與', changed: true },
    { text: '場地' },
    { text: '複核事宜。', changed: true },
  ],
  polish: [
    { text: '四、活動當' },
    { text: '日本機關將提前派員赴現場，辦理', changed: true },
    { text: '電腦' },
    { text: '及', changed: true },
    { text: '麥克風等設備' },
    { text: '檢測與', changed: true },
    { text: '場地' },
    { text: '整備確認事宜。', changed: true },
  ],
};

export function ProductShowcase({ onInspect }: ProductShowcaseProps) {
  const [selectedMode, setSelectedMode] = useState<InlineEditMode['key']>('polish');
  const activeMode =
    INLINE_EDIT_MODES.find((m) => m.key === selectedMode) ?? INLINE_EDIT_MODES[3];

  return (
    <section id="design" className="scroll-mt-16">
      {/* Chapter Intro Band */}
      <div data-bg="#fcfaf7" data-wash="rgba(217, 107, 77, 0.08)" className="bg-transparent pt-24 pb-16 lg:pt-32 lg:pb-20">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <ChapterHeaderRule num="06" label="產品介面設計" italicEn="UI/UX & Craft" />

            <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h2 className="text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.18] font-bold tracking-tight text-ink">
                  不是另一個聊天機器人，
                  <br />
                  而是可控的公文工作台
                </h2>
                <div className="mt-5 h-[2px] w-8 bg-terracotta" aria-hidden="true" />
              </div>
              <div className="lg:col-span-5">
                <p className="text-[15px] leading-[1.85] text-ink-body">
                  以新人與資深承辦人的真實需求為基礎，提供兩條主要操作入口：從自然語言起稿並補齊資訊，或直接上傳既有歷稿進行局部修訂。點擊任一畫面皆可放大檢視細節。
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* SPREAD 01: Natural Language Input — Warm Blush-Sand Editorial Wash */}
      <div data-bg="#f6e9e2" data-wash="rgba(217, 107, 77, 0.14)" className="bg-transparent py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <p className="font-editorial text-lg italic text-terracotta">
                  01. Natural Input
                </p>
                <h3 className="mt-2.5 text-2xl font-bold leading-snug text-ink sm:text-3xl">
                  用日常口語，
                  <br />
                  直接開始一份公文
                </h3>
                <div className="mt-4 h-[1.5px] w-7 bg-ink" aria-hidden="true" />
                <p className="mt-5 text-[15px] leading-[1.85] text-ink-body">
                  承辦人不必一開始就煩惱主旨怎麼寫、說明分幾點。只需列出地點、設備、時間與目的，也可同步附加前案與參考文件。
                </p>

                <dl className="mt-8 space-y-3 border-t border-line-strong/60 pt-6 text-xs">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-ink-muted">支援附件格式</dt>
                    <dd className="font-mono font-semibold text-ink">DOCX · PDF · TXT · HTML</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-ink-muted">單檔上限</dt>
                    <dd className="font-mono font-semibold text-ink tabular-nums">50 MB</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-ink-muted">輸入門檻</dt>
                    <dd className="font-semibold text-terracotta">免背公文術語</dd>
                  </div>
                </dl>
              </div>

              <div className="relative lg:col-span-8">
                <div
                  className="pointer-events-none absolute -right-3.5 -bottom-3.5 hidden h-full w-full rounded-2xl border border-terracotta/30 lg:block"
                  aria-hidden="true"
                />
                <div className="relative">
                  <BrowserFrame
                    item={SCREENSHOTS.nlInput}
                    onInspect={onInspect}
                    titleLabel="step 01 · natural-language-input"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* SPREAD 02: Guided Follow-up + Hairline Checklist */}
      <div data-bg="#fcfaf7" data-wash="rgba(15, 118, 110, 0.09)" className="bg-transparent py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="order-2 relative lg:order-1 lg:col-span-7">
                <div
                  className="pointer-events-none absolute -top-3.5 -left-3.5 hidden h-full w-full rounded-2xl border border-line-strong/80 lg:block"
                  aria-hidden="true"
                />
                <div className="relative">
                  <BrowserFrame
                    item={SCREENSHOTS.followup}
                    onInspect={onInspect}
                    titleLabel="step 02 · guided-follow-up"
                  />
                </div>
              </div>
              <div className="order-1 lg:order-2 lg:col-span-5">
                <p className="font-editorial text-lg italic text-accent">
                  02. Guided Inquiry
                </p>
                <h3 className="mt-2.5 text-2xl font-bold leading-snug text-ink sm:text-3xl">
                  主動追問缺失條件，
                  <br />
                  並附上填寫範例
                </h3>
                <div className="mt-4 h-[1.5px] w-7 bg-ink" aria-hidden="true" />
                <p className="mt-4 text-[15px] leading-[1.85] text-ink-body">
                  讓承辦人先掌握案件所需資訊，再主動選擇生成正式公文，而非一開始就生成難以修正的錯誤成品。
                </p>

                <ol className="mt-7 divide-y divide-line border-y border-line">
                  {FOLLOWUP_CHECKLIST.map((item) => (
                    <li key={item.num} className="flex items-center gap-4 py-3 text-sm">
                      <span className="font-mono text-xs font-semibold text-terracotta tabular-nums">
                        {item.num}
                      </span>
                      <span className="font-medium text-ink">{item.label}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* SPREAD 03: Split View Separation — Connected Bridge Diagram */}
      <div data-bg="#f2e8da" data-wash="rgba(171, 109, 28, 0.12)" className="bg-transparent py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6">
                <p className="font-editorial text-lg italic text-ochre">
                  03. Split Workspace
                </p>
                <h3 className="mt-2.5 text-2xl font-bold leading-snug text-ink sm:text-3xl">
                  對話脈絡與正式文件分離，
                  <br />
                  維持使用者對成品的控制
                </h3>
              </div>
              <div className="lg:col-span-6">
                <p className="text-[15px] leading-[1.85] text-ink-body">
                  左側保留完整問答與需求脈絡，並可展開思考過程；右側獨立呈現密等、主旨、說明與擬辦等正式結構，方便逐項核對而不迷失在長對話串中。
                </p>
              </div>
            </div>

            <div className="relative mt-14 grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-5">
                <BrowserFrame
                  item={SCREENSHOTS.draftLeft}
                  onInspect={onInspect}
                  titleLabel="left · chat-context"
                  compact
                />
              </div>

              <div
                className="hidden flex-col items-center justify-center md:col-span-2 md:flex"
                aria-hidden="true"
              >
                <svg viewBox="0 0 120 48" className="w-full max-w-[110px]">
                  <line
                    x1="4"
                    y1="24"
                    x2="104"
                    y2="24"
                    stroke="#c46343"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    className="animate-dash-flow"
                  />
                  <polygon points="104,18 116,24 104,30" fill="#c46343" />
                </svg>
                <span className="mt-2 font-mono text-[10px] font-semibold text-terracotta">
                  點擊展開預覽
                </span>
              </div>

              <div className="md:col-span-5">
                <BrowserFrame
                  item={SCREENSHOTS.draftRight}
                  onInspect={onInspect}
                  titleLabel="right · official-document-preview"
                  compact
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* SPREAD 04: Inline Text Selection Edit + Open Manuscript Proof Desk */}
      <div data-bg="#fcfaf7" data-wash="rgba(217, 107, 77, 0.08)" className="bg-transparent py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6">
                <p className="font-editorial text-lg italic text-terracotta">
                  04. Inline Polish
                </p>
                <h3 className="mt-2.5 text-2xl font-bold leading-snug text-ink sm:text-3xl">
                  選取指定段落局部改寫，
                  <br />
                  不必重新生成整份公文
                </h3>
              </div>
              <div className="lg:col-span-6">
                <p className="text-[15px] leading-[1.85] text-ink-body">
                  AI 產出只是起點。承辦人選取特定段落即可啟用「精簡、擴寫、改寫、潤飾」，完整保留其他已確認的公文內容與階層結構。
                </p>
              </div>
            </div>

            <div className="mt-12">
              <BrowserFrame
                item={SCREENSHOTS.inlineEdit}
                onInspect={onInspect}
                titleLabel="step 04 · inline-paragraph-editing"
              />
            </div>

            {/* Tactile Open Editorial Manuscript Comparison */}
            <div className="mt-16 border-t border-line pt-12">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-editorial text-base italic text-terracotta">
                    Interactive Proof
                  </p>
                  <p className="mt-1 text-lg font-bold text-ink">
                    互動體驗｜模擬局部段落編修
                  </p>
                  <p className="mt-1 text-[13px] text-ink-muted">
                    點選編修模式，對照實機選取文字如何轉換為正式公文語體（示意範例）。
                  </p>
                </div>

                {/* Underlined Begonia-Style Mode Switcher */}
                <div
                  className="inline-flex w-fit items-center gap-6 border-b border-line"
                  role="tablist"
                  aria-label="選擇局部編修模式"
                >
                  {INLINE_EDIT_MODES.map((mode) => {
                    const isActive = selectedMode === mode.key;
                    return (
                      <button
                        key={mode.key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedMode(mode.key)}
                        className={`relative whitespace-nowrap shrink-0 pb-2.5 text-sm font-semibold transition-colors ${
                          isActive
                            ? 'text-terracotta'
                            : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {mode.label}
                        {isActive && (
                          <span
                            className="absolute right-0 -bottom-[1px] left-0 h-[2px] bg-terracotta"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <div className="rounded-xl border border-line bg-stone/50 p-7 sm:p-9">
                  <div className="flex items-center justify-between border-b border-line pb-3">
                    <span className="font-mono text-[11px] font-semibold text-ink-muted">
                      BEFORE · 原始口語段落
                    </span>
                    <span className="text-[11px] text-ink-muted">說明四</span>
                  </div>
                  <p className="mt-6 font-serif text-lg leading-[1.95] text-ink">
                    <mark className="rounded-sm bg-[#cfe4ff]/85 px-1 py-0.5 text-ink">
                      {INLINE_EDIT_ORIGINAL}
                    </mark>
                  </p>
                </div>

                <div className="rounded-xl border border-terracotta/40 bg-ivory p-7 studio-shadow-soft sm:p-9">
                  <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
                    <span className="font-mono text-[11px] font-semibold text-terracotta">
                      AFTER · {activeMode.label}（{activeMode.desc}）
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="rounded bg-terracotta/12 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-terracotta tabular-nums">
                        {activeMode.result.length - INLINE_EDIT_ORIGINAL.length > 0
                          ? `+${activeMode.result.length - INLINE_EDIT_ORIGINAL.length} 字`
                          : activeMode.result.length - INLINE_EDIT_ORIGINAL.length < 0
                            ? `${activeMode.result.length - INLINE_EDIT_ORIGINAL.length} 字`
                            : '同字數'}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-accent">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        已套用
                      </span>
                    </div>
                  </div>
                  <p
                    key={activeMode.key}
                    className="mt-6 animate-soft-in font-serif text-lg leading-[1.95] text-ink"
                  >
                    {(INLINE_EDIT_DIFFS[activeMode.key] ?? [{ text: activeMode.result }]).map(
                      (seg, idx) =>
                        seg.changed ? (
                          <span
                            key={`${activeMode.key}-${idx}`}
                            className="proof-diff-mark"
                            style={{ animationDelay: `${Math.min(idx * 55, 220)}ms` }}
                          >
                            {seg.text}
                          </span>
                        ) : (
                          <span key={`${activeMode.key}-${idx}`}>{seg.text}</span>
                        ),
                    )}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[13px] text-ink-muted">
                <p>{activeMode.note}</p>
                <span className="inline-flex items-center gap-2 text-xs font-medium text-ink-body">
                  <span className="inline-block h-2.5 w-4 rounded-[2px] border-b-2 border-terracotta bg-terracotta/26" aria-hidden="true" />
                  標示處為相較原句之修訂用語
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* SPREAD 05: Senior Template Reuse Flow */}
      <div data-bg="#e6ecf4" data-wash="rgba(44, 79, 125, 0.13)" className="bg-transparent py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="font-editorial text-lg italic text-indigo">
                  05. Template Reuse
                </p>
                <h3 className="mt-2.5 text-2xl font-bold leading-snug text-ink sm:text-3xl">
                  上傳既有歷稿，
                  <br />
                  只修改需要異動的欄位
                </h3>
                <div className="mt-4 h-[1.5px] w-7 bg-indigo" aria-hidden="true" />
                <p className="mt-5 text-[15px] leading-[1.85] text-ink-body">
                  對已掌握作業流程的資深承辦人，AI 必須降低修改成本。上傳既有公文範本並交代指定修訂指令（例如更新月報表通知說明與辦理依據），再開啟草稿比對指定項目。
                </p>

                <div className="mt-8 flex items-center gap-3 rounded-xl border border-indigo/20 bg-ivory p-4">
                  <div className="flex items-center gap-2 rounded-lg bg-mist px-3 py-2 text-xs font-semibold text-accent">
                    <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                    公文範本.docx
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-indigo" aria-hidden="true" />
                  <div className="text-xs leading-snug text-ink-body">
                    <span className="font-bold text-ink">保留原格式</span>
                    <br />
                    僅針對指定說明與依據修訂
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-4 gap-3 border-t border-indigo/15 pt-5 text-xs">
                  {['上傳原稿', '指定修改', '生成修訂', '確認結果'].map((step, i) => (
                    <div key={step}>
                      <p className="font-mono text-[11px] font-semibold text-indigo">0{i + 1}</p>
                      <p className="mt-1 font-semibold text-ink">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative lg:col-span-7">
                <div
                  className="pointer-events-none absolute -right-3.5 -bottom-3.5 hidden h-full w-full rounded-2xl border border-indigo/25 lg:block"
                  aria-hidden="true"
                />
                <div className="relative">
                  <BrowserFrame
                    item={SCREENSHOTS.uploadRevise}
                    onInspect={onInspect}
                    titleLabel="step 05 · template-reuse-and-revise"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Closing TA Alignment */}
      <div data-bg="#fcfaf7" data-wash="rgba(217, 107, 77, 0.07)" className="bg-transparent py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-editorial text-lg italic text-terracotta">
                  Summary · Alignment
                </p>
                <h3 className="mt-2.5 text-2xl font-bold text-ink sm:text-3xl">
                  功能如何回應 TA
                </h3>
                <div className="mt-4 h-[1.5px] w-7 bg-ink" aria-hidden="true" />
                <p className="mt-5 text-sm leading-relaxed text-ink-body">
                  每項介面與架構決策，都直接對應探索研究與場域驗證歸納出的三類核心需求。
                </p>
              </div>
              <div className="lg:col-span-7">
                <div className="divide-y divide-line border-y border-line">
                  {TA_ALIGNMENT_ROWS.map((row, idx) => (
                    <div
                      key={row.need}
                      className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline"
                    >
                      <p className="flex items-baseline gap-3 font-semibold text-ink sm:col-span-5">
                        <span className="font-mono text-xs text-terracotta tabular-nums">
                          0{idx + 1}
                        </span>
                        <span>{row.need}</span>
                      </p>
                      <p className="text-sm text-ink-body sm:col-span-7">{row.feature}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-20 border-t border-line pt-14">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-editorial text-lg italic text-terracotta">
                    Product Reflection
                  </p>
                  <h3 className="mt-1.5 text-2xl font-bold text-ink sm:text-3xl">
                    從模型能力到真實工作價值
                  </h3>
                </div>
                <p className="text-xs text-ink-muted">產品實踐與後續思考</p>
              </div>

              <div className="mt-9 grid gap-8 border-b border-line pb-12 md:grid-cols-3 md:gap-10">
                <div>
                  <p className="font-mono text-xs font-semibold text-terracotta">
                    01｜產品價值
                  </p>
                  <p className="mt-2.5 text-sm leading-[1.85] text-ink-body">
                    生成品質只是起點。AI 能否減少承辦人的資訊整理、起草與修改成本，才是衡量產品價值的重要依據。
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold text-terracotta">
                    02｜產品決策
                  </p>
                  <p className="mt-2.5 text-sm leading-[1.85] text-ink-body">
                    透過真實使用情境與使用者回饋，評估不同模型在特定行政場景下的適用性，作為持續迭代的依據。
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold text-terracotta">
                    03｜後續發展
                  </p>
                  <p className="mt-2.5 text-sm leading-[1.85] text-ink-body">
                    從單一政府場域走向跨機關拓展，持續改善生成效率、資訊完整性及既有行政系統整合能力。
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-14">
            <WavyCue href="#overview" label="Back To Top" />
          </div>
        </div>
      </div>

      {/* Full-Bleed Clean Typographic Manifesto Band */}
      <StageCurtain className="pt-4 sm:pt-6">
        <div
          data-stage="dark"
          className="relative overflow-hidden bg-forest py-24 text-white drafting-grid-dark lg:py-28"
        >
          <div
            className="pointer-events-none absolute top-0 left-1/3 h-[340px] w-[340px] rounded-full bg-terracotta/14 blur-[120px] animate-drift-slow"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-[1280px] px-6 text-center sm:px-10 lg:px-14">
            <Reveal>
              <div className="flex flex-col items-center">
                <div className="h-[1.5px] w-10 bg-terracotta" aria-hidden="true" />
                <p className="font-editorial mt-6 text-lg italic text-white/75">
                  Core Design Principle
                </p>
                <p className="mx-auto mt-5 max-w-4xl font-serif text-[clamp(1.6rem,3.2vw,2.5rem)] leading-[1.55] font-semibold text-white">
                  讓 AI 承擔釐清、起草與品質輔助，
                  <br className="hidden sm:block" />
                  讓公務員掌握確認、修改與最終行政決策。
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </StageCurtain>
    </section>
  );
}
