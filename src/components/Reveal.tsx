import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const checkInOrPassedViewport = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 1.08) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkInOrPassedViewport()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.01, rootMargin: '120px 0px 80px 0px' },
    );

    observer.observe(el);

    const onJumpOrScroll = () => {
      if (checkInOrPassedViewport()) {
        observer.disconnect();
      }
    };

    window.addEventListener('hashchange', onJumpOrScroll);
    window.addEventListener('scroll', onJumpOrScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', onJumpOrScroll);
      window.removeEventListener('scroll', onJumpOrScroll);
    };
  }, [visible]);

  const effectiveDelay = Math.min(delayMs, 140);

  return (
    <div
      ref={ref}
      className={`reveal-base ${visible ? 'reveal-visible' : ''} ${className}`}
      style={effectiveDelay ? { transitionDelay: `${effectiveDelay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
