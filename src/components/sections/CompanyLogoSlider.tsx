import React from 'react';
import { clients } from '@/data/clients';
import { SHOW_CLIENT_PLACEHOLDERS } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';

const CompanyLogoSlider = () => {
  const { t } = useI18n();
  const hasRealClients = clients.length > 0;

  if (!hasRealClients && !SHOW_CLIENT_PLACEHOLDERS) {
    return null;
  }

  const placeholderSlots = Array.from({ length: 6 }, (_, index) => ({
    id: `placeholder-slot-${index + 1}`,
    name: t('brandsSlider.placeholderLogo'),
  }));

  const items = hasRealClients ? clients : placeholderSlots;

  const renderSlot = (item: (typeof items)[number], keyPrefix: string) => (
    <div
      key={`${keyPrefix}-${item.id}`}
      className="flex-shrink-0 w-40 h-14 rounded-[14px] border border-[var(--glass-border)] bg-[var(--surface-1)]/70 shadow-[inset_0_1px_0_var(--glass-top-edge)] flex items-center justify-center px-4 mx-2.5"
    >
      {'logoUrl' in item && item.logoUrl ? (
        <img
          src={item.logoUrl}
          alt={item.name}
          width={140}
          height={48}
          loading="lazy"
          className="max-h-9 w-auto object-contain"
        />
      ) : (
        <span className="text-xs font-medium tracking-wide text-brand-mist">
          {item.name}
        </span>
      )}
    </div>
  );

  return (
    <section
      aria-label={t('brandsSlider.sectionAria')}
      className="pt-[20px] pb-6 bg-brand-navy/60 border-y border-brand-cyan/15 overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <p className="text-center text-xs font-medium leading-normal tracking-wider text-brand-cyan mb-4">
          {t('brandsSlider.eyebrow')}
        </p>

        <div className="marquee-wrapper">
          <div className="marquee-track">
            <div className="flex items-center">
              {items.map((item) => renderSlot(item, 'primary'))}
            </div>
            <div className="flex items-center" aria-hidden="true">
              {items.map((item) => renderSlot(item, 'duplicate'))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyLogoSlider;
