import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';

type PollOptionId = 'not-yet' | 'sometimes' | 'always';

const pollOptionIds: PollOptionId[] = ['not-yet', 'sometimes', 'always'];

const PollFaceIcon: React.FC<{ id: PollOptionId; selected: boolean }> = ({ id, selected }) => {
  const outerFill = selected ? '#2BE38B' : 'none';
  const outerStroke = '#2BE38B';
  const featureStroke = selected ? '#04152A' : '#2BE38B';

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={selected ? 'shrink-0' : 'shrink-0 opacity-60'}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        fill={outerFill}
        stroke={outerStroke}
        strokeWidth="2"
      />
      <circle cx="9" cy="9.5" r="1.2" fill={featureStroke} />
      <circle cx="15" cy="9.5" r="1.2" fill={featureStroke} />
      {id === 'not-yet' && (
        <path
          d="M8.5 16c1-1.3 2.2-1.8 3.5-1.8s2.5.5 3.5 1.8"
          stroke={featureStroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
      {id === 'sometimes' && (
        <line
          x1="8.5"
          y1="15"
          x2="15.5"
          y2="15"
          stroke={featureStroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
      {id === 'always' && (
        <path
          d="M8.5 14.5c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2"
          stroke={featureStroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
};

const BrandPollSection = () => {
  const { t } = useI18n();
  const [selectedId, setSelectedId] = useState<PollOptionId | null>(null);

  const selectedLabel = selectedId ? t(`poll.options.${selectedId}`) : null;

  const buildPollWhatsAppUrl = (answer: string): string => {
    const digits = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');
    const text = t('poll.whatsappMessage', { answer });
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      id="brand-poll"
      className="py-[56px] md:py-[88px] px-4 bg-brand-abyss relative overflow-hidden"
    >
      <div className="container mx-auto">
        <div className="max-w-[760px] mx-auto glass-card rounded-2xl p-6 text-center border border-brand-cyan/20">
          <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1.5">
            {t('poll.eyebrow')}
          </p>
          <h2 className="font-bold text-white mb-2">
            {t('poll.title')}
          </h2>
          <p className="text-sm text-brand-mist mb-5">
            {t('poll.subtitle')}
          </p>

          <div
            className="flex flex-wrap items-center justify-center gap-3"
            role="group"
            aria-label={t('poll.title')}
          >
            {pollOptionIds.map((id) => {
              const label = t(`poll.options.${id}`);
              const isSelected = selectedId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedId(id)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 border ${
                    isSelected
                      ? 'bg-brand-navy border-[#2BE38B] text-[#2BE38B] shadow-[0_0_20px_rgba(43,227,139,0.22)]'
                      : 'bg-brand-navy/80 text-white border-[#2BE38B]/25 hover:border-[#2BE38B]/60 hover:bg-brand-navy'
                  }`}
                >
                  <PollFaceIcon id={id} selected={isSelected} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {selectedLabel && (
            <div className="mt-5 pt-4 border-t border-brand-cyan/15 flex flex-col sm:flex-row items-center justify-center gap-3">
              <p className="text-sm text-brand-mist">
                {t('poll.selectedLabel')}{' '}
                <span className="text-white font-semibold">{selectedLabel}</span>
              </p>
              <a
                href={buildPollWhatsAppUrl(selectedLabel)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-sm px-5 py-2.5 transition-colors"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>{t('poll.cta')}</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BrandPollSection;
