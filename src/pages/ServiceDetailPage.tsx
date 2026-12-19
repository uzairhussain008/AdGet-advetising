import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Info, MessageCircle, XCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ServiceBentoScene from '@/components/services/ServiceBentoScene';
import { getServiceBySlug, services, type ServiceSlug } from '@/data/services';
import { buildWhatsAppMessageUrl } from '@/data/site';
import NotFound from '@/pages/NotFound';
import { useI18n } from '@/i18n/useI18n';

const glowBySlug: Record<ServiceSlug, string> = {
  'social-media': 'service-bento-glow--cyan-tr',
  video: 'service-bento-glow--green-bl',
  branding: 'service-bento-glow--azure-tl',
  'web-design': 'service-bento-glow--cyan-br',
  seo: 'service-bento-glow--green-tr',
  'meta-ads': 'service-bento-glow--azure-bl',
};

const heroPanelHeightBySlug: Record<ServiceSlug, string> = {
  'social-media': 'h-[260px] sm:h-[320px] lg:h-[390px]',
  video: 'h-[275px] sm:h-[330px] lg:h-[400px]',
  branding: 'h-[210px] sm:h-[250px] lg:h-[300px]',
  'web-design': 'h-[210px] sm:h-[250px] lg:h-[300px]',
  seo: 'h-[230px] sm:h-[280px] lg:h-[330px]',
  'meta-ads': 'h-[230px] sm:h-[280px] lg:h-[330px]',
};

const heroScaleBySlug: Record<ServiceSlug, string> = {
  'social-media': 'scale-[0.88] sm:scale-[1.14] lg:scale-[1.4]',
  video: 'scale-[0.88] sm:scale-[1.12] lg:scale-[1.4]',
  branding: 'scale-[1.05] sm:scale-[1.24] lg:scale-[1.4]',
  'web-design': 'scale-[0.95] sm:scale-[1.18] lg:scale-[1.4]',
  seo: 'scale-[0.9] sm:scale-[1.16] lg:scale-[1.4]',
  'meta-ads': 'scale-[0.86] sm:scale-[1.12] lg:scale-[1.4]',
};

