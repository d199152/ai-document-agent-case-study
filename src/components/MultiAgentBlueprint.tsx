import { useState } from 'react';
import { AGENTS } from '../data/caseStudyData';
import { AgentOrchestrationSvg } from './DesignGraphics';
import { ChapterHeaderRule } from './EditorialChrome';
import { Reveal } from './Reveal';
import { StageCurtain } from './StageCurtain';

export function MultiAgentBlueprint() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeAgent = AGENTS[activeIndex];

  return (
    <StageCurtain className="py-4 sm:py-6">
      <section
        id="multi-agent"
        data-stage="dark"
        className="scroll-mt-16 relative overflow-hidden bg-forest py-24 text-white drafting-grid-dark lg:py-32"
      >
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[440px] w-[440px] rounded-full bg-accent-bright/14 blur-[130px] animate-drift-slow"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        <Reveal>
          <ChapterHeaderRule
            num="04"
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

        {/* Animated Interactive SVG Orchestration Diagram */}
        <div className="mt-14 rounded-2xl border border-white/15 bg-black/20 p-6 sm:p-8">
          <p className="mb-4 font-mono text-[11px] text-white/55">
            點擊節點檢視各代理人提示詞職責、產出與防錯邊界
          </p>
          <AgentOrchestrationSvg activeIndex={activeIndex} onSelect={setActiveIndex} />
        </div>

        {/* Active Agent Specification Plate */}
        <div className="mt-6 rounded-2xl border border-white/15 bg-ivory p-8 text-ink studio-shadow-dark sm:p-12">
          <div
            key={activeAgent.step}
            className="grid gap-10 animate-soft-in lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold text-accent">
                {activeAgent.step} · {activeAgent.persona}
              </p>
              <h3 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">
                {activeAgent.name}
              </h3>
              <p className="mt-5 text-base leading-[1.85] text-ink-body">
                {activeAgent.mission}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                {activeAgent.example}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-7 border-t border-line pt-7 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div>
                <p className="text-xs font-semibold text-ink-muted">關鍵產出</p>
                <p className="mt-2 text-base font-semibold leading-relaxed text-ink">
                  {activeAgent.output}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-ink-muted">防錯護欄與邊界</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-body">
                  {activeAgent.guardrail}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/15 pt-8 md:flex-row md:items-baseline">
          <p className="text-sm font-semibold text-white">
            設計決策：分工，而非單一提示詞包辦
          </p>
          <p className="max-w-2xl text-xs leading-relaxed text-white/65">
            追問確保輸入完整、撰寫專注公文結構、檢核從審閱角度辨識問題；三代理人為產品與提示詞設計，降低退件率是設計目標，非已證實的量化成效。
          </p>
        </div>
      </div>
      </section>
    </StageCurtain>
  );
}
