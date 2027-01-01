import { useEffect, useRef, useState } from 'react';
import { CHAPTER_DIRECTORY } from './ChapterDrawer';

/** Editorial chapter opener rule with scroll-triggered hairline sweep & italic label glide */
export function ChapterHeaderRule({
  num,
  label,
  italicEn,
  dark = false,
}: {
  num: string;
  label: string;
  italicEn: string;
  dark?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setInView(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative pb-4">
      {/* Editorial watermark numeral behind the chapter header rule */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 -bottom-5 select-none font-editorial text-[clamp(5.2rem,10.5vw,9rem)] leading-none italic tabular-nums transition-all duration-700 ease-out sm:-bottom-7 ${
          dark ? 'text-white/[0.085]' : 'text-ink/[0.08]'
        } ${inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
      >
        {num}
      </span>

      <div className="relative z-10 flex items-end justify-between gap-6">
        <div className="flex items-center gap-3">
          <span
            className={`font-mono text-xs font-semibold tabular-nums ${
              dark ? 'text-accent-bright' : 'text-terracotta'
            }`}
          >
            {num}
          </span>
          <span
            className={`h-px w-6 ${dark ? 'bg-accent-bright/70' : 'bg-terracotta/70'}`}
            aria-hidden="true"
          />
          <span
            className={`text-xs font-semibold tracking-wide ${
              dark ? 'text-white/85' : 'text-ink-body'
            }`}
          >
            {label}
          </span>
        </div>

        <span
          className={`hidden text-base italic sm:inline caption-glide ${
            inView ? 'caption-glide-visible' : ''
          } ${dark ? 'text-white/55' : 'text-ink-muted'}`}
          style={{ fontFamily: 'var(--font-display-serif)' }}
        >
          {italicEn}
        </span>
      </div>

      {/* Animated hairline drawing across from left to right */}
      <div
        className={`absolute right-0 bottom-0 left-0 h-px rule-sweep ${
          inView ? 'rule-sweep-visible' : ''
        } ${dark ? 'bg-white/20' : 'bg-line-strong'}`}
        aria-hidden="true"
      />
    </div>
  );
}

/** Graceful wavy scroll cue separating major editorial spreads */
export function WavyCue({
  href,
  label = 'Scroll',
  dark = false,
}: {
  href: string;
  label?: string;
  dark?: boolean;
}) {
  return (
    <a
      href={href}
      className={`group mx-auto flex w-fit flex-col items-center gap-1.5 py-2 transition-opacity hover:opacity-75 ${
        dark ? 'text-white/60' : 'text-ink-muted'
      }`}
      aria-label={`捲動至下一章節：${label}`}
    >
      <span className="font-mono text-[10px] tracking-[0.2em] uppercase">{label}</span>
      <svg
        width="64"
        height="8"
        viewBox="0 0 64 8"
        fill="none"
        className={`transition-transform duration-300 group-hover:translate-y-0.5 ${
          dark ? 'text-accent-bright' : 'text-terracotta'
        }`}
        aria-hidden="true"
      >
        <path
          d="M1 4C4 1 7 1 10 4C13 7 16 7 19 4C22 1 25 1 28 4C31 7 34 7 37 4C40 1 43 1 46 4C49 7 52 7 55 4C58 1 61 1 63 4"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </a>
  );
}

const RAIL_LABELS: Record<string, string> = {
  overview: '概覽成效',
  research: '探索研究',
  audience: '雙軌策略',
  'multi-agent': '多代理人',
  validation: '實測驗證',
  experiment: 'A/B 實驗',
  design: '產品設計',
};

/** Architectural civic review seal motif inspired by official archival documents */
export function CivicSealMark({
  topText = 'GOV SERVICE',
  centerText = '第 9 屆',
  bottomText = '數位加值',
  dark = false,
  className = '',
}: {
  topText?: string;
  centerText?: string;
  bottomText?: string;
  dark?: boolean;
  className?: string;
}) {
  const strokeColor = dark ? 'rgba(217, 107, 77, 0.72)' : 'rgba(190, 84, 55, 0.62)';
  const textColor = dark ? 'rgba(244, 165, 141, 0.88)' : 'rgba(190, 84, 55, 0.82)';

  return (
    <svg
      viewBox="0 0 112 112"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="56" cy="56" r="52" stroke={strokeColor} strokeWidth="1.25" />
      <circle cx="56" cy="56" r="46" stroke={strokeColor} strokeWidth="0.75" strokeDasharray="2 3" />
      <line x1="20" y1="40" x2="92" y2="40" stroke={strokeColor} strokeWidth="0.75" />
      <line x1="20" y1="72" x2="92" y2="72" stroke={strokeColor} strokeWidth="0.75" />
      <circle cx="17" cy="56" r="1.4" fill={strokeColor} />
      <circle cx="95" cy="56" r="1.4" fill={strokeColor} />
      <text
        x="56"
        y="31"
        textAnchor="middle"
        fill={textColor}
        fontSize="8"
        fontWeight="600"
        letterSpacing="1.6"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        {topText}
      </text>
      <text
        x="56"
        y="61"
        textAnchor="middle"
        fill={textColor}
        fontSize="16"
        fontWeight="700"
        letterSpacing="1.5"
        style={{ fontFamily: 'var(--font-serif)' }}
      >
        {centerText}
      </text>
      <text
        x="56"
        y="86"
        textAnchor="middle"
        fill={textColor}
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="2.2"
        style={{ fontFamily: 'var(--font-serif)' }}
      >
        {bottomText}
      </text>
    </svg>
  );
}

/** Razor-thin editorial ticker band bridging major chapters with verified project facts */
export function EditorialTicker({
  items,
  dark = false,
}: {
  items: string[];
  dark?: boolean;
}) {
  const renderPass = (keyPrefix: string) => (
    <div className="flex shrink-0 items-center" aria-hidden={keyPrefix === 'dup'}>
      {items.map((item, idx) => (
        <span
          key={`${keyPrefix}-${idx}`}
          className="flex shrink-0 items-center whitespace-nowrap pr-8"
        >
          <span
            className={`mr-8 inline-block h-1.5 w-1.5 rotate-45 ${
              dark ? 'bg-terracotta/85' : 'bg-terracotta'
            }`}
            aria-hidden="true"
          />
          <span
            className={`font-mono text-[11px] font-medium tracking-[0.14em] ${
              dark ? 'text-white/70' : 'text-ink-body'
            }`}
          >
            {item}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`editorial-marquee overflow-hidden border-y py-3.5 ${
        dark
          ? 'border-white/12 bg-[#0b1f1e]'
          : 'border-line/90 bg-stone/70'
      }`}
    >
      <div className="editorial-marquee-track">
        {renderPass('main')}
        {renderPass('dup')}
      </div>
    </div>
  );
}

/** Right-edge minimalist chapter index rail with expanding Chinese chapter titles */
export function SideChapterRail({
  activeId,
  onDark = false,
}: {
  activeId: string;
  onDark?: boolean;
}) {
  return (
    <aside
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end xl:flex"
      aria-label="章節閱讀進度"
    >
      <div
        className={`flex flex-col items-end gap-2 rounded-2xl border px-3 py-3.5 backdrop-blur-md transition-colors duration-500 ${
          onDark
            ? 'border-white/15 bg-night/72 shadow-xl shadow-black/25'
            : 'border-line/90 bg-paper/85 shadow-lg shadow-ink/5'
        }`}
      >
        {CHAPTER_DIRECTORY.map((ch) => {
          const isActive = activeId === ch.id;
          const shortTitle = RAIL_LABELS[ch.id] ?? ch.title;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              title={`${ch.num} ${ch.title}`}
              aria-label={`跳轉至 ${ch.num} ${ch.title}`}
              className={`group flex items-center gap-2 py-0.5 transition-colors duration-300 ${
                isActive
                  ? onDark
                    ? 'text-accent-bright'
                    : 'text-terracotta'
                  : onDark
                    ? 'text-white/50 hover:text-white'
                    : 'text-ink-muted/70 hover:text-ink'
              }`}
            >
              <span
                className={`whitespace-nowrap text-[11px] font-medium tracking-wide transition-all duration-300 ${
                  isActive
                    ? 'max-w-[5.5rem] translate-x-0 opacity-100'
                    : 'max-w-0 translate-x-1 overflow-hidden opacity-0 group-hover:max-w-[5.5rem] group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {shortTitle}
              </span>
              <span
                className={`font-mono text-[10px] leading-none tabular-nums transition-opacity ${
                  isActive ? 'font-semibold opacity-100' : 'opacity-65 group-hover:opacity-100'
                }`}
              >
                {ch.num}
              </span>
              <span
                className={`h-[1.5px] transition-all duration-300 ${
                  isActive
                    ? onDark
                      ? 'w-5 bg-accent-bright'
                      : 'w-5 bg-terracotta'
                    : onDark
                      ? 'w-2 bg-white/30 group-hover:w-3.5 group-hover:bg-white'
                      : 'w-2 bg-line-strong group-hover:w-3.5 group-hover:bg-ink'
                }`}
                aria-hidden="true"
              />
            </a>
          );
        })}
      </div>
    </aside>
  );
}

