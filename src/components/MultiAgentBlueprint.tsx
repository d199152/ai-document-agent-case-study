import { useEffect, useRef, useState } from 'react';
import { AGENTS } from '../data/caseStudyData';
import { ChapterHeaderRule } from './EditorialChrome';
import { Reveal } from './Reveal';

const NODE_SUBTITLES = ['確認缺漏條件', '專注文種與語境', '標示缺漏與風險'];

export function MultiAgentBlueprint() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [decisionMode, setDecisionMode] = useState<'single' | 'multi'>('single');
  const [userInteracted, setUserInteracted] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const activeAgent = AGENTS[activeIndex];

  // One-time choreographed reveal: begins tangled as Single Prompt, then smoothly splits into 3 agents on scroll
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setDecisionMode('multi');
      return;
    }

    let timer: number | undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !userInteracted) {
          timer = window.setTimeout(() => {
            setDecisionMode((prev) => (prev === 'single' ? 'multi' : prev));
          }, 800);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    obs.observe(el);
    return () => {
      obs.disconnect();
      if (timer) window.clearTimeout(timer);
    };
  }, [userInteracted]);

  const handleModeSwitch = (next: 'single' | 'multi') => {
    setUserInteracted(true);
    setDecisionMode(next);
  };

  const handleSelectNode = (idx: number) => {
    setUserInteracted(true);
    setDecisionMode('multi');
    setActiveIndex(idx);
  };

  const isMulti = decisionMode === 'multi';

  return (
    <section
      id="multi-agent"
      data-stage="dark"
      className="scroll-mt-16 relative overflow-hidden bg-transparent pt-24 pb-16 text-white drafting-grid-dark lg:pt-32 lg:pb-20"
    >
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[440px] w-[440px] rounded-full bg-accent-bright/14 blur-[130px] animate-drift-slow"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        <Reveal>
          <ChapterHeaderRule
            num="03"
            label="三代理人協作設計"
            italicEn="Multi-Agent Design"
            dark
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.18] font-bold tracking-tight text-white">
                三個代理人，
                <br />
                模擬真實公文作業
              </h2>
              <div className="mt-5 h-[2px] w-8 bg-accent-bright" aria-hidden="true" />
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.85] text-white/75">
                不靠單一提示詞包辦全部工作，而是依公務體系的真實分工拆成需求追問、公文撰寫、品質檢核三個專責代理人，並以回圈機制保留人工最終核可。
              </p>
            </div>
          </div>
        </Reveal>

        {/* Unified Interactive Morph Stage (Merges Architecture Diagram + Single Prompt Comparison) */}
        <div
          ref={stageRef}
          className="relative mt-14 overflow-hidden rounded-2xl border border-white/15 bg-black/22 px-6 pt-6 pb-7 sm:px-9 sm:pt-7 sm:pb-8"
        >
          {/* Ambient mode glow */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[95px] transition-all duration-700 ${
              isMulti
                ? 'h-48 w-[44rem] bg-accent-bright/14 opacity-100'
                : 'h-56 w-56 bg-terracotta/25 opacity-95'
            }`}
          />

          {/* Stage Control Bar: Design Decision heading + Sliding Segmented Toggle */}
          <div className="relative z-20 flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                為什麼不靠單一 Prompt？
              </h3>
              <p className="mt-1 font-mono text-xs text-white/60">
                {isMulti
                  ? '點擊節點檢視各代理人提示詞職責、產出與防錯邊界'
                  : '追問、書寫、格式與檢核混寫於同一組指令，目標容易相互干擾'}
              </p>
            </div>

            <div
              className="relative inline-grid w-fit shrink-0 grid-cols-2 rounded-full border border-white/18 bg-black/30 p-1"
              role="tablist"
              aria-label="切換架構比較模式"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isMulti
                    ? 'translate-x-full bg-accent-bright'
                    : 'translate-x-0 bg-white/18'
                }`}
              />
              <button
                type="button"
                role="tab"
                aria-selected={!isMulti}
                onClick={() => handleModeSwitch('single')}
                className={`relative z-10 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-300 ${
                  !isMulti ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                單一 Prompt
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isMulti}
                onClick={() => handleModeSwitch('multi')}
                className={`relative z-10 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-300 ${
                  isMulti ? 'text-forest' : 'text-white/60 hover:text-white'
                }`}
              >
                三代理人分工
              </button>
            </div>
          </div>

          {/* Physical Split / Collapse Node Canvas — Hero Scale with Animated Return Loop */}
          <div className="relative mx-auto mt-8 h-[360px] max-w-5xl sm:mt-10 sm:h-[238px]">
            {/* Single Prompt dashed conflict boundary */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute top-1/2 left-1/2 h-[150px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-dashed border-terracotta/55 transition-all duration-500 sm:top-[40%] sm:h-[168px] sm:w-[390px] ${
                !isMulti ? 'scale-100 opacity-100 dd-single-halo' : 'scale-110 opacity-0'
              }`}
            />

            {/* Flowing forward connector + curved feedback loop (desktop, visible in Multi mode) */}
            <svg
              viewBox="0 0 1000 238"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 hidden h-full w-full transition-all duration-500 sm:block ${
                isMulti ? 'opacity-100 delay-200' : 'opacity-0'
              }`}
            >
              <defs>
                <linearGradient id="ddLoopGrad" x1="848" y1="0" x2="152" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#e5a94c" stopOpacity="0.82" />
                  <stop offset="50%" stopColor="#d9a55d" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#34c2b0" stopOpacity="0.85" />
                </linearGradient>
              </defs>

              {/* Forward horizontal signal line 01 -> 02 -> 03 */}
              <line
                x1="160"
                y1="95"
                x2="840"
                y2="95"
                stroke="#34c2b0"
                strokeWidth="2"
                strokeDasharray="6 7"
                strokeOpacity="0.7"
                className="animate-dash-flow"
              />

              {/* Curved feedback loop 03 -> 01 (re-ask / revision cycle) */}
              <path
                d="M 848 164 C 848 220, 152 220, 152 172"
                stroke="url(#ddLoopGrad)"
                strokeWidth="1.8"
                strokeDasharray="6 6"
                className="animate-dash-flow"
              />
            </svg>

            {/* Crisp directional chevron arrowheads (not stretched by SVG preserveAspectRatio) */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-[40%] left-[32.5%] z-0 hidden -translate-x-1/2 -translate-y-1/2 font-mono text-sm font-bold text-accent-bright transition-opacity duration-500 sm:inline ${
                isMulti ? 'opacity-90 delay-300' : 'opacity-0'
              }`}
            >
              →
            </span>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-[40%] left-[67.5%] z-0 hidden -translate-x-1/2 -translate-y-1/2 font-mono text-sm font-bold text-accent-bright transition-opacity duration-500 sm:inline ${
                isMulti ? 'opacity-90 delay-300' : 'opacity-0'
              }`}
            >
              →
            </span>

            {/* Loop entry upward arrowhead right under Node 01 */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-[69%] left-[15.2%] z-0 hidden -translate-x-1/2 font-mono text-xs font-bold text-accent-bright transition-opacity duration-500 sm:inline ${
                isMulti ? 'opacity-90 delay-300' : 'opacity-0'
              }`}
            >
              ▲
            </span>

            {/* Crisp centered loop label sitting cleanly on the bottom return arc */}
            <div
              className={`pointer-events-none absolute bottom-1 left-1/2 z-10 hidden -translate-x-1/2 transition-all duration-500 sm:block ${
                isMulti ? 'translate-y-0 opacity-100 delay-300' : 'translate-y-2 opacity-0'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ochre-bright/35 bg-[#0a1d1c] px-3.5 py-1 font-mono text-[11px] font-medium tracking-wide text-ochre-bright">
                <span aria-hidden="true">↺</span>
                缺漏補問 · 修訂迴圈
              </span>
            </div>

            {/* Interactive Agent Nodes 01 / 02 / 03 */}
            {[0, 1, 2].map((idx) => {
              const agent = AGENTS[idx];
              const isSelected = isMulti && activeIndex === idx;
              const isOchre = idx === 2;
              const isCenter = idx === 1;

              const positionClass =
                idx === 0
                  ? isMulti
                    ? 'dd-node-1-multi z-10'
                    : 'dd-node-1-single z-10 opacity-75'
                  : idx === 1
                    ? isMulti
                      ? 'dd-node-2-multi z-20'
                      : 'dd-node-2-single z-20 opacity-95'
                    : isMulti
                      ? 'dd-node-3-multi z-10'
                      : 'dd-node-3-single z-10 opacity-75';

              const surfaceClass = !isMulti
                ? isCenter
                  ? 'border-terracotta/50 bg-[#1b2223]/92 shadow-xl shadow-black/35'
                  : 'border-white/20 bg-white/[0.06]'
                : isSelected
                  ? isOchre
                    ? 'border-ochre-bright bg-[#203025] shadow-[0_0_0_1px_rgba(229,169,76,0.45),0_20px_44px_-14px_rgba(0,0,0,0.48)]'
                    : 'border-accent-bright bg-[#113936] shadow-[0_0_0_1px_rgba(52,194,176,0.45),0_20px_44px_-14px_rgba(0,0,0,0.48)]'
                  : isOchre
                    ? 'border-ochre-bright/35 bg-[#1a2923] hover:border-ochre-bright/70'
                    : 'border-accent-bright/30 bg-[#0e2c2a] hover:border-accent-bright/65';

              return (
                <button
                  key={agent.step}
                  type="button"
                  onClick={() => handleSelectNode(idx)}
                  aria-pressed={isSelected}
                  className={`dd-morph-node absolute top-[46%] left-1/2 w-[86%] max-w-[270px] cursor-pointer rounded-2xl border px-5 py-4 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright sm:top-[40%] sm:w-[29%] sm:max-w-[290px] sm:px-6 sm:py-7 ${positionClass} ${surfaceClass}`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <span
                      className={`font-mono text-xs font-semibold tracking-[0.16em] transition-colors duration-300 sm:text-[13px] ${
                        !isMulti
                          ? 'text-terracotta'
                          : isOchre
                            ? 'text-ochre-bright'
                            : 'text-accent-bright'
                      }`}
                    >
                      {!isMulti && isCenter ? 'MIXED' : agent.step}
                    </span>
                    {isSelected && (
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isOchre ? 'bg-ochre-bright' : 'bg-accent-bright'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="mt-1.5 text-base font-bold text-white sm:mt-2 sm:text-xl">
                    {!isMulti && isCenter ? '單一 Prompt' : agent.shortTitle}
                  </p>
                  <p
                    className={`mt-1 text-xs transition-opacity duration-300 sm:mt-1.5 sm:text-[13px] ${
                      !isMulti
                        ? isCenter
                          ? 'text-terracotta/85 opacity-100'
                          : 'opacity-0'
                        : isSelected
                          ? 'text-white/85 opacity-100'
                          : 'text-white/60 opacity-100'
                    }`}
                  >
                    {!isMulti && isCenter ? '目標擠在同一組指令' : NODE_SUBTITLES[idx]}
                  </p>
                </button>
              );
            })}

            {/* Mobile loop indicator underneath vertical stack */}
            <div
              className={`pointer-events-none absolute right-0 bottom-0 left-0 flex justify-center transition-opacity duration-500 sm:hidden ${
                isMulti ? 'opacity-100 delay-300' : 'opacity-0'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ochre-bright/35 bg-[#0a1d1c] px-3 py-1 font-mono text-[11px] font-medium text-ochre-bright">
                <span aria-hidden="true">↺</span>
                03 → 01 缺漏補問與修訂迴圈
              </span>
            </div>
          </div>

          {/* Seamlessly Integrated Specification Panel (Same Dark Frame, No Floating Box) */}
          <div className="relative z-10 mt-8 border-t border-white/12 pt-8 sm:mt-9 sm:pt-9">
            {isMulti ? (
              <div
                key={`agent-${activeAgent.step}`}
                className="grid gap-8 animate-soft-in lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-7">
                  <p
                    className={`font-mono text-xs font-semibold tracking-wide ${
                      activeIndex === 2 ? 'text-ochre-bright' : 'text-accent-bright'
                    }`}
                  >
                    {activeAgent.step} · {activeAgent.persona}
                  </p>
                  <h3 className="mt-2.5 text-2xl font-bold text-white sm:text-[1.75rem]">
                    {activeAgent.name}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.85] text-white/80">
                    {activeAgent.mission}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-white/58">
                    {activeAgent.example}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-6 border-t border-white/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">
                      關鍵產出
                    </p>
                    <p className="mt-1.5 text-[15px] font-semibold leading-relaxed text-white">
                      {activeAgent.output}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">
                      防錯護欄與邊界
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/75">
                      {activeAgent.guardrail}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div
                key="single-prompt-plate"
                className="grid gap-8 animate-soft-in lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs font-semibold tracking-wide text-terracotta">
                    單一 Prompt 架構限制
                  </p>
                  <h3 className="mt-2.5 text-2xl font-bold text-white sm:text-[1.75rem]">
                    目標全擠在同一組指令裡
                  </h3>
                  <p className="mt-3.5 text-[15px] leading-[1.85] text-white/75">
                    當追問條件、正式書寫、格式套用與風險檢查全靠同一個長提示詞處理，指令目標容易彼此干擾，也難以針對單一階段獨立調校與驗證。
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-7 gap-y-2 font-mono text-xs font-semibold text-terracotta/95">
                    {['易腦補缺漏條件', '長指令顧此失彼', '難單點測試除錯'].map((tag) => (
                      <span key={tag} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden="true" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-start gap-4 border-t border-white/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">
                    本案架構取捨
                  </p>
                  <p className="text-[14px] leading-relaxed text-white/80">
                    將任務拆解為三個獨立代理人後，才能各自定義輸出規則、單點優化並清楚保留人工核可點。
                  </p>
                  <button
                    type="button"
                    onClick={() => handleModeSwitch('multi')}
                    className="inline-flex items-center gap-2 rounded-full bg-accent-bright px-5 py-2 text-xs font-semibold text-forest transition-opacity hover:opacity-90"
                  >
                    展開檢視三代理人分工 →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
