import { useState } from 'react';
import { WORKFLOW_STAGES } from '../data/caseStudyData';
import { WorkflowFrictionChart } from './DesignGraphics';

export function WorkflowResearchSpread() {
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState(3);
  const currentStage = WORKFLOW_STAGES[activeWorkflowIdx];

  return (
    <div className="mt-14 border-y border-line-strong/65 py-10 sm:py-12">
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-6">
        <h3 className="text-xl font-bold tracking-tight text-ink sm:text-[1.35rem]">
          現行公文五階段作業阻力與退件風險圖
        </h3>
        <span className="font-mono text-xs text-ink-muted">
          質性訪談相對趨勢 · 點擊節點切換
        </span>
      </div>

      {/* Chart on Top */}
      <WorkflowFrictionChart
        activeIdx={activeWorkflowIdx}
        onSelect={setActiveWorkflowIdx}
      />

      {/* Framed Card Container with warm tactile paper tone (bg-stone), internal dividing lines removed */}
      <div
        key={currentStage.step}
        className="mt-8 rounded-2xl border border-line-strong/70 bg-stone p-6 studio-shadow-soft sm:p-8 animate-soft-in"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="flex items-start gap-5 lg:col-span-8 lg:gap-6">
            <span className="font-editorial text-4xl leading-none font-semibold italic text-terracotta tabular-nums sm:text-5xl">
              {currentStage.step}
            </span>
            <div>
              <div className="flex flex-wrap items-baseline gap-2">
                <h4 className="text-lg font-bold tracking-tight text-ink sm:text-xl">
                  {currentStage.title}
                </h4>
                <span className="font-mono text-xs text-ink-muted">
                  （{currentStage.short}）
                </span>
              </div>
              <p className="mt-3 text-[15px] leading-[1.82] text-ink-body">
                {currentStage.detail}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-4 lg:pl-4">
            <p className="font-mono text-[10px] tracking-[0.16em] text-terracotta uppercase">
              觀察重點 · Key Finding
            </p>
            <p
              className={`mt-2 text-[14.5px] font-semibold leading-relaxed ${
                activeWorkflowIdx === 4 ? 'text-ochre' : 'text-ink'
              }`}
            >
              {currentStage.signal}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
