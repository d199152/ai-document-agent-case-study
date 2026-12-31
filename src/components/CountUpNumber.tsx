import { useEffect, useRef, useState } from 'react';

interface CountUpNumberProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  useGrouping?: boolean;
  durationMs?: number;
  delayMs?: number;
  /** Optional external trigger; when omitted, uses a replayable IntersectionObserver */
  active?: boolean;
  className?: string;
}

function formatValue(
  value: number,
  decimals: number,
  useGrouping: boolean,
  prefix: string,
  suffix: string,
) {
  const formatted = value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping,
  });
  return `${prefix}${formatted}${suffix}`;
}

export function CountUpNumber({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  useGrouping = false,
  durationMs = 1100,
  delayMs = 0,
  active,
  className,
}: CountUpNumberProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);
  const [displayValue, setDisplayValue] = useState(0);

  const isControlled = active !== undefined;
  const shouldRun = isControlled ? active : inView;

  useEffect(() => {
    if (isControlled) return;
    const el = spanRef.current;
    if (!el) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            setInView(false);
          } else if (entry.intersectionRatio >= 0.15) {
            setInView(true);
          }
        });
      },
      { threshold: [0, 0.15] },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isControlled]);

  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof requestAnimationFrame === 'undefined'
    ) {
      setDisplayValue(target);
      return;
    }

    if (!shouldRun) {
      setDisplayValue(0);
      return;
    }

    let rafId = 0;
    let timeoutId = 0;

    const startAnimation = () => {
      const startTime = performance.now();
      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // Smooth ease-out quartic curve so big digits roll quickly and land softly
        const eased = 1 - Math.pow(1 - progress, 4);
        setDisplayValue(target * eased);

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplayValue(target);
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    if (delayMs > 0) {
      timeoutId = window.setTimeout(startAnimation, delayMs);
    } else {
      startAnimation();
    }

    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [shouldRun, target, durationMs, delayMs]);

  return (
    <span ref={spanRef} className={className}>
      {formatValue(shouldRun ? displayValue : 0, decimals, useGrouping, prefix, suffix)}
    </span>
  );
}
