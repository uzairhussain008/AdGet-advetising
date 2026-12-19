import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services, type ServiceSlug } from '@/data/services';
import { buildWhatsAppMessageUrl } from '@/data/site';
import ServiceBentoScene from '@/components/services/ServiceBentoScene';
import { useI18n } from '@/i18n/useI18n';

interface BentoCardConfig {
  gridClass: string;
  glowClass: string;
  isOneByOne: boolean;
  isLarge: boolean;
  cardClass: string;
  copyClass: string;
  sceneZoneClass: string;
  sceneScaleClass: string;
  descClampClass: string;
  hideTags?: boolean;
}

const bentoConfigBySlug: Record<ServiceSlug, BentoCardConfig> = {
  'social-media': {
    gridClass: 'lg:col-span-2 lg:row-span-2',
    glowClass: 'service-bento-glow--cyan-tr',
    isOneByOne: false,
    isLarge: true,
    cardClass: 'flex flex-col justify-between md:min-h-[300px] lg:min-h-0',
    copyClass: 'p-5 lg:p-5 lg:w-[48%] lg:h-full',
    sceneZoneClass:
      'relative ms-auto w-[58%] max-w-[58%] h-[150px] md:h-[168px] lg:absolute lg:end-0 lg:bottom-0 lg:w-[52%] lg:h-[68%]',
    sceneScaleClass: 'scale-[0.6] md:scale-[0.66] lg:scale-[0.86] xl:scale-[0.98]',
    descClampClass: 'line-clamp-3',
  },
  video: {
    gridClass: 'lg:col-span-1 lg:row-span-2',
    glowClass: 'service-bento-glow--green-bl',
    isOneByOne: false,
    isLarge: true,
    cardClass: 'flex flex-col justify-between md:min-h-[300px] lg:min-h-0',
    copyClass: 'p-5 lg:p-4 lg:h-[42%]',
    sceneZoneClass:
      'relative ms-auto w-[58%] max-w-[58%] h-[156px] md:h-[172px] lg:absolute lg:end-0 lg:bottom-0 lg:w-[58%] lg:h-[58%]',
    sceneScaleClass: 'scale-[0.58] md:scale-[0.64] lg:scale-[0.6] xl:scale-[0.72]',
    descClampClass: 'line-clamp-3',
    hideTags: true,
  },
  branding: {
    gridClass: 'lg:col-span-1 lg:row-span-1',
    glowClass: 'service-bento-glow--azure-tl',
    isOneByOne: true,
    isLarge: false,
    cardClass: 'flex flex-col justify-between md:min-h-[250px] lg:min-h-0',
    copyClass: 'p-4 pb-2 lg:p-4 lg:pb-0 lg:h-[58%]',
    sceneZoneClass:
      'relative ms-auto w-[58%] max-w-[58%] h-[102px] max-h-[42%] lg:absolute lg:end-0 lg:bottom-0 lg:w-[58%] lg:h-[42%]',
    sceneScaleClass: 'scale-[0.64] lg:scale-[0.66]',
    descClampClass: 'line-clamp-2',
    hideTags: true,
  },
  'web-design': {
    gridClass: 'lg:col-span-1 lg:row-span-1',
    glowClass: 'service-bento-glow--cyan-br',
    isOneByOne: true,
    isLarge: false,
    cardClass: 'flex flex-col justify-between md:min-h-[250px] lg:min-h-0',
    copyClass: 'p-4 pb-2 lg:p-4 lg:pb-0 lg:h-[58%]',
    sceneZoneClass:
      'relative ms-auto w-[58%] max-w-[58%] h-[102px] max-h-[42%] lg:absolute lg:end-0 lg:bottom-0 lg:w-[58%] lg:h-[42%]',
    sceneScaleClass: 'scale-[0.56] sm:scale-[0.62] lg:scale-[0.56] xl:scale-[0.62]',
    descClampClass: 'line-clamp-2',
    hideTags: true,
  },
  seo: {
    gridClass: 'lg:col-span-2 lg:row-span-1',
    glowClass: 'service-bento-glow--green-tr',
    isOneByOne: false,
    isLarge: true,
    cardClass: 'flex flex-col justify-between md:min-h-[250px] lg:min-h-0',
    copyClass: 'p-5 lg:p-5 lg:w-[48%] lg:h-full',
    sceneZoneClass:
      'relative ms-auto w-[58%] max-w-[58%] h-[132px] md:h-[144px] lg:absolute lg:end-0 lg:bottom-0 lg:w-[52%] lg:h-full',
    sceneScaleClass: 'scale-[0.66] md:scale-[0.72] lg:scale-[0.86] xl:scale-[0.96]',
    descClampClass: 'line-clamp-3',
  },
  'meta-ads': {
    gridClass: 'lg:col-span-2 lg:row-span-1',
    glowClass: 'service-bento-glow--azure-bl',
    isOneByOne: false,
    isLarge: true,
    cardClass: 'flex flex-col justify-between md:min-h-[250px] lg:min-h-0',
    copyClass: 'p-5 lg:p-5 lg:w-[48%] lg:h-full',
    sceneZoneClass:
      'relative ms-auto w-[58%] max-w-[58%] h-[132px] md:h-[144px] lg:absolute lg:end-0 lg:bottom-0 lg:w-[52%] lg:h-full',
    sceneScaleClass: 'scale-[0.62] md:scale-[0.68] lg:scale-[0.82] xl:scale-[0.94]',
    descClampClass: 'line-clamp-3',
  },
};

