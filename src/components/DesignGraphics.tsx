import { useEffect, useRef, useState } from 'react';
import { PARTICIPANT_RESULTS } from '../data/caseStudyData';
import { CountUpNumber } from './CountUpNumber';

function useInViewReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.16) {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || revealed) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setRevealed(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 1.05) {
      setRevealed(true);
      return;
    }

    const triggerRatio = Math.min(threshold, 0.12);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setRevealed(true);
            observer.disconnect();
          }
        });
      },
      { threshold: [0, triggerRatio], rootMargin: '80px 0px 40px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, revealed]);

  return { ref, revealed };
}

/** Chapter 01 — Interactive 5-stage friction curve & effort blueprint SVG */
export function WorkflowFrictionChart({
  activeIdx,
  onSelect,
}: {
  activeIdx: number;
  onSelect: (idx: number) => void;
}) {
  const { ref: containerRef, revealed } = useInViewReveal<HTMLDivElement>(0.25);

  const points = [
    { x: 80, y: 120, label: '01 確認業務', risk: '文種誤判', effort: '中' },
    { x: 250, y: 66, label: '02 查找前例', risk: '經驗斷層', effort: '高' },
    { x: 420, y: 82, label: '03 整理資料', risk: '缺漏事實', effort: '高' },
    { x: 590, y: 58, label: '04 撰寫修訂', risk: '重寫成本', effort: '最高' },
    { x: 760, y: 112, label: '05 送審', risk: '退件風險', effort: '高風險' },
  ];

  const curvePath = `M ${points[0].x} ${points[0].y}
    C 160 120, 175 66, ${points[1].x} ${points[1].y}
    C 330 66, 345 82, ${points[2].x} ${points[2].y}
    C 500 82, 515 58, ${points[3].x} ${points[3].y}
    C 670 58, 690 112, ${points[4].x} ${points[4].y}`;

  const areaPath = `${curvePath} L ${points[4].x} 185 L ${points[0].x} 185 Z`;

  return (
    <div ref={containerRef} className={`w-full overflow-x-auto ${revealed ? '' : 'chart-replay-reset'}`}>
      <svg
        viewBox="0 0 840 220"
        className="w-full min-w-[640px] h-auto"
        role="img"
        aria-label="現行公文五階段作業阻力與退件風險示意圖"
      >
        <defs>
          <linearGradient id="frictionFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d96b4d" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#d96b4d" stopOpacity="0.01" />
          </linearGradient>
          <clipPath id="frictionAreaReveal">
            <rect
              x="70"
              y="0"
              width="710"
              height="195"
              style={{
                transform: revealed ? 'scaleX(1)' : 'scaleX(0)',
                transformOrigin: '70px 0px',
                transition: 'transform 1350ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </clipPath>
        </defs>

        {/* Warm horizontal editorial guide lines */}
        <line x1="40" y1="50" x2="800" y2="50" stroke="#cdc4b8" strokeOpacity="0.85" strokeDasharray="3 6" />
        <line x1="40" y1="115" x2="800" y2="115" stroke="#cdc4b8" strokeOpacity="0.85" strokeDasharray="3 6" />
        <line x1="40" y1="180" x2="800" y2="180" stroke="#b9afa2" />

        <text x="12" y="54" fill="#565e5f" fontSize="10.5" fontFamily="'IBM Plex Mono', monospace">
          高
        </text>
        <text x="12" y="119" fill="#565e5f" fontSize="10.5" fontFamily="'IBM Plex Mono', monospace">
          中
        </text>
        <text x="12" y="184" fill="#565e5f" fontSize="10.5" fontFamily="'IBM Plex Mono', monospace">
          低
        </text>

        {/* Animated gradient area sweep */}
        <g clipPath="url(#frictionAreaReveal)">
          <path
            d={areaPath.replace(/185/g, '180')}
            fill="url(#frictionFill)"
            style={{
              opacity: revealed ? 1 : 0,
              transition: 'opacity 900ms ease-out 180ms',
            }}
          />
        </g>

        {/* Animated terracotta-bronze spline stroke */}
        <path
          d={curvePath}
          fill="none"
          stroke="#d96b4d"
          strokeWidth="2.4"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100"
          strokeDashoffset={revealed ? 0 : 100}
          style={{
            transition: 'stroke-dashoffset 1350ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {/* Vertical guide & interactive nodes staggered along curve progress */}
        {points.map((pt, idx) => {
          const isActive = idx === activeIdx;
          const isRisk = idx === 4;
          const nodeColor = isRisk ? '#ab6d1c' : '#d96b4d';
          const textHighlight = isRisk ? '#ab6d1c' : '#be5437';
          const revealDelayMs = 140 + idx * 240;

          return (
            <g
              key={pt.label}
              style={{
                opacity: revealed ? 1 : 0,
                transform: revealed ? 'translateY(0px)' : 'translateY(8px)',
                transition: `opacity 480ms cubic-bezier(0.16, 1, 0.3, 1) ${revealDelayMs}ms, transform 520ms cubic-bezier(0.16, 1, 0.3, 1) ${revealDelayMs}ms`,
              }}
            >
              <g
                onClick={() => onSelect(idx)}
                className="cursor-pointer outline-none transition-opacity duration-150 hover:opacity-80"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(idx);
                  }
                }}
                aria-label={`選擇 ${pt.label}：${pt.risk}`}
              >
                <line
                  x1={pt.x}
                  y1={pt.y}
                  x2={pt.x}
                  y2="180"
                  stroke={isActive ? nodeColor : '#cbc1b4'}
                  strokeWidth={isActive ? '1.6' : '1'}
                  strokeDasharray={isActive ? 'none' : '3 4'}
                />

                {/* Soft outer halo ring on active node */}
                {isActive && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="14"
                    fill={nodeColor}
                    fillOpacity="0.16"
                  />
                )}

                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? '6.5' : '5'}
                  fill={isActive ? nodeColor : '#efe8dd'}
                  stroke={nodeColor}
                  strokeWidth="2.2"
                />

                {/* Clean editorial floating risk label (no clunky boxed pill) */}
                <text
                  x={pt.x}
                  y={pt.y - 20}
                  textAnchor="middle"
                  fill={isActive ? textHighlight : '#565e5f'}
                  fontSize={isActive ? '12' : '11'}
                  fontWeight={isActive ? '700' : '500'}
                >
                  {pt.risk}
                </text>
                {isActive && (
                  <line
                    x1={pt.x - 18}
                    y1={pt.y - 14}
                    x2={pt.x + 18}
                    y2={pt.y - 14}
                    stroke={nodeColor}
                    strokeWidth="1.5"
                  />
                )}

                {/* Stage label below baseline */}
                <text
                  x={pt.x}
                  y="206"
                  textAnchor="middle"
                  fill={isActive ? '#1e2425' : '#565e5f'}
                  fontSize="12"
                  fontWeight={isActive ? '700' : '500'}
                >
                  {pt.label}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** Chapter 01 — 3 clean modern geometric diagrams for Insights (Begonia/AJA style) */
export function InsightIllustration({ kind }: { kind: 'archive' | 'ratio' | 'seal' }) {
  const { ref, revealed } = useInViewReveal<HTMLDivElement>(0.25);

  if (kind === 'archive') {
    return (
      <div ref={ref} className={`inline-flex ${revealed ? '' : 'chart-replay-reset'}`}>
        <svg viewBox="0 0 180 88" className="h-20 w-auto" aria-hidden="true">
          {/* Clean layered precedent document cards fanning in sequentially */}
          <rect
            x="8"
            y="20"
            width="122"
            height="58"
            rx="6"
            fill="#e5f0ee"
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? 'translate(0px, 0px)' : 'translate(-10px, 8px)',
              transition: 'opacity 500ms ease-out 0ms, transform 600ms cubic-bezier(0.16, 1, 0.3, 1) 0ms',
            }}
          />
          <rect
            x="20"
            y="12"
            width="122"
            height="58"
            rx="6"
            fill="#d3e4e0"
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? 'translate(0px, 0px)' : 'translate(-6px, 6px)',
              transition: 'opacity 500ms ease-out 120ms, transform 600ms cubic-bezier(0.16, 1, 0.3, 1) 120ms',
            }}
          />
          <g
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? 'translate(0px, 0px)' : 'translate(0px, 10px)',
              transition: 'opacity 560ms ease-out 230ms, transform 660ms cubic-bezier(0.16, 1, 0.3, 1) 230ms',
            }}
          >
            <rect x="32" y="4" width="122" height="58" rx="6" fill="#ffffff" stroke="#0f766e" strokeWidth="1.2" />
            <rect
              x="46"
              y="18"
              width="44"
              height="5"
              rx="2.5"
              fill="#0c2021"
              style={{
                transform: revealed ? 'scaleX(1)' : 'scaleX(0)',
                transformOrigin: '46px 0px',
                transition: 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1) 420ms',
              }}
            />
            <rect
              x="46"
              y="31"
              width="90"
              height="4"
              rx="2"
              fill="#cbd8d6"
              style={{
                transform: revealed ? 'scaleX(1)' : 'scaleX(0)',
                transformOrigin: '46px 0px',
                transition: 'transform 620ms cubic-bezier(0.16, 1, 0.3, 1) 520ms',
              }}
            />
            <rect
              x="46"
              y="41"
              width="70"
              height="4"
              rx="2"
              fill="#dde7e5"
              style={{
                transform: revealed ? 'scaleX(1)' : 'scaleX(0)',
                transformOrigin: '46px 0px',
                transition: 'transform 620ms cubic-bezier(0.16, 1, 0.3, 1) 600ms',
              }}
            />
            <circle cx="136" cy="20" r="5" fill="#0f766e" fillOpacity="0.18" />
            <circle cx="136" cy="20" r="2.2" fill="#0f766e" />
          </g>
        </svg>
      </div>
    );
  }

  if (kind === 'ratio') {
    return (
      <div ref={ref} className={`inline-flex ${revealed ? '' : 'chart-replay-reset'}`}>
        <svg viewBox="0 0 180 88" className="h-20 w-auto" aria-hidden="true">
          {/* 10 clean document tiles lighting up sequentially */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
            const col = i % 5;
            const row = Math.floor(i / 5);
            const reused = i < 7;
            const partial = i === 7;
            const delayMs = i * 55;
            return (
              <rect
                key={i}
                x={4 + col * 30}
                y={6 + row * 30}
                width="22"
                height="24"
                rx="4"
                fill={reused ? '#0f766e' : partial ? '#2dbba9' : '#dce7e5'}
                style={{
                  opacity: revealed ? 1 : 0.15,
                  transform: revealed ? 'scale(1)' : 'scale(0.82)',
                  transformOrigin: `${4 + col * 30 + 11}px ${6 + row * 30 + 12}px`,
                  transition: `opacity 380ms ease-out ${delayMs}ms, transform 460ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
                }}
              />
            );
          })}
          <g
            style={{
              opacity: revealed ? 1 : 0,
              transition: 'opacity 500ms ease-out 460ms',
            }}
          >
            <text x="4" y="81" fill="#0f766e" fontSize="11" fontWeight="700" fontFamily="'IBM Plex Mono', monospace">
              70–80%
            </text>
            <text x="58" y="81" fill="#5a6f70" fontSize="9.5">
              改寫既有文件比例（自述）
            </text>
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div ref={ref} className={`inline-flex ${revealed ? '' : 'chart-replay-reset'}`}>
      <svg viewBox="0 0 180 88" className="h-20 w-auto" aria-hidden="true">
        {/* Clean modern verification checklist */}
        <rect x="6" y="4" width="150" height="76" rx="6" fill="#ffffff" stroke="#d4dddd" strokeWidth="1.2" />
        {/* Row 1: Verified */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: 'opacity 450ms ease-out 100ms',
          }}
        >
          <circle cx="24" cy="24" r="7" fill="#0f766e" fillOpacity="0.14" />
          <path
            d="M21 24.2L23.2 26.4L27.2 22"
            stroke="#0f766e"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={revealed ? 0 : 100}
            style={{ transition: 'stroke-dashoffset 450ms ease-out 220ms' }}
          />
          <rect
            x="40"
            y="21"
            width="96"
            height="6"
            rx="3"
            fill="#0c2021"
            fillOpacity="0.14"
            style={{
              transform: revealed ? 'scaleX(1)' : 'scaleX(0)',
              transformOrigin: '40px 0px',
              transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1) 180ms',
            }}
          />
        </g>
        {/* Row 2: Highlighted check */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: 'opacity 450ms ease-out 280ms',
          }}
        >
          <circle cx="24" cy="44" r="7" fill="#ab6d1c" fillOpacity="0.16" />
          <circle cx="24" cy="44" r="2.2" fill="#ab6d1c" />
          <rect
            x="40"
            y="41"
            width="76"
            height="6"
            rx="3"
            fill="#ab6d1c"
            fillOpacity="0.28"
            style={{
              transform: revealed ? 'scaleX(1)' : 'scaleX(0)',
              transformOrigin: '40px 0px',
              transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1) 360ms',
            }}
          />
        </g>
        {/* Row 3: Verified */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: 'opacity 450ms ease-out 460ms',
          }}
        >
          <circle cx="24" cy="64" r="7" fill="#0f766e" fillOpacity="0.14" />
          <path
            d="M21 64.2L23.2 66.4L27.2 62"
            stroke="#0f766e"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={revealed ? 0 : 100}
            style={{ transition: 'stroke-dashoffset 450ms ease-out 560ms' }}
          />
          <rect
            x="40"
            y="61"
            width="88"
            height="6"
            rx="3"
            fill="#0c2021"
            fillOpacity="0.14"
            style={{
              transform: revealed ? 'scaleX(1)' : 'scaleX(0)',
              transformOrigin: '40px 0px',
              transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1) 520ms',
            }}
          />
        </g>
      </svg>
    </div>
  );
}

/** Chapter 02 — Minimal editorial workflow visual for each primary TA */
export function PersonaDiagram({ type }: { type: 'newcomer' | 'senior' }) {
  const { ref, revealed } = useInViewReveal<HTMLDivElement>(0.25);

  if (type === 'newcomer') {
    return (
      <div ref={ref} className={`w-full ${revealed ? '' : 'chart-replay-reset'}`}>
        <svg viewBox="0 0 360 96" className="w-full max-w-[360px] h-auto" aria-hidden="true">
          {/* Fragmented thoughts converging into structured document */}
          <circle
            cx="24"
            cy="24"
            r="7"
            fill="#2dbba9"
            fillOpacity="0.45"
            style={{
              opacity: revealed ? 1 : 0,
              transition: 'opacity 420ms ease-out 0ms',
            }}
          />
          <circle
            cx="48"
            cy="52"
            r="5"
            fill="#0f766e"
            fillOpacity="0.55"
            style={{
              opacity: revealed ? 1 : 0,
              transition: 'opacity 420ms ease-out 100ms',
            }}
          />
          <circle
            cx="20"
            cy="72"
            r="6"
            fill="#2dbba9"
            fillOpacity="0.45"
            style={{
              opacity: revealed ? 1 : 0,
              transition: 'opacity 420ms ease-out 200ms',
            }}
          />
          <g
            style={{
              opacity: revealed ? 1 : 0,
              transition: 'opacity 600ms ease-out 180ms',
            }}
          >
            <path d="M 32 24 C 78 24, 92 48, 130 48" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="3 3" fill="none" className="animate-dash-flow" />
            <path d="M 55 52 L 130 48" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="3 3" fill="none" className="animate-dash-flow" />
            <path d="M 28 72 C 78 72, 92 48, 130 48" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="3 3" fill="none" className="animate-dash-flow" />
          </g>
          {/* Funnel / Guide node */}
          <g
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? 'scale(1)' : 'scale(0.9)',
              transformOrigin: '168px 48px',
              transition: 'opacity 500ms ease-out 260ms, transform 600ms cubic-bezier(0.16, 1, 0.3, 1) 260ms',
            }}
          >
            <rect x="130" y="30" width="76" height="36" rx="18" fill="#0f766e" />
            <text x="168" y="52" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">
              追問引導
            </text>
          </g>
          {/* Output arrow */}
          <g
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? 'translateX(0px)' : 'translateX(-10px)',
              transition: 'opacity 450ms ease-out 420ms, transform 520ms cubic-bezier(0.16, 1, 0.3, 1) 420ms',
            }}
          >
            <line x1="206" y1="48" x2="252" y2="48" stroke="#0f766e" strokeWidth="2" />
            <polygon points="252,43 262,48 252,53" fill="#0f766e" />
          </g>
          {/* Structured draft */}
          <g
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? 'translateX(0px)' : 'translateX(10px)',
              transition: 'opacity 550ms ease-out 520ms, transform 620ms cubic-bezier(0.16, 1, 0.3, 1) 520ms',
            }}
          >
            <rect x="266" y="14" width="78" height="68" rx="5" fill="#ffffff" stroke="#0f766e" strokeWidth="1.5" />
            <line x1="280" y1="30" x2="328" y2="30" stroke="#0c2021" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="280" y1="44" x2="332" y2="44" stroke="#99b5b2" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="280" y1="54" x2="324" y2="54" stroke="#99b5b2" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="280" y1="64" x2="314" y2="64" stroke="#99b5b2" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div ref={ref} className={`w-full ${revealed ? '' : 'chart-replay-reset'}`}>
      <svg viewBox="0 0 360 96" className="w-full max-w-[360px] h-auto" aria-hidden="true">
        {/* Existing approved template with surgical highlighted slot replacement */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translateX(0px)' : 'translateX(-10px)',
            transition: 'opacity 500ms ease-out 0ms, transform 600ms cubic-bezier(0.16, 1, 0.3, 1) 0ms',
          }}
        >
          <rect x="12" y="14" width="84" height="68" rx="5" fill="#ffffff" stroke="#2c4f7d" strokeWidth="1.5" />
          <line x1="24" y1="29" x2="80" y2="29" stroke="#2c4f7d" strokeWidth="2" />
          <rect x="24" y="40" width="58" height="10" rx="2" fill="#dbe6f2" />
          <line x1="24" y1="60" x2="76" y2="60" stroke="#8ca5c2" strokeWidth="1.5" />
          <line x1="24" y1="70" x2="68" y2="70" stroke="#8ca5c2" strokeWidth="1.5" />
        </g>

        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: 'opacity 420ms ease-out 200ms',
          }}
        >
          <line x1="96" y1="48" x2="132" y2="48" stroke="#2c4f7d" strokeWidth="2" />
          <polygon points="132,43 142,48 132,53" fill="#2c4f7d" />
        </g>

        <g
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'scale(1)' : 'scale(0.9)',
            transformOrigin: '184px 48px',
            transition: 'opacity 500ms ease-out 280ms, transform 600ms cubic-bezier(0.16, 1, 0.3, 1) 280ms',
          }}
        >
          <rect x="144" y="30" width="80" height="36" rx="18" fill="#2c4f7d" />
          <text x="184" y="52" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">
            局部修訂
          </text>
        </g>

        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: 'opacity 420ms ease-out 440ms',
          }}
        >
          <line x1="224" y1="48" x2="254" y2="48" stroke="#2c4f7d" strokeWidth="2" />
          <polygon points="254,43 264,48 254,53" fill="#2c4f7d" />
        </g>

        <g
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translateX(0px)' : 'translateX(10px)',
            transition: 'opacity 550ms ease-out 520ms, transform 620ms cubic-bezier(0.16, 1, 0.3, 1) 520ms',
          }}
        >
          <rect x="266" y="14" width="84" height="68" rx="5" fill="#ffffff" stroke="#2c4f7d" strokeWidth="1.5" />
          <line x1="278" y1="29" x2="334" y2="29" stroke="#2c4f7d" strokeWidth="2" />
          <rect x="278" y="39" width="58" height="12" rx="2" fill="#2c4f7d" fillOpacity="0.18" stroke="#2c4f7d" strokeWidth="1" />
          <line x1="283" y1="45" x2="328" y2="45" stroke="#2c4f7d" strokeWidth="2" />
          <line x1="278" y1="60" x2="330" y2="60" stroke="#8ca5c2" strokeWidth="1.5" />
          <line x1="278" y1="70" x2="322" y2="70" stroke="#8ca5c2" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

/** Chapter 03 — Dark-mode Vertical Architectural Column Chart with SUS Grade Bands (50–100) */
export function SusBenchmarkChart({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const { ref, revealed } = useInViewReveal<HTMLDivElement>(0.22);
  const sorted = [...PARTICIPANT_RESULTS].sort((a, b) => b.sus - a.sus);
  const minVal = 50;
  const maxVal = 100;
  const topY = 26;
  const bottomY = 228;
  const leftX = 48;
  const rightX = 532;
  const chartW = rightX - leftX;
  const colSlot = chartW / sorted.length;
  const barW = 44;

  const scaleY = (val: number) =>
    bottomY - ((val - minVal) / (maxVal - minVal)) * (bottomY - topY);

  const avgVal = 83;
  const benchVal = 68;

  return (
    <div ref={ref} className={`w-full overflow-x-auto ${revealed ? '' : 'chart-replay-reset'}`}>
      <svg
        viewBox="0 0 600 282"
        className="w-full min-w-[480px] h-auto"
        role="img"
        aria-label="六位受測者 SUS 系統可用性直柱分佈圖，對照常用比較基準 68 分與平均 83.0 分"
      >
        <defs>
          <linearGradient id="susBarFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34c2b0" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#0f766e" stopOpacity="0.32" />
          </linearGradient>
          <linearGradient id="susBarFillStrong" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5de0cf" stopOpacity="1" />
            <stop offset="100%" stopColor="#149186" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="susBarFillMuted" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34c2b0" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0f766e" stopOpacity="0.14" />
          </linearGradient>
        </defs>

        {/* Subtle SUS grade zone bands */}
        <rect
          x={leftX}
          y={scaleY(100)}
          width={chartW}
          height={scaleY(85) - scaleY(100)}
          fill="rgba(52, 194, 176, 0.06)"
        />
        <rect
          x={leftX}
          y={scaleY(85)}
          width={chartW}
          height={scaleY(68) - scaleY(85)}
          fill="rgba(255, 255, 255, 0.025)"
        />

        {/* Horizontal Y-axis grid ticks */}
        {[50, 60, 70, 80, 90, 100].map((tick) => {
          const y = scaleY(tick);
          return (
            <g key={tick}>
              <line
                x1={leftX}
                y1={y}
                x2={rightX}
                y2={y}
                stroke={tick === 50 ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.07)'}
                strokeWidth="1"
              />
              <text
                x={leftX - 10}
                y={y + 3.5}
                textAnchor="end"
                fill="rgba(255,255,255,0.68)"
                fontSize="10"
                fontFamily="'IBM Plex Mono', monospace"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Zone captions on right margin */}
        <text
          x={rightX + 10}
          y={scaleY(92.5) + 3}
          fill="rgba(52,194,176,0.75)"
          fontSize="9.5"
          fontWeight="600"
        >
          優秀 85+
        </text>

        {/* Benchmark line 68 sweeping in */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: 'opacity 600ms ease-out 260ms',
          }}
        >
          <line
            x1={leftX}
            y1={scaleY(benchVal)}
            x2={rightX}
            y2={scaleY(benchVal)}
            stroke="#e5a94c"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <text
            x={rightX + 10}
            y={scaleY(benchVal) + 3.5}
            fill="#e5a94c"
            fontSize="9.5"
            fontWeight="600"
          >
            常用基準 68
          </text>
        </g>

        {/* Animated Growing Columns */}
        {sorted.map((item, idx) => {
          const cx = leftX + colSlot * idx + colSlot / 2;
          const x = cx - barW / 2;
          const yTop = scaleY(item.sus);
          const barH = bottomY - yTop;
          const isSelected = selectedId === item.id;
          const hasSelection = Boolean(selectedId);
          const fillId = isSelected
            ? 'url(#susBarFillStrong)'
            : hasSelection
              ? 'url(#susBarFillMuted)'
              : 'url(#susBarFill)';
          const barDelayMs = idx * 85;
          const textDelayMs = barDelayMs + 340;

          return (
            <g
              key={item.id}
              onClick={() => {
                onSelect(item.id);
                const target = document.getElementById(`feedback-${item.id}`);
                if (target) {
                  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              }}
              className="cursor-pointer outline-none transition-all duration-200 hover:brightness-125 group"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(item.id);
                  const target = document.getElementById(`feedback-${item.id}`);
                  if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                }
              }}
              aria-label={`選擇 ${item.role}：SUS ${item.sus} 分`}
            >
              {/* Invisible generous hit target covering full column */}
              <rect x={cx - colSlot / 2 + 2} y={topY} width={colSlot - 4} height={bottomY - topY + 46} fill="transparent" />

              {/* Column bar + cap growing smoothly upward from baseline */}
              <g
                style={{
                  transform: revealed ? 'scaleY(1)' : 'scaleY(0)',
                  transformOrigin: `0px ${bottomY}px`,
                  transition: `transform 820ms cubic-bezier(0.16, 1, 0.3, 1) ${barDelayMs}ms`,
                }}
              >
                <rect
                  x={x}
                  y={yTop}
                  width={barW}
                  height={barH}
                  rx="6"
                  fill={fillId}
                />

                {/* Crisp luminous top cap line */}
                <line
                  x1={x + 6}
                  y1={yTop + 1}
                  x2={x + barW - 6}
                  y2={yTop + 1}
                  stroke={isSelected ? '#ffffff' : '#5de0cf'}
                  strokeWidth={isSelected ? '2.2' : '1.4'}
                  strokeLinecap="round"
                  strokeOpacity={isSelected ? 0.95 : 0.65}
                />
              </g>

              {/* Numeric score floating cleanly above column */}
              <text
                x={cx}
                y={yTop - 10}
                textAnchor="middle"
                fill={isSelected ? '#ffffff' : 'rgba(255,255,255,0.78)'}
                fontSize={isSelected ? '14' : '12.5'}
                fontWeight="600"
                fontFamily="'IBM Plex Mono', monospace"
                style={{
                  opacity: revealed ? 1 : 0,
                  transform: revealed ? 'translateY(0px)' : 'translateY(6px)',
                  transition: `opacity 420ms ease-out ${textDelayMs}ms, transform 420ms ease-out ${textDelayMs}ms`,
                }}
              >
                {item.sus}
              </text>

              {/* Short unit label below baseline */}
              <text
                x={cx}
                y={bottomY + 22}
                textAnchor="middle"
                fill={isSelected ? '#ffffff' : 'rgba(255,255,255,0.68)'}
                fontSize="12"
                fontWeight={isSelected ? '700' : '500'}
              >
                {item.unitShort}
              </text>
              <text
                x={cx}
                y={bottomY + 38}
                textAnchor="middle"
                fill={isSelected ? 'rgba(52,194,176,0.95)' : 'rgba(255,255,255,0.65)'}
                fontSize="9.5"
              >
                {item.sus >= 85 ? '優秀' : '良好'}
              </text>
            </g>
          );
        })}

        {/* Average line 83.0 drawn on top */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: 'opacity 600ms ease-out 520ms',
          }}
        >
          <line
            x1={leftX}
            y1={scaleY(avgVal)}
            x2={rightX}
            y2={scaleY(avgVal)}
            stroke="#5de0cf"
            strokeWidth="1.2"
            strokeDasharray="6 4"
            strokeOpacity="0.85"
          />
          <text
            x={rightX + 10}
            y={scaleY(avgVal) + 3.5}
            fill="#5de0cf"
            fontSize="9.5"
            fontWeight="600"
          >
            平均 83.0
          </text>
        </g>
      </svg>
    </div>
  );
}

/** Chapter 03 — IQ Clarity vs Completeness Gap Visual */
export function IqGapChart() {
  const { ref, revealed } = useInViewReveal<HTMLDivElement>(0.22);
  const max = 5;
  const rows = [
    { label: '清晰度最高', val: 4.44, color: '#2dbba9' },
    { label: '整體均分', val: 3.86, color: 'rgba(255,255,255,0.78)' },
    { label: '完整度最低', val: 3.28, color: '#e5a94c' },
  ];

  return (
    <div ref={ref} className={`w-full ${revealed ? '' : 'chart-replay-reset'}`}>
      <svg
        viewBox="0 0 440 272"
        className="w-full h-auto"
        role="img"
        aria-label="資訊品質 IQ 分數落差圖：清晰度 4.44、均分 3.86、完整度 3.28"
      >
        <text x="0" y="20" fill="rgba(255,255,255,0.7)" fontSize="13" fontWeight="600">
          資訊品質落差（IQ · 滿分 5）
        </text>

        {rows.map((r, i) => {
          const y = 60 + i * 58;
          const barDelayMs = i * 140;
          return (
            <g key={r.label}>
              <text x="0" y={y} fill="rgba(255,255,255,0.88)" fontSize="14.5" fontWeight="600">
                {r.label}
              </text>
              <text
                x="440"
                y={y}
                textAnchor="end"
                fill={r.color}
                fontSize="19"
                fontWeight="700"
                fontFamily="'IBM Plex Mono', monospace"
                style={{
                  opacity: revealed ? 1 : 0,
                  transition: `opacity 450ms ease-out ${barDelayMs + 260}ms`,
                }}
              >
                {r.val.toFixed(2)}
              </text>
              <rect x="0" y={y + 12} width="440" height="14" rx="7" fill="rgba(255,255,255,0.12)" />
              <rect
                x="0"
                y={y + 12}
                width={(r.val / max) * 440}
                height="14"
                rx="7"
                fill={r.color}
                style={{
                  transform: revealed ? 'scaleX(1)' : 'scaleX(0)',
                  transformOrigin: '0px 0px',
                  transition: `transform 920ms cubic-bezier(0.16, 1, 0.3, 1) ${barDelayMs}ms`,
                }}
              />
            </g>
          );
        })}

        {/* Gap callout */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translateY(0px)' : 'translateY(8px)',
            transition: 'opacity 500ms ease-out 480ms, transform 560ms cubic-bezier(0.16, 1, 0.3, 1) 480ms',
          }}
        >
          <rect x="0" y="224" width="440" height="38" rx="8" fill="rgba(229,169,76,0.14)" />
          <text x="16" y="248" fill="#e5a94c" fontSize="13" fontWeight="600">
            Δ 落差 1.16 分 — 文字流暢清楚，仍不等於內容完整可送審
          </text>
        </g>
      </svg>
    </div>
  );
}

/** Chapter 04 — Old Single-Path vs New 3-Track Routing Architecture Diagram */
export function PivotRoutingDiagram() {
  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 920 260"
        className="w-full min-w-[680px] h-auto"
        role="img"
        aria-label="從單一生成流程轉向三條案件分流路徑架構圖"
      >
        {/* Left: BEFORE */}
        <rect x="12" y="16" width="320" height="226" rx="14" fill="#f3f6f5" stroke="#d4dddd" />
        <text x="36" y="48" fill="#5a6f70" fontSize="11" fontWeight="700" fontFamily="'IBM Plex Mono', monospace">
          BEFORE · 初期單一路徑
        </text>
        <rect x="44" y="92" width="90" height="54" rx="8" fill="#ffffff" stroke="#b4c3c2" />
        <text x="89" y="123" textAnchor="middle" fill="#0c2021" fontSize="12.5" fontWeight="600">所有案件</text>
        <line x1="134" y1="119" x2="176" y2="119" stroke="#5a6f70" strokeWidth="2" strokeDasharray="4 3" />
        <polygon points="176,114 186,119 176,124" fill="#5a6f70" />
        <rect x="188" y="84" width="118" height="70" rx="8" fill="#ffffff" stroke="#ab6d1c" strokeWidth="1.5" />
        <text x="247" y="114" textAnchor="middle" fill="#ab6d1c" fontSize="12.5" fontWeight="700">強制細緻追問</text>
        <text x="247" y="136" textAnchor="middle" fill="#5a6f70" fontSize="10.5">重頭生成草稿</text>
        <text x="36" y="206" fill="#5a6f70" fontSize="11.5" fontWeight="600">
          熟手填答與核對成本高於沿用舊稿
        </text>

        {/* Center Pivot Arrow */}
        <line x1="348" y1="129" x2="396" y2="129" stroke="#0c2021" strokeWidth="2.4" />
        <polygon points="396,122 410,129 396,136" fill="#0c2021" />
        <text x="374" y="114" textAnchor="middle" fill="#0c2021" fontSize="10.5" fontWeight="700">
          修正
        </text>

        {/* Right: AFTER */}
        <rect x="424" y="16" width="484" height="226" rx="14" fill="#072927" />
        <text x="450" y="48" fill="#2dbba9" fontSize="11" fontWeight="700" fontFamily="'IBM Plex Mono', monospace">
          AFTER · 依案件特性三軌分流
        </text>

        {/* Entry Node */}
        <rect x="452" y="102" width="102" height="58" rx="10" fill="rgba(255,255,255,0.1)" stroke="#2dbba9" />
        <text x="503" y="128" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">辨識案件</text>
        <text x="503" y="145" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="10">類型與成熟度</text>

        {/* Branching Curves */}
        <path d="M 554 131 C 594 131, 588 78, 628 78" stroke="#2dbba9" strokeWidth="2" fill="none" />
        <path d="M 554 131 L 628 131" stroke="#6f9cd4" strokeWidth="2" fill="none" />
        <path d="M 554 131 C 594 131, 588 186, 628 186" stroke="#e5a94c" strokeWidth="2" fill="none" />

        {/* 3 Target Tracks */}
        <rect x="628" y="56" width="252" height="44" rx="8" fill="#0f766e" />
        <text x="646" y="75" fill="#ffffff" fontSize="12" fontWeight="700">同案續辦（資深）</text>
        <text x="646" y="91" fill="rgba(255,255,255,0.85)" fontSize="10.5">找對同一工程歷稿 → 直接修改欄位</text>

        <rect x="628" y="109" width="252" height="44" rx="8" fill="#2c4f7d" />
        <text x="646" y="128" fill="#ffffff" fontSize="12" fontWeight="700">類案新稿（新人）</text>
        <text x="646" y="144" fill="rgba(255,255,255,0.85)" fontSize="10.5">理解辦理程序 → 提供可核對初稿</text>

        <rect x="628" y="164" width="252" height="44" rx="8" fill="#ab6d1c" />
        <text x="646" y="183" fill="#ffffff" fontSize="12" fontWeight="700">全新／疑義案件（跨 TA）</text>
        <text x="646" y="199" fill="rgba(255,255,255,0.85)" fontSize="10.5">先釐清方向與文種 → 必要時追問</text>
      </svg>
    </div>
  );
}

/** Chapter 05 — Crossover Experiment Swimlane Graphic */
export function CrossoverSwimlaneChart() {
  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 860 220"
        className="w-full min-w-[680px] h-auto"
        role="img"
        aria-label="A/B 交叉實驗時程泳道圖：基準觀察期、第一階段、交叉交換"
      >
        <defs>
          <linearGradient id="foxbrainGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0f766e" />
            <stop offset="100%" stopColor="#149186" />
          </linearGradient>
          <linearGradient id="gemmaGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2c4f7d" />
            <stop offset="100%" stopColor="#3d689e" />
          </linearGradient>
          <filter id="softGlow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.08" />
          </filter>
        </defs>

        {/* Phase headers with elegant badge backgrounds */}
        <g>
          {/* Phase 0 */}
          <rect x="90" y="8" width="220" height="36" rx="6" fill="#f0f4f4" stroke="#d5e0df" strokeWidth="1" />
          <text x="200" y="24" textAnchor="middle" fill="#0c2021" fontSize="12" fontWeight="700">
            Phase 0 · 基準觀察期
          </text>
          <text x="200" y="38" textAnchor="middle" fill="#5a6f70" fontSize="10" fontFamily="'IBM Plex Mono', monospace">
            建立各單位常態起草基準
          </text>
          <line x1="315" y1="8" x2="315" y2="182" stroke="#d4dddd" strokeDasharray="3 4" strokeWidth="1.2" />

          {/* Phase 1 */}
          <rect x="325" y="8" width="210" height="36" rx="6" fill="#f0f4f4" stroke="#d5e0df" strokeWidth="1" />
          <text x="430" y="24" textAnchor="middle" fill="#0c2021" fontSize="12" fontWeight="700">
            Phase 1 · 第一階段
          </text>
          <text x="430" y="38" textAnchor="middle" fill="#5a6f70" fontSize="10" fontFamily="'IBM Plex Mono', monospace">
            雙組初次模型導入
          </text>
          <line x1="540" y1="8" x2="540" y2="182" stroke="#d4dddd" strokeDasharray="3 4" strokeWidth="1.2" />

          {/* Phase 2 */}
          <rect x="550" y="8" width="230" height="36" rx="6" fill="#f0f4f4" stroke="#d5e0df" strokeWidth="1" />
          <text x="665" y="24" textAnchor="middle" fill="#0c2021" fontSize="12" fontWeight="700">
            Phase 2 · 交叉輪替
          </text>
          <text x="665" y="38" textAnchor="middle" fill="#0f766e" fontSize="10" fontWeight="600" fontFamily="'IBM Plex Mono', monospace">
            雙組模型對調驗證
          </text>
        </g>

        {/* Group Badges */}
        <rect x="12" y="62" width="60" height="44" rx="8" fill="#ffffff" stroke="#cdd8d7" strokeWidth="1.2" filter="url(#softGlow)" />
        <text x="42" y="82" textAnchor="middle" fill="#0c2021" fontSize="12.5" fontWeight="700">A 組</text>
        <text x="42" y="96" textAnchor="middle" fill="#5a6f70" fontSize="9.5" fontFamily="'IBM Plex Mono', monospace">35 人</text>

        <rect x="12" y="122" width="60" height="44" rx="8" fill="#ffffff" stroke="#cdd8d7" strokeWidth="1.2" filter="url(#softGlow)" />
        <text x="42" y="142" textAnchor="middle" fill="#0c2021" fontSize="12.5" fontWeight="700">B 組</text>
        <text x="42" y="156" textAnchor="middle" fill="#5a6f70" fontSize="9.5" fontFamily="'IBM Plex Mono', monospace">35 人</text>

        {/* Smooth crossover ribbons */}
        <path d="M 525 84 C 540 84, 535 144, 555 144" stroke="#0f766e" strokeWidth="2.5" fill="none" strokeDasharray="4 3" opacity="0.85" />
        <path d="M 525 144 C 540 144, 535 84, 555 84" stroke="#2c4f7d" strokeWidth="2.5" fill="none" strokeDasharray="4 3" opacity="0.85" />

        {/* Group A Bars */}
        <rect x="90" y="62" width="215" height="44" rx="8" fill="url(#gemmaGrad)" filter="url(#softGlow)" />
        <text x="197" y="89" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600" letterSpacing="0.02em">Gemma 4 31B</text>

        <rect x="325" y="62" width="200" height="44" rx="8" fill="url(#foxbrainGrad)" filter="url(#softGlow)" />
        <text x="425" y="89" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700" letterSpacing="0.02em">FoxBrain（自研）</text>

        <rect x="555" y="62" width="225" height="44" rx="8" fill="url(#gemmaGrad)" filter="url(#softGlow)" />
        <text x="667" y="89" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600" letterSpacing="0.02em">Gemma 4 31B</text>

        {/* Group B Bars */}
        <rect x="90" y="122" width="215" height="44" rx="8" fill="url(#gemmaGrad)" filter="url(#softGlow)" />
        <text x="197" y="149" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600" letterSpacing="0.02em">Gemma 4 31B</text>

        <rect x="325" y="122" width="200" height="44" rx="8" fill="url(#gemmaGrad)" filter="url(#softGlow)" />
        <text x="425" y="149" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600" letterSpacing="0.02em">Gemma 4 31B</text>

        <rect x="555" y="122" width="225" height="44" rx="8" fill="url(#foxbrainGrad)" filter="url(#softGlow)" />
        <text x="667" y="149" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700" letterSpacing="0.02em">FoxBrain（自研）</text>

        {/* Legend */}
        <g transform="translate(90, 194)">
          <rect x="0" y="0" width="12" height="12" rx="3" fill="#0f766e" />
          <text x="18" y="10" fill="#2f4344" fontSize="11" fontWeight="500">FoxBrain（鴻海自研公文模型）</text>

          <rect x="220" y="0" width="12" height="12" rx="3" fill="#2c4f7d" />
          <text x="238" y="10" fill="#2f4344" fontSize="11" fontWeight="500">Gemma 4 31B（開源／開放權重模型）</text>

          <circle cx="468" cy="6" r="3" fill="#0f766e" />
          <text x="478" y="10" fill="#464e4f" fontSize="11.5">虛線代表第二階段交換模型，降低個人及業務差異的影響</text>
        </g>
      </svg>
    </div>
  );
}

/** Chapter 05 — Survey Response Donut + Breakdown Visual */
export function SurveyFunnelChart() {
  const r = 44;
  const c = 2 * Math.PI * r;
  const replyPct = 53 / 143; // 37.1%

  return (
    <div className="flex flex-col justify-between gap-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3.5">
        <p className="text-sm font-bold text-ink">問卷回收與樣本分佈</p>
        <span className="font-mono text-xs text-ink-muted">有效樣本 n=53</span>
      </div>

      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        <div className="relative flex shrink-0 items-center justify-center">
          <svg viewBox="0 0 120 120" className="h-28 w-28" aria-label="問卷回收率 37.1%">
            <circle cx="60" cy="60" r={r} fill="none" stroke="#e6edeb" strokeWidth="12" />
            <circle
              cx="60"
              cy="60"
              r={r}
              fill="none"
              stroke="#0f766e"
              strokeWidth="12"
              strokeDasharray={`${c * replyPct} ${c}`}
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute text-center">
            <p className="font-mono text-xl font-bold text-ink tabular-nums">37.1%</p>
            <p className="text-[10px] text-ink-muted">回收率</p>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-3.5">
          <div className="rounded-xl border border-line bg-paper-card p-3 shadow-2xs">
            <p className="text-[11px] text-ink-muted">系統觸發問卷</p>
            <p className="mt-1 font-mono text-2xl font-bold text-ink tabular-nums">143<span className="ml-1 text-xs font-normal text-ink-muted">次</span></p>
          </div>
          <div className="rounded-xl border border-line bg-paper-card p-3 shadow-2xs">
            <p className="text-[11px] text-ink-muted">承辦人實際填答</p>
            <p className="mt-1 font-mono text-2xl font-bold text-accent tabular-nums">53<span className="ml-1 text-xs font-normal text-ink-muted">份</span></p>
          </div>
          <div className="rounded-xl border border-line bg-paper-card p-3 shadow-2xs">
            <p className="text-[11px] text-ink-muted">產文後直接複製</p>
            <p className="mt-1 font-mono text-lg font-bold text-ink tabular-nums">36<span className="ml-1 text-xs font-normal text-ink-muted">份 (68%)</span></p>
          </div>
          <div className="rounded-xl border border-line bg-paper-card p-3 shadow-2xs">
            <p className="text-[11px] text-ink-muted">未複製（需求不符等）</p>
            <p className="mt-1 font-mono text-lg font-bold text-terracotta tabular-nums">17<span className="ml-1 text-xs font-normal text-ink-muted">份</span></p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-line/60 bg-paper-card/70 p-3.5 text-xs leading-relaxed text-ink-body">
        <span className="font-semibold text-ink">評估嚴謹度保證：</span>
        僅計算「完整走完生成流程」之真實案件，並區分複製採用與未複製案件，確保問卷具備實務對照價值。
      </div>
    </div>
  );
}

/** Chapter 06 — Interactive SVG Multi-Agent Orchestration Schematic */
export function AgentOrchestrationSvg({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect: (idx: number) => void;
}) {
  const { ref, revealed } = useInViewReveal<HTMLDivElement>(0.2);
  const nodes = [
    { x: 30, label: '需求追問', role: '模擬資深承辦人', code: '01', accent: '#2dbba9', fill: '#0f766e' },
    { x: 255, label: '公文撰寫', role: '模擬承辦人', code: '02', accent: '#6f9cd4', fill: '#2c4f7d' },
    { x: 480, label: '品質檢核', role: '模擬主管', code: '03', accent: '#e5a94c', fill: '#ab6d1c' },
    { x: 705, label: '人工確認', role: '承辦人送審', code: '04', accent: '#ffffff', fill: '#ffffff' },
  ];

  return (
    <div ref={ref} className={`w-full overflow-x-auto ${revealed ? '' : 'chart-replay-reset'}`}>
      <svg
        viewBox="0 0 920 220"
        className="w-full min-w-[680px] h-auto"
        role="img"
        aria-label="多代理人協作與人工審核回圈架構圖"
      >
        {/* Flowing forward dashed connections */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: 'opacity 600ms ease-out 280ms',
          }}
        >
          <line
            x1="215"
            y1="92"
            x2="255"
            y2="92"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="animate-dash-flow"
          />
          <line
            x1="440"
            y1="92"
            x2="480"
            y2="92"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="animate-dash-flow"
          />
          <line
            x1="665"
            y1="92"
            x2="705"
            y2="92"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="animate-dash-flow"
          />
        </g>

        {/* Human-in-the-loop revision feedback loop */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translateY(0px)' : 'translateY(10px)',
            transition: 'opacity 600ms ease-out 560ms, transform 640ms cubic-bezier(0.16, 1, 0.3, 1) 560ms',
          }}
        >
          <path
            d="M 572 138 L 572 178 C 572 186, 566 190, 558 190 L 362 190 C 354 190, 348 186, 348 178 L 348 144"
            fill="none"
            stroke="#e5a94c"
            strokeWidth="1.6"
            strokeDasharray="5 5"
            className="animate-dash-flow"
          />
          <polygon points="343,146 348,136 353,146" fill="#e5a94c" />
          <rect x="394" y="178" width="132" height="22" rx="11" fill="#072927" stroke="#e5a94c" strokeWidth="1" />
          <text x="460" y="193" textAnchor="middle" fill="#e5a94c" fontSize="10" fontWeight="600">
            缺漏提醒・返回局部修正
          </text>
        </g>

        {/* Top Input label */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: 'opacity 500ms ease-out 60ms',
          }}
        >
          <text x="122" y="26" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10" fontFamily="'IBM Plex Mono', monospace">
            自然語言需求／歷稿上傳
          </text>
          <line x1="122" y1="32" x2="122" y2="46" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        </g>

        {/* Staggered Agent Nodes */}
        {nodes.map((node, idx) => {
          const isActive = idx === activeIndex;
          const isHuman = idx === 3;
          const delayMs = idx * 130;
          return (
            <g
              key={node.code}
              style={{
                opacity: revealed ? 1 : 0,
                transform: revealed ? 'translateY(0px)' : 'translateY(14px)',
                transition: `opacity 560ms ease-out ${delayMs}ms, transform 640ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
              }}
            >
              <g
                onClick={() => onSelect(idx)}
                className="cursor-pointer outline-none transition-opacity duration-150 hover:opacity-90"
                role="tab"
                tabIndex={0}
                aria-selected={isActive}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(idx);
                  }
                }}
              >
                {isActive && (
                  <rect
                    x={node.x - 5}
                    y="41"
                    width="195"
                    height="102"
                    rx="16"
                    fill="none"
                    stroke={node.accent}
                    strokeWidth="2"
                    strokeOpacity="0.65"
                  />
                )}
                <rect
                  x={node.x}
                  y="46"
                  width="185"
                  height="92"
                  rx="12"
                  fill={
                    isActive
                      ? node.fill
                      : 'rgba(255,255,255,0.06)'
                  }
                  stroke={isActive ? node.accent : 'rgba(255,255,255,0.2)'}
                  strokeWidth="1.4"
                />
                <text
                  x={node.x + 18}
                  y="70"
                  fill={isActive && isHuman ? '#0f766e' : node.accent}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="'IBM Plex Mono', monospace"
                >
                  {node.code}
                </text>
                <text
                  x={node.x + 18}
                  y="98"
                  fill={isActive && isHuman ? '#0c2021' : '#ffffff'}
                  fontSize="18"
                  fontWeight="700"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + 18}
                  y="120"
                  fill={isActive && isHuman ? '#5a6f70' : 'rgba(255,255,255,0.72)'}
                  fontSize="11"
                >
                  {node.role}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const FUNNEL_STAGES = [
  {
    step: '01',
    en: 'Raw Corpus',
    num: 130000,
    decimals: 0,
    useGrouping: true,
    unit: '份',
    tag: '雲林縣府歷史公文',
    title: '縣府局處與派出所公文母體',
    detail: '匯集縣府各局處與第一線派出所歷年公文檔案，建立跨單位完整語料基礎。',
    barFill: 'bg-[#d5dfeb]',
  },
  {
    step: '02',
    en: 'Seed Curation',
    num: 5000,
    decimals: 0,
    useGrouping: true,
    unit: '份',
    tag: '僅嚴選 3.8% 寫得好種子',
    title: '各局處標註好壞・SFT 微調',
    detail: '請局處業務同仁標註公文品質好壞，嚴選 5,000 份高品質種子公文微調 Gemma 4 31B。',
    barFill: 'bg-indigo',
  },
  {
    step: '03',
    en: 'Offline Eval Gate',
    num: 87.8,
    decimals: 1,
    useGrouping: false,
    unit: '分',
    tag: '50 題基準 · L2 格式 0 失敗',
    title: '鴻海研究院離線自測把關',
    detail: '以函 25／簽 25 共 50 題基準執行自動評測，確認格式 100% 通過方核准進場。',
    barFill: 'bg-accent',
  },
  {
    step: '04',
    en: 'Field Rollout',
    num: 71,
    decimals: 0,
    useGrouping: false,
    unit: '%',
    tag: '70 人交叉測試多 27.2 個百分點',
    title: '場域實測驗證並選為預設模型',
    detail: '進入雲林縣府測試後低修改可採用率高於未微調基準，作為正式上線預設引擎選型依據。',
    barFill: 'bg-forest',
  },
];

