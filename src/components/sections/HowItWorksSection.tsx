import React from 'react';
import { ArrowRight, CheckCircle2, ClipboardList, FileCheck2, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/useI18n';

const steps = [
  {
    step: '01',
    icon: ClipboardList,
    portalLink: false,
  },
  {
    step: '02',
    icon: FileCheck2,
    portalLink: false,
  },
  {
    step: '03',
    icon: RefreshCw,
    portalLink: false,
  },
  {
    step: '04',
    icon: CheckCircle2,
    portalLink: true,
  },
];

const HowItWorksSection = () => {
  const { t } = useI18n();

  return (
    <section id="how-it-works" className="section-padding bg-brand-navy/60 border-y border-brand-cyan/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
            {t('howItWorks.eyebrow')}
          </p>
          <h2 className="font-bold mb-3 text-white">
            {t('howItWorks.titleStart')}{' '}
            <span className="text-gradient">{t('howItWorks.titleAccent')}</span>
          </h2>
          <p className="text-brand-mist max-w-2xl mx-auto text-base">
            {t('howItWorks.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.step}
                className="glass-card p-5 rounded-2xl card-highlight group flex flex-col"
              >
                <div className="flex items-center justify-between mb-3.5">
                  <div className="w-9 h-9 rounded-lg bg-brand-cyan/15 border border-brand-cyan/25 flex items-center justify-center text-brand-cyan group-hover:bg-brand-cyan group-hover:text-brand-abyss transition-colors duration-200">
                    <IconComponent size={17} aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold tracking-wider text-brand-cyan/80 tabular-nums">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-lg font-bold mb-1.5 text-white">
                  {t(`howItWorks.steps.${index}.title`)}
                </h3>

                <p className="text-brand-mist text-sm leading-relaxed flex-grow">
                  {t(`howItWorks.steps.${index}.description`)}
                </p>

                {item.portalLink && (
                  <div className="mt-3.5 pt-3 border-t border-brand-cyan/15">
                    <Link
                      to="/dashboard/login/"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-cyan hover:text-white transition-colors"
                    >
                      <span>{t('howItWorks.openPortal')}</span>
                      <ArrowRight size={14} className="rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
