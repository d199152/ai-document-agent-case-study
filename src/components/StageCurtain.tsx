import { useEffect, useRef, useState, type ReactNode } from 'react';

interface StageCurtainProps {
  children: ReactNode;
  className?: string;
}

/**
 * Scroll-linked architectural curtain transition for dark monograph chapters.
 * Expands smoothly from a softly rounded inset sheet into a full-bleed stage
 * as the section enters the viewport, making light-to-dark background changes
 * unmistakably fluid and tactile.
 */
export function StageCurtain({ children, className = '' }: StageCurtainProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [insetPx, setInsetPx] = useState(0);
  const [radiusPx, setRadiusPx] = useState(0);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      const el = hostRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      // Subtle responsive horizontal inset (smaller on phones, generous on desktop)
      const maxInset = vw >= 1024 ? 44 : vw >= 640 ? 24 : 12;
      const maxRadius = vw >= 1024 ? 36 : vw >= 640 ? 26 : 18;

      // Entry progress: 0 when top edge is at viewport bottom, 1 when top hits 34% down
      const entryRaw = (vh - rect.top) / (vh * 0.66);
      const entry = Math.max(0, Math.min(1, entryRaw));

      // Exit progress: 0 when bottom edge is above 34% from top, 1 when still well visible
      const exitRaw = rect.bottom / (vh * 0.42);
      const exit = Math.max(0, Math.min(1, exitRaw));

      // Smooth cubic ease-out for calm editorial deceleration
      const openFactor = Math.min(entry, exit);
      const eased = 1 - Math.pow(1 - openFactor, 3);
      const closed = 1 - eased;

      setInsetPx(Number((closed * maxInset).toFixed(2)));
      setRadiusPx(Number((closed * maxRadius).toFixed(2)));
      setScale(Number((1 - closed * 0.018).toFixed(4)));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div ref={hostRef} className={`relative w-full ${className}`}>
      <div
        className="w-full will-change-[clip-path,transform]"
        style={{
          clipPath: `inset(0px ${insetPx}px round ${radiusPx}px)`,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        {children}
      </div>
    </div>
  );
}
