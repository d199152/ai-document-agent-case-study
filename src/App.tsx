import { useEffect, useRef, useState } from 'react';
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
import { RecognitionSection } from './components/RecognitionSection';
import { LightboxModal } from './components/LightboxModal';
import { ChapterDrawer } from './components/ChapterDrawer';
import { WorkflowResearchSpread } from './components/WorkflowResearchSpread';
import {
  ChapterHeaderRule,
  EditorialTicker,
  SideChapterRail,
  WavyCue,
} from './components/EditorialChrome';
import { PaperTextureOverlay } from './components/PaperTexture';
import { Reveal } from './components/Reveal';
import { StageCurtain } from './components/StageCurtain';
import editorialOpportunityBanner from './assets/images/editorial_opportunity_banner_1798633695336.jpg';
import personaNewcomerPortrait from './assets/images/persona_newcomer_portrait_1798809208005.jpg';
import personaVeteranPortrait from './assets/images/persona_veteran_portrait_1798809208158.jpg';
import {
  InsightIllustration,
  PersonaDiagram,
  WorkflowFrictionChart,
} from './components/DesignGraphics';

const NAV_LINKS = [
  { id: 'overview', label: '概覽' },
  { id: 'research', label: '探索研究' },
  { id: 'multi-agent', label: '架構與驗證' },
  { id: 'experiment', label: '上線實驗' },
  { id: 'design', label: '產品設計' },
];

const INSIGHT_ART: Array<'archive' | 'ratio' | 'seal'> = ['archive', 'ratio', 'seal'];
const INSIGHT_EN = ['Inherited Know-how', 'Reuse First', 'Accuracy Over Fluency'];
const TICKER_ITEMS = [
  '雲林縣政府 23 局處導入',
  '第 9 屆政府服務獎',
  '8 家主流媒體報導',
  'FOXCONN CITYGPT',
  '20 分鐘 → 2 分鐘',
  '4 縣市＋3 中央機關洽詢',
  '三代理人協作架構',
];

