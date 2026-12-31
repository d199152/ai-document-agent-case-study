import { useState } from 'react';
import { PARTICIPANT_RESULTS } from '../data/caseStudyData';
import { IqGapChart, SusBenchmarkChart } from './DesignGraphics';
import { CountUpNumber } from './CountUpNumber';
import { ChapterHeaderRule } from './EditorialChrome';
import { Reveal } from './Reveal';
import { StageCurtain } from './StageCurtain';

const V3_NOTES: Record<string, string> = {
  survey: '快速產出符合標準格式的函文初稿，文句流暢且結構清晰，僅需極少人工微調即可定稿。',
  procurement: '時間、地點、預算分類更有條理，公文結構高度符合機關嚴謹的寫作慣例。',
  social: '能夠生成專業精準的政策用語，並主動列出相關法規依據，大幅減少人工查詢的時間。',
  police: '主動補齊執行人數、經費編列與單位分工等關鍵要素，產出內容比預期更為完整。',
  it: '主動追問前案文號、預算來源與法規依據，讓草稿具備充實且具說服力的佐證資訊。',
  legal: '有效整理法規引用與執行要件作為初稿參考，微調段落後即可符合機關審查標準。',
};

const PRIORITIES = [
  {
    num: '01',
    title: '公文品質',
    body: '文種、論述完整性、法規依據及收發文資訊檢核。',
  },
  {
    num: '02',
    title: '作業效率',
    body: '支援歷稿再利用與局部修改，不必每次從零生成。',
  },
  {
    num: '03',
    title: '協作成本',
    body: '降低等待成本，讓追問集中於真正缺漏的資訊。',
  },
];

