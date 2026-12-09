import React from 'react';
import { GuideCardFrame } from './GuideShell';
import { PortalWorkflowStepsStrip } from './PortalWorkflowSteps';
import { useI18n } from '@/i18n/useI18n';

export const ThisMonthGuide: React.FC = () => {
  const { t } = useI18n();

  return (
    <GuideCardFrame>
      <PortalWorkflowStepsStrip />

      {/* Wireframe of three monthly progress bars (Posts, Reels, Website stepper) */}
      <div className="rounded-xl border border-dashed border-brand-cyan/25 bg-brand-navy/40 p-3.5 space-y-2.5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Posts progress wireframe */}
          <div className="rounded-xl border border-dashed border-brand-cyan/30 bg-brand-abyss/50 p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-white/80">
                {t('portal.dashboard.postsTitle')}
              </span>
              <span className="h-2.5 w-10 rounded-full bg-brand-cyan/25" aria-hidden="true" />
            </div>
            <svg viewBox="0 0 180 14" fill="none" className="w-full h-3.5" aria-hidden="true">
              <rect
                x="1"
                y="3"
                width="178"
                height="8"
                rx="4"
                stroke="rgba(63,214,255,0.4)"
                strokeWidth="1"
              />
              <rect x="2" y="4" width="106" height="6" rx="3" fill="rgba(63,214,255,0.45)" />
            </svg>
            <div className="h-2 w-2/3 rounded-full bg-brand-cyan/15" aria-hidden="true" />
          </div>

          {/* Reels progress wireframe */}
          <div className="rounded-xl border border-dashed border-brand-cyan/30 bg-brand-abyss/50 p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-white/80">
                {t('portal.dashboard.reelsTitle')}
              </span>
              <span className="h-2.5 w-10 rounded-full bg-brand-cyan/25" aria-hidden="true" />
            </div>
            <svg viewBox="0 0 180 14" fill="none" className="w-full h-3.5" aria-hidden="true">
              <rect
                x="1"
                y="3"
                width="178"
                height="8"
                rx="4"
                stroke="rgba(63,214,255,0.4)"
                strokeWidth="1"
              />
              <rect x="2" y="4" width="84" height="6" rx="3" fill="rgba(43,227,139,0.5)" />
            </svg>
            <div className="h-2 w-1/2 rounded-full bg-brand-cyan/15" aria-hidden="true" />
          </div>

          {/* Website stepper wireframe */}
          <div className="rounded-xl border border-dashed border-brand-cyan/30 bg-brand-abyss/50 p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-white/80">
                {t('portal.dashboard.websiteTitle')}
              </span>
              <span className="h-2.5 w-12 rounded-full bg-brand-cyan/25" aria-hidden="true" />
            </div>
            <svg viewBox="0 0 180 18" fill="none" className="w-full h-4.5" aria-hidden="true">
              <rect x="1" y="2" width="32" height="14" rx="4" stroke="rgba(63,214,255,0.45)" strokeWidth="1" fill="rgba(63,214,255,0.14)" />
              <rect x="37" y="2" width="32" height="14" rx="4" stroke="rgba(63,214,255,0.45)" strokeWidth="1" fill="rgba(63,214,255,0.14)" />
              <rect x="73" y="2" width="32" height="14" rx="4" stroke="#3FD6FF" strokeWidth="1.2" fill="rgba(63,214,255,0.28)" />
              <rect x="109" y="2" width="32" height="14" rx="4" stroke="rgba(63,214,255,0.28)" strokeWidth="1" strokeDasharray="2.5 2" />
              <rect x="145" y="2" width="34" height="14" rx="4" stroke="rgba(63,214,255,0.28)" strokeWidth="1" strokeDasharray="2.5 2" />
            </svg>
            <div className="h-2 w-3/4 rounded-full bg-brand-cyan/15" aria-hidden="true" />
          </div>
        </div>

        <p className="text-xs text-brand-mist text-center">
          {t('portal.guides.thisMonth.progressCaption')}
        </p>
      </div>
    </GuideCardFrame>
  );
};
