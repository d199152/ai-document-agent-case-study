import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import civicDocumentHeroImg from '../assets/images/civic_document_hero_1798632863640.jpg';
import { PDF_DOWNLOAD_URL } from '../data/caseStudyData';
import { CountUpNumber } from './CountUpNumber';
import { CivicSealMark, WavyCue } from './EditorialChrome';

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

export function HeroPoster() {
  const sectionRef = useRef<HTMLElement>(null);
  const editorialAnchorRef = useRef<HTMLDivElement>(null);
  const editorialTravelRef = useRef<HTMLDivElement>(null);
  const h1ScaleRef = useRef<HTMLDivElement>(null);
  const subTuckRef = useRef<HTMLDivElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const creditsRef = useRef<HTMLDivElement>(null);
  const highlightsRef = useRef<HTMLDivElement>(null);

  const [archFailed, setArchFailed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [highlightsVisible, setHighlightsVisible] = useState(false);

  useEffect(() => {
    const el = highlightsRef.current;
    if (!el) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setHighlightsVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 1.05) {
      setHighlightsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setHighlightsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.05, rootMargin: '80px 0px 40px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const rafIntro = requestAnimationFrame(() => setMounted(true));
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setReducedMotion(true);
      return () => cancelAnimationFrame(rafIntro);
    }

    let rafId = 0;
    let maxTravel = 660;

    const measure = () => {
      const sectionEl = sectionRef.current;
      const anchorEl = editorialAnchorRef.current;
      const creditsEl = creditsRef.current;
      if (!sectionEl || !anchorEl || !creditsEl) return;

      const sectionRect = sectionEl.getBoundingClientRect();
      const anchorRect = anchorEl.getBoundingClientRect();
      const creditsRect = creditsEl.getBoundingClientRect();

      const anchorBottom = anchorRect.bottom - sectionRect.top;
      const creditsTop = creditsRect.top - sectionRect.top;
      const breathingGap = window.innerWidth >= 1024 ? 64 : 44;

      // Exact distance for the editorial text block (without buttons) to descend into Fold 2 above Credits
      maxTravel = Math.max(0, Math.round(creditsTop - anchorBottom - breathingGap));
    };

    const applyScroll = () => {
      const sy = Math.max(0, window.scrollY);
      const travel = Math.min(maxTravel, sy);
      const progress = maxTravel > 0 ? clamp01(sy / maxTravel) : 0;

      // Cross-fold KV choreography:
      // 1) Eyebrow + English H1 + Chinese heading + body paragraph travel down together into Fold 2
      // 2) CTA buttons stay behind in Fold 1 and softly clear within 0->65px so descending text never collides
      // 3) As the text block settles in Fold 2, English H1 gently scales (1.0 -> 0.84) and sub-copy tucks -16px
      const ctaFade = clamp01(sy / 65);
      const ctaOpacity = 1 - ctaFade;
      const ctaDriftY = ctaFade * 46;

      const scaleT = clamp01((progress - 0.54) / 0.46);
      const h1Scale = 1 - 0.16 * scaleT;
      const subTuckY = -16 * scaleT;

      if (editorialTravelRef.current) {
        editorialTravelRef.current.style.transform = `translate3d(0, ${travel.toFixed(1)}px, 0)`;
      }
      if (h1ScaleRef.current) {
        h1ScaleRef.current.style.transform = `scale3d(${h1Scale.toFixed(4)}, ${h1Scale.toFixed(4)}, 1)`;
      }
      if (subTuckRef.current) {
        subTuckRef.current.style.transform = `translate3d(0, ${subTuckY.toFixed(1)}px, 0)`;
      }
      if (ctaWrapRef.current) {
        ctaWrapRef.current.style.opacity = ctaOpacity.toFixed(3);
        ctaWrapRef.current.style.transform = `translate3d(0, ${ctaDriftY.toFixed(1)}px, 0)`;
        ctaWrapRef.current.style.pointerEvents = ctaFade >= 0.9 ? 'none' : 'auto';
      }

      // Subtle depth zoom on the sunlit travertine photograph behind the descending lockup
      const imgT = clamp01(sy / 780);
      const imgScale = 1 + 0.09 * imgT;
      const imgY = Math.min(96, sy * 0.14);
      if (imgRef.current) {
        imgRef.current.style.transform = `translate3d(0, ${imgY.toFixed(1)}px, 0) scale(${imgScale.toFixed(4)})`;
      }
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        measure();
        applyScroll();
      });
    };

    const ro = new ResizeObserver(() => scheduleUpdate());
    if (sectionRef.current) ro.observe(sectionRef.current);
    if (editorialAnchorRef.current) ro.observe(editorialAnchorRef.current);

    window.addEventListener('scroll', applyScroll, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    document.fonts?.ready?.then(() => scheduleUpdate());

    measure();
    applyScroll();

    return () => {
      cancelAnimationFrame(rafIntro);
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('scroll', applyScroll);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <section ref={sectionRef} id="overview" className="relative scroll-mt-16">
      {/* Fold 1: Full-Bleed Daylight Document Desk Cover (outer wrapper unclipped so editorial block crosses into Fold 2) */}
      <div className="relative flex min-h-[620px] w-full flex-col justify-start sm:min-h-[720px] lg:min-h-[840px] xl:min-h-[880px]">
        {/* Clipped background photograph + mist layer */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#eef2f4]">
          {!archFailed ? (
            <img
              ref={imgRef}
              src={civicDocumentHeroImg}
              alt="晨光下的石灰華長桌與整齊疊放的公文紙張、描圖紙層次、布面卷宗及黃銅鋼筆，象徵清晰有秩序的政務公文工作流程"
              referrerPolicy="no-referrer"
              loading="eager"
              onError={() => setArchFailed(true)}
              className="h-full w-full object-cover object-bottom select-none will-change-transform"
            />
          ) : (
            <div
              className="flex h-full w-full flex-col items-center justify-end gap-2 bg-gradient-to-br from-[#f7f7f3] via-[#eef2f5] to-[#c9dce8] pb-24 text-center"
              aria-hidden="true"
            >
              <FileText className="h-8 w-8 text-bronze" />
              <p className="text-sm font-semibold text-ink">AI 公文代理人 — 雲林縣政府導入場域</p>
            </div>
          )}

          {/* Delicate sky veil for crisp typographic legibility */}
          <div
            className="absolute inset-x-0 top-0 h-[55%] bg-gradient-to-b from-white/30 via-white/10 to-transparent"
            aria-hidden="true"
          />

          {/* Seamless bottom mist melting directly into warm alabaster monograph paper */}
          <div
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-paper via-paper/75 to-transparent sm:h-40"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-20 mx-auto w-full max-w-[1040px] px-6 pt-10 pb-14 text-center sm:px-10 sm:pt-14 lg:pt-20 xl:pt-24">
          {/* Non-transformed layout anchor for the descending editorial text lockup (excludes CTA buttons) */}
          <div ref={editorialAnchorRef}>
            <div ref={editorialTravelRef} className="will-change-transform">
              <p
                className={`text-[11px] font-semibold tracking-[0.22em] text-ink/70 uppercase transition-all duration-700 ease-out ${
                  mounted ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                }`}
              >
                Foxconn CityGPT · Yunlin County Government
              </p>

              <div ref={h1ScaleRef} className="origin-center will-change-transform">
                <h1
                  className={`font-editorial mt-3.5 text-[clamp(2.45rem,5.4vw,4.65rem)] leading-[1.06] font-semibold tracking-tight text-bronze transition-all duration-1000 ease-out ${
                    mounted ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
                  }`}
                >
                  From Prompt To Governance
                </h1>
              </div>

              <div ref={subTuckRef} className="will-change-transform">
                <p
                  className={`mt-3 text-[clamp(1.35rem,2.4vw,2rem)] font-bold tracking-tight text-ink transition-all duration-900 delay-150 ease-out ${
                    mounted ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}
                >
                  重新設計政府的公文工作流程
                </p>

                <p
                  className={`mx-auto mt-3.5 max-w-xl text-[15px] leading-[1.82] text-ink-body transition-all duration-700 delay-150 ease-out ${
                    mounted ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                  }`}
                >
                  從新人不知如何下筆，到資深承辦人追求更高的作業效率。透過使用者研究與多代理人設計，將 AI 模型能力轉化為實際落地的政府公文協作產品。
                </p>
              </div>
            </div>
          </div>

          {/* CTA buttons remain in Fold 1 */}
          <div ref={ctaWrapRef} className="mt-7 will-change-[transform,opacity]">
            <div
              className={`flex flex-wrap items-center justify-center gap-5 transition-all duration-900 delay-300 ease-out ${
                mounted ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              <a
                href="#story"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-terracotta px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-deep"
              >
                閱讀案例
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PDF_DOWNLOAD_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-ink underline decoration-ink/35 underline-offset-4 transition-colors hover:text-terracotta hover:decoration-terracotta"
              >
                原始 PDF
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Fold 2: Landing Space for Descending Editorial Text Block + Credits & Impact Metrics */}
      <div
        className={`relative z-10 bg-transparent pb-14 ${
          reducedMotion ? 'pt-20 sm:pt-28' : 'pt-[470px] sm:pt-[530px] lg:pt-[590px] xl:pt-[630px]'
        }`}
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          {/* Editorial Project Credits Bar */}
          <div ref={creditsRef} className="grid gap-6 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-ink-muted">CLIENT / FIELD</p>
              <p className="mt-1 text-sm font-semibold text-ink">雲林縣政府</p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-ink-muted">ROLE</p>
              <p className="mt-1 text-sm font-semibold text-ink">
                Product Management × UX × AI Agent Design
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-ink-muted">DELIVERABLES</p>
              <p className="mt-1 text-sm font-semibold text-ink">研究定義 · 三代理人設計 · 實測與 A/B 實驗</p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-ink-muted">TIMELINE</p>
              <p className="mt-1 font-mono text-sm font-semibold text-ink tabular-nums">
                2026.06 – 2026.11
              </p>
            </div>
          </div>

          {/* Open Editorial Annual-Report KPI Ledger (去卡片化開放式欄位) */}
          <div ref={highlightsRef} className="mt-14 sm:mt-16">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="h-[1.5px] w-6 bg-terracotta" aria-hidden="true" />
                <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-terracotta uppercase">
                  Key Outcomes · 2026
                </p>
              </div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                DOC. NO. 2026-YL-01
              </p>
            </div>

            <div className="grid border-y border-line sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
              {/* Ledger Col 01: Market Traction */}
              <div
                style={{
                  opacity: highlightsVisible ? 1 : 0,
                  transform: highlightsVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
                  transition:
                    'opacity 460ms cubic-bezier(0.16, 1, 0.3, 1) 0ms, transform 480ms cubic-bezier(0.16, 1, 0.3, 1) 0ms',
                }}
                className="group relative flex flex-col border-b border-line py-7 transition-colors duration-300 hover:bg-ivory/45 sm:border-r sm:pr-7 lg:border-r-0 lg:border-b-0 lg:py-9 lg:pr-7 xl:pr-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-ink transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-terracotta">
                    01 / 市場拓展
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.1em] text-ink-muted uppercase">
                    Traction
                  </span>
                </div>
                <div className="mt-5 flex min-h-[3.6rem] flex-wrap items-baseline gap-x-1.5 gap-y-1">
                  <span className="font-editorial text-[3.1rem] leading-[0.95] font-semibold tracking-tight text-ink tabular-nums xl:text-[3.4rem]">
                    <CountUpNumber target={4} durationMs={680} active={highlightsVisible} />
                    +
                    <CountUpNumber target={3} durationMs={720} delayMs={60} active={highlightsVisible} />
                  </span>
                  <span className="text-[13px] font-semibold text-ink-body">
                    縣市與中央機關
                  </span>
                </div>
                <p className="mt-3 text-sm font-bold text-ink">主動洽詢導入</p>
                <p className="mt-3 text-[13px] leading-[1.72] text-ink-muted">
                  產品上線兩週內，獲得 4 個縣市政府及 3 個中央機關主動洽詢導入，展現跨機關推廣潛力。
                </p>
              </div>

              {/* Ledger Col 02: Efficiency Gain */}
              <div
                style={{
                  opacity: highlightsVisible ? 1 : 0,
                  transform: highlightsVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
                  transition:
                    'opacity 460ms cubic-bezier(0.16, 1, 0.3, 1) 60ms, transform 480ms cubic-bezier(0.16, 1, 0.3, 1) 60ms',
                }}
                className="group relative flex flex-col border-b border-line py-7 transition-colors duration-300 hover:bg-ivory/45 sm:pl-7 lg:border-b-0 lg:px-7 lg:py-9 xl:px-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-accent">
                    02 / 作業效率
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.1em] text-ink-muted uppercase">
                    Efficiency
                  </span>
                </div>
                <div className="mt-5 flex min-h-[3.6rem] items-baseline gap-1.5">
                  <span className="font-editorial text-[3.1rem] leading-[0.95] font-semibold tracking-tight text-ink tabular-nums xl:text-[3.4rem]">
                    <CountUpNumber target={10} suffix="×" durationMs={740} delayMs={60} active={highlightsVisible} />
                  </span>
                  <span className="text-[13px] font-semibold text-ink-body">
                    撰擬效率
                  </span>
                </div>
                <p className="mt-3 text-sm font-bold text-ink">20 分鐘 ➔ 2 分鐘</p>
                <div className="mt-3 space-y-1.5">
                  <p className="text-[13px] leading-[1.72] text-ink-muted">
                    公文起草時間由平均 20 分鐘縮短至 2 分鐘。
                  </p>
                  <p className="text-xs leading-relaxed text-ink-muted/90">
                    註：依專案教育訓練實作情境估算，實際耗時視案件複雜度而異。
                  </p>
                </div>
              </div>

              {/* Ledger Col 03: Commercialization */}
              <div
                style={{
                  opacity: highlightsVisible ? 1 : 0,
                  transform: highlightsVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
                  transition:
                    'opacity 460ms cubic-bezier(0.16, 1, 0.3, 1) 120ms, transform 480ms cubic-bezier(0.16, 1, 0.3, 1) 120ms',
                }}
                className="group relative flex flex-col border-b border-line py-7 transition-colors duration-300 hover:bg-ivory/45 sm:border-r sm:border-b-0 sm:pr-7 lg:border-r-0 lg:px-7 lg:py-9 xl:px-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-ink transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-ink">
                    03 / 產品商業化
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.1em] text-ink-muted uppercase">
                    Market
                  </span>
                </div>
                <div className="mt-5 flex min-h-[3.6rem] items-baseline gap-1.5">
                  <span className="font-serif text-[2.15rem] leading-[1.08] font-bold tracking-tight text-ink xl:text-[2.35rem]">
                    銷售階段
                  </span>
                </div>
                <p className="mt-3 text-sm font-bold text-ink">正式進入政府市場銷售階段</p>
                <p className="mt-3 text-[13px] leading-[1.72] text-ink-muted">
                  由雲林縣政府實際場域導入，逐步推動其他地方政府與中央機關的產品拓展。
                </p>
              </div>

              {/* Ledger Col 04: Government Award with Civic Seal Motif */}
              <div
                style={{
                  opacity: highlightsVisible ? 1 : 0,
                  transform: highlightsVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
                  transition:
                    'opacity 460ms cubic-bezier(0.16, 1, 0.3, 1) 180ms, transform 480ms cubic-bezier(0.16, 1, 0.3, 1) 180ms',
                }}
                className="group relative flex flex-col overflow-hidden py-7 transition-colors duration-300 hover:bg-blush/55 sm:pl-7 lg:py-9 lg:pl-7 xl:pl-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-[2px] w-full bg-terracotta"
                />
                {/* Archival Government Award Seal Stamp */}
                <CivicSealMark
                  topText="GOV AWARD"
                  centerText="第 9 屆"
                  bottomText="數位加值"
                  className="absolute -right-2 bottom-2 h-24 w-24 -rotate-12 opacity-22 transition-all duration-500 group-hover:-rotate-6 group-hover:opacity-38"
                />
                <div className="relative z-10 flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-terracotta">
                    04 / 外部肯定
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.1em] text-terracotta/80 uppercase">
                    Award
                  </span>
                </div>
                <div className="relative z-10 mt-5 flex min-h-[3.6rem] items-baseline gap-1.5">
                  <span className="font-serif text-[2.15rem] leading-[1.08] font-bold tracking-tight text-terracotta xl:text-[2.35rem]">
                    數位加值
                  </span>
                  <span className="text-sm font-semibold text-ink">
                    獎項
                  </span>
                </div>
                <p className="relative z-10 mt-3 text-sm font-bold text-ink">第 9 屆政府服務獎</p>
                <p className="relative z-10 mt-3 text-[13px] leading-[1.72] text-ink-muted">
                  AI 公文為雲林縣政府獲獎智慧治理專案的成果之一，鴻海為該屆唯一獲頒併予獎勵單位的民間企業。
                </p>
              </div>
            </div>

            {/* Quiet jump link to full Recognition & Press index at page end */}
            <div className="mt-6 flex justify-end">
              <a
                href="#press"
                className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-muted transition-colors hover:text-terracotta"
              >
                <span>官方公告與 8 則媒體報導</span>
                <ArrowDown
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="mt-14">
            <WavyCue href="#story" label="Scroll Down" />
          </div>
        </div>
      </div>
    </section>
  );
}
