import React from 'react';
import { CalloutBadge, GuideCardFrame } from './GuideShell';
import { useI18n } from '@/i18n/useI18n';

const dots = [
  { col: 1, row: 0, color: '#3FD6FF' },
  { col: 3, row: 0, color: '#2BE38B' },
  { col: 5, row: 0, color: '#3FD6FF' },
  { col: 0, row: 1, color: '#2BE38B' },
  { col: 2, row: 1, color: '#3FD6FF' },
  { col: 4, row: 1, color: '#FBBF24' },
  { col: 6, row: 1, color: '#3FD6FF' },
  { col: 1, row: 2, color: '#2BE38B' },
  { col: 3, row: 2, color: '#3FD6FF' },
  { col: 5, row: 2, color: '#2BE38B' },
  { col: 2, row: 3, color: '#3FD6FF' },
  { col: 4, row: 3, color: '#FBBF24' },
  { col: 6, row: 3, color: '#2BE38B' },
];

export const CalendarGuide: React.FC = () => {
  const { t } = useI18n();

  return (
    <GuideCardFrame>
      <div className="rounded-xl border border-dashed border-brand-cyan/25 bg-brand-navy/40 p-3.5 sm:p-4 space-y-3.5">
        <svg
          viewBox="0 0 600 206"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          aria-hidden="true"
        >
          {/* Outer month container */}
          <rect
            x="2"
            y="2"
            width="596"
            height="202"
            rx="12"
            stroke="rgba(63,214,255,0.42)"
            strokeWidth="1.25"
            strokeDasharray="4 3"
            fill="rgba(2,9,17,0.55)"
          />

          {/* Top month header */}
          <line
            x1="20"
            y1="22"
            x2="132"
            y2="22"
            stroke="rgba(63,214,255,0.55)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <line
            x1="2"
            y1="38"
            x2="598"
            y2="38"
            stroke="rgba(63,214,255,0.25)"
            strokeWidth="1"
          />

          {/* 7 x 4 month grid */}
          {Array.from({ length: 4 }).map((_, row) =>
            Array.from({ length: 7 }).map((__, col) => {
              const x = 16 + col * 82;
              const y = 48 + row * 37;
              const dot = dots.find((d) => d.row === row && d.col === col);
              return (
                <g key={`${row}-${col}`}>
                  <rect
                    x={x}
                    y={y}
                    width="74"
                    height="30"
                    rx="6"
                    stroke={dot ? 'rgba(63,214,255,0.42)' : 'rgba(63,214,255,0.24)'}
                    strokeWidth="1"
                    fill={dot ? 'rgba(6,31,53,0.65)' : 'rgba(6,31,53,0.3)'}
                  />
                  <line
                    x1={x + 8}
                    y1={y + 9}
                    x2={x + 22}
                    y2={y + 9}
                    stroke="rgba(63,214,255,0.35)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  {dot && (
                    <>
                      <circle cx={x + 12} cy={y + 21} r="3.5" fill={dot.color} />
                      <line
                        x1={x + 20}
                        y1={y + 21}
                        x2={x + 58}
                        y2={y + 21}
                        stroke="rgba(63,214,255,0.4)"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </>
                  )}
                </g>
              );
            })
          )}
        </svg>

        {/* Legend + callout */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-4 text-xs text-brand-mist">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan shrink-0" aria-hidden="true" />
              <span>{t('portal.guides.calendar.legendPost')}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2BE38B] shrink-0" aria-hidden="true" />
              <span>{t('portal.guides.calendar.legendReel')}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0" aria-hidden="true" />
              <span>{t('portal.guides.calendar.legendMilestone')}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-white/90">
            <CalloutBadge number={1} />
            <span>{t('portal.guides.calendar.callout')}</span>
          </div>
        </div>
      </div>
    </GuideCardFrame>
  );
};
