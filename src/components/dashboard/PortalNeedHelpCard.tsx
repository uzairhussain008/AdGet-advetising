import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { buildPortalHelpLinks } from '@/lib/portalHelp';
import type { PortalGhostSample } from '@/data/portalSamples';
import { useI18n } from '@/i18n/useI18n';

interface PortalNeedHelpCardProps {
  clientName?: string | null;
  plan?: string | null;
}

export const PortalNeedHelpCard: React.FC<PortalNeedHelpCardProps> = ({
  clientName,
  plan,
}) => {
  const { t } = useI18n();
  const { whatsAppHref, emailHref } = buildPortalHelpLinks(clientName, plan, t);

  return (
    <section
      aria-label={t('portal.needHelp.aria')}
      className="rounded-2xl bg-brand-navy/85 border border-brand-cyan/20 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div className="min-w-0">
        <h2 className="text-base font-bold text-white">{t('portal.needHelp.title')}</h2>
        <p className="text-xs sm:text-sm text-brand-mist mt-0.5">
          {t('portal.needHelp.subtitle')}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <a
          href={whatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-glow btn-glow--solid inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 font-semibold text-sm whitespace-nowrap"
        >
          <MessageCircle size={15} aria-hidden="true" />
          <span>{t('portal.shell.whatsapp')}</span>
        </a>
        <a
          href={emailHref}
          className="btn-glow btn-glow--cyan inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-white hover:text-brand-cyan font-semibold text-sm whitespace-nowrap"
        >
          <Mail size={15} className="text-brand-cyan" aria-hidden="true" />
          <span>{t('portal.shell.email')}</span>
        </a>
      </div>
    </section>
  );
};

export const PortalGhostSampleCard: React.FC<{ sample: PortalGhostSample }> = ({ sample }) => {
  const { t } = useI18n();

  return (
    <div className="rounded-xl border border-dashed border-brand-cyan/30 bg-brand-abyss/40 p-4 space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full border border-dashed border-brand-mist/45 text-[11px] font-medium text-brand-mist shrink-0">
            {t('portal.sampleBadge')}
          </span>
          <p className="text-sm font-medium text-brand-mist">
            {t(`portal.samples.${sample.id}.title`)}
          </p>
        </div>
        {sample.meta && (
          <span className="text-xs text-brand-mist/75">
            {t(`portal.samples.${sample.id}.meta`)}
          </span>
        )}
      </div>
      <p className="text-xs text-brand-mist/85 leading-relaxed">
        {t(`portal.samples.${sample.id}.explanation`)}
      </p>
    </div>
  );
};