const ServicesSection: React.FC = () => {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(true);
  const [isDocHidden, setIsDocHidden] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined') return;

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          setIsInView(entries.some((entry) => entry.isIntersecting));
        },
        { threshold: 0.01 }
      );
      observer.observe(el);
    }

    const onVisibility = () => {
      setIsDocHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const isPaused = !isInView || isDocHidden;

  return (
    <section
      ref={sectionRef}
      id="services"
      className={`section-padding bg-brand-abyss relative ${isPaused ? 'is-paused' : ''}`}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[250px] gap-4 max-w-[1160px] mx-auto">
          {services.map((service) => {
            const title = t(`services.${service.slug}.title`);
            const summary = t(`services.${service.slug}.summary`);
            const config = bentoConfigBySlug[service.slug];

            return (
              <article
                key={service.slug}
                className={`service-bento-card group ${config.cardClass} ${config.gridClass}`}
              >
                <div
                  aria-hidden="true"
                  className={`service-bento-glow ${config.glowClass}`}
                />

                {/* Zone 1: Text & Actions (higher z-index, zero overlap) */}
                <div
                  className={`relative z-20 flex flex-col items-start text-start min-w-0 ${config.copyClass}`}
                >
                  <div className="min-w-0 w-full">
                    <Link
                      to={service.path}
                      className="group/title inline-block max-w-full rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B2E]"
                    >
                      <h3
                        className={`${
                          config.isOneByOne
                            ? 'text-[17px] leading-[1.2]'
                            : 'text-[20px] lg:text-[22px] leading-[1.22]'
                        } font-medium tracking-[-0.015em] text-white group-hover/title:text-brand-cyan transition-colors duration-200 line-clamp-2`}
                      >
                        {title}
                      </h3>
                    </Link>

                    <p
                      className={`mt-1.5 ${
                        config.isOneByOne
                          ? 'text-[13px] leading-[1.35]'
                          : 'text-[14px] leading-[1.45]'
                      } text-[var(--text-muted)] ${config.descClampClass}`}
                    >
                      {summary}
                    </p>
                  </div>

                  {/* Single row at bottom-left of text zone with 12px gap; stacks only below 240px card width */}
                  <div className="service-bento-actions mt-auto pt-3">
                    <Link
                      to={service.path}
                      className="btn-glow btn-glow--cyan inline-flex items-center gap-1 px-3 py-1.5 text-[11.5px] font-medium text-white hover:text-brand-cyan whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B2E]"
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
                      className="btn-glow btn-glow--solid inline-flex items-center justify-center font-semibold text-[11.5px] px-3 py-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2BE38B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B2E]"
                    >
                      {t('servicesSection.getQuote')}
                    </a>
                  </div>
                </div>

                {/* Zone 2: Clipped Bottom-Right Scene with Left-Edge Fade */}
                <div
                  className={`${config.sceneZoneClass} z-10 pointer-events-none overflow-hidden service-scene-mask`}
                >
                  <div
                    className={`service-scene-anchor sc-stage-${service.slug} ${config.sceneScaleClass}`}
                  >
                    <ServiceBentoScene slug={service.slug} hideTags={config.hideTags} />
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
