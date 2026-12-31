import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { AB_CROSSOVER_STAGES, HERO_METRICS } from '../data/caseStudyData';
import { CountUpNumber } from './CountUpNumber';
import { ChapterHeaderRule } from './EditorialChrome';
import { Reveal } from './Reveal';

const METRIC_EN = ['Active Users', 'Drafts Created', 'Repeat Rate', 'Median Score'];

const FOXBRAIN_ADVANTAGES = [
  {
    num: '01',
    keyword: '公文格律與語體',
    title: '精準掌握「函、簽、書函」規範',
    body: '針對台灣政務體例深度調校，擺脫通用模型常見的聊天感與散文腔，輸出即合乎機關公文結構。',
  },
  {
    num: '02',
    keyword: '降低改稿負擔',
    title: '從過半重寫變為多數可直接送審',
    body: '收斂冗詞與臆測補寫，讓承辦人將時間集中於確認文號與事實細節，大幅減少潤飾工時。',
  },
  {
    num: '03',
    keyword: '核心引擎定案',
    title: '高度貼合三代理人且在地可控',
    body: '追問、撰寫、檢核指令遵循更穩定，並可依政務資安與各局處需求持續微調，正式作為預設模型。',
  },
];

export function ExperimentSection() {
  const verdictRef = useRef<HTMLDivElement>(null);
  const [barsVisible, setBarsVisible] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    const el = verdictRef.current;
    if (!el) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setBarsVisible(true);
      return;
    }

    const triggerRatio = 0.16;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            setBarsVisible(false);
          } else if (
            entry.intersectionRatio >= triggerRatio ||
            entry.boundingClientRect.height > window.innerHeight * 0.75
          ) {
            setBarsVisible(true);
          }
        });
      },
      { threshold: [0, triggerRatio] },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experiment" className="scroll-mt-16">
      {/* Band 1: Model Evaluation & FoxBrain Verdict */}
      <div
        data-bg="#e6ecf4"
        data-wash="rgba(44, 79, 125, 0.13)"
        className="bg-transparent py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          {/* Chapter Header */}
          <Reveal>
            <ChapterHeaderRule num="05" label="上線後交叉實驗" italicEn="A/B Crossover Test" />

            <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-editorial text-sm italic text-indigo">Model Evaluation &amp; Verdict</span>
                  <span className="rounded-full bg-accent/14 px-3 py-0.5 text-[11px] font-semibold text-accent">
                    實測勝出：FoxBrain（鴻海自研公文模型）
                  </span>
                </div>
                <h2 className="mt-3 text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.18] font-bold tracking-tight text-ink">
                  上線後，
                  <br />
                  哪一種模型更適合公文？
                </h2>
                <div className="mt-5 h-[2px] w-8 bg-accent" aria-hidden="true" />
              </div>
              <div className="lg:col-span-5">
                <p className="text-[15px] leading-[1.85] text-ink-body">
                  透過 70 人雙組交叉輪替實測排除單位與個人寫作偏差後，實戰數據證明針對政務公文調校的自研模型{' '}
                  <span className="font-semibold text-ink">FoxBrain</span>{' '}
                  在低修改採用率與格式嚴謹度全面勝出，確立為產品預設核心引擎。
                </p>
              </div>
            </div>
          </Reveal>

          {/* FOCAL VERDICT STAGE: Left Topic Header + Aligned Flattened Winner Box & Comparison Bars */}
          <Reveal delayMs={100}>
            <div ref={verdictRef} className={`mt-14 ${barsVisible ? '' : 'chart-replay-reset'}`}>
              {/* Left-aligned unified topic header */}
              <div>
                <p className="font-editorial text-sm italic text-accent">
                  01 · Head-to-Head Comparison
                </p>
                <h3 className="mt-1.5 text-2xl font-bold text-ink">
                  低修改可採用率直接對比（4–5 分佔比）
                </h3>
                <p className="mt-3 max-w-3xl text-[15px] leading-[1.85] text-ink-body">
                  公文場景最關鍵的不是「文章寫得有多長」，而是承辦人「能不能少改就送審」。FoxBrain 以顯著領先的實戰即用率勝出，正式定案為全縣市推廣的預設引擎。
                </p>
              </div>

              <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
                {/* Left Anchor: Compact, flattened Deep Forest Spotlight — clickable to expand A/B details */}
                <button
                  type="button"
                  onClick={() => setDetailsOpen((prev) => !prev)}
                  aria-expanded={detailsOpen}
                  aria-controls="ab-test-details-panel"
                  className="group relative flex flex-col justify-center overflow-hidden rounded-2xl bg-forest px-7 py-6 text-left text-white studio-shadow transition-transform duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright lg:col-span-5 lg:px-8"
                >
                  <div
                    className="pointer-events-none absolute -top-14 -right-14 h-44 w-44 rounded-full bg-accent-bright/18 blur-3xl"
                    aria-hidden="true"
                  />

                  <div className="relative w-full">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-bright/18 px-3 py-1 text-[11px] font-semibold text-accent-bright">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          A/B 盲測勝出模型
                        </span>
                        <span className="text-xs font-medium text-white/65">
                          低修改即可直接採用
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-accent-bright/90 transition-colors group-hover:text-white">
                        {detailsOpen ? '收合面板' : '詳細測試與數據'}
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-300 ${
                            detailsOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                      <span className="font-mono text-[clamp(2.8rem,4.4vw,3.75rem)] leading-none font-bold tracking-tight text-accent-bright tabular-nums">
                        <CountUpNumber target={71} suffix="%" active={barsVisible} durationMs={1050} />
                      </span>

                      <div className="inline-flex items-baseline gap-2 rounded-xl bg-white/8 px-3.5 py-2">
                        <span className="font-mono text-lg font-bold text-white tabular-nums">
                          <CountUpNumber
                            target={27.2}
                            decimals={1}
                            prefix="+"
                            suffix="%"
                            active={barsVisible}
                            durationMs={1100}
                          />
                        </span>
                        <span className="text-xs text-white/75">領先 Gemma 4 31B</span>
                      </div>
                    </div>
                  </div>
                </button>

                {/* Right Open Comparison Bars directly on page canvas, flush top & bottom */}
                <div className="flex flex-col justify-between gap-6 lg:col-span-7">
                  {/* FoxBrain */}
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
                        <span className="text-base font-bold text-ink">FoxBrain（鴻海自研公文模型）</span>
                      </div>
                      <span className="font-mono text-2xl font-bold text-accent tabular-nums">
                        <CountUpNumber target={71} suffix="%" active={barsVisible} durationMs={1050} />
                      </span>
                    </div>

                    <div className="mt-2.5 flex h-11 w-full overflow-hidden rounded-xl bg-ink/8 p-1">
                      <div
                        className="flex items-center justify-center overflow-hidden whitespace-nowrap rounded-lg bg-accent text-xs font-semibold text-white shadow-xs"
                        style={{
                          width: barsVisible ? '71%' : '0%',
                          transition: 'width 1050ms cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      >
                        {barsVisible && '低修改直接採用 71%'}
                      </div>
                      <div className="flex flex-1 items-center justify-center whitespace-nowrap text-xs text-ink/60">
                        潤飾 29%
                      </div>
                    </div>
                  </div>

                  {/* Gemma 4 31B */}
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="h-3 w-3 rounded-full bg-indigo/60" aria-hidden="true" />
                        <span className="text-base font-medium text-ink-body">Gemma 4 31B（開源通用模型）</span>
                      </div>
                      <span className="font-mono text-2xl font-semibold text-indigo/80 tabular-nums">
                        <CountUpNumber
                          target={43.8}
                          decimals={1}
                          suffix="%"
                          active={barsVisible}
                          delayMs={120}
                          durationMs={1050}
                        />
                      </span>
                    </div>

                    <div className="mt-2.5 flex h-11 w-full overflow-hidden rounded-xl bg-ink/8 p-1">
                      <div
                        className="flex items-center justify-center overflow-hidden whitespace-nowrap rounded-lg bg-indigo/65 text-xs font-semibold text-white"
                        style={{
                          width: barsVisible ? '43.8%' : '0%',
                          transition: 'width 1050ms cubic-bezier(0.16, 1, 0.3, 1) 120ms',
                        }}
                      >
                        {barsVisible && '低修改 43.8%'}
                      </div>
                      <div className="flex flex-1 items-center justify-center whitespace-nowrap text-xs text-ink/60">
                        仍需大幅改寫 56.2%
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Expandable A/B Test Detailed Data Drawer (hidden by default so current layout stays untouched) */}
              <div
                id="ab-test-details-panel"
                className={`grid transition-[grid-template-rows,opacity,margin] duration-400 ease-out ${
                  detailsOpen
                    ? 'mt-8 grid-rows-[1fr] opacity-100'
                    : 'mt-0 grid-rows-[0fr] opacity-0 pointer-events-none'
                }`}
                aria-hidden={!detailsOpen}
              >
                <div className="overflow-hidden">
                  <div className="rounded-2xl border border-accent/20 bg-ivory/85 p-6 studio-shadow-soft sm:p-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5">
                      <div>
                        <p className="font-editorial text-xs italic text-accent">
                          Detailed A/B Test Breakdown
                        </p>
                        <h4 className="mt-1 text-lg font-bold text-ink">
                          兩階段交叉輪替設計與問卷實測細目（n = 70 位第一線承辦人）
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDetailsOpen(false)}
                        className="text-xs font-semibold text-ink/60 transition-colors hover:text-accent"
                      >
                        收合面板
                      </button>
                    </div>

                    {/* Row 1: 3 Crossover Phases */}
                    <div className="grid gap-4 md:grid-cols-3">
                      {AB_CROSSOVER_STAGES.map((stage, i) => (
                        <div key={stage.phase} className="rounded-xl bg-stone/55 p-4">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-mono text-[11px] font-bold text-accent">
                              PHASE 0{i} · {stage.period}
                            </span>
                            <span className="text-xs font-bold text-ink">{stage.phase}</span>
                          </div>
                          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                            <div className="rounded-lg bg-ivory px-3 py-2">
                              <p className="text-[10px] text-ink-muted">A 組（35 人）</p>
                              <p className="mt-0.5 font-semibold text-ink">{stage.groupA}</p>
                            </div>
                            <div className="rounded-lg bg-ivory px-3 py-2">
                              <p className="text-[10px] text-ink-muted">B 組（35 人）</p>
                              <p className="mt-0.5 font-semibold text-ink">{stage.groupB}</p>
                            </div>
                          </div>
                          <p className="mt-2.5 text-xs text-ink-body">{stage.note}</p>
                        </div>
                      ))}
                    </div>

                    {/* Row 2: Survey Filtering & Model Metrics Breakdown */}
                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                      <div className="rounded-xl bg-mist/60 p-5">
                        <p className="font-mono text-[11px] font-semibold text-accent uppercase">
                          Sample Funnel · 真實案件過濾流程
                        </p>
                        <dl className="mt-3 space-y-2.5 text-xs">
                          <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-ink-body">系統觸發滿意度問卷</dt>
                            <dd className="font-mono font-bold text-ink tabular-nums">143 次</dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-ink-body">承辦人實際填答回饋</dt>
                            <dd className="font-mono font-bold text-ink tabular-nums">53 份（37.1%）</dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-ink-body">產文後直接複製採用（納入評比）</dt>
                            <dd className="font-mono font-bold text-accent tabular-nums">36 份（68.0%）</dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-ink-muted">未複製案件（已排除）</dt>
                            <dd className="font-mono text-ink-muted tabular-nums">17 份（32.0%）</dd>
                          </div>
                        </dl>
                      </div>

                      <div className="rounded-xl bg-slate-mist/75 p-5">
                        <p className="font-mono text-[11px] font-semibold text-indigo uppercase">
                          Model Scorecard · 評分與改寫比例細目
                        </p>
                        <dl className="mt-3 space-y-2.5 text-xs">
                          <div className="flex items-baseline justify-between gap-4">
                            <dt className="font-semibold text-ink">FoxBrain 高滿意可採用（4–5 分）</dt>
                            <dd className="font-mono font-bold text-accent tabular-nums">71%（微調 29%）</dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-ink-body">Gemma 4 31B 高滿意可採用（4–5 分）</dt>
                            <dd className="font-mono font-semibold text-indigo tabular-nums">43.8%（需大幅改寫 56.2%）</dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-ink-body">實戰即用率領先幅度</dt>
                            <dd className="font-mono font-bold text-accent tabular-nums">+27.2%</dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-ink-muted">交叉對調驗證消除變因</dt>
                            <dd className="font-medium text-ink">跨局處業務難度 · 個人寫作慣性</dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Distinct Sub-Movement: 3 Core Reasons FoxBrain Wins */}
          <Reveal delayMs={110}>
            <div className="mt-20 lg:mt-24">
              <div>
                <p className="font-editorial text-sm italic text-accent">02 · Core Advantages</p>
                <h3 className="mt-1 text-xl font-bold text-ink sm:text-2xl">
                  為什麼 FoxBrain 更適合公文寫作？
                </h3>
              </div>

              <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
                {FOXBRAIN_ADVANTAGES.map((item) => (
                  <div key={item.num} className="border-l-2 border-accent/30 pl-5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-editorial text-xl leading-none italic text-accent tabular-nums">
                        {item.num}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-ink/60">
                        {item.keyword}
                      </span>
                    </div>
                    <p className="mt-2.5 text-base font-bold text-ink">{item.title}</p>
                    <p className="mt-2 text-sm leading-[1.8] text-ink-body">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Band 2: Separate Warm Editorial Band for Field Launch Performance */}
      <div
        data-bg="#f3ede3"
        data-wash="rgba(168, 108, 69, 0.11)"
        className="bg-transparent py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <Reveal delayMs={100}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="font-editorial text-sm italic text-terracotta">Field Launch Performance</p>
                <h3 className="mt-1.5 text-[clamp(1.6rem,3vw,2.3rem)] font-bold tracking-tight text-ink">
                  雲林縣政府正式上線兩週 · 真實營運成效
                </h3>
              </div>
              <span className="font-mono text-xs text-ink/60">上線兩週實測指標</span>
            </div>
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink-body">
              以 FoxBrain 作為核心引擎正式導入實際政務行政場域，追蹤上線兩週內一線公務人員的真實產文人數與累積草稿篇數，建立可量化的營運成效基準。
            </p>

            <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-line-strong/50">
              {HERO_METRICS.map((metric, idx) => {
                const rawNum = Number(metric.value.replace(/,/g, ''));
                const decimals = metric.value.includes('.') ? metric.value.split('.')[1].length : 0;
                const useGrouping = metric.value.includes(',');
                return (
                  <div key={metric.label} className="py-1 pr-4 sm:px-8 first:pl-0 last:pr-0">
                    <p className="font-editorial text-xs italic text-terracotta/85">{METRIC_EN[idx]}</p>
                    <p className="mt-2 font-mono text-[clamp(2.2rem,3.4vw,3.1rem)] leading-none font-semibold tracking-tight text-ink tabular-nums">
                      <CountUpNumber
                        target={rawNum}
                        decimals={decimals}
                        useGrouping={useGrouping}
                        delayMs={idx * 90}
                        durationMs={1150}
                      />
                      <span className="ml-1 text-base font-normal text-ink/60">{metric.unit}</span>
                    </p>
                    <p className="mt-3 text-sm font-bold text-ink">{metric.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink/65">{metric.detail}</p>
                  </div>
                );
              })}
            </div>

            <p className="pt-8 text-xs text-ink/60">
              雲林場域正式上線前兩週實際使用紀錄（248 位產文使用者、累積 1,032 篇公文草稿）；再次產文率以實際產文者為分母，並非正式公文核准率。
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
