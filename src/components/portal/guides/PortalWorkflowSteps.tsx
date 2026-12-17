import React, { useRef, useState } from 'react';
import { CalloutBadge } from './GuideShell';
import { useI18n } from '@/i18n/useI18n';

interface StepSvgProps {
  className?: string;
  thin?: boolean;
}

export const StepAddWorkSvg: React.FC<StepSvgProps> = ({
  className = 'w-full h-auto',
  thin = false,
}) => {
  const swOuter = thin ? '1.5' : '1.25';
  const swInner = thin ? '1.2' : '1.1';
  const swLine = thin ? '1.5' : '2';
  const dash = thin ? undefined : '3 2.5';

  return (
    <svg
      viewBox="0 0 180 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Post wireframe card */}
      <rect
        x="8"
        y="10"
        width="48"
        height="68"
        rx="8"
        stroke="rgba(63,214,255,0.5)"
        strokeWidth={swOuter}
        strokeDasharray={dash}
        fill="rgba(6,31,53,0.5)"
      />
      <rect
        x="14"
        y="16"
        width="36"
        height="28"
        rx="5"
        stroke="rgba(63,214,255,0.45)"
        strokeWidth={swInner}
      />
      <path
        d="M18 39L25 31L31 37L36 33L46 39"
        stroke="rgba(63,214,255,0.55)"
        strokeWidth={swInner}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="14"
        y1="52"
        x2="44"
        y2="52"
        stroke="rgba(63,214,255,0.45)"
        strokeWidth={swLine}
        strokeLinecap="round"
      />
      <line
        x1="14"
        y1="60"
        x2="34"
        y2="60"
        stroke="rgba(63,214,255,0.3)"
        strokeWidth={swLine}
        strokeLinecap="round"
      />

      {/* Reel wireframe card with play button */}
      <rect
        x="66"
        y="8"
        width="42"
        height="72"
        rx="8"
        stroke="rgba(63,214,255,0.55)"
        strokeWidth={swOuter}
        fill="rgba(6,31,53,0.65)"
      />
      <circle
        cx="87"
        cy="37"
        r="10"
        stroke="rgba(43,227,139,0.65)"
        strokeWidth={swOuter}
        fill="rgba(43,227,139,0.08)"
      />
      <path
        d="M84.5 33L92 37L84.5 41V33Z"
        stroke="#2BE38B"
        strokeWidth={swOuter}
        strokeLinejoin="round"
      />
      <line
        x1="73"
        y1="57"
        x2="101"
        y2="57"
        stroke="rgba(63,214,255,0.45)"
        strokeWidth={swLine}
        strokeLinecap="round"
      />
      <line
        x1="73"
        y1="65"
        x2="92"
        y2="65"
        stroke="rgba(63,214,255,0.3)"
        strokeWidth={swLine}
        strokeLinecap="round"
      />

      {/* Website page wireframe block */}
      <rect
        x="118"
        y="10"
        width="54"
        height="68"
        rx="8"
        stroke="rgba(63,214,255,0.5)"
        strokeWidth={swOuter}
        strokeDasharray={dash}
        fill="rgba(6,31,53,0.5)"
      />
      <line
        x1="118"
        y1="22"
        x2="172"
        y2="22"
        stroke="rgba(63,214,255,0.35)"
        strokeWidth="1"
      />
      <circle cx="125" cy="16" r="1.5" fill="rgba(63,214,255,0.55)" />
      <circle cx="131" cy="16" r="1.5" fill="rgba(63,214,255,0.4)" />
      <circle cx="137" cy="16" r="1.5" fill="rgba(63,214,255,0.3)" />
      <rect
        x="124"
        y="28"
        width="42"
        height="16"
        rx="4"
        stroke="rgba(63,214,255,0.45)"
        strokeWidth={swInner}
      />
      <rect
        x="124"
        y="50"
        width="19"
        height="20"
        rx="4"
        stroke="rgba(63,214,255,0.35)"
        strokeWidth={swInner}
      />
      <rect
        x="147"
        y="50"
        width="19"
        height="20"
        rx="4"
        stroke="rgba(63,214,255,0.35)"
        strokeWidth={swInner}
      />
    </svg>
  );
};