export function ValidationSection() {
  const [selectedId, setSelectedId] = useState<string>('survey');

  return (
    <StageCurtain className="py-4 sm:py-6">
      <section
        id="validation"
        data-stage="dark"
        className="scroll-mt-16 relative overflow-hidden bg-night py-24 text-white drafting-grid-dark lg:py-32"
      >
        <div
          className="pointer-events-none absolute -top-40 right-1/4 h-[460px] w-[460px] rounded-full bg-accent/12 blur-[140px] animate-drift-slow"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          {/* Chapter Opener — Directly presenting V3 results */}
          <Reveal>
            <ChapterHeaderRule
              num="03"
              label="多代理人驗證結果"
              italicEn="V3 Validation Results"
              dark
            />

            <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h2 className="text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.18] font-bold tracking-tight text-white">
                  V3 多代理人架構，
                  <br />
                  實測可用性與資訊品質
                </h2>
                <div className="mt-5 h-[1.5px] w-8 bg-accent-bright" aria-hidden="true" />
              </div>
              <div className="lg:col-span-5">
                <p className="text-[15px] leading-[1.85] text-white/72">
                  請六位公務員依實際業務操作 V3 多代理人，從「SUS 系統可用性分佈」與「資訊品質（IQ）」兩項指標，檢視整體草稿品質與尚待強化的環節。
                </p>
              </div>
            </div>
          </Reveal>

          {/* Two Core Result Pillars: SUS Distribution + Information Quality */}
          <Reveal delayMs={90}>
            <div className="mt-16 grid border-y border-white/15 py-14 lg:grid-cols-12 lg:items-stretch lg:divide-x lg:divide-white/12">
              {/* Pillar 01: SUS 可用性分佈 */}
              <div className="flex flex-col justify-between pb-12 lg:col-span-7 lg:pr-12 lg:pb-0">
                <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/12 pb-7">
                  <div>
                    <p className="font-editorial text-sm italic text-accent-bright/90">
                      01 · Usability Distribution
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
                      SUS 可用性分佈
                    </h3>
                    <p className="mt-1.5 text-sm text-white/65">
                      全體 6/6 皆高於及格基準 68 分，點選單位可連動高亮下方回饋
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="font-mono text-4xl leading-none font-semibold tracking-tight text-accent-bright tabular-nums">
                      <CountUpNumber target={80} decimals={1} durationMs={1050} />
                      <span className="ml-1 text-sm font-normal text-white/45">/ 100</span>
                    </p>
                    <p className="mt-1.5 text-xs text-white/60">整體平均分數</p>
                  </div>
                </div>

                <div className="mt-8 w-full">
                  <SusBenchmarkChart selectedId={selectedId} onSelect={setSelectedId} />
                </div>
              </div>

              {/* Pillar 02: 資訊品質（IQ） */}
              <div className="flex flex-col justify-between border-t border-white/12 pt-12 lg:col-span-5 lg:border-t-0 lg:pt-0 lg:pl-12">
                <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/12 pb-7">
                  <div>
                    <p className="font-editorial text-sm italic text-accent-bright/90">
                      02 · Information Quality
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
                      資訊品質（IQ）
                    </h3>
                    <p className="mt-1.5 text-sm text-white/65">
                      清晰度表現突出，但案件細節完整度仍需補強
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="font-mono text-4xl leading-none font-semibold tracking-tight text-white tabular-nums">
                      <CountUpNumber target={3.86} decimals={2} durationMs={1050} delayMs={100} />
                      <span className="ml-1 text-sm font-normal text-white/45">/ 5</span>
                    </p>
                    <p className="mt-1.5 text-xs text-white/60">整體平均分數</p>
                  </div>
                </div>

                <div className="mt-8 flex w-full flex-1 items-center">
                  <IqGapChart />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Six-Unit Testing Feedback Index (V3 only, no V0/V1 filter clutter) */}
          <div className="mt-16">
            <div>
              <p className="font-editorial text-sm italic text-white/55">
                Field Observations
              </p>
              <h3 className="mt-1 text-2xl font-bold text-white">
                六個業務單位實測回饋
              </h3>
            </div>

            <div className="mt-8 overflow-x-auto border-b border-white/15">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/15 text-[11px] font-medium tracking-wider text-white/48">
                    <th className="w-[24%] py-3.5 pr-4 font-medium">受測職務／任務</th>
                    <th className="w-[14%] px-4 py-3.5 font-medium">SUS</th>
                    <th className="w-[62%] py-3.5 pl-4 font-medium">操作觀察與回饋重點</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {PARTICIPANT_RESULTS.map((row) => {
                    const isActive = row.id === selectedId;
                    const meetsBench = row.sus >= 68;
                    return (
                      <tr
                        key={row.id}
                        id={`feedback-${row.id}`}
                        onClick={() => setSelectedId(row.id)}
                        className={`cursor-pointer transition-colors duration-150 ${
                          isActive ? 'bg-white/[0.08] ring-1 ring-accent-bright/30' : 'hover:bg-white/[0.04]'
                        }`}
                      >
                        <td className="py-5 pr-4 align-top">
                          <p
                            className={`font-semibold transition-colors ${
                              isActive ? 'text-accent-bright' : 'text-white'
                            }`}
                          >
                            {row.role}
                          </p>
                          <p className="mt-1 text-xs text-white/55">{row.task}</p>
                        </td>
                        <td className="px-4 py-5 align-top font-mono text-base font-semibold tabular-nums">
                          <span className={meetsBench ? 'text-accent-bright' : 'text-ochre-bright'}>
                            {row.sus}
                          </span>
                        </td>
                        <td className="py-5 pl-4 align-top leading-[1.78] text-white/76">
                          {V3_NOTES[row.id] ?? row.observation}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-xs text-white/48">
              依據：AI 公文生成系統使用者測試報告（六人完整版），修改比例為受測者估計。
            </p>
          </div>

          {/* Optimization Priorities — Calm Editorial Ruled Trio */}
          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
            {PRIORITIES.map((item) => (
              <div key={item.num}>
                <p className="font-editorial text-xl leading-none italic text-accent-bright tabular-nums">
                  {item.num}
                </p>
                <p className="mt-3 text-base font-bold text-white">{item.title}</p>
                <p className="mt-2 max-w-[280px] text-sm leading-[1.8] text-white/68">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </StageCurtain>
  );
}
