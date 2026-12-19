import React from 'react';
import type { ServiceSlug } from '@/data/services';
import { useI18n } from '@/i18n/useI18n';

interface ServiceBentoSceneProps {
  slug: ServiceSlug;
  hideTags?: boolean;
}

const WAVE_HEIGHTS = [7, 13, 18, 10, 21, 15, 23, 12, 19, 14, 9, 16] as const;

const CursorTag: React.FC<{ label: string; green?: boolean }> = ({ label, green }) => (
  <div className="inline-flex items-start gap-0.5 pointer-events-none select-none">
    <svg width="11" height="11" viewBox="0 0 12 12" fill={green ? '#2BE38B' : '#3FD6FF'} aria-hidden="true" className="shrink-0 -mt-1.5">
      <path d="M1.2 1.2L5 10.6L6.6 6.7L10.6 5.2Z" />
    </svg>
    <span className={`px-2 py-0.5 rounded-full text-[10px] leading-tight font-medium whitespace-nowrap sc-tag ${green ? 'sc-tag--green' : ''}`}>
      {label}
    </span>
  </div>
);

const ServiceBentoScene: React.FC<ServiceBentoSceneProps> = ({ slug, hideTags = false }) => {
  const { t } = useI18n();
  const aria = t(`servicesSection.scenes.${slug}.aria`);
  const wrap = 'service-scene relative w-full h-full select-none pointer-events-none';

  switch (slug) {
    case 'social-media':
      return (
        <div role="img" aria-label={aria} className={wrap}>
          <div className="service-scene-depth-1 absolute end-5 -bottom-4 w-[184px] h-[196px]">
            <div className="absolute inset-0 -translate-x-9 translate-y-3 -rotate-6 rounded-2xl border border-white/10 bg-white/[0.03] opacity-45" />
            <div className="absolute inset-0 -translate-x-4 translate-y-1.5 -rotate-3 rounded-2xl border border-brand-cyan/15 bg-brand-navy/80 opacity-70" />
          </div>

          <div className="service-scene-depth-2 absolute end-3 -bottom-4 w-[184px] h-[196px]">
            <div className="sc-glass w-full h-full rounded-2xl p-3 flex flex-col gap-2.5">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-gradient-to-br from-brand-cyan to-brand-green ring-1 ring-white/25 shrink-0" />
                <div className="space-y-1 flex-1">
                  <span className="block h-1.5 w-16 rounded-full bg-white/40" />
                  <span className="block h-1 w-10 rounded-full bg-brand-cyan/40" />
                </div>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
              </div>

              <div className="flex-1 rounded-xl overflow-hidden border border-brand-cyan/25 bg-gradient-to-br from-brand-cyan/65 via-brand-azure/55 to-brand-cobalt/90">
                <svg viewBox="0 0 180 110" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
                  <circle cx="142" cy="24" r="14" fill="rgba(255,255,255,0.22)" />
                  <path d="M0 110V74Q42 46 86 68T180 48V110Z" fill="rgba(4,21,42,0.45)" />
                  <path d="M0 110V88Q54 64 110 82T180 68V110Z" fill="rgba(43,227,139,0.22)" />
                </svg>
              </div>

              <div className="flex items-center gap-2 pb-1">
                <span className="inline-flex items-center justify-center w-6 h-5 rounded-full bg-brand-green/20 border border-brand-green/45 text-brand-green">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3FD6FF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <span className="ms-auto h-1.5 w-12 rounded-full bg-white/20" />
              </div>
            </div>
          </div>

          <div className="service-scene-depth-3 absolute inset-0">
            <div className="service-float-a absolute end-12 top-3">
              <div className="sc-tile sc-tile--green w-10 h-10 rounded-xl rotate-12 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#2BE38B" aria-hidden="true">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
            </div>
            <div className="service-float-b absolute end-2 top-12">
              <div className="sc-tile w-9 h-9 rounded-xl -rotate-12 flex items-center justify-center">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#3FD6FF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
            </div>
            {!hideTags && (
              <>
                <div className="service-float-b sc-tag-collapsible absolute start-2 bottom-28">
                  <CursorTag label={t('servicesSection.tags.designer')} />
                </div>
                <div className="service-float-c sc-tag-collapsible absolute start-6 bottom-6">
                  <CursorTag label={t('servicesSection.tags.copywriter')} green />
                </div>
              </>
            )}
          </div>
        </div>
      );

    case 'video':
      return (
        <div role="img" aria-label={aria} className={wrap}>
          <div className="service-scene-depth-1 absolute end-3 -bottom-5 w-[156px] h-[242px]">
            <div className="absolute -inset-2 rounded-3xl border border-brand-cyan/15 bg-gradient-to-b from-brand-cyan/10 to-transparent" />
          </div>

          <div className="service-scene-depth-2 absolute end-3 -bottom-5 w-[156px] h-[242px]">
            <div className="sc-glass w-full h-full rounded-3xl p-2.5 flex flex-col justify-between gap-2">
              <span className="mx-auto w-9 h-1 rounded-full bg-white/20 shrink-0" />

              <div className="relative flex-1 min-h-16 rounded-2xl border border-brand-cyan/25 bg-gradient-to-br from-brand-cobalt/80 via-brand-navy to-brand-dark flex items-center justify-center overflow-hidden">
                <div className="w-11 h-11 rounded-full bg-brand-green/15 border border-brand-green/80 flex items-center justify-center shadow-glow-green">
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="#2BE38B" aria-hidden="true">
                    <polygon points="4.5,2.2 14,8 4.5,13.8" />
                  </svg>
                </div>
                <div className="absolute inset-x-2.5 bottom-2 h-1 rounded-full bg-white/15 overflow-hidden">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-brand-cyan to-brand-green" />
                </div>
              </div>

              <svg viewBox="0 0 120 26" className="w-full h-6 shrink-0" aria-hidden="true">
                {WAVE_HEIGHTS.map((h, i) => (
                  <rect
                    key={i}
                    x={4 + i * 10}
                    y={(26 - h) / 2}
                    width="3.2"
                    height={h}
                    rx="1.6"
                    fill={i === 4 || i === 6 ? '#2BE38B' : i % 2 === 0 ? '#3FD6FF' : '#1EA4E0'}
                    fillOpacity={i === 4 || i === 6 ? 1 : i % 2 === 0 ? 0.85 : 0.55}
                  />
                ))}
              </svg>

              <div className="relative grid grid-cols-3 gap-1 pb-2 shrink-0">
                <span className="h-6 rounded-md border border-brand-cyan/30 bg-gradient-to-br from-brand-cyan/35 to-brand-cobalt/70" />
                <span className="h-6 rounded-md border border-brand-green/40 bg-gradient-to-br from-brand-green/30 to-brand-navy/85" />
                <span className="h-6 rounded-md border border-white/15 bg-gradient-to-br from-brand-azure/30 to-brand-dark/85" />
                <span className="absolute top-0 bottom-1.5 left-1/2 w-0.5 rounded-full bg-brand-green shadow-glow-green" />
              </div>
            </div>
          </div>

          {!hideTags && (
            <div className="service-scene-depth-3 sc-tag-collapsible absolute start-2 bottom-28">
              <div className="service-float-a">
                <div className="sc-tile w-10 h-10 rounded-xl -rotate-12 flex items-center justify-center">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#3FD6FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="6" cy="6" r="3" />
                    <circle cx="6" cy="18" r="3" />
                    <path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>
      );

    case 'branding':
      return (
        <div role="img" aria-label={aria} className={wrap}>
          <div className="service-scene-depth-1 absolute -end-6 -bottom-8 w-[176px] h-[176px] flex items-center justify-center">
            <svg viewBox="0 0 180 180" className="w-full h-full" aria-hidden="true">
              <rect x="6" y="6" width="168" height="168" rx="34" fill="none" stroke="#3FD6FF" strokeOpacity="0.08" />
              <rect x="20" y="20" width="140" height="140" rx="28" fill="none" stroke="#3FD6FF" strokeOpacity="0.14" />
              <rect x="34" y="34" width="112" height="112" rx="22" fill="none" stroke="#3FD6FF" strokeOpacity="0.22" />
              <rect x="48" y="48" width="84" height="84" rx="18" fill="none" stroke="#1EA4E0" strokeOpacity="0.32" strokeWidth="1.1" />
              <rect x="61" y="61" width="58" height="58" rx="14" fill="none" stroke="#3FD6FF" strokeOpacity="0.44" strokeWidth="1.2" />
            </svg>
          </div>

          <div className="service-scene-depth-2 absolute end-[54px] bottom-[52px]">
            <div className="sc-glass w-14 h-14 rounded-2xl flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M16 4L27 24H20.8L16 14.8L11.2 24H5Z" fill="#3FD6FF" />
                <path d="M16 18.2L20.2 26H11.8Z" fill="#2BE38B" />
              </svg>
            </div>
          </div>

          <div className="service-scene-depth-3 absolute end-3 bottom-3">
            <div className="service-float-c flex items-center gap-1.5 rounded-full px-2 py-1.5 border border-white/15 bg-brand-dark/90">
              <span className="w-4 h-4 rounded-full bg-brand-cyan ring-1 ring-white/25" />
              <span className="w-4 h-4 rounded-full bg-brand-azure ring-1 ring-white/20" />
              <span className="w-4 h-4 rounded-full bg-brand-cobalt ring-1 ring-white/20" />
              <span className="w-4 h-4 rounded-full bg-brand-navy ring-1 ring-brand-cyan/40" />
            </div>
          </div>
        </div>
      );

    case 'web-design':
      return (
        <div role="img" aria-label={aria} className={wrap}>
          <div className="service-scene-depth-2 absolute -end-7 -bottom-4 w-[198px] h-[126px]">
            <div className="sc-glass w-full h-full rounded-2xl overflow-hidden flex flex-col">
              <div className="px-2.5 py-1.5 border-b border-white/10 bg-white/[0.03] flex items-center gap-1.5 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
                <span className="w-1.5 h-1.5 rounded-full bg-brand-azure" />
                <span className="ms-1.5 h-2 w-20 rounded-full bg-white/10 border border-white/10" />
              </div>

              <div className="p-2 flex-1 flex flex-col gap-1.5">
                <div className="h-9 rounded-lg border border-brand-cyan/25 bg-gradient-to-r from-brand-cobalt/80 via-brand-azure/45 to-brand-cyan/30 px-2 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="block h-1.5 w-14 rounded-full bg-white/45" />
                    <span className="block h-1 w-9 rounded-full bg-white/25" />
                  </div>
                  <span className="h-3 w-8 rounded-full bg-brand-green/80" />
                </div>

                <div className="grid grid-cols-2 gap-1.5 flex-1">
                  <span className="rounded-md bg-white/[0.06] border border-white/10" />
                  <span className="rounded-md bg-brand-cyan/10 border border-brand-cyan/20" />
                  <span className="rounded-md bg-brand-azure/10 border border-white/10" />
                  <span className="rounded-md bg-white/[0.05] border border-white/10" />
                </div>
              </div>
            </div>
          </div>

          <div className="service-scene-depth-3 absolute inset-0">
            {!hideTags && (
              <>
                <div className="service-float-a sc-tag-collapsible absolute start-2 bottom-[78px]">
                  <CursorTag label={t('servicesSection.tags.design')} />
                </div>
                <div className="service-float-b sc-tag-collapsible absolute start-4 bottom-3">
                  <CursorTag label={t('servicesSection.tags.developer')} green />
                </div>
              </>
            )}
            <div className="service-float-c absolute end-2 bottom-[88px]">
              <div className="sc-tile w-8 h-8 rounded-lg rotate-6 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3FD6FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      );

    case 'seo':
      return (
        <div role="img" aria-label={aria} className={wrap}>
          <div className="service-scene-depth-1 absolute -end-4 -bottom-6 w-[250px] h-[160px]">
            <svg viewBox="0 0 240 150" className="w-full h-full" aria-hidden="true">
              <path d="M30 146A90 90 0 0 1 210 146" fill="none" stroke="#3FD6FF" strokeOpacity="0.14" />
              <path d="M56 146A64 64 0 0 1 184 146" fill="none" stroke="#3FD6FF" strokeOpacity="0.22" />
              <path d="M82 146A38 38 0 0 1 158 146" fill="none" stroke="#1EA4E0" strokeOpacity="0.3" />
              <circle cx="72" cy="86" r="2.5" fill="#3FD6FF" fillOpacity="0.7" />
              <circle cx="152" cy="64" r="3" fill="#2BE38B" fillOpacity="0.75" />
              <circle cx="192" cy="108" r="2" fill="#3FD6FF" fillOpacity="0.55" />
            </svg>
          </div>

          <div className="service-scene-depth-2 absolute end-5 -bottom-2 w-[228px] space-y-2">
            <div className="sc-glass h-8 rounded-full px-3 flex items-center gap-2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3FD6FF" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <span className="h-1.5 w-24 rounded-full bg-white/35" />
              <span className="ms-auto w-1.5 h-1.5 rounded-full bg-brand-cyan/70" />
            </div>

            <div className="rounded-2xl border border-white/15 bg-brand-navy/90 p-2 space-y-1.5">
              <div className="rounded-lg border border-brand-green/40 bg-brand-green/10 px-2.5 py-1.5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-green shadow-glow-green shrink-0" />
                <div className="space-y-1 flex-1">
                  <span className="block h-1.5 w-24 rounded-full bg-white/65" />
                  <span className="block h-1 w-14 rounded-full bg-brand-green/45" />
                </div>
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="#2BE38B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 13V3M4 7l4-4 4 4" />
                </svg>
              </div>
              <div className="px-2.5 py-1 flex items-center gap-2 opacity-65">
                <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
                <span className="h-1.5 w-20 rounded-full bg-white/25" />
              </div>
              <div className="px-2.5 py-1 flex items-center gap-2 opacity-40">
                <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
                <span className="h-1.5 w-16 rounded-full bg-white/20" />
              </div>
            </div>
          </div>

          <div className="service-scene-depth-3 absolute end-2 bottom-2.5">
            <div className="service-float-b sc-tile w-24 h-14 rounded-xl p-2">
              <svg viewBox="0 0 76 38" className="w-full h-full overflow-visible" aria-hidden="true">
                <path d="M2 34L20 27 38 29 56 16 72 6V36H2Z" fill="#3FD6FF" fillOpacity="0.18" />
                <polyline fill="none" stroke="#3FD6FF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" points="2,34 20,27 38,29 56,16 72,6" />
                <circle cx="72" cy="6" r="3.4" fill="#2BE38B" />
              </svg>
            </div>
          </div>
        </div>
      );

    case 'meta-ads':
      return (
        <div role="img" aria-label={aria} className={wrap}>
          <div className="service-scene-depth-1 absolute start-1 bottom-4 w-[110px] h-[112px]">
            <svg viewBox="0 0 110 112" className="w-full h-full overflow-visible" aria-hidden="true">
              <path d="M34 22C66 22 74 48 108 52" fill="none" stroke="#3FD6FF" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="3 4" />
              <path d="M26 58H108" fill="none" stroke="#2BE38B" strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="3 4" />
              <path d="M38 92C66 92 76 68 108 66" fill="none" stroke="#1EA4E0" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="3 4" />
              <g transform="translate(20 22)">
                <circle r="13" fill="#08243E" stroke="#3FD6FF" strokeOpacity="0.42" strokeWidth="1.2" />
                <circle cy="-3" r="3.2" fill="#3FD6FF" />
                <path d="M-5.5 6C-5.5 2.5 5.5 2.5 5.5 6" fill="none" stroke="#3FD6FF" strokeWidth="1.6" strokeLinecap="round" />
              </g>
              <g transform="translate(13 58)">
                <circle r="12" fill="#072629" stroke="#2BE38B" strokeOpacity="0.45" strokeWidth="1.2" />
                <circle cy="-2.8" r="3" fill="#2BE38B" />
                <path d="M-5 5.5C-5 2.2 5 2.2 5 5.5" fill="none" stroke="#2BE38B" strokeWidth="1.6" strokeLinecap="round" />
              </g>
              <g transform="translate(24 92)">
                <circle r="12" fill="#08243E" stroke="#1EA4E0" strokeOpacity="0.42" strokeWidth="1.2" />
                <circle cy="-2.8" r="3" fill="#1EA4E0" />
                <path d="M-5 5.5C-5 2.2 5 2.2 5 5.5" fill="none" stroke="#1EA4E0" strokeWidth="1.6" strokeLinecap="round" />
              </g>
            </svg>
          </div>

          <div className="service-scene-depth-2 absolute -end-2 -bottom-2 w-[178px]">
            <div className="sc-glass rounded-2xl p-2.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded-full bg-brand-cyan/15 border border-brand-cyan/35 text-[10px] font-medium text-brand-cyan leading-none">
                  {t('servicesSection.tags.sponsored')}
                </span>
                <span className="flex gap-0.5" aria-hidden="true">
                  <span className="w-1 h-1 rounded-full bg-white/35" />
                  <span className="w-1 h-1 rounded-full bg-white/35" />
                  <span className="w-1 h-1 rounded-full bg-white/35" />
                </span>
              </div>

              <div className="h-14 rounded-xl border border-brand-cyan/25 bg-gradient-to-br from-brand-cobalt/85 via-brand-azure/50 to-brand-cyan/35 overflow-hidden">
                <svg viewBox="0 0 140 56" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 56V36Q40 16 84 32T140 20V56Z" fill="rgba(4,21,42,0.42)" />
                  <circle cx="114" cy="14" r="7" fill="rgba(43,227,139,0.45)" />
                </svg>
              </div>

              <div className="flex items-center justify-between gap-2 pb-1">
                <div className="space-y-1 flex-1">
                  <span className="block h-1.5 w-20 rounded-full bg-white/45" />
                  <span className="block h-1 w-12 rounded-full bg-white/20" />
                </div>
                <span className="h-5 w-11 rounded-full bg-brand-green/85 shrink-0" />
              </div>
            </div>
          </div>

          <div className="service-scene-depth-3 absolute inset-0">
            <div className="service-float-a absolute start-[94px] bottom-[126px]">
              <div className="sc-tile sc-tile--green inline-flex items-center gap-1 px-2.5 py-1 rounded-full">
                <span className="text-[10px] font-semibold tracking-wide text-white">{t('servicesSection.tags.cpl')}</span>
                <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="#2BE38B" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 3v10M4.5 9.5 8 13l3.5-3.5" />
                </svg>
              </div>
            </div>
            <div className="service-float-c absolute end-3 bottom-[134px]">
              <div className="sc-tile inline-flex items-center gap-1 px-2.5 py-1 rounded-full">
                <span className="text-[10px] font-semibold tracking-wide text-white">{t('servicesSection.tags.ctr')}</span>
                <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="#3FD6FF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 13V3M4.5 6.5 8 3l3.5 3.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      );
  }
};

export default ServiceBentoScene;