export const StepReviewSvg: React.FC<StepSvgProps> = ({
  className = 'w-full h-auto',
  thin = false,
}) => {
  const swOuter = thin ? '1.5' : '1.25';
  const swInner = thin ? '1.2' : '1.1';
  const swLine = thin ? '1.5' : '2';
  const dash = thin ? undefined : '3 2';

  return (
    <svg
      viewBox="0 0 180 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Preview panel wireframe */}
      <rect
        x="8"
        y="10"
        width="104"
        height="44"
        rx="8"
        stroke="rgba(63,214,255,0.5)"
        strokeWidth={swOuter}
        fill="rgba(6,31,53,0.6)"
      />
      <rect
        x="15"
        y="17"
        width="32"
        height="30"
        rx="5"
        stroke="rgba(63,214,255,0.45)"
        strokeWidth={swInner}
        strokeDasharray={thin ? undefined : '2.5 2'}
      />
      <line
        x1="54"
        y1="23"
        x2="100"
        y2="23"
        stroke="rgba(63,214,255,0.55)"
        strokeWidth={swLine}
        strokeLinecap="round"
      />
      <line
        x1="54"
        y1="32"
        x2="92"
        y2="32"
        stroke="rgba(63,214,255,0.35)"
        strokeWidth={swLine}
        strokeLinecap="round"
      />
      <line
        x1="54"
        y1="40"
        x2="80"
        y2="40"
        stroke="rgba(63,214,255,0.28)"
        strokeWidth={swLine}
        strokeLinecap="round"
      />

      {/* Comment bubble wireframe */}
      <path
        d="M124 12H166C169.314 12 172 14.6863 172 18V38C172 41.3137 169.314 44 166 44H137L127 52V44H124C120.686 44 118 41.3137 118 38V18C118 14.6863 120.686 12 124 12Z"
        stroke="rgba(63,214,255,0.55)"
        strokeWidth={swOuter}
        fill="rgba(6,31,53,0.65)"
      />
      <line
        x1="126"
        y1="24"
        x2="162"
        y2="24"
        stroke="rgba(63,214,255,0.5)"
        strokeWidth={swLine}
        strokeLinecap="round"
      />
      <line
        x1="126"
        y1="32"
        x2="152"
        y2="32"
        stroke="rgba(63,214,255,0.35)"
        strokeWidth={swLine}
        strokeLinecap="round"
      />

      {/* Approve + Request changes button skeletons */}
      <rect
        x="8"
        y="62"
        width="70"
        height="18"
        rx="9"
        stroke="rgba(43,227,139,0.65)"
        strokeWidth={swOuter}
        fill="rgba(43,227,139,0.12)"
      />
      <path
        d="M21 71L24 74L30 68"
        stroke="#2BE38B"
        strokeWidth={thin ? '1.5' : '1.4'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="36"
        y1="71"
        x2="66"
        y2="71"
        stroke="rgba(43,227,139,0.75)"
        strokeWidth={swLine}
        strokeLinecap="round"
      />

      <rect
        x="86"
        y="62"
        width="86"
        height="18"
        rx="9"
        stroke="rgba(63,214,255,0.45)"
        strokeWidth={swOuter}
        strokeDasharray={dash}
        fill="rgba(6,31,53,0.45)"
      />
      <line
        x1="98"
        y1="71"
        x2="160"
        y2="71"
        stroke="rgba(63,214,255,0.45)"
        strokeWidth={swLine}
        strokeLinecap="round"
      />
    </svg>
  );
};

export const StepScheduledSvg: React.FC<StepSvgProps> = ({
  className = 'w-full h-auto',
  thin = false,
}) => {
  const swOuter = thin ? '1.5' : '1.25';
  const swCell = thin ? '1.1' : '1';
  const swLine = thin ? '1.5' : '2.2';

  return (
    <svg
      viewBox="0 0 180 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="22"
        y="10"
        width="136"
        height="68"
        rx="8"
        stroke="rgba(63,214,255,0.5)"
        strokeWidth={swOuter}
        fill="rgba(6,31,53,0.58)"
      />
      <line
        x1="22"
        y1="25"
        x2="158"
        y2="25"
        stroke="rgba(63,214,255,0.35)"
        strokeWidth="1"
      />
      <line
        x1="34"
        y1="17.5"
        x2="72"
        y2="17.5"
        stroke="rgba(63,214,255,0.55)"
        strokeWidth={swLine}
        strokeLinecap="round"
      />

      {/* Row 1 mini grid cells */}
      <rect x="32" y="32" width="20" height="16" rx="4" stroke="rgba(63,214,255,0.35)" strokeWidth={swCell} />
      <rect x="57" y="32" width="20" height="16" rx="4" stroke="rgba(63,214,255,0.45)" strokeWidth={swCell} />
      <rect x="82" y="32" width="20" height="16" rx="4" stroke="rgba(63,214,255,0.35)" strokeWidth={swCell} />
      <rect x="107" y="32" width="20" height="16" rx="4" stroke="rgba(63,214,255,0.35)" strokeWidth={swCell} />
      <rect x="132" y="32" width="16" height="16" rx="4" stroke="rgba(63,214,255,0.28)" strokeWidth={swCell} />

      {/* Row 2 mini grid cells with green check cell */}
      <rect x="32" y="53" width="20" height="16" rx="4" stroke="rgba(63,214,255,0.35)" strokeWidth={swCell} />
      <rect x="57" y="53" width="20" height="16" rx="4" stroke="rgba(63,214,255,0.35)" strokeWidth={swCell} />
      <rect
        x="82"
        y="53"
        width="20"
        height="16"
        rx="4"
        stroke="#2BE38B"
        strokeWidth={swOuter}
        fill="rgba(43,227,139,0.16)"
      />
      <path
        d="M87.5 61L90.5 64L96.5 58"
        stroke="#2BE38B"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="107" y="53" width="20" height="16" rx="4" stroke="rgba(63,214,255,0.45)" strokeWidth={swCell} />
      <rect x="132" y="53" width="16" height="16" rx="4" stroke="rgba(63,214,255,0.28)" strokeWidth={swCell} />

      {/* Tiny scheduled dots */}
      <circle cx="67" cy="40" r="2.2" fill="rgba(63,214,255,0.75)" />
      <circle cx="117" cy="61" r="2.2" fill="rgba(63,214,255,0.75)" />
    </svg>
  );
};

interface PortalWorkflowStepsStripProps {
  compact?: boolean;
}

export const PortalWorkflowStepsStrip: React.FC<PortalWorkflowStepsStripProps> = ({
  compact = false,
}) => {
  const { t } = useI18n();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const svgClass = compact ? 'h-[56px] w-auto max-w-full' : 'w-full h-auto';

  const steps = [
    {
      num: 1,
      titleKey: 'portal.guides.steps.1.title',
      captionKey: 'portal.guides.steps.1.caption',
      svg: <StepAddWorkSvg className={svgClass} thin={compact} />,
    },
    {
      num: 2,
      titleKey: 'portal.guides.steps.2.title',
      captionKey: 'portal.guides.steps.2.caption',
      svg: <StepReviewSvg className={svgClass} thin={compact} />,
    },
    {
      num: 3,
      titleKey: 'portal.guides.steps.3.title',
      captionKey: 'portal.guides.steps.3.caption',
      svg: <StepScheduledSvg className={svgClass} thin={compact} />,
    },
  ];

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const stepWidth = 240 + 12;
    const idx = Math.max(0, Math.min(steps.length - 1, Math.round(Math.abs(el.scrollLeft) / stepWidth)));
    setActiveIndex(idx);
  };

  const scrollToStep = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.children[idx] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    setActiveIndex(idx);
  };

  if (compact) {
    return (
      <div className="max-h-[150px]">
        {/* Desktop compact single row of three small cards */}
        <div className="hidden sm:flex items-stretch justify-center gap-3">
          {steps.map((step) => (
            <div
              key={step.num}
              className="flex-1 max-w-[220px] min-w-0 p-3 max-h-[130px] overflow-hidden rounded-xl border border-brand-cyan/25 bg-brand-navy/45 flex flex-col justify-between gap-1"
            >
              <div className="flex items-center gap-2 min-w-0">
                <CalloutBadge number={step.num} compact />
                <p className="text-[14px] leading-tight font-semibold text-white whitespace-nowrap truncate">
                  {t(step.titleKey)}
                </p>
              </div>
              <div className="h-[56px] flex items-center justify-center shrink-0">
                {step.svg}
              </div>
              <p className="text-[12px] leading-tight text-[var(--text-muted)] whitespace-nowrap truncate">
                {t(step.captionKey)}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile horizontal snap carousel with dots */}
        <div className="sm:hidden">
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {steps.map((step) => (
              <div
                key={`mobile-${step.num}`}
                className="snap-center shrink-0 w-[240px] p-3 max-h-[130px] overflow-hidden rounded-xl border border-brand-cyan/25 bg-brand-navy/45 flex flex-col justify-between gap-1"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <CalloutBadge number={step.num} compact />
                  <p className="text-[14px] leading-tight font-semibold text-white whitespace-nowrap truncate">
                    {t(step.titleKey)}
                  </p>
                </div>
                <div className="h-[56px] flex items-center justify-center shrink-0">
                  {step.svg}
                </div>
                <p className="text-[12px] leading-tight text-[var(--text-muted)] whitespace-nowrap truncate">
                  {t(step.captionKey)}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-1.5 mt-2">
            {steps.map((step, idx) => (
              <button
                key={`dot-${step.num}`}
                type="button"
                aria-label={t(step.titleKey)}
                aria-current={activeIndex === idx ? 'true' : undefined}
                onClick={() => scrollToStep(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  activeIndex === idx ? 'w-4 bg-brand-cyan' : 'w-1.5 bg-brand-cyan/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {steps.map((step) => (
        <div
          key={step.num}
          className="rounded-xl border border-dashed border-brand-cyan/25 bg-brand-navy/45 p-3.5 flex flex-col justify-between gap-2 min-w-0"
        >
          <div className="flex items-center gap-2 min-w-0">
            <CalloutBadge number={step.num} />
            <p className="text-xs sm:text-[13px] font-semibold text-white leading-snug break-words">
              {t(step.titleKey)}
            </p>
          </div>
          <div className="py-0.5">{step.svg}</div>
          <p className="text-[11px] leading-snug text-[var(--text-muted)]">{t(step.captionKey)}</p>
        </div>
      ))}
    </div>
  );
};
