import { useState, useRef, useEffect } from 'react';
import { PARTICIPANT_RESULTS } from '../data/caseStudyData';
import { IqGapChart, SusBenchmarkChart } from './DesignGraphics';
import { CountUpNumber } from './CountUpNumber';
import { ChapterHeaderRule } from './EditorialChrome';
import { Reveal } from './Reveal';

import surveyAvatar from '../assets/images/survey_officer_avatar_1798816097779.jpg';
import procurementAvatar from '../assets/images/procurement_officer_avatar_1798816097124.jpg';
import socialAvatar from '../assets/images/social_officer_avatar_1798816097850.jpg';
import policeAvatar from '../assets/images/police_officer_avatar_1798816107257.jpg';
import itAvatar from '../assets/images/it_officer_avatar_1798816109176.jpg';
import firefighterAvatar from '../assets/images/firefighter_officer_avatar_1798816191598.jpg';

const UNIT_NOTES: Record<string, string> = {
  survey: '快速產出符合標準格式的函文初稿，文句流暢且結構清晰，僅需極少人工微調即可定稿。',
  procurement: '時間、地點、預算分類更有條理，公文結構高度符合機關嚴謹的寫作慣例。',
  social: '能夠生成專業精準的政策用語，並主動列出相關法規依據，大幅減少人工查詢的時間。',
  police: '主動補齊執行人數、經費編列與單位分工等關鍵要素，產出內容比預期更為完整。',
  it: '主動追問前案文號、預算來源與法規依據，讓草稿具備充實且具說服力的佐證資訊。',
  legal: '有效整理法規引用與執行要件作為初稿參考，微調段落後即可符合機關審查標準。',
};

const UNIT_AVATARS: Record<string, string> = {
  survey: surveyAvatar,
  procurement: procurementAvatar,
  social: socialAvatar,
  police: policeAvatar,
  it: itAvatar,
  legal: firefighterAvatar,
};

const OPTIMIZATION_DIRECTIONS = [
  {
    num: '01',
    title: '提升案件資訊完整性',
    body: '針對 IQ 完整度（3.28 / 5）與清晰度（4.44 / 5）之落差，補強必要欄位檢核與缺漏提示，降低後續補件負擔。',
  },
  {
    num: '02',
    title: '強化歷稿沿用與局部編修',
    body: '回應實測中熟手的高頻需求，優先保留原稿格式與核准依據，支援指定段落局部改寫而非全文重寫。',
  },
  {
    num: '03',
    title: '降低生成等待時間及不必要的追問',
    body: '依案件資訊成熟度調整追問深度，減少對已知條件的重複詢問並優化回應體感，降低協作成本。',
  },
];

