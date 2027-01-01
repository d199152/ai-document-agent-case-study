import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { SCREENSHOT_ORDER, type ScreenshotItem } from '../data/caseStudyData';

interface LightboxModalProps {
  item: ScreenshotItem | null;
  onClose: () => void;
  onSelect: (item: ScreenshotItem) => void;
}

export function LightboxModal({ item, onClose, onSelect }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;

    const currentIndex = SCREENSHOT_ORDER.findIndex((s) => s.id === item.id);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && currentIndex !== -1) {
        onSelect(SCREENSHOT_ORDER[(currentIndex + 1) % SCREENSHOT_ORDER.length]);
      } else if (e.key === 'ArrowLeft' && currentIndex !== -1) {
        onSelect(
          SCREENSHOT_ORDER[(currentIndex - 1 + SCREENSHOT_ORDER.length) % SCREENSHOT_ORDER.length],
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, onSelect]);

  if (!item) return null;

  const currentIndex = SCREENSHOT_ORDER.findIndex((s) => s.id === item.id);
  const handlePrev = () => {
    onSelect(SCREENSHOT_ORDER[(currentIndex - 1 + SCREENSHOT_ORDER.length) % SCREENSHOT_ORDER.length]);
  };
  const handleNext = () => {
    onSelect(SCREENSHOT_ORDER[(currentIndex + 1) % SCREENSHOT_ORDER.length]);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#0c1415]/96 text-white backdrop-blur-sm lg:flex-row"
      role="dialog"
      aria-modal="true"
      aria-label={item.label}
      onClick={onClose}
    >
      {/* Main Inspection Stage */}
      <div
        className="relative flex flex-1 flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Archival Toolbar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/12 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-terracotta uppercase">
              FIG. {String(currentIndex + 1).padStart(2, '0')} / {String(SCREENSHOT_ORDER.length).padStart(2, '0')}
            </span>
            <span className="hidden h-3 w-px bg-white/20 sm:inline-block" aria-hidden="true" />
            <span className="hidden truncate text-xs text-white/65 sm:inline">
              {item.label}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-terracotta hover:bg-terracotta/15 hover:text-white focus-visible:outline-2 focus-visible:outline-white lg:hidden"
            aria-label="關閉預覽"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Framed Screenshot with Registration Corner Marks */}
        <div className="relative flex flex-1 items-center justify-center p-5 sm:p-10">
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0c1415]/80 text-white transition-colors hover:border-terracotta hover:bg-terracotta/20 focus-visible:outline-2 focus-visible:outline-white sm:left-6"
            aria-label="上一張畫面"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="relative max-h-full max-w-5xl p-3 sm:p-4">
            {/* Editorial Registration Marks */}
            <span className="pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 border-t border-l border-terracotta/80" aria-hidden="true" />
            <span className="pointer-events-none absolute top-0 right-0 h-3.5 w-3.5 border-t border-r border-terracotta/80" aria-hidden="true" />
            <span className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-terracotta/80" aria-hidden="true" />
            <span className="pointer-events-none absolute right-0 bottom-0 h-3.5 w-3.5 border-r border-b border-terracotta/80" aria-hidden="true" />

            <div className="flex items-center justify-center overflow-hidden rounded-lg border border-white/12 bg-white p-2 shadow-2xl sm:p-3">
              <img
                src={item.src}
                alt={item.alt}
                referrerPolicy="no-referrer"
                className="max-h-[62vh] w-auto object-contain lg:max-h-[76vh]"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="absolute right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0c1415]/80 text-white transition-colors hover:border-terracotta hover:bg-terracotta/20 focus-visible:outline-2 focus-visible:outline-white sm:right-6"
            aria-label="下一張畫面"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Archival Figure Caption Sidebar */}
      <aside
        className="flex shrink-0 flex-col justify-between border-t border-white/12 bg-[#0a1415] px-6 py-5 lg:w-[320px] lg:border-t-0 lg:border-l lg:px-7 lg:py-7 xl:w-[350px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="hidden items-center justify-between border-b border-white/12 pb-5 lg:flex">
            <span className="font-mono text-[10px] tracking-[0.18em] text-white/55 uppercase">
              Figure Index
            </span>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-terracotta hover:bg-terracotta/15 focus-visible:outline-2 focus-visible:outline-white"
              aria-label="關閉預覽"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-accent-bright lg:mt-6">
            PLATE {String(currentIndex + 1).padStart(2, '0')}
          </p>
          <h3 className="mt-2 font-serif text-lg font-bold leading-snug text-white lg:text-xl">
            {item.label}
          </h3>
          <p className="mt-2 text-xs font-medium text-white/65">
            {item.caption}
          </p>

          <div className="mt-4 border-t border-white/12 pt-4 lg:mt-6 lg:pt-5">
            <p className="font-mono text-[10px] tracking-[0.14em] text-terracotta uppercase">
              使用情境與設計說明
            </p>
            <p className="mt-2 text-[13px] leading-[1.78] text-white/82">
              {item.context}
            </p>
          </div>
        </div>

        <div className="mt-5 border-t border-white/12 pt-4 lg:mt-8 lg:pt-5">
          <div className="flex flex-wrap gap-1.5" aria-label="快速切換圖版">
            {SCREENSHOT_ORDER.map((shot, idx) => {
              const isCurrent = shot.id === item.id;
              return (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => onSelect(shot)}
                  aria-label={`檢視圖版 ${idx + 1}：${shot.label}`}
                  className={`inline-flex h-7 w-8 items-center justify-center rounded font-mono text-[10px] font-semibold tabular-nums transition-colors ${
                    isCurrent
                      ? 'bg-terracotta text-white'
                      : 'border border-white/15 text-white/60 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </button>
              );
            })}
          </div>
          <p className="mt-3 font-mono text-[10px] tracking-[0.12em] text-white/45">
            ← → 切換圖版 · ESC 關閉
          </p>
        </div>
      </aside>
    </div>
  );
}

