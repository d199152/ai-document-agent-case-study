import { useEffect, useState } from 'react';
import { ArrowUp, Download, Menu } from 'lucide-react';
import {
  PDF_DOWNLOAD_URL,
  RESEARCH_INSIGHTS,
  SCREENSHOTS,
  WORKFLOW_STAGES,
  type ScreenshotItem,
} from './data/caseStudyData';

import { HeroPoster } from './components/HeroPoster';
import { ValidationSection } from './components/ValidationSection';
import { MultiAgentBlueprint } from './components/MultiAgentBlueprint';
import { ExperimentSection } from './components/ExperimentSection';
import { ProductShowcase } from './components/ProductShowcase';
import { LightboxModal } from './components/LightboxModal';
import { ChapterDrawer } from './components/ChapterDrawer';
import { ChapterHeaderRule, SideChapterRail, WavyCue } from './components/EditorialChrome';
import { PaperTextureOverlay } from './components/PaperTexture';
import { Reveal } from './components/Reveal';
import { StageCurtain } from './components/StageCurtain';
import editorialOpportunityBanner from './assets/images/editorial_opportunity_banner_1798633695336.jpg';
import {
  InsightIllustration,
  PersonaDiagram,
  WorkflowFrictionChart,
} from './components/DesignGraphics';

const NAV_LINKS = [
  { id: 'overview', label: '概覽' },
  { id: 'research', label: '探索研究' },
  { id: 'validation', label: '架構驗證' },
  { id: 'experiment', label: '上線實驗' },
  { id: 'design', label: '產品設計' },
];

const INSIGHT_ART: Array<'archive' | 'ratio' | 'seal'> = ['archive', 'ratio', 'seal'];
const INSIGHT_EN = ['Inherited Know-how', 'Reuse First', 'Accuracy Over Fluency'];