/** Chapter 05 — Data-to-Gate Converging Funnel (130k -> 30k -> 50-case Eval Gate -> 71% Field A/B) */
export function TrainingFunnelChart() {
  const { ref, revealed } = useInViewReveal<HTMLDivElement>(0.18);

  return (
    <div ref={ref} className={`w-full ${revealed ? '' : 'chart-replay-reset'}`}>
      {/* Desktop Horizontal Converging Funnel SVG */}
      <div className="hidden md:block">
        <svg
          viewBox="0 0 1000 148"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="FoxBrain 訓練與把關收斂漏斗：130,000 份歷史公文經標註嚴選 5,000 份微調，通過鴻海研究院 50 題自測平均 87.8 分後進入場域實測取得 71% 即用率"
        >
          <defs>
            <clipPath id="funnel-stage-1">
              <rect
                x="0"
                y="0"
                width={revealed ? 236 : 0}
                height="148"
                style={{ transition: 'width 620ms cubic-bezier(0.16, 1, 0.3, 1)' }}
              />
            </clipPath>
            <clipPath id="funnel-stage-2">
              <rect
                x="248"
                y="0"
                width={revealed ? 242 : 0}
                height="148"
                style={{ transition: 'width 620ms cubic-bezier(0.16, 1, 0.3, 1) 140ms' }}
              />
            </clipPath>
            <clipPath id="funnel-stage-3">
              <rect
                x="498"
                y="0"
                width={revealed ? 244 : 0}
                height="148"
                style={{ transition: 'width 620ms cubic-bezier(0.16, 1, 0.3, 1) 280ms' }}
              />
            </clipPath>
            <clipPath id="funnel-stage-4">
              <rect
                x="748"
                y="0"
                width={revealed ? 252 : 0}
                height="148"
                style={{ transition: 'width 620ms cubic-bezier(0.16, 1, 0.3, 1) 420ms' }}
              />
            </clipPath>
          </defs>

          {/* Subtle horizontal center datum line */}
          <line
            x1="8"
            y1="74"
            x2="994"
            y2="74"
            stroke="rgba(26, 35, 43, 0.08)"
            strokeDasharray="4 4"
            strokeWidth="1"
          />

          {/* Stage 1: 130,000 Raw Corpus */}
          <g clipPath="url(#funnel-stage-1)">
            <polygon
              points="6,14 226,34 226,114 6,134"
              fill="#d7e1ed"
              stroke="#7e97b8"
              strokeWidth="1.25"
            />
            <text
              x="116"
              y="70"
              textAnchor="middle"
              fill="#19283a"
              fontSize="14"
              fontWeight="700"
              fontFamily="'IBM Plex Mono', monospace"
            >
              130,000 份
            </text>
            <text
              x="116"
              y="90"
              textAnchor="middle"
              fill="#3e546e"
              fontSize="11.5"
              fontWeight="600"
            >
              縣府歷史公文母體
            </text>
          </g>

          {/* Connector 1 -> 2 */}
          <g
            style={{
              opacity: revealed ? 1 : 0,
              transition: 'opacity 360ms ease 200ms',
            }}
          >
            <text
              x="244"
              y="22"
              textAnchor="middle"
              fill="#2c4f7d"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="'IBM Plex Mono', monospace"
            >
              標註嚴選 3.8%
            </text>
            <path
              d="M 232 74 L 254 74 M 249 69 L 255 74 L 249 79"
              fill="none"
              stroke="#2c4f7d"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Stage 2: 30,000 Curated Seed Corpus */}
          <g clipPath="url(#funnel-stage-2)">
            <polygon
              points="260,34 478,46 478,102 260,114"
              fill="#2c4f7d"
            />
            <text
              x="369"
              y="70"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="14"
              fontWeight="700"
              fontFamily="'IBM Plex Mono', monospace"
            >
              5,000 份
            </text>
            <text
              x="369"
              y="89"
              textAnchor="middle"
              fill="rgba(255,255,255,0.82)"
              fontSize="11.5"
              fontWeight="500"
            >
              優良種子微調訓練
            </text>
          </g>

          {/* Eval Gate Divider Marker */}
          <g
            style={{
              opacity: revealed ? 1 : 0,
              transition: 'opacity 360ms ease 320ms',
            }}
          >
            <line
              x1="494"
              y1="26"
              x2="494"
              y2="122"
              stroke="#16776c"
              strokeDasharray="3 3"
              strokeWidth="1.5"
            />
            <text
              x="494"
              y="18"
              textAnchor="middle"
              fill="#16776c"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="'IBM Plex Mono', monospace"
            >
              EVAL GATE
            </text>
            <path
              d="M 483 74 L 505 74 M 500 69 L 506 74 L 500 79"
              fill="none"
              stroke="#16776c"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Stage 3: 50-Case Offline Benchmark */}
          <g clipPath="url(#funnel-stage-3)">
            <polygon
              points="510,46 728,51 728,97 510,102"
              fill="#16776c"
            />
            <text
              x="619"
              y="70"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="13.5"
              fontWeight="700"
              fontFamily="'IBM Plex Mono', monospace"
            >
              50 題 · 87.8 分
            </text>
            <text
              x="619"
              y="88"
              textAnchor="middle"
              fill="rgba(255,255,255,0.86)"
              fontSize="11"
              fontWeight="500"
            >
              L2 格式 100% 過關
            </text>
          </g>

          {/* Connector 3 -> 4 */}
          <g
            style={{
              opacity: revealed ? 1 : 0,
              transition: 'opacity 360ms ease 460ms',
            }}
          >
            <text
              x="744"
              y="22"
              textAnchor="middle"
              fill="#122c2a"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="'IBM Plex Mono', monospace"
            >
              核准進場
            </text>
            <path
              d="M 733 74 L 755 74 M 750 69 L 756 74 L 750 79"
              fill="none"
              stroke="#122c2a"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Stage 4: 70-User Field Launch */}
          <g clipPath="url(#funnel-stage-4)">
            <polygon
              points="760,51 994,54 994,94 760,97"
              fill="#122c2a"
              stroke="#34d399"
              strokeWidth="1.2"
            />
            <text
              x="877"
              y="70"
              textAnchor="middle"
              fill="#5eead4"
              fontSize="13.5"
              fontWeight="700"
              fontFamily="'IBM Plex Mono', monospace"
            >
              70 人 · 71% 即用
            </text>
            <text
              x="877"
              y="88"
              textAnchor="middle"
              fill="rgba(255,255,255,0.85)"
              fontSize="11"
              fontWeight="500"
            >
              場域定案正式上線
            </text>
          </g>
        </svg>
      </div>

      {/* Aligned 4-Column Details (also serves as clean stacked flow on mobile) */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {FUNNEL_STAGES.map((stage, idx) => (
          <div
            key={stage.step}
            className="border-t border-ink/12 pt-4 md:border-t-0 md:pt-0"
          >
            <div className="flex items-center gap-2 md:hidden">
              <span className={`h-2.5 w-2.5 rounded-full ${stage.barFill}`} aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold text-ink/55">
                STAGE {stage.step} · {stage.en}
              </span>
            </div>
            <p className="hidden font-mono text-[11px] font-semibold text-ink/50 md:block">
              STAGE {stage.step} · {stage.en}
            </p>

            <p className="mt-2 font-mono text-2xl leading-none font-bold tracking-tight text-ink tabular-nums sm:text-[26px]">
              <CountUpNumber
                target={stage.num}
                decimals={stage.decimals}
                useGrouping={stage.useGrouping}
                active={revealed}
                delayMs={idx * 120}
                durationMs={1050}
              />
              <span className="ml-1 text-sm font-normal text-ink/60">{stage.unit}</span>
            </p>

            <p className="mt-1.5 font-mono text-[11px] font-semibold text-accent">
              {stage.tag}
            </p>
            <p className="mt-2 text-sm font-bold text-ink">{stage.title}</p>
            <p className="mt-1.5 text-[13px] leading-[1.75] text-ink-body">{stage.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