const ServiceDetailPage: React.FC = () => {
  const { t } = useI18n();
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);
  const stepsRef = useRef<HTMLElement | null>(null);
  const [stepsInView, setStepsInView] = useState(true);
  const [isDocHidden, setIsDocHidden] = useState(false);

  useEffect(() => {
    const el = stepsRef.current;
    if (!el || typeof window === 'undefined') return;

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          setStepsInView(entries.some((entry) => entry.isIntersecting));
        },
        { threshold: 0.05 }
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

  if (!service) {
    return <NotFound />;
  }

  const currentIndex = services.findIndex((item) => item.slug === service.slug);
  const prevService = services[(currentIndex - 1 + services.length) % services.length];
  const nextService = services[(currentIndex + 1) % services.length];
  const relatedServices = service.relatedSlugs
    .map((relSlug) => getServiceBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const otherServices = services.filter((item) => item.slug !== service.slug);
  const serviceTitle = t(`services.${service.slug}.title`);
  const quoteHref = buildWhatsAppMessageUrl(
    t('messages.whatsappQuote', { service: serviceTitle })
  );
  const heroGlowClass = glowBySlug[service.slug];
  const isPaused = !stepsInView || isDocHidden;

  return (
    <div className="min-h-screen bg-brand-abyss text-white">
      <Navbar />
      <main id="main-content" className={`pt-10 ${isDocHidden ? 'is-paused' : ''}`}>
        {/* Hero: Breadcrumb, Title, Intro, Buttons + 1.4x Glass Scene Panel */}
        <section className="py-10 md:py-14 bg-brand-abyss">
          <div className="container mx-auto px-4 max-w-[1160px]">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-brand-mist">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/" className="hover:text-brand-cyan transition-colors">
                    {t('servicePage.breadcrumbHome')}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a href="/#services" className="hover:text-brand-cyan transition-colors">
                    {t('servicePage.breadcrumbServices')}
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-brand-cyan font-medium" aria-current="page">
                  {serviceTitle}
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6">
                <p className="text-sm font-medium tracking-wider text-brand-cyan mb-3">
                  {t(`services.${service.slug}.eyebrow`)}
                </p>
                <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.12] tracking-[-0.02em] mb-5 text-white [text-wrap:balance]">
                  {serviceTitle}
                </h1>
                <p className="text-lg text-white/90 mb-4 leading-relaxed">
                  {t(`services.${service.slug}.summary`)}
                </p>
                <p className="text-[var(--text-muted)] mb-7 leading-relaxed">
                  {t(`services.${service.slug}.intro`)}
                </p>

                {service.note && (
                  <div className="service-glass-tile p-4 flex items-start gap-3 mb-7">
                    <Info size={18} className="text-brand-cyan mt-0.5 shrink-0" aria-hidden="true" />
                    <p className="text-sm text-white/90">{t(`services.${service.slug}.note`)}</p>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={quoteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glow btn-glow--solid inline-flex items-center justify-center gap-2 font-semibold px-6 py-3 text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2BE38B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B2E]"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>{t('servicesSection.getQuote')}</span>
                  </a>
                  <a
                    href="/#pricing"
                    className="btn-glow btn-glow--cyan inline-flex items-center justify-center gap-2 text-white hover:text-brand-cyan font-semibold px-6 py-3 text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B2E]"
                  >
                    <span>{t('servicesSection.seePlans')}</span>
                    <ArrowRight size={16} className="rtl:rotate-180 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-6">
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-mist hover:text-brand-cyan transition-colors"
                  >
                    <ArrowLeft size={14} className="rtl:rotate-180" aria-hidden="true" />
                    <span>{t('servicePage.backHome')}</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="service-bento-card p-5 sm:p-6">
                  <div aria-hidden="true" className={`service-bento-glow ${heroGlowClass}`} />
                  <div className="relative z-10 flex items-start justify-between gap-4 mb-2">
                    <div className="min-w-0">
                      <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1">
                        {t('servicePage.scopeLabel')}
                      </p>
                      <h2 className="text-base sm:text-lg font-medium text-white leading-snug">
                        {t(`services.${service.slug}.serviceType`)}
                      </h2>
                    </div>
                  </div>

                  {/* Scene at 1.4x size on desktop, scaled smoothly on mobile */}
                  <div
                    className={`relative z-10 w-full overflow-hidden ${heroPanelHeightBySlug[service.slug]}`}
                  >
                    <div
                      className={`service-scene-anchor sc-stage-${service.slug} ${heroScaleBySlug[service.slug]}`}
                    >
                      <ServiceBentoScene slug={service.slug} />
                    </div>
                  </div>

                  <p className="relative z-10 mt-3 pt-3 border-t border-white/[0.08] text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {t('servicePage.scopeNote')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What's Included: 2-column grid of glass cards */}
        <section className="py-14 md:py-16 bg-brand-navy/40 border-y border-white/[0.06]">
          <div className="container mx-auto px-4 max-w-[1160px]">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-7">
              {t('servicePage.whatsIncluded')}
            </h2>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.included.map((_, idx) => (
                <li
                  key={idx}
                  className="service-glass-tile px-5 py-4 flex items-center gap-3.5 text-white/92 text-[15px] leading-snug"
                >
                  <CheckCircle2
                    size={18}
                    className="text-[#2BE38B] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{t(`services.${service.slug}.included.${idx}`)}</span>
                </li>
              ))}
            </ul>

            {service.notIncluded && service.notIncluded.length > 0 && (
              <div className="service-glass-tile mt-6 p-5 sm:p-6">
                <h2 className="text-lg font-semibold text-white mb-3.5">
                  {t('servicePage.notIncluded')}
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {service.notIncluded.map((_, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-brand-mist text-sm leading-relaxed"
                    >
                      <XCircle
                        size={16}
                        className="text-brand-mist/75 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{t(`services.${service.slug}.notIncluded.${idx}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* Who It's For */}
        <section className="py-14 md:py-16 bg-brand-abyss">
          <div className="container mx-auto px-4 max-w-[1160px]">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-7">
              {t('servicePage.whoItsFor')}
            </h2>
            <ul
              className={`grid grid-cols-1 gap-4 ${
                service.whoItsFor.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'
              }`}
            >
              {service.whoItsFor.map((_, idx) => (
                <li
                  key={idx}
                  className="service-glass-tile p-5 flex items-start gap-3 text-white/90 text-[15px] leading-relaxed"
                >
                  <CheckCircle2
                    size={18}
                    className="text-brand-cyan mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{t(`services.${service.slug}.whoItsFor.${idx}`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How It Works: 3 steps joined by the travelling gradient line (matching portal steps) */}
        <section
          ref={stepsRef}
          className={`py-14 md:py-16 bg-brand-navy/35 border-y border-white/[0.06] ${
            isPaused ? 'is-paused' : ''
          }`}
        >
          <div className="container mx-auto px-4 max-w-[1160px]">
            <div className="text-center mb-12">
              <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
                {t('servicePage.processEyebrow')}
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                {t('servicePage.howItWorksStart')}{' '}
                <span className="text-gradient">{t('servicePage.howItWorksAccent')}</span>
              </h2>
            </div>

            <div className="relative max-w-5xl mx-auto">
              {/* Desktop/tablet horizontal travelling-gradient SVG line (7s loop) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 4"
                preserveAspectRatio="none"
                className="hidden md:block pointer-events-none absolute top-[19px] inset-x-0 w-full h-[4px] z-0"
              >
                <defs>
                  <linearGradient id="service-step-grad-h" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3FD6FF" />
                    <stop offset="100%" stopColor="#2BE38B" />
                  </linearGradient>
                </defs>
                <path
                  d="M 100 2 L 500 2"
                  fill="none"
                  stroke="rgba(63, 214, 255, 0.18)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 100 2 L 500 2"
                  fill="none"
                  stroke="url(#service-step-grad-h)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="travel-path-7s"
                />
              </svg>

              {/* Mobile vertical travelling-gradient SVG line (7s loop) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 4 200"
                preserveAspectRatio="none"
                className="md:hidden pointer-events-none absolute start-[18px] top-[20px] bottom-[20px] w-[4px] h-[calc(100%-40px)] z-0"
              >
                <defs>
                  <linearGradient id="service-step-grad-v" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#3FD6FF" />
                    <stop offset="100%" stopColor="#2BE38B" />
                  </linearGradient>
                </defs>
                <path
                  d="M 2 0 L 2 200"
                  fill="none"
                  stroke="rgba(63, 214, 255, 0.18)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 2 0 L 2 200"
                  fill="none"
                  stroke="url(#service-step-grad-v)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="travel-path-7s-v"
                />
              </svg>

              <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                {service.howItWorks.map((_, index) => (
                  <li
                    key={index}
                    className="flex flex-row md:flex-col items-start md:items-center gap-4 md:gap-0 min-w-0"
                  >
                    <span className="md:mb-4 w-10 h-10 rounded-full shrink-0 bg-[var(--surface-1)]/95 border border-[var(--edge-strong)] backdrop-blur-md shadow-[0_6px_18px_rgba(2,9,17,0.72)] flex items-center justify-center text-xs font-bold text-brand-cyan tabular-nums">
                      0{index + 1}
                    </span>

                    <div className="service-bento-card flex-1 w-full p-6 text-start">
                      <div
                        aria-hidden="true"
                        className="service-bento-glow service-bento-glow--cyan-tr opacity-50"
                      />
                      <div className="relative z-10">
                        <span className="inline-block text-xs font-medium tracking-wider text-brand-cyan mb-2 tabular-nums">
                          {t('servicePage.stepPrefix')}
                          {index + 1}
                        </span>
                        <h3 className="text-lg font-medium text-white mb-2">
                          {t(`services.${service.slug}.howItWorks.${index}.title`)}
                        </h3>
                        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                          {t(`services.${service.slug}.howItWorks.${index}.description`)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Related services: 3 small bento cards with scenes at 0.6x */}
        <section className="py-14 md:py-16 bg-brand-abyss">
          <div className="container mx-auto px-4 max-w-[1160px]">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
              {t('servicePage.relatedTitleStart')}{' '}
              <span className="text-gradient">{t('servicePage.relatedTitleAccent')}</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedServices.map((rel) => {
                const relTitle = t(`services.${rel.slug}.title`);
                return (
                  <article
                    key={rel.slug}
                    className="service-bento-card group flex flex-col justify-between min-h-[248px]"
                  >
                    <div
                      aria-hidden="true"
                      className={`service-bento-glow ${glowBySlug[rel.slug]}`}
                    />

                    {/* Text zone */}
                    <div className="relative z-20 flex flex-col items-start p-5 pb-2">
                      <Link
                        to={rel.path}
                        className="group/title rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B2E]"
                      >
                        <h3 className="text-[18px] font-medium leading-snug text-white group-hover/title:text-brand-cyan transition-colors line-clamp-2">
                          {relTitle}
                        </h3>
                      </Link>
                      <p className="mt-1.5 text-sm text-[var(--text-muted)] line-clamp-2">
                        {t(`services.${rel.slug}.summary`)}
                      </p>
                      <Link
                        to={rel.path}
                        className="mt-3.5 btn-glow btn-glow--cyan inline-flex items-center gap-1.5 px-3 py-1.5 text-[11.5px] font-medium text-white hover:text-brand-cyan whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B2E]"
                      >
                        <span>{t('servicesSection.learnMore')}</span>
                        <ArrowRight size={12} className="rtl:rotate-180 shrink-0" aria-hidden="true" />
                      </Link>
                    </div>

                    {/* Scene zone at 0.6x with left-edge fade */}
                    <div className="relative ms-auto w-[58%] max-w-[58%] h-[112px] z-10 pointer-events-none overflow-hidden service-scene-mask">
                      <div className={`service-scene-anchor sc-stage-${rel.slug} scale-[0.6]`}>
                        <ServiceBentoScene slug={rel.slug} hideTags />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Closing Call-to-Action Band (glass, soft cyan-green glow) */}
        <section className="py-12 md:py-14 bg-brand-abyss">
          <div className="container mx-auto px-4 max-w-[1160px]">
            <div className="service-bento-card px-6 py-10 sm:px-10 sm:py-12 text-center">
              <div
                aria-hidden="true"
                className="service-bento-glow service-bento-glow--dual opacity-100"
              />
              <div className="relative z-10 max-w-2xl mx-auto">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 [text-wrap:balance]">
                  {t('servicePage.exploreTitle')}
                </h2>
                <p className="text-[var(--text-muted)] text-base mb-7 leading-relaxed">
                  {t('servicePage.exploreSubtitle')}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3.5">
                  <a
                    href={quoteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glow btn-glow--solid inline-flex items-center justify-center gap-2 font-semibold text-sm px-7 py-3 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2BE38B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B2E]"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>{t('servicesSection.getQuote')}</span>
                  </a>
                  <a
                    href="/#pricing"
                    className="btn-glow btn-glow--cyan inline-flex items-center justify-center gap-2 text-white hover:text-brand-cyan font-semibold text-sm px-7 py-3 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B2E]"
                  >
                    <span>{t('servicesSection.seePlans')}</span>
                    <ArrowRight size={16} className="rtl:rotate-180 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Internal links to the other 5 services */}
        <section className="py-14 bg-brand-navy/35 border-t border-white/[0.06]">
          <div className="container mx-auto px-4 max-w-[1160px]">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
              {t('servicePage.otherTitleStart')}{' '}
              <span className="text-gradient">{t('servicePage.otherTitleAccent')}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  to={other.path}
                  className="service-glass-tile p-5 group flex flex-col justify-between gap-4"
                >
                  <div>
                    <h3 className="text-[15px] font-medium text-white group-hover:text-brand-cyan mb-1.5 transition-colors">
                      {t(`services.${other.slug}.title`)}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">
                      {t(`services.${other.slug}.summary`)}
                    </p>
                  </div>
                  <span className="inline-flex items-center text-xs font-medium text-brand-cyan group-hover:text-white transition-colors">
                    {t('servicePage.exploreService')}
                    <ArrowRight size={13} className="ms-1 rtl:rotate-180 shrink-0" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Previous & Next service links */}
        <nav
          aria-label={t('servicePage.otherTitleAccent')}
          className="py-8 bg-brand-navy/25 border-t border-white/[0.06]"
        >
          <div className="container mx-auto px-4 max-w-[1160px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <Link
              to={prevService.path}
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-mist hover:text-brand-cyan transition-colors"
            >
              <ArrowLeft size={16} className="rtl:rotate-180 shrink-0 text-brand-cyan" aria-hidden="true" />
              <span>
                <span className="text-brand-mist/80">{t('servicePage.previousService')}:</span>{' '}
                <span className="text-white font-semibold hover:text-brand-cyan">
                  {t(`services.${prevService.slug}.title`)}
                </span>
              </span>
            </Link>

            <Link
              to={nextService.path}
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-mist hover:text-brand-cyan transition-colors sm:ms-auto"
            >
              <span>
                <span className="text-brand-mist/80">{t('servicePage.nextService')}:</span>{' '}
                <span className="text-white font-semibold hover:text-brand-cyan">
                  {t(`services.${nextService.slug}.title`)}
                </span>
              </span>
              <ArrowRight size={16} className="rtl:rotate-180 shrink-0 text-brand-cyan" aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ServiceDetailPage;