export default function App() {
  const [activeNav, setActiveNav] = useState('overview');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<ScreenshotItem | null>(null);
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState(3);
  const [bannerOffset, setBannerOffset] = useState(0);
  const [onDarkStage, setOnDarkStage] = useState(false);
  const [canvasBg, setCanvasBg] = useState('#fcfaf7');
  const [canvasWash, setCanvasWash] = useState('rgba(217, 107, 77, 0.08)');
  const [washShift, setWashShift] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0,
      );

      const sectionIds = [
        'overview',
        'research',
        'audience',
        'validation',
        'multi-agent',
        'experiment',
        'design',
      ];
      const offsets = sectionIds.map((id) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: el.getBoundingClientRect().top };
      });
      const current = [...offsets].reverse().find((item) => item.top <= 200);
      if (current) setActiveNav(current.id);

      // Dynamically switch chrome color mood when entering dark stages
      const darkEls = document.querySelectorAll('[data-stage="dark"]');
      let isDark = false;
      darkEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 64 && rect.bottom >= 64) {
          isDark = true;
        }
      });
      setOnDarkStage(isDark);

      // Smoothly morph the full-page paper background & ambient wash across light chapters
      const bgBands = document.querySelectorAll<HTMLElement>('[data-bg]');
      const probeY = window.innerHeight * 0.46;
      let matchedBg = '#fcfaf7';
      let matchedWash = 'rgba(217, 107, 77, 0.08)';
      let matchedIdx = 0;

      bgBands.forEach((band, idx) => {
        const rect = band.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          matchedBg = band.dataset.bg ?? matchedBg;
          matchedWash = band.dataset.wash ?? matchedWash;
          matchedIdx = idx;
        }
      });

      setCanvasBg(matchedBg);
      setCanvasWash(matchedWash);
      setWashShift(matchedIdx % 2 === 0 ? -10 : 12);

      if (!prefersReduced) {
        const oppEl = document.getElementById('opportunity-banner');
        if (oppEl) {
          const rect = oppEl.getBoundingClientRect();
          const progress = (window.innerHeight * 0.5 - (rect.top + rect.height * 0.5)) * 0.14;
          setBannerOffset(Math.max(-60, Math.min(60, progress)));
        }
      }
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const currentStage = WORKFLOW_STAGES[activeWorkflowIdx];

  return (
    <div
      className="relative min-h-screen text-ink paper-grain canvas-morph"
      style={{ backgroundColor: canvasBg }}
    >
      {/* Drifting soft atmospheric wash that smoothly shifts hue across chapter transitions */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="ambient-wash absolute -top-[18%] left-[12%] h-[68vh] w-[68vw] rounded-full blur-[120px]"
          style={{
            backgroundColor: canvasWash,
            opacity: onDarkStage ? 0 : 1,
            transform: `translate3d(${washShift}%, ${washShift * 0.5}%, 0)`,
          }}
        />
      </div>

      {/* Global tactile rough cotton paper texture overlay */}
      <PaperTextureOverlay />

      {/* Top Bar: Dynamically adapts color mood when crossing dark/light chapters */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md canvas-morph ${
          onDarkStage
            ? 'border-white/12 text-white'
            : 'border-line/80 text-ink'
        }`}
        style={{
          backgroundColor: onDarkStage ? 'rgba(18, 28, 29, 0.88)' : `${canvasBg}e6`,
        }}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 sm:px-10 lg:px-14">
          <a
            href="#overview"
            className="whitespace-nowrap shrink-0 text-sm font-bold tracking-[0.12em] uppercase transition-opacity hover:opacity-75"
          >
            CityGPT
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="案例章節導覽">
            {NAV_LINKS.map((link) => {
              const isActive =
                activeNav === link.id ||
                (link.id === 'research' && activeNav === 'audience') ||
                (link.id === 'validation' && activeNav === 'multi-agent');
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors duration-300 ${
                    onDarkStage
                      ? isActive
                        ? 'text-accent-bright'
                        : 'text-white/75 hover:text-white'
                      : isActive
                        ? 'text-terracotta'
                        : 'text-ink-body hover:text-ink'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className={`absolute right-0 -bottom-0.5 left-0 h-[1.5px] transition-colors duration-300 ${
                        onDarkStage ? 'bg-accent-bright' : 'bg-terracotta'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="開啟章節目錄"
              aria-expanded={drawerOpen}
              className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors duration-300 ${
                onDarkStage
                  ? 'border-white/25 bg-white/10 text-white hover:border-accent-bright hover:text-accent-bright'
                  : 'border-line-strong bg-ivory/80 text-ink hover:border-terracotta hover:text-terracotta'
              }`}
            >
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
              章節目錄
            </button>
          </div>
        </div>

        <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
          <div
            className={`h-full transition-[width,background-color] duration-300 ease-out ${
              onDarkStage ? 'bg-accent-bright' : 'bg-terracotta'
            }`}
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* Right-Edge Minimalist Editorial Chapter Rail */}
      <SideChapterRail activeId={activeNav} onDark={onDarkStage} />

      <main className="relative z-10">
        {/* SEAMLESS SUNLIT DOCUMENT DESK COVER */}
        <HeroPoster />

        {/* PROJECT BRIEF & ROLE: Open Asymmetric Magazine Spread */}
        <section
          id="story"
          data-bg="#fcfaf7"
          data-wash="rgba(217, 107, 77, 0.09)"
          className="scroll-mt-16 bg-transparent py-24 lg:py-32"
        >
          <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
            <Reveal>
              <ChapterHeaderRule num="00" label="專案背景與角色" italicEn="Overview & Role" />

              <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-4">
                  <p className="text-xs font-semibold tracking-wider text-terracotta">
                    我的角色定位
                  </p>
                  <h2 className="mt-3 text-3xl font-bold leading-snug tracking-tight text-ink">
                    從問題定義到
                    <br />
                    場域驗證的產品主導
                  </h2>
                  <div className="mt-5 h-[2px] w-8 bg-ink" aria-hidden="true" />
                  <p className="font-editorial mt-8 text-2xl leading-snug italic text-ink-muted/85">
                    Product
                    <br />
                    Leadership
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <p className="font-serif text-[clamp(1.35rem,2.3vw,1.82rem)] leading-[1.68] font-medium text-ink">
                    鴻海 CityGPT 的政務 AI 產品，以雲林縣政府為導入場域，協助第一線承辦人完成公文草稿，並完整保留人工審核與行政裁量。
                  </p>

                  <div className="mt-12 grid gap-10 border-t border-line pt-10 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[11px] tracking-wider text-terracotta uppercase">
                        01 / Core Responsibilities
                      </p>
                      <p className="mt-2 text-sm font-bold text-ink">我的核心職責</p>
                      <p className="mt-3 text-[15px] leading-[1.85] text-ink-body">
                        主導產品方向與功能優先順序，經團隊會報確認後推動；設計代理人提示詞與互動邏輯，並參與使用者訪談與驗證、UI/UX 設計，以 AI 輔助開發初期原型。
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] tracking-wider text-terracotta uppercase">
                        02 / Rollout &amp; Evaluation
                      </p>
                      <p className="mt-2 text-sm font-bold text-ink">跨單位推進與評估</p>
                      <p className="mt-3 text-[15px] leading-[1.85] text-ink-body">
                        規劃上線後的模型比較與評估指標，並跨單位推進場域導入與教育訓練，確保研究成果能落地轉化為產品迭代決策。
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Layered Overlap Composite Layout — balanced symmetrically between left & right grid margins */}
              <figure className="relative mt-14 w-full pb-14 lg:mt-16 lg:pb-20">
                <div className="lg:ml-auto lg:w-[84%]">
                  {/* Base UI Label */}
                  <div className="mb-2.5 text-xs">
                    <span className="font-mono font-semibold tracking-wider text-ink/80">01 / 公文系統界接外掛版</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxItem(SCREENSHOTS.uiPrimary)}
                    aria-label="放大檢視主介面截圖"
                    className="group block w-full cursor-zoom-in rounded-xl bg-transparent text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                  >
                    {/* Large Base UI (uiPrimary) */}
                    <div className="relative w-full overflow-hidden rounded-xl border border-line bg-paper-card shadow-xl transition-transform duration-700 ease-out group-hover:scale-[1.008]">
                      <img
                        src={SCREENSHOTS.uiPrimary.src}
                        alt={SCREENSHOTS.uiPrimary.alt}
                        loading="lazy"
                        className="block h-auto w-full object-contain"
                      />
                    </div>
                  </button>
                </div>

                {/* Overlapping Workflow UI anchored flush to the left grid margin */}
                <div className="pointer-events-none absolute -bottom-8 left-0 z-20 w-[68%] max-w-[640px] sm:-bottom-12 lg:-bottom-16">
                  {/* Overlapping Card Label */}
                  <div className="pointer-events-auto mb-2.5 text-xs">
                    <span className="font-mono font-semibold tracking-wider text-terracotta">02 / 網頁版工作台</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxItem(SCREENSHOTS.uiWorkflow)}
                    aria-label="放大檢視生成對話與預覽截圖"
                    className="pointer-events-auto group block w-full cursor-zoom-in rounded-xl border border-line-strong/80 bg-paper-card text-left shadow-2xl transition-transform duration-500 ease-out hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl shadow-2xl">
                      <img
                        src={SCREENSHOTS.uiWorkflow.src}
                        alt={SCREENSHOTS.uiWorkflow.alt}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover object-top"
                      />
                    </div>
                  </button>
                </div>
              </figure>
            </Reveal>
          </div>
        </section>

        {/* CHAPTER 01: EXPLORATORY RESEARCH — Editorial Interview Spread + Charts */}
        <section
          id="research"
          data-bg="#efe8dd"
          data-wash="rgba(168, 108, 69, 0.14)"
          className="scroll-mt-16 bg-transparent py-24 lg:py-32"
        >
          <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
            <Reveal>
              <ChapterHeaderRule num="01" label="探索研究" italicEn="Exploratory Research" />

              <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <h2 className="text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.18] font-bold tracking-tight text-ink">
                    在設計 AI 之前，
                    <br />
                    先理解公文工作
                  </h2>
                  <div className="mt-5 h-[2px] w-8 bg-terracotta" aria-hidden="true" />
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[15px] leading-[1.85] text-ink-body">
                    訪談六位第一線公務員，涵蓋測量、總務採購、社政裁罰、法制、警政研考及資訊管理，以實際業務還原找資料、起稿、修訂與送審的真實卡點。
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Interactive SVG Friction Curve Blueprint on Crisp Ivory Sheet */}
            <div className="mt-14 rounded-2xl border border-line bg-ivory p-6 studio-shadow-soft sm:p-10">
              <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4">
                <h3 className="text-lg font-bold text-ink">現行公文五階段作業阻力與退件風險圖</h3>
                <span className="text-xs text-ink-muted">點擊圖上任一節點查看訪談觀察</span>
              </div>

              <WorkflowFrictionChart
                activeIdx={activeWorkflowIdx}
                onSelect={setActiveWorkflowIdx}
              />

              <div
                key={currentStage.step}
                className="mt-6 grid gap-6 border-t border-line pt-6 animate-soft-in sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-8">
                  <p className="text-sm font-bold text-ink">
                    {currentStage.step} · {currentStage.title}（{currentStage.short}）
                  </p>
                  <p className="mt-2 text-[15px] leading-[1.8] text-ink-body">
                    {currentStage.detail}
                  </p>
                </div>
                <div className="sm:col-span-4 sm:border-l sm:border-line sm:pl-6">
                  <p className="text-xs text-ink-muted">觀察重點</p>
                  <p
                    className={`mt-1 text-sm font-semibold ${
                      activeWorkflowIdx === 4 ? 'text-ochre' : 'text-accent'
                    }`}
                  >
                    {currentStage.signal}
                  </p>
                </div>
              </div>
            </div>

            {/* 3 Research Insights — Balanced Editorial 3-Column Spread */}
            <div className="mt-20">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-terracotta">
                    核心研究洞察
                  </p>
                  <h3 className="mt-2 text-2xl font-bold leading-snug text-ink sm:text-[1.75rem]">
                    從訪談整理出的三個設計轉折點
                  </h3>
                </div>
                <p className="font-editorial text-base italic text-ink-muted">
                  Three Key Turning Points
                </p>
              </div>

              <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
                {RESEARCH_INSIGHTS.map((insight, i) => (
                  <Reveal key={insight.index} delayMs={i * 70} className="flex">
                    <article className="group flex w-full flex-col border-t-2 border-line pt-7 transition-colors duration-200 hover:border-terracotta">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-mono text-xs font-semibold text-terracotta tabular-nums">
                          {insight.index}
                        </span>
                        <span className="font-editorial text-sm italic text-ink-muted">
                          {INSIGHT_EN[i]}
                        </span>
                      </div>

                      <div className="my-7 flex h-24 items-center">
                        <InsightIllustration kind={INSIGHT_ART[i]} />
                      </div>

                      <h4 className="text-xl font-bold leading-snug text-ink">
                        {insight.title}
                      </h4>
                      <p className="mt-3 w-full max-w-[280px] text-[15px] leading-[1.85] text-ink-body">
                        {insight.body}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            <p className="mt-12 text-xs text-ink-muted">
              初期研究：涵蓋六位不同業務承辦人之深度操作與訪談，探索洞察與原型驗證相互對照。
            </p>
          </div>
        </section>

        {/* FULL-BLEED CINEMATIC DESIGN OPPORTUNITY BANNER */}
        <StageCurtain className="py-4 sm:py-6">
          <section
            id="opportunity-banner"
            data-stage="dark"
            className="relative overflow-hidden bg-forest py-28 text-white lg:py-36"
          >
            <img
              src={editorialOpportunityBanner}
              alt="黎明晨光穿透深邃公共空間柱列的光影建築景觀"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="pointer-events-none absolute -top-16 inset-x-0 h-[132%] w-full object-cover object-center select-none will-change-transform"
              style={{
                transform: `translate3d(0, ${bannerOffset}px, 0) scale(1.04)`,
              }}
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-forest/90 via-forest/68 to-forest/22"
              aria-hidden="true"
            />
            <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="h-[1.5px] w-7 bg-terracotta" aria-hidden="true" />
                  <p className="font-editorial text-lg italic text-white/85">
                    Design Opportunity
                  </p>
                </div>
                <p className="mt-6 max-w-3xl font-serif text-[clamp(1.65rem,3.4vw,2.7rem)] leading-[1.5] font-semibold">
                  AI 能否同時協助新人跨越起稿門檻，並讓熟悉業務者更有效率地完成既有作業？
                </p>
              </Reveal>
            </div>
          </section>
        </StageCurtain>

        {/* CHAPTER 02: TARGET AUDIENCE — Dual-Track Editorial Spread */}
        <section
          id="audience"
          data-bg="#e7f0ee"
          data-wash="rgba(15, 118, 110, 0.13)"
          className="scroll-mt-16 bg-transparent"
        >
          <div className="mx-auto max-w-[1280px] px-6 pt-24 pb-14 sm:px-10 lg:px-14 lg:pt-32">
            <Reveal>
              <ChapterHeaderRule num="02" label="目標族群定義" italicEn="Target Audience" />

              <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <h2 className="text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.18] font-bold tracking-tight text-ink">
                    同一套 AI，
                    <br />
                    服務不同的工作方式
                  </h2>
                  <div className="mt-5 h-[2px] w-8 bg-terracotta" aria-hidden="true" />
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[15px] leading-[1.85] text-ink-body">
                    公務員對 AI 的需求與行政經驗、業務熟悉度及案件類型有關，目標族群聚焦於以下兩類承辦人的日常作業情境。
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="grid border-y border-line md:grid-cols-2 md:divide-x md:divide-line">
            <div className="bg-mist/85 px-6 py-16 drafting-grid-light sm:px-12 lg:px-16 lg:py-24">
              <div className="ml-auto max-w-xl">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-mono text-xs font-semibold text-accent">Primary TA 01</p>
                  <p className="font-editorial text-base italic text-ink-muted">Newcomer Track</p>
                </div>
                <h3 className="mt-3 text-3xl font-bold text-ink">新人／不熟悉業務</h3>
                <p className="mt-2 text-base font-semibold text-accent">
                  完成一份值得核對的公文初稿
                </p>

                <div className="mt-8">
                  <PersonaDiagram type="newcomer" />
                </div>

                <div className="mt-8 space-y-5 text-[15px] leading-[1.85] text-ink-body">
                  <div>
                    <p className="font-bold text-ink">痛點</p>
                    <p className="mt-1">
                      初次辦理案件時不熟悉行政流程、公文類型與機關慣用語，不知道哪些資訊是必要的；即使找到範例，也未必知道如何套用或辨識其錯誤。
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-ink">產品需求</p>
                    <p className="mt-1">
                      以自然語言說明案件，由 AI 引導補齊關鍵資訊並提供結構化初稿，讓新人有可理解、可修改且可請資深同仁核對的起點。
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-mist/90 px-6 py-16 drafting-grid-light sm:px-12 lg:px-16 lg:py-24">
              <div className="mr-auto max-w-xl">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-mono text-xs font-semibold text-indigo">Primary TA 02</p>
                  <p className="font-editorial text-base italic text-ink-muted">Veteran Track</p>
                </div>
                <h3 className="mt-3 text-3xl font-bold text-ink">資深／熟悉業務</h3>
                <p className="mt-2 text-base font-semibold text-indigo">
                  以更少時間完成既有工作
                </p>

                <div className="mt-8">
                  <PersonaDiagram type="senior" />
                </div>

                <div className="mt-8 space-y-5 text-[15px] leading-[1.85] text-ink-body">
                  <div>
                    <p className="font-bold text-ink">痛點</p>
                    <p className="mt-1">
                      例行公文已有成熟寫法，時間主要花在查找同案歷稿、文號、附件及改動少數欄位；不希望重複提供已掌握的資料，也不希望 AI 改掉已核准的固定內容。
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-ink">產品需求</p>
                    <p className="mt-1">
                      優先支援歷稿沿用與指定區段的修訂；只有案件資訊不足時才追問，使 AI 的作業成本低於原有的處理方式。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-transparent py-20 lg:py-24">
            <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
              <p className="font-editorial text-lg italic text-terracotta">Product Positioning</p>
              <p className="mt-4 max-w-4xl font-serif text-[clamp(1.35rem,2.4vw,1.9rem)] leading-[1.62] font-medium text-ink">
                不只是一個公文生成器，而是一個協助承辦人完成公文、透過行政知識引導並保留人工審核的 AI 工作助手。
              </p>
              <p className="mt-4 text-xs text-ink-muted">
                TA 為質性研究整理之需求輪廓，非依年資切分的統計樣本；資深承辦人接觸新業務時也可能有新人型需求。
              </p>
              <div className="mt-12">
                <WavyCue href="#validation" label="Validation" />
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 03: DARK NIGHT VALIDATION STAGE */}
        <ValidationSection />

        {/* CHAPTER 04: ANIMATED MULTI-AGENT ORCHESTRATION STAGE */}
        <MultiAgentBlueprint />

        {/* CHAPTER 05: POST-LAUNCH A/B EXPERIMENT & DUAL-TRACK ROUTING */}
        <ExperimentSection />

        {/* CHAPTER 06: ART-DIRECTED PRODUCT SHOWCASE */}
        <ProductShowcase onInspect={setLightboxItem} />
      </main>

      <footer data-stage="dark" className="bg-night text-white">
        <div className="mx-auto max-w-[1280px] px-6 py-24 sm:px-10 lg:px-14">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="font-editorial text-xl italic text-terracotta">
                Thank you for reading
              </p>
              <p className="mt-4 max-w-xl text-2xl font-bold leading-snug text-white">
                感謝閱讀這份 AI PM × UX Lead 完整案例研究
              </p>
              <p className="mt-4 max-w-2xl text-xs leading-relaxed text-white/60">
                實機圖片取自 AI 公文代理人 V6 產品簡報與機關教育訓練；避免呈現含內部文號與聯絡資訊的歷稿畫面。檢核代理人為產品架構，未宣稱為獨立上線介面。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-end">
              <a
                href={PDF_DOWNLOAD_URL}
                download="AI公文代理人_作品集案例.pdf"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-deep"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                下載完整 PDF
              </a>
              <a
                href="#overview"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
                回到頂部
              </a>
            </div>
          </div>

          <div className="mt-14 border-t border-white/12 pt-6 text-xs text-white/50">
            CityGPT · AI Document Agent Case Study · 雲林縣政府政務 AI 導入場域
          </div>
        </div>
      </footer>

      <ChapterDrawer
        open={drawerOpen}
        activeId={activeNav}
        onClose={() => setDrawerOpen(false)}
      />

      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        onSelect={setLightboxItem}
      />
    </div>
  );
}
