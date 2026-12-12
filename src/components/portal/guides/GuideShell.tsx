import React from 'react';
import { useI18n } from '@/i18n/useI18n';

interface GuideCardFrameProps {
  children: React.ReactNode;
  className?: string;
}

export const GuideCardFrame: React.FC<GuideCardFrameProps> = ({ children, className = '' }) => {
  const { t } = useI18n();

  return (
    <div
      className={`rounded-2xl border border-dashed border-brand-cyan/30 bg-brand-abyss/55 p-4 sm:p-5 space-y-4 ${className}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-dashed border-brand-cyan/45 bg-brand-cyan/10 text-[11px] font-semibold text-brand-cyan shrink-0">
          {t('portal.sampleBadge')}
        </span>
        <span className="text-xs text-brand-mist">{t('portal.guides.exampleCaption')}</span>
      </div>
      {children}
    </div>
  );
};

export const CalloutBadge: React.FC<{ number: number; compact?: boolean }> = ({
  number,
  compact = false,
}) => (
  <span
    className={`inline-flex items-center justify-center rounded-full bg-brand-cyan/15 border border-brand-cyan/45 font-bold text-brand-cyan tabular-nums shrink-0 ${
      compact ? 'w-[18px] h-[18px] text-[10px]' : 'w-5 h-5 text-[11px]'
    }`}
  >
    {number}
  </span>
);
