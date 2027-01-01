import { ArrowUpRight } from 'lucide-react';
import { RECOGNITION_ANNOUNCEMENTS, RECOGNITION_PRESS } from '../data/caseStudyData';
import { CivicSealMark } from './EditorialChrome';
import { Reveal } from './Reveal';

export function RecognitionSection() {
  return (
    <section
      id="press"
      data-stage="dark"
      className="relative scroll-mt-16 overflow-hidden border-t border-white/10 bg-[#0a1d1c] py-20 text-white lg:py-24"
    >
      <CivicSealMark
        dark
        topText="PUBLIC RECORD"
        centerText="公開紀錄"
        bottomText="YL · 2026"
        className="absolute -top-6 right-4 h-36 w-36 rotate-12 opacity-18 sm:right-12 sm:h-44 sm:w-44"
      />
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-3 pr-16 sm:pr-32">
            <div className="flex flex-wrap items-baseline gap-3">
              <p className="font-editorial text-base italic text-terracotta">
                Recognition &amp; Press
              </p>
              <h2 className="text-xl font-bold tracking-tight text-white">
                官方公告與媒體報導
              </h2>
            </div>
            <p className="text-xs text-white/60">外部公開紀錄與專題報導索引（另開新分頁）</p>
          </div>

          {/* Official Announcements — Balanced 3-Column Strip */}
          <div className="mt-8">
            <p className="text-xs font-semibold tracking-wider text-white/60">
              官方公告
            </p>
            <div className="mt-3 grid divide-y divide-white/12 border-y border-white/12 md:grid-cols-3 md:divide-x md:divide-y-0">
              {RECOGNITION_ANNOUNCEMENTS.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 py-5 transition-colors md:px-6 md:first:pl-0 md:last:pr-0"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-accent-bright">
                      {item.source}
                    </p>
                    <p className="mt-1.5 text-sm font-bold leading-snug text-white transition-colors group-hover:text-accent-bright">
                      {item.title}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-white/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-bright"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Press Coverage — Symmetrical 2-Column Editorial Index (4 + 4) */}
          <div className="mt-9">
            <p className="text-xs font-semibold tracking-wider text-white/60">
              媒體報導
            </p>
            <div className="mt-3 grid border-t border-white/12 md:grid-cols-2 md:gap-x-12">
              {RECOGNITION_PRESS.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${item.source}｜${item.title}`}
                  className="group flex items-center justify-between gap-3 border-b border-white/12 py-3.5 transition-colors"
                >
                  <div className="flex min-w-0 items-baseline gap-3">
                    <span className="w-[4.5rem] shrink-0 text-sm font-semibold text-white transition-colors group-hover:text-accent-bright">
                      {item.source}
                    </span>
                    <span className="truncate text-[13px] text-white/75 transition-colors group-hover:text-white">
                      {item.title}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-white/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-bright"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
