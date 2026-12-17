import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services, type ServiceSlug } from '@/data/services';
import { buildWhatsAppMessageUrl } from '@/data/site';
import ServiceMiniGraphic from '@/components/ServiceMiniGraphic';
import { useI18n } from '@/i18n/useI18n';

interface BentoCardConfig {
  gridClass: string;
  glowClass: string;
  horizontalDesktop?: boolean;
  compactDesktop?: boolean;
}

const bentoConfigBySlug: Record<ServiceSlug, BentoCardConfig> = {
  'social-media': {
    gridClass: 'lg:col-span-2 lg:row-span-2',
    glowClass: 'service-bento-glow--cyan-tr',
  },
  video: {
    gridClass: 'lg:col-span-1 lg:row-span-2',
    glowClass: 'service-bento-glow--green-bl',
  },
  branding: {
    gridClass: 'lg:col-span-1 lg:row-span-1',
    glowClass: 'service-bento-glow--azure-tl',
    compactDesktop: true,
  },
  'web-design': {
    gridClass: 'lg:col-span-1 lg:row-span-1',
    glowClass: 'service-bento-glow--cyan-br',
    compactDesktop: true,
  },
  seo: {
    gridClass: 'lg:col-span-2 lg:row-span-1',
    glowClass: 'service-bento-glow--green-tr',
    horizontalDesktop: true,
  },
  'meta-ads': {
    gridClass: 'lg:col-span-2 lg:row-span-1',
    glowClass: 'service-bento-glow--azure-bl',
    horizontalDesktop: true,
  },
};

const ServicesSection = () => {
  const { t } = useI18n();

  return (
    <section id="services" className="section-padding bg-brand-abyss relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-7">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-1.5">
            {t('servicesSection.eyebrow')}
          </p>
          <h2 className="font-bold mb-2 text-white">
            {t('servicesSection.titleStart')}{' '}
            <span className="text-gradient">{t('servicesSection.titleAccent')}</span>
          </h2>
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto text-sm sm:text-base">
            {t('servicesSection.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[206px] gap-4 max-w-[1120px] mx-auto">
          {services.map((service) => {
            const title = t(`services.${service.slug}.title`);
            const config = bentoConfigBySlug[service.slug];
            const isTall = service.slug === 'social-media' || service.slug === 'video';

            return (
              <article
                key={service.slug}
                data-spotlight
                className={`spotlight-card service-bento-card group flex flex-col ${
                  config.horizontalDesktop ? 'lg:flex-row lg:items-stretch lg:gap-4' : 'gap-2.5'
                } ${
                  config.compactDesktop ? 'p-4 lg:p-3.5' : 'p-4 lg:p-5'
                } max-h-[272px] md:max-h-none ${config.gridClass}`}
              >
                <div
                  aria-hidden="true"
                  className={`service-bento-glow ${config.glowClass}`}
                />

                {/* Mini-graphic slot */}
                <div
                  className={`relative z-10 shrink-0 ${
                    isTall
                      ? 'lg:flex-1 lg:min-h-0'
                      : config.horizontalDesktop
                        ? 'lg:w-[45%] lg:h-full'
                        : ''
                  }`}
                >
                  <ServiceMiniGraphic slug={service.slug} bento />
                </div>

                {/* Copy & Action Links */}
                <div className="relative z-10 flex flex-col flex-1 min-w-0 justify-between gap-2">
                  <Link
                    to={service.path}
                    className="group/link flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-lg"
                  >
                    <h3
                      className={`${
                        config.compactDesktop
                          ? 'text-[16px] lg:text-[15px]'
                          : 'text-[16px] lg:text-[17px]'
                      } leading-[1.25] font-bold text-white group-hover/link:text-brand-cyan transition-colors duration-200 flex items-start justify-between gap-1.5`}
                    >
                      <span
                        className={
                          config.compactDesktop ? 'line-clamp-2 lg:line-clamp-1' : 'line-clamp-2'
                        }
                      >
                        {title}
                      </span>
                      <ArrowRight
                        size={14}
                        className="mt-0.5 text-brand-cyan opacity-85 transition-transform duration-200 group-hover/link:translate-x-1 rtl:rotate-180 rtl:group-hover/link:-translate-x-1 shrink-0 motion-reduce:transition-none motion-reduce:!transform-none"
                        aria-hidden="true"
                      />
                    </h3>

                    <p className="text-[var(--text-muted)] text-[12.5px] lg:text-[13px] leading-[1.4] line-clamp-1 mt-1">
                      {t(`services.${service.slug}.summary`)}
                    </p>
                  </Link>

                  <div className="pt-2 border-t border-brand-cyan/15 flex items-center justify-between gap-2 shrink-0">
                    <Link
                      to={service.path}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-cyan hover:text-white transition-colors whitespace-nowrap"
                    >
                      <span>{t('servicesSection.learnMore')}</span>
                      <ArrowRight
                        size={12}
                        className="rtl:rotate-180 shrink-0"
                        aria-hidden="true"
                      />
                    </Link>

                    <a
                      href={buildWhatsAppMessageUrl(
                        t('messages.whatsappQuote', { service: title })
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glow btn-glow--solid inline-flex items-center justify-center font-semibold text-[11px] px-3 py-1 whitespace-nowrap"
                    >
                      {t('servicesSection.getQuote')}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
