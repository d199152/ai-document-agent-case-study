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
      className="fixed inset-0 z-50 flex flex-col bg-ink/95 text-white"
      role="dialog"
      aria-modal="true"
      aria-label={item.label}
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-4 border-b border-white/15 px-5 py-4 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">{item.label}</p>
          <p className="truncate text-xs text-white/70">
            {currentIndex + 1} / {SCREENSHOT_ORDER.length} · {item.caption}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
          aria-label="關閉預覽"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handlePrev}
          className="absolute left-3 sm:left-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-ink/70 text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
          aria-label="上一張畫面"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex max-h-full max-w-5xl items-center justify-center overflow-hidden rounded-xl bg-surface p-3 sm:p-5">
          <img
            src={item.src}
            alt={item.alt}
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-auto object-contain"
          />
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="absolute right-3 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-ink/70 text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
          aria-label="下一張畫面"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div
        className="border-t border-white/15 px-5 py-4 text-center text-xs text-white/80 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        {item.context}
      </div>
    </div>
  );
}