export function ValidationSection() {
  const [selectedId, setSelectedId] = useState<string>('survey');
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const updatePosition = () => {
      if (!pinContainerRef.current || !trackRef.current) return;
      const rect = pinContainerRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const totalScroll = rect.height - vh;

      if (totalScroll <= 0) return;

      // Distance scrolled into the pinned section
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / totalScroll));

      // Calculate track translation so all cards scroll smoothly across
      const track = trackRef.current;
      const extraPadding = 80;
      const maxTranslate = Math.max(0, track.scrollWidth - window.innerWidth + extraPadding);
      track.style.transform = `translate3d(${-progress * maxTranslate}px, 0, 0)`;

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updatePosition);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updatePosition();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      id="validation"
      data-stage="dark"
      className="scroll-mt-16 relative overflow-visible bg-transparent pt-16 pb-24 text-white drafting-grid-dark lg:pt-20 lg:pb-32"
    >
      <div
        className="pointer-events-none absolute -top-40 right-1/4 h-[460px] w-[460px] rounded-full bg-accent/12 blur-[140px] animate-drift-slow"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        {/* Chapter Opener — Validation results */}
        <Reveal>
          <ChapterHeaderRule
            num="04"
            label="多代理人驗證結果"
            italicEn="Validation Results"
            dark
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.18] font-bold tracking-tight text-white">
                多代理人架構，
                <br />
                實測可用性與資訊品質
              </h2>
              <div className="mt-5 h-[1.5px] w-8 bg-accent-bright" aria-hidden="true" />
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.85] text-white/72">
                請六位公務員依實際業務操作多代理人系統，從「SUS 系統可用性分佈」與「資訊品質（IQ）」兩項指標，檢視整體草稿品質與尚待強化的環節。
              </p>
            </div>
          </div>
        </Reveal>

        {/* Two Core Result Pillars: SUS Distribution + Information Quality */}
        <Reveal delayMs={90}>
          <div className="mt-14 grid border-y border-white/15 py-10 sm:py-12 lg:grid-cols-12 lg:items-stretch lg:divide-x lg:divide-white/12">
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
                  <p className="mt-1.5 text-sm text-white/75">
                    全體 6/6 皆高於 SUS 常用比較基準 68 分，點選單位可連動高亮下方回饋
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-mono text-4xl leading-none font-semibold tracking-tight text-accent-bright tabular-nums">
                    <CountUpNumber target={83} decimals={1} durationMs={780} />
                    <span className="ml-1 text-sm font-normal text-white/65">/ 100</span>
                  </p>
                  <p className="mt-1.5 text-xs text-white/72">整體平均分數</p>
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
                  <p className="mt-1.5 text-sm text-white/75">
                    清晰度表現突出，但案件細節完整度仍需補強
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-mono text-4xl leading-none font-semibold tracking-tight text-white tabular-nums">
                    <CountUpNumber target={3.86} decimals={2} durationMs={780} delayMs={60} />
                    <span className="ml-1 text-sm font-normal text-white/65">/ 5</span>
                  </p>
                  <p className="mt-1.5 text-xs text-white/72">整體平均分數</p>
                </div>
              </div>

              <div className="mt-8 flex w-full flex-1 items-center">
                <IqGapChart />
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* FULL-WIDTH STICKY HORIZONTAL SCROLL RUNWAY (PINNED IN SCREEN CENTER, NO OUTER BOX) */}
      <div ref={pinContainerRef} className="relative h-[300vh] mt-2 sm:mt-4">
        <div className="sticky top-0 h-screen flex flex-col justify-center pb-12 sm:pb-16 overflow-hidden">
          <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <p className="font-editorial text-sm italic text-white/55">
                  Field Observations
                </p>
                <h3 className="mt-1 text-2xl font-bold text-white sm:text-[1.75rem]">
                  六個業務單位實測回饋
                </h3>
              </div>
              <p className="font-mono text-xs text-white/60">
                向下滑動瀏覽各單位實測回饋 · 點擊卡片連動上方圖表
              </p>
            </div>
          </div>

          {/* Horizontal Track sliding seamlessly without extra borders */}
          <div className="w-full overflow-hidden py-3">
            <div
              ref={trackRef}
              className="flex gap-6 will-change-transform pl-6 sm:pl-10 lg:pl-[max(1.5rem,calc((100vw-1280px)/2+2.5rem))]"
            >
              {PARTICIPANT_RESULTS.map((row) => {
                const isActive = row.id === selectedId;
                const meetsBench = row.sus >= 68;
                const avatarSrc = UNIT_AVATARS[row.id] || surveyAvatar;
                return (
                  <div
                    key={row.id}
                    id={`feedback-${row.id}`}
                    onClick={() => setSelectedId(row.id)}
                    className={`group relative flex flex-col justify-between rounded-2xl border p-7 cursor-pointer transition-all duration-200 min-w-[340px] sm:min-w-[380px] max-w-[400px] shrink-0 ${
                      isActive
                        ? 'border-accent-bright bg-white/[0.11] ring-2 ring-accent-bright/40 shadow-2xl scale-[1.02]'
                        : 'border-white/15 bg-white/[0.04] hover:border-white/30 hover:bg-white/[0.07]'
                    }`}
                  >
                    <div>
                      {/* Header with Circular Avatar without green border */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-4">
                          <div className="h-13 w-13 rounded-full overflow-hidden border border-white/20 shadow-sm bg-black/40 shrink-0">
                            <img
                              src={avatarSrc}
                              alt={row.role}
                              className="h-full w-full object-cover object-top scale-125 transform"
                            />
                          </div>
                          <div>
                            <span className="font-mono text-[11px] tracking-widest text-accent-bright uppercase">
                              {row.unitShort} 單位
                            </span>
                            <h4 className="text-lg font-bold text-white group-hover:text-accent-bright transition-colors">
                              {row.role}
                            </h4>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-xs font-semibold tabular-nums ${
                              meetsBench
                                ? 'bg-accent-bright/15 text-accent-bright border border-accent-bright/30'
                                : 'bg-ochre/20 text-ochre-bright border border-ochre/40'
                            }`}
                          >
                            SUS {row.sus}
                          </span>
                        </div>
                      </div>

                      <p className="mt-3.5 text-xs font-medium text-white/65">
                        實測任務：{row.task}
                      </p>

                      <div className="mt-4 h-[1px] w-full bg-white/10" />

                      <p className="mt-4 text-[14.5px] leading-[1.8] text-white/82">
                        {UNIT_NOTES[row.id] ?? row.observation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14 mt-4">
            <p className="text-[13px] leading-relaxed text-white/72">
              依據：AI 公文生成系統使用者測試報告（六人完整版），修改比例為受測者估計；SUS 68 分為業界常用之比較基準，非絕對及格門檻。
            </p>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        {/* Next Optimization Directions — Upgraded Editorial Card Grid */}
        <div className="mt-16 border-t border-white/15 pt-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <p className="font-editorial text-sm italic text-accent-bright/90">
                Next Optimization Directions
              </p>
              <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                從實測落差收斂的三項後續優化方向
              </h3>
            </div>
            <p className="text-[13px] text-white/72">
              註：以下為依據實測觀察規劃之產品迭代方向，改善幅度尚待後續版本驗證
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {OPTIMIZATION_DIRECTIONS.map((item) => (
              <div
                key={item.num}
                className="group relative rounded-xl border border-white/12 bg-white/[0.04] p-7 transition-all hover:border-accent-bright/40 hover:bg-white/[0.07]"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-editorial text-3xl font-bold italic text-accent-bright tabular-nums">
                    {item.num}
                  </span>
                  <span className="font-mono text-[10px] text-white/40 tracking-widest uppercase">
                    Iteration
                  </span>
                </div>
                <h4 className="mt-4 text-lg font-bold text-white">{item.title}</h4>
                <p className="mt-3 text-sm leading-[1.8] text-white/75">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
