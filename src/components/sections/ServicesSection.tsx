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
  isLarge: boolean;
  copyClass: string;
  sceneClass: string;
  descClampClass: string;
}

const bentoConfigBySlug: Record<ServiceSlug, BentoCardConfig> = {
  'social-media': {
    gridClass: 'lg:col-span-2 lg:row-span-2',
    glowClass: 'service-bento-glow--cyan-tr',
    isLarge: true,
    copyClass: 'lg:max-w-[78%]',
    sceneClass:
      'relative h-[150px] md:h-[175px] lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[62%]',
    descClampClass: 'line-clamp-3',
  },
  video: {
    gridClass: 'lg:col-span-1 lg:row-span-2',
    glowClass: 'service-bento-glow--green-bl',
    isLarge: true,
    copyClass: '',
    sceneClass:
      'relative h-[150px] md:h-[175px] lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[58%]',
    descClampClass: 'line-clamp-3',
  },
  branding: {
    gridClass: 'lg:col-span-1 lg:row-span-1',
    glowClass: 'service-bento-glow--azure-tl',
    isLarge: false,
    copyClass: 'lg:max-w-[92%]',
    sceneClass:
      'relative h-[142px] md:h-[150px] lg:absolute lg:end-0 lg:bottom-0 lg:w-[172px] lg:h-[156px]',
    descClampClass: 'line-clamp-2',
  },
  'web-design': {
    gridClass: 'lg:col-span-1 lg:row-span-1',
    glowClass: 'service-bento-glow--cyan-br',
    isLarge: false,
    copyClass: 'lg:max-w-[92%]',
    sceneClass:
      'relative h-[142px] md:h-[150px] lg:absolute lg:end-0 lg:bottom-0 lg:w-[210px] lg:h-[146px]',
    descClampClass: 'line-clamp-2',
  },
  seo: {
    gridClass: 'lg:col-span-2 lg:row-span-1',
    glowClass: 'service-bento-glow--green-tr',
    isLarge: true,
    copyClass: 'lg:max-w-[52%]',
    sceneClass:
      'relative h-[148px] md:h-[164px] lg:absolute lg:end-0 lg:inset-y-0 lg:w-[50%] lg:h-full',
    descClampClass: 'line-clamp-3',
  },
  'meta-ads': {
    gridClass: 'lg:col-span-2 lg:row-span-1',
    glowClass: 'service-bento-glow--azure-bl',
    isLarge: true,
    copyClass: 'lg:max-w-[48%]',
    sceneClass:
      'relative h-[148px] md:h-[164px] lg:absolute lg:end-0 lg:inset-y-0 lg:w-[54%] lg:h-full',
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
                className={`service-bento-card group flex flex-col justify-between max-h-[340px] md:max-h-none md:min-h-[300px] lg:min-h-0 ${config.gridClass}`}
              >
                <div
                  aria-hidden="true"
                  className={`service-bento-glow ${config.glowClass}`}
                />

                {/* Top-left copy & actions */}
                <div
                  className={`relative z-20 flex flex-col items-start text-start ${
                    config.isLarge ? 'p-5 lg:p-6' : 'p-4 lg:p-[18px]'
                  } ${config.copyClass}`}
                >
                  <Link
                    to={service.path}
                    className="group/title inline-block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B2E]"
                  >
                    <h3
                      className={`${
                        config.isLarge
                          ? 'text-[20px] lg:text-[22px]'
                          : 'text-[18px]'
                      } font-medium leading-[1.22] tracking-[-0.015em] text-white group-hover/title:text-brand-cyan transition-colors duration-200 line-clamp-2`}
                    >
                      {title}
                    </h3>
                  </Link>

                  <p
                    className={`mt-1.5 text-[14px] leading-[1.45] text-[var(--text-muted)] ${config.descClampClass}`}
                  >
                    {summary}
                  </p>

                  <div className="mt-3.5 flex flex-wrap items-center gap-2">
                    <Link
                      to={service.path}
                      className="btn-glow btn-glow--cyan inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px] font-medium text-white hover:text-brand-cyan whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B2E]"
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

                {/* Cropped bottom-right glass scene */}
                <div className={`${config.sceneClass} z-10 overflow-visible`}>
                  <ServiceBentoScene slug={service.slug} />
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
