import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import civicDocumentHeroImg from '../assets/images/civic_document_hero_1798632863640.jpg';
import { PDF_DOWNLOAD_URL } from '../data/caseStudyData';
import { CountUpNumber } from './CountUpNumber';
import { WavyCue } from './EditorialChrome';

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

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHighlightsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 },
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
                  className={`mx-auto mt-3.5 max-w-xl text-[15px] leading-[1.82] text-ink-body transition-all duration-900 delay-200 ease-out ${
                    mounted ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}
                >
                  從新人不知如何下筆，到資深承辦人追求更有效率的作業方式，打造能夠理解需求、撰寫與檢核的 AI 公文代理人。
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
              <p className="mt-1 text-sm font-semibold text-ink">Product Management × UI/UX</p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-ink-muted">DELIVERABLES</p>
              <p className="mt-1 text-sm font-semibold text-ink">研究驗證 · 多代理人架構 · A/B 實驗</p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-ink-muted">TIMELINE</p>
              <p className="mt-1 font-mono text-sm font-semibold text-ink tabular-nums">
                2026.06 – 2026.11
              </p>
            </div>
          </div>

          {/* High-Impact Achievement Highlights (達成效益核心成果) */}
          <div ref={highlightsRef} className="mt-14 sm:mt-16">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {/* Card 01: Market Traction */}
              <div
                style={{
                  opacity: highlightsVisible ? 1 : 0,
                  transform: highlightsVisible
                    ? 'translate3d(0, 0, 0) scale(1)'
                    : 'translate3d(0, 32px, 0) scale(0.97)',
                  transition:
                    'opacity 720ms cubic-bezier(0.16, 1, 0.3, 1) 0ms, transform 760ms cubic-bezier(0.16, 1, 0.3, 1) 0ms',
                }}
              >
                <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-line bg-paper-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/60 hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold tracking-widest text-terracotta">
                        01 / TRACTION
                      </span>
                      <span className="rounded-full bg-terracotta/10 px-2 py-0.5 text-[10px] font-medium text-terracotta">
                        上線二週
                      </span>
                    </div>
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="font-mono text-4xl font-semibold tracking-tight text-ink tabular-nums sm:text-[2.6rem]">
                        <CountUpNumber target={4} durationMs={850} />
                        +
                        <CountUpNumber target={3} durationMs={900} delayMs={90} />
                      </span>
                      <span className="text-sm font-semibold text-ink-body">
                        縣市部會
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-ink">主動洽詢導入</p>
                  </div>
                  <p className="mt-5 text-xs leading-relaxed text-ink-muted">
                    產品上線兩週內，即獲多達 4 個縣市政府與 3 個中央機關主動洽談推廣。
                  </p>
                </div>
              </div>

              {/* Card 02: Efficiency Gain */}
              <div
                style={{
                  opacity: highlightsVisible ? 1 : 0,
                  transform: highlightsVisible
                    ? 'translate3d(0, 0, 0) scale(1)'
                    : 'translate3d(0, 32px, 0) scale(0.97)',
                  transition:
                    'opacity 720ms cubic-bezier(0.16, 1, 0.3, 1) 110ms, transform 760ms cubic-bezier(0.16, 1, 0.3, 1) 110ms',
                }}
              >
                <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-line bg-paper-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/60 hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold tracking-widest text-terracotta">
                        02 / EFFICIENCY
                      </span>
                      <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-medium text-accent">
                        大幅提速
                      </span>
                    </div>
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="font-mono text-4xl font-semibold tracking-tight text-ink tabular-nums sm:text-[2.6rem]">
                        <CountUpNumber target={10} suffix="×" durationMs={950} delayMs={110} />
                      </span>
                      <span className="text-sm font-semibold text-ink-body">
                        撰擬效率
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-ink">20 分鐘 ➔ 2 分鐘</p>
                  </div>
                  <p className="mt-5 text-xs leading-relaxed text-ink-muted">
                    單份公文起草時間由平均 20 分鐘大幅縮短至 2 分鐘，省去格式與構思負擔。
                  </p>
                </div>
              </div>

              {/* Card 03: Media Exposure */}
              <div
                style={{
                  opacity: highlightsVisible ? 1 : 0,
                  transform: highlightsVisible
                    ? 'translate3d(0, 0, 0) scale(1)'
                    : 'translate3d(0, 32px, 0) scale(0.97)',
                  transition:
                    'opacity 720ms cubic-bezier(0.16, 1, 0.3, 1) 220ms, transform 760ms cubic-bezier(0.16, 1, 0.3, 1) 220ms',
                }}
              >
                <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-line bg-paper-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/60 hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold tracking-widest text-terracotta">
                        03 / EXPOSURE
                      </span>
                      <span className="rounded-full bg-ink/10 px-2 py-0.5 text-[10px] font-medium text-ink">
                        媒體關注
                      </span>
                    </div>
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="font-mono text-4xl font-semibold tracking-tight text-ink tabular-nums sm:text-[2.6rem]">
                        <CountUpNumber target={8} suffix="+" durationMs={950} delayMs={220} />
                      </span>
                      <span className="text-sm font-semibold text-ink-body">
                        主流媒體
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-ink">專題報導與官網公告</p>
                  </div>
                  <p className="mt-5 text-xs leading-relaxed text-ink-muted">
                    吸引各大新聞媒體專文聚焦報導，鴻海集團官方網站亦同步發布專題公告。
                  </p>
                </div>
              </div>

              {/* Card 04: Government Award */}
              <div
                style={{
                  opacity: highlightsVisible ? 1 : 0,
                  transform: highlightsVisible
                    ? 'translate3d(0, 0, 0) scale(1)'
                    : 'translate3d(0, 32px, 0) scale(0.97)',
                  transition:
                    'opacity 720ms cubic-bezier(0.16, 1, 0.3, 1) 330ms, transform 760ms cubic-bezier(0.16, 1, 0.3, 1) 330ms',
                }}
              >
                <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-terracotta/35 bg-paper-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-terracotta hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold tracking-widest text-terracotta">
                        04 / HONORS
                      </span>
                      <span className="rounded-full bg-terracotta px-2 py-0.5 text-[10px] font-medium text-white">
                        唯一入選
                      </span>
                    </div>
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="font-mono text-3xl font-semibold tracking-tight text-terracotta sm:text-[2rem]">
                        數位加值
                      </span>
                      <span className="text-sm font-semibold text-ink">
                        獎項
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-ink">第 9 屆政府服務獎</p>
                  </div>
                  <p className="mt-5 text-xs leading-relaxed text-ink-muted">
                    以 AI 公文核心成果榮獲公部門最高榮譽「數位加值」獎，鴻海為該獎唯一入選廠商。
                  </p>
                </div>
              </div>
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
