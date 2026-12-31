import { useState } from 'react';
import { FileText, Maximize2 } from 'lucide-react';
import type { ScreenshotItem } from '../data/caseStudyData';

interface BrowserFrameProps {
  item: ScreenshotItem;
  onInspect: (item: ScreenshotItem) => void;
  titleLabel?: string;
  dark?: boolean;
  priority?: boolean;
  compact?: boolean;
  className?: string;
  showCaption?: boolean;
}

export function BrowserFrame({
  item,
  onInspect,
  titleLabel,
  dark = false,
  priority = false,
  compact = false,
  className = '',
  showCaption = true,
}: BrowserFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <button
        type="button"
        onClick={() => onInspect(item)}
        aria-label={`放大檢視：${item.label}`}
        className={`group relative flex w-full flex-col overflow-hidden rounded-2xl text-left transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta ${
          dark
            ? 'bg-ivory studio-shadow-dark ring-1 ring-white/15'
            : 'bg-ivory studio-shadow ring-1 ring-ink/8'
        }`}
      >
        {/* Minimal Window Chrome Bar */}
        <div
          className={`flex items-center justify-between gap-4 border-b px-4 ${
            compact ? 'h-8' : 'h-10'
          } border-line/70 bg-stone/80`}
          aria-hidden="true"
        >
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#d3d9d8]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#d3d9d8]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#d3d9d8]" />
          </div>
          <span className="truncate font-mono text-[11px] text-ink-muted">
            {titleLabel ?? item.label}
          </span>
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md text-ink-muted transition-colors group-hover:bg-accent/10 group-hover:text-accent">
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </div>

        {/* Clean High-Resolution Screenshot Surface */}
        <div className="relative w-full bg-ivory p-2 sm:p-4">
          {!failed ? (
            <img
              src={item.src}
              alt={item.alt}
              referrerPolicy="no-referrer"
              loading={priority ? 'eager' : 'lazy'}
              onError={() => setFailed(true)}
              className="mx-auto block max-h-[540px] w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.012]"
            />
          ) : (
            <div className="flex min-h-[240px] w-full flex-col items-center justify-center gap-3 rounded-lg bg-stone p-8 text-center">
              <FileText className="h-8 w-8 text-accent" aria-hidden="true" />
              <p className="text-sm font-semibold text-ink">{item.label}</p>
              <p className="max-w-xs text-xs text-ink-muted">{item.caption}</p>
            </div>
          )}

          {/* Subtle Hover Zoom Affordance */}
          <span
            className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-md bg-ink/88 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
            aria-hidden="true"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            檢視原圖
          </span>
        </div>
      </button>

      {showCaption && (
        <figcaption
          className={`mt-4 flex flex-wrap items-baseline justify-between gap-2 text-xs leading-relaxed ${
            dark ? 'text-white/70' : 'text-ink-muted'
          }`}
        >
          <span>{item.caption}</span>
          <span className="font-mono text-[11px] opacity-75">點擊畫面放大</span>
        </figcaption>
      )}
    </figure>
  );
}
