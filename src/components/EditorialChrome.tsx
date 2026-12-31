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
      <div className="flex items-end justify-between gap-6">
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

/** Right-edge minimalist chapter index rail adapting smoothly between light and dark chapters */
export function SideChapterRail({
  activeId,
  onDark = false,
}: {
  activeId: string;
  onDark?: boolean;
}) {
  return (
    <aside
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      aria-label="章節閱讀進度"
    >
      <div
        className={`flex flex-col items-end gap-2.5 rounded-full border px-2.5 py-4 backdrop-blur-md transition-colors duration-500 ${
          onDark
            ? 'border-white/15 bg-night/70'
            : 'border-line/80 bg-paper/80'
        }`}
      >
        {CHAPTER_DIRECTORY.map((ch) => {
          const isActive = activeId === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              title={`${ch.num} ${ch.title}`}
              aria-label={`跳轉至 ${ch.num} ${ch.title}`}
              className={`group flex items-center gap-2 transition-colors duration-300 ${
                isActive
                  ? onDark
                    ? 'text-accent-bright'
                    : 'text-terracotta'
                  : onDark
                    ? 'text-white/50 hover:text-white'
                    : 'text-ink-muted/65 hover:text-ink'
              }`}
            >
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
                      ? 'w-4 bg-accent-bright'
                      : 'w-4 bg-terracotta'
                    : onDark
                      ? 'w-2 bg-white/30 group-hover:w-3 group-hover:bg-white'
                      : 'w-2 bg-line-strong group-hover:w-3 group-hover:bg-ink'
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