const FOREST_RGB: [number, number, number] = [14, 37, 36]; // #0e2524
const NIGHT_RGB: [number, number, number] = [18, 28, 29]; // #121c1d
const EXP_LIGHT_RGB: [number, number, number] = [230, 236, 244]; // #e6ecf4

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(t: number) {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function mixRgb(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): [number, number, number] {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
  ];
}

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const washRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const [activeNav, setActiveNav] = useState('overview');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<ScreenshotItem | null>(null);
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState(3);
  const [bannerOffset, setBannerOffset] = useState(0);
  const [dualUiOffset, setDualUiOffset] = useState(0);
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
        'multi-agent',
        'validation',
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
      // Smoothly morph light chapters via existing data-bg engine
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

      // Continuous scroll-linked color morph for Chapter 03 (#multi-agent -> forest) & Chapter 04 (#validation -> night)
      const vh = window.innerHeight;
      const multiEl = document.getElementById('multi-agent');
      const valEl = document.getElementById('validation');
      let overriddenRgb: [number, number, number] | null = null;
      let darkMorphAmount = 0;

      if (multiEl && valEl) {
        const multiRect = multiEl.getBoundingClientRect();
        const valRect = valEl.getBoundingClientRect();

        if (prefersReduced) {
          if (multiRect.top <= vh * 0.5 && valRect.bottom >= vh * 0.5) {
            overriddenRgb = valRect.top <= vh * 0.5 ? NIGHT_RGB : FOREST_RGB;
            darkMorphAmount = 1;
            isDark = true;
          }
        } else if (multiRect.top < vh * 0.9 && valRect.bottom > vh * 0.2) {
          const audienceLightRgb: [number, number, number] = [231, 240, 238]; // #e7f0ee
          const enterT = smoothstep((vh * 0.9 - multiRect.top) / (vh * 0.56));
          const toNightT = smoothstep((vh * 0.88 - valRect.top) / (vh * 0.62));
          const exitT = smoothstep((vh * 0.78 - valRect.bottom) / (vh * 0.54));

          // 1) Audience mist (#e7f0ee) -> Forest (#0e2524) on entering Chapter 03
          let current = mixRgb(audienceLightRgb, FOREST_RGB, enterT);
          // 2) Forest (#0e2524) -> Night (#121c1d) sliding into Chapter 04
          if (toNightT > 0) {
            current = mixRgb(current, NIGHT_RGB, toNightT);
          }
          // 3) Night (#121c1d) -> Light slate (#e6ecf4) exiting Chapter 04 into Chapter 05
          if (exitT > 0) {
            current = mixRgb(current, EXP_LIGHT_RGB, exitT);
          }

          overriddenRgb = current;
          darkMorphAmount = enterT * (1 - exitT);
          isDark = darkMorphAmount > 0.48 || isDark;
        }
      }

      if (rootRef.current) {
        if (overriddenRgb) {
          const rgbStr = `rgb(${overriddenRgb[0]}, ${overriddenRgb[1]}, ${overriddenRgb[2]})`;
          rootRef.current.style.transition = 'none';
          rootRef.current.style.backgroundColor = rgbStr;
        } else {
          rootRef.current.style.transition = '';
          rootRef.current.style.backgroundColor = matchedBg;
        }
      }

      if (headerRef.current) {
        if (overriddenRgb) {
          headerRef.current.style.transition = 'border-color 300ms ease, color 300ms ease';
          headerRef.current.style.backgroundColor = `rgba(${overriddenRgb[0]}, ${overriddenRgb[1]}, ${overriddenRgb[2]}, 0.9)`;
        } else {
          headerRef.current.style.transition = '';
          headerRef.current.style.backgroundColor = isDark
            ? 'rgba(18, 28, 29, 0.88)'
            : `${matchedBg}e6`;
        }
      }

      if (washRef.current) {
        washRef.current.style.opacity = overriddenRgb
          ? (1 - darkMorphAmount).toFixed(3)
          : isDark
            ? '0'
            : '1';
      }

      setOnDarkStage(isDark);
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

        const dualEl = document.getElementById('dual-ui-showcase');
        if (dualEl) {
          const rect = dualEl.getBoundingClientRect();
          const offset = (window.innerHeight * 0.5 - (rect.top + rect.height * 0.5)) * 0.11;
          setDualUiOffset(Math.max(-42, Math.min(42, offset)));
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
      ref={rootRef}
      className="relative min-h-screen text-ink paper-grain canvas-morph"
      style={{ backgroundColor: canvasBg }}
    >
      {/* Drifting soft atmospheric wash that smoothly shifts hue across chapter transitions */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          ref={washRef}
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
        ref={headerRef}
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
                (link.id === 'multi-agent' && activeNav === 'validation');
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

        {/* THIN EDITORIAL TICKER RIBBON */}
        <EditorialTicker items={TICKER_ITEMS} />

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

              <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
                <div className="lg:col-span-4">
                  <p className="text-xs font-semibold tracking-wider text-terracotta">
                    專案概覽與個人角色
                  </p>
                  <h2 className="mt-2.5 text-3xl font-bold leading-snug tracking-tight text-ink">
                    從產品定義到
                    <br />
                    場域落地
                  </h2>
                  <div className="mt-5 h-[2px] w-8 bg-ink" aria-hidden="true" />
                  <p className="font-mono mt-5 text-[10px] font-semibold tracking-[0.16em] text-ink-muted uppercase">
                    CASE FILE · YL-2026-V6
                  </p>
                  <p className="font-mono mt-2.5 text-xs leading-relaxed font-semibold text-terracotta">
                    Product Management × UX Design × AI Agent Design
                  </p>
                  <p className="mt-3 text-[13px] leading-[1.7] text-ink-body">
                    除底層模型訓練外，端到端主導產品交付。
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <p className="font-serif text-[clamp(1.25rem,2.1vw,1.65rem)] leading-[1.7] font-medium text-ink">
                    結合鴻海自研模型與 CityGPT 平台，依據行政規範與第一線情境打造 AI 公文代理人，並於雲林縣府正式導入。
                  </p>

                  <div className="mt-9 grid gap-x-10 gap-y-7 border-t border-line pt-8 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-xs font-semibold tracking-wider text-terracotta">
                        01｜產品策略
                      </p>
                      <p className="mt-2 text-[15px] leading-[1.82] text-ink-body">
                        依研究洞察與場域需求，主導產品定位、功能規劃、取捨與發展優先順序。
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-xs font-semibold tracking-wider text-terracotta">
                        02｜AI 代理人設計
                      </p>
                      <p className="mt-2 text-[15px] leading-[1.82] text-ink-body">
                        定義多代理人任務分工、提示詞邏輯與輸出護欄，轉化行政流程為協作機制。
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-xs font-semibold tracking-wider text-terracotta">
                        03｜體驗與原型
                      </p>
                      <p className="mt-2 text-[15px] leading-[1.82] text-ink-body">
                        負責互動流程、資訊架構與 UI/UX，並透過 AI 開發原型加速概念驗證。
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-xs font-semibold tracking-wider text-terracotta">
                        04｜驗證與迭代
                      </p>
                      <p className="mt-2 text-[15px] leading-[1.82] text-ink-body">
                        規劃可用性測試、模型比較與評估指標，推動跨單位導入與產品持續優化。
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Layered Overlap Composite Layout — balanced symmetrically between left & right grid margins */}
              <figure id="dual-ui-showcase" className="relative mt-14 w-full pb-14 lg:mt-16 lg:pb-20">
                <div
                  className="will-change-transform lg:ml-auto lg:w-[84%]"
                  style={{ transform: `translate3d(0, ${(-dualUiOffset * 0.36).toFixed(1)}px, 0)` }}
                >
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
                <div
                  className="pointer-events-none absolute -bottom-8 left-0 z-20 w-[68%] max-w-[640px] will-change-transform sm:-bottom-12 lg:-bottom-16"
                  style={{ transform: `translate3d(0, ${dualUiOffset.toFixed(1)}px, 0)` }}
                >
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

            {/* Open Editorial Friction Curve Spread with Proposal A/B Toggle */}
            <WorkflowResearchSpread />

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
                    <article className="group relative flex w-full flex-col border-t-2 border-line pt-7 transition-colors duration-300">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-[2px] left-0 h-[2px] w-full origin-left scale-x-0 bg-terracotta transition-transform duration-500 ease-out group-hover:scale-x-100"
                      />
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-editorial text-2xl leading-none font-semibold italic text-terracotta tabular-nums">
                          {insight.index}
                        </span>
                        <span className="font-editorial text-sm italic text-ink-muted">
                          {INSIGHT_EN[i]}
                        </span>
                      </div>

                      <div className="my-7 flex h-24 items-center">
                        <InsightIllustration kind={INSIGHT_ART[i]} />
                      </div>

                      <h4 className="font-serif text-[1.38rem] leading-[1.4] font-bold tracking-tight text-ink">
                        {insight.title}
                      </h4>
                      <p className="mt-3.5 w-full max-w-[300px] text-[15px] leading-[1.85] text-ink-body">
                        {insight.body}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            <p className="mt-12 text-[13px] text-ink-muted">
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
              <ChapterHeaderRule num="02" label="目標族群與產品策略" italicEn="Target Audience & Strategy" />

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
                      支援上傳既有歷稿，並可串接公文系統搜尋前案文案、文號與附件，優先進行歷稿沿用與指定區段修訂；僅在案件資訊不足時才追問，使 AI 的作業成本低於原有的處理方式。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-transparent py-20 lg:py-24">
            <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
              <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
                <div className="lg:col-span-5">
                  <p className="font-editorial text-lg italic text-terracotta">
                    Product Strategy &amp; Trade-offs
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    同一套 AI，兩種工作策略
                  </h3>
                  <div className="mt-4 h-[1.5px] w-8 bg-terracotta" aria-hidden="true" />
                  <p className="mt-5 text-[15px] leading-[1.85] text-ink-body">
                    研究發現，完整生成一份公文並不一定能提升所有承辦人的工作效率。對已有成熟作業方式的資深承辦人而言，重新生成整份文件反而可能增加核對及修改成本。因此，產品採取兩種互補的工作策略。
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <div className="divide-y divide-line border-y border-line">
                    {/* Strategy 01 */}
                    <div className="flex items-start gap-5 py-7 sm:gap-6">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-mist ring-1 ring-accent/25 sm:h-20 sm:w-20">
                        <img
                          src={personaNewcomerPortrait}
                          alt="新人承辦人代表情境照"
                          referrerPolicy="no-referrer"
                          className="h-full w-full scale-[1.08] object-cover object-center"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-base font-bold text-ink">
                            <span className="font-mono text-xs font-semibold text-accent">01｜</span>
                            Guided Creation 引導式起草
                          </p>
                          <span className="text-xs font-medium text-ink-muted">
                            新人及不熟悉業務承辦人
                          </span>
                        </div>
                        <p className="mt-3 text-[15px] font-medium leading-relaxed text-ink">
                          自然語言輸入{' '}
                          <span className="mx-1 text-ink/35" aria-hidden="true">→</span>{' '}
                          必要資訊追問{' '}
                          <span className="mx-1 text-ink/35" aria-hidden="true">→</span>{' '}
                          結構化公文生成{' '}
                          <span className="mx-1 text-ink/35" aria-hidden="true">→</span>{' '}
                          人工確認
                        </p>
                        <p className="mt-2.5 text-sm text-ink-body">
                          <span className="font-semibold text-accent">核心價值：</span>
                          降低行政知識與公文起草門檻。
                        </p>
                      </div>
                    </div>

                    {/* Strategy 02 */}
                    <div className="flex items-start gap-5 py-7 sm:gap-6">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-slate-mist ring-1 ring-indigo/25 sm:h-20 sm:w-20">
                        <img
                          src={personaVeteranPortrait}
                          alt="資深承辦人代表情境照"
                          referrerPolicy="no-referrer"
                          className="h-full w-full scale-[1.28] object-cover object-[50%_24%]"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-base font-bold text-ink">
                            <span className="font-mono text-xs font-semibold text-indigo">02｜</span>
                            Assisted Editing 輔助式編修
                          </p>
                          <span className="text-xs font-medium text-ink-muted">
                            熟悉業務及具備既有文件承辦人
                          </span>
                        </div>
                        <p className="mt-3 text-[15px] font-medium leading-relaxed text-ink">
                          上傳歷稿／公文系統搜尋{' '}
                          <span className="mx-1 text-ink/35" aria-hidden="true">→</span>{' '}
                          帶入前文、文號與附件{' '}
                          <span className="mx-1 text-ink/35" aria-hidden="true">→</span>{' '}
                          指定局部編修{' '}
                          <span className="mx-1 text-ink/35" aria-hidden="true">→</span>{' '}
                          人工確認
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-body">
                          <span className="font-semibold text-indigo">核心價值：</span>
                          結合歷稿上傳與公文系統文案搜尋，快速帶出同案前文、文號與附件並僅改動異動欄位，降低重複查找與重新核對成本。
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <WavyCue href="#multi-agent" label="Multi-Agent" />
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 03 & 04: SCROLL-LINKED COLOR MORPH STAGE (LIGHT -> FOREST -> NIGHT -> LIGHT) */}
        <MultiAgentBlueprint />
        <ValidationSection />

        {/* CHAPTER 05: POST-LAUNCH A/B EXPERIMENT & DUAL-TRACK ROUTING */}
        <ExperimentSection />

        {/* CHAPTER 06: ART-DIRECTED PRODUCT SHOWCASE */}
        <ProductShowcase onInspect={setLightboxItem} />

        {/* DARK EDITORIAL TICKER TRANSITION */}
        <EditorialTicker items={TICKER_ITEMS} dark />

        {/* CLOSING RECOGNITION & PRESS INDEX */}
        <RecognitionSection />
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
