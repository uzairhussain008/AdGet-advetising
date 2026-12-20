import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { services, type ServiceSlug } from '@/data/services';
import { buildWhatsAppMessageUrl } from '@/data/site';
import ServiceBentoScene from '@/components/services/ServiceBentoScene';
import { Button } from '@/components/ui/Button';
import { useI18n } from '@/i18n/useI18n';

interface BentoCardConfig {
  gridClass: string;
  glowClass: string;
  isLarge: boolean;
  isOneByOne: boolean;
  cardClass: string;
  copyClass: string;
  sceneClass: string;
  descClampClass: string;
  cardTitleKey?: string;
  hideTags?: boolean;
}

const bentoConfigBySlug: Record<ServiceSlug, BentoCardConfig> = {
  'social-media': {
    gridClass: 'lg:col-span-2 lg:row-span-2',
    glowClass: 'service-bento-glow--cyan-tr',
    isLarge: true,
    isOneByOne: false,
    cardClass: 'min-h-[340px] sm:min-h-[360px] lg:min-h-0 lg:h-auto',
    copyClass: 'p-4 sm:p-5 w-full lg:w-[55%] lg:max-w-[55%]',
    sceneClass: 'service-cq-social-media service-scene-mask',
    descClampClass: 'line-clamp-3',
    cardTitleKey: 'services.social-media.cardTitle',
  },
  video: {
    gridClass: 'lg:col-span-1 lg:row-span-2',
    glowClass: 'service-bento-glow--green-bl',
    isLarge: false,
    isOneByOne: false,
    cardClass: 'min-h-[390px] sm:min-h-[410px] lg:min-h-0 lg:h-auto',
    copyClass: 'p-4 w-full',
    sceneClass: 'service-cq-video service-scene-mask',
    descClampClass: 'line-clamp-3',
    hideTags: true,
  },
  branding: {
    gridClass: 'lg:col-span-1 lg:row-span-1',
    glowClass: 'service-bento-glow--azure-tl',
    isLarge: false,
    isOneByOne: true,
    cardClass: 'min-h-[268px] sm:min-h-[262px] lg:min-h-0 lg:h-auto',
    copyClass: 'p-4 w-full',
    sceneClass: 'service-cq-branding service-scene-mask',
    descClampClass: 'line-clamp-2',
    hideTags: true,
  },
  'web-design': {
    gridClass: 'lg:col-span-1 lg:row-span-1',
    glowClass: 'service-bento-glow--cyan-br',
    isLarge: false,
    isOneByOne: true,
    cardClass: 'min-h-[268px] sm:min-h-[262px] lg:min-h-0 lg:h-auto',
    copyClass: 'p-4 w-full',
    sceneClass: 'service-cq-web-design service-scene-mask',
    descClampClass: 'line-clamp-2',
    hideTags: true,
  },
  seo: {
    gridClass: 'lg:col-span-2 lg:row-span-1',
    glowClass: 'service-bento-glow--green-tr',
    isLarge: false,
    isOneByOne: false,
    cardClass: 'min-h-[296px] sm:min-h-[280px] lg:min-h-0 lg:h-auto',
    copyClass: 'p-4 sm:p-5 w-full lg:w-[55%] lg:max-w-[55%]',
    sceneClass: 'service-cq-seo service-scene-mask',
    descClampClass: 'line-clamp-3',
  },
  'meta-ads': {
    gridClass: 'lg:col-span-2 lg:row-span-1',
    glowClass: 'service-bento-glow--azure-bl',
    isLarge: false,
    isOneByOne: false,
    cardClass: 'min-h-[296px] sm:min-h-[280px] lg:min-h-0 lg:h-auto',
    copyClass: 'p-4 sm:p-5 w-full lg:w-[55%] lg:max-w-[55%]',
    sceneClass: 'service-cq-meta-ads service-scene-mask',
    descClampClass: 'line-clamp-3',
    cardTitleKey: 'services.meta-ads.cardTitle',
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
      className={`py-12 md:py-14 px-4 bg-brand-abyss relative ${isPaused ? 'is-paused' : ''}`}
    >
      <div className="container mx-auto px-0 sm:px-2">
        <div className="text-center mb-6">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-1">
            {t('servicesSection.eyebrow')}
          </p>
          <h2 className="font-bold mb-1.5 text-white">
            {t('servicesSection.titleStart')}{' '}
            <span className="text-gradient">{t('servicesSection.titleAccent')}</span>
          </h2>
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto text-sm sm:text-base">
            {t('servicesSection.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[252px] gap-4 max-w-[1160px] mx-auto">
          {services.map((service) => {
            const fullTitle = t(`services.${service.slug}.title`);
            const config = bentoConfigBySlug[service.slug];
            const cardTitle = config.cardTitleKey ? t(config.cardTitleKey) : fullTitle;
            const summary = t(`services.${service.slug}.summary`);

            return (
              <article
                key={service.slug}
                className={`service-bento-card service-bento-card--cq group ${config.cardClass} ${config.gridClass}`}
              >
                <div
                  aria-hidden="true"
                  className={`service-bento-glow ${config.glowClass}`}
                />

                {/* Top-left text zone + inline button row directly below description (never pinned to bottom) */}
                <div
                  className={`relative z-20 flex flex-col items-start text-start min-w-0 ${config.copyClass}`}
                >
                  <Link
                    to={service.path}
                    className="group/title inline-block max-w-full rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B2E]"
                  >
                    <h3
                      className={`${
                        config.isLarge
                          ? 'text-[22px] leading-[1.22]'
                          : 'text-[18px] leading-[1.24]'
                      } font-medium tracking-[-0.015em] text-white group-hover/title:text-brand-cyan transition-colors duration-200`}
                    >
                      {cardTitle}
                    </h3>
                  </Link>

                  <p
                    className={`mt-1.5 ${
                      config.isOneByOne
                        ? 'text-[13px] leading-[1.38]'
                        : 'text-[13.5px] leading-[1.44]'
                    } text-[var(--text-muted)] ${config.descClampClass}`}
                  >
                    {summary}
                  </p>

                  {/* Directly under the description with a 14px gap */}
                  <div className="service-bento-actions mt-[14px]">
                    <Button
                      variant="shiny"
                      tone="cyan"
                      size="sm"
                      arrow
                      to={service.path}
                    >
                      {t('servicesSection.learnMore')}
                    </Button>

                    <Button
                      variant="shiny"
                      tone="green"
                      size="sm"
                      href={buildWhatsAppMessageUrl(
                        t('messages.whatsappQuote', { service: fullTitle })
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t('servicesSection.getQuote')}
                    </Button>
                  </div>
                </div>

                {/* Bottom-right clipped SVG scene (strictly capped width & height, never behind buttons) */}
                <div className={`service-cq-scene z-10 pointer-events-none ${config.sceneClass}`}>
                  <ServiceBentoScene slug={service.slug} hideTags={config.hideTags} />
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
