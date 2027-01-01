import { useEffect, useRef, useState } from 'react';

interface CountUpNumberProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  useGrouping?: boolean;
  durationMs?: number;
  delayMs?: number;
  /** Optional external trigger; once activated, animates once and never resets back to 0 */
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
  durationMs = 760,
  delayMs = 0,
  active,
  className,
}: CountUpNumberProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const [hasTriggered, setHasTriggered] = useState(() => Boolean(active));
  const [displayValue, setDisplayValue] = useState(0);

  const isControlled = active !== undefined;

  useEffect(() => {
    if (isControlled) {
      if (active) setHasTriggered(true);
      return;
    }
    if (hasTriggered) return;

    const el = spanRef.current;
    if (!el) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setHasTriggered(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 1.05) {
      setHasTriggered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setHasTriggered(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.05, rootMargin: '80px 0px 40px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isControlled, active, hasTriggered]);

  useEffect(() => {
    if (!hasTriggered) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof requestAnimationFrame === 'undefined'
    ) {
      setDisplayValue(target);
      return;
    }

    let rafId = 0;
    let timeoutId = 0;
    const clampedDuration = Math.min(durationMs, 820);
    const clampedDelay = Math.min(delayMs, 160);

    const startAnimation = () => {
      const startTime = performance.now();
      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / clampedDuration);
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

    if (clampedDelay > 0) {
      timeoutId = window.setTimeout(startAnimation, clampedDelay);
    } else {
      startAnimation();
    }

    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [hasTriggered, target, durationMs, delayMs]);

  return (
    <span ref={spanRef} className={className}>
      {formatValue(hasTriggered ? displayValue : 0, decimals, useGrouping, prefix, suffix)}
    </span>
  );
}
