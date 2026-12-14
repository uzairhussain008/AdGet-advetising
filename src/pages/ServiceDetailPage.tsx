import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Info, MessageCircle, XCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ServiceMiniGraphic from '@/components/ServiceMiniGraphic';
import { getServiceBySlug, services } from '@/data/services';
import { buildWhatsAppMessageUrl } from '@/data/site';
import NotFound from '@/pages/NotFound';
import { useI18n } from '@/i18n/useI18n';

const ServiceDetailPage: React.FC = () => {
  const { t } = useI18n();
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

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

  return (
    <div className="min-h-screen bg-brand-abyss text-white">
      <Navbar />
      <main id="main-content" className="pt-10">
        {/* Hero / Intro */}
        <section className="py-10 md:py-14 bg-brand-abyss">
          <div className="container mx-auto px-4">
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

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8">
                <p className="text-sm font-medium tracking-wider text-brand-cyan mb-3">
                  {t(`services.${service.slug}.eyebrow`)}
                </p>
                <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-tight mb-5 text-white">
                  {serviceTitle}
                </h1>
                <p className="text-lg md:text-xl text-white/90 mb-4 leading-relaxed">
                  {t(`services.${service.slug}.summary`)}
                </p>
                <p className="text-brand-mist mb-8 leading-relaxed">
                  {t(`services.${service.slug}.intro`)}
                </p>

                {service.note && (
                  <div className="glass-card p-4 rounded-xl border border-brand-cyan/30 flex items-start gap-3 mb-8">
                    <Info size={18} className="text-brand-cyan mt-0.5 shrink-0" aria-hidden="true" />
                    <p className="text-sm text-white/90">{t(`services.${service.slug}.note`)}</p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3.5">
                  <a
                    href={quoteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold px-7 py-3 transition-colors"
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    <span>{t('servicesSection.getQuote')}</span>
                  </a>
                  <a
                    href="/#pricing"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-cyan/45 bg-brand-navy/60 hover:bg-brand-navy hover:border-brand-cyan text-white font-semibold px-7 py-3 transition-colors"
                  >
                    <span>{t('servicesSection.seePlans')}</span>
                    <ArrowRight size={18} className="rtl:rotate-180" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="glass-card p-6 md:p-7 rounded-2xl border border-brand-cyan/20">
                  <div className="mb-5">
                    <ServiceMiniGraphic slug={service.slug} />
                  </div>
                  <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1">
                    {t('servicePage.scopeLabel')}
                  </p>
                  <h2 className="text-lg font-bold text-white mb-2">
                    {t(`services.${service.slug}.serviceType`)}
                  </h2>
                  <p className="text-sm text-brand-mist leading-relaxed mb-4">
                    {t('servicePage.scopeNote')}
                  </p>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-cyan hover:text-white transition-colors"
                  >
                    <ArrowLeft size={14} className="rtl:rotate-180" aria-hidden="true" />
                    <span>{t('servicePage.backHome')}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What's Included, Not Included & Who It's For */}
        <section className="py-16 bg-brand-navy/60 border-y border-brand-cyan/10">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card p-6 rounded-2xl space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-5">
                    {t('servicePage.whatsIncluded')}
                  </h2>
                  <ul className="space-y-3.5">
                    {service.included.map((_, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-white/90 text-[15px]">
                        <CheckCircle2
                          size={18}
                          className="text-[#2BE38B] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{t(`services.${service.slug}.included.${idx}`)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {service.notIncluded && service.notIncluded.length > 0 && (
                  <div className="pt-5 border-t border-brand-cyan/15">
                    <h2 className="text-xl font-bold text-white mb-3.5">
                      {t('servicePage.notIncluded')}
                    </h2>
                    <ul className="space-y-2.5">
                      {service.notIncluded.map((_, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-brand-mist text-sm">
                          <XCircle
                            size={17}
                            className="text-brand-mist/80 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{t(`services.${service.slug}.notIncluded.${idx}`)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="glass-card p-6 rounded-2xl flex flex-col justify-between gap-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-5">
                    {t('servicePage.whoItsFor')}
                  </h2>
                  <ul className="space-y-3.5 mb-6">
                    {service.whoItsFor.map((_, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-white/90 text-[15px]">
                        <CheckCircle2
                          size={18}
                          className="text-[#2BE38B] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{t(`services.${service.slug}.whoItsFor.${idx}`)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-brand-abyss/80 border border-brand-cyan/20">
                  <h3 className="text-lg font-bold text-white mb-2">
                    {t('servicePage.exploreTitle')}
                  </h3>
                  <p className="text-sm text-brand-mist mb-4">
                    {t('servicePage.exploreSubtitle')}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={quoteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-sm px-5 py-2.5 transition-colors"
                    >
                      {t('servicesSection.getQuote')}
                    </a>
                    <a
                      href="/#pricing"
                      className="inline-flex items-center justify-center rounded-full border border-brand-cyan/40 text-white hover:bg-brand-navy hover:border-brand-cyan font-semibold text-sm px-5 py-2.5 transition-colors"
                    >
                      {t('servicesSection.seePlans')}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related services (3 cards driven by relatedSlugs) */}
        <section className="py-14 bg-brand-abyss border-b border-brand-cyan/10">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
              {t('servicePage.relatedTitleStart')}{' '}
              <span className="text-gradient">{t('servicePage.relatedTitleAccent')}</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {relatedServices.map((rel) => {
                const relTitle = t(`services.${rel.slug}.title`);
                return (
                  <article
                    key={rel.slug}
                    className="glass-card p-6 rounded-2xl flex flex-col justify-between gap-4"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">
                        {relTitle}
                      </h3>
                      <p className="text-sm text-brand-mist line-clamp-1">
                        {t(`services.${rel.slug}.summary`)}
                      </p>
                    </div>
                    <Link
                      to={rel.path}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan hover:text-white transition-colors self-start"
                    >
                      <span>{relTitle}</span>
                      <ArrowRight size={14} className="rtl:rotate-180 shrink-0" aria-hidden="true" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works (3 steps) */}
        <section className="py-16 bg-brand-abyss">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
                {t('servicePage.processEyebrow')}
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                {t('servicePage.howItWorksStart')}{' '}
                <span className="text-gradient">{t('servicePage.howItWorksAccent')}</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {service.howItWorks.map((_, index) => (
                <div key={index} className="glass-card p-6 rounded-2xl">
                  <span className="inline-block text-xs font-bold tracking-wider text-brand-cyan mb-3 tabular-nums">
                    {t('servicePage.stepPrefix')}
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {t(`services.${service.slug}.howItWorks.${index}.title`)}
                  </h3>
                  <p className="text-sm text-brand-mist leading-relaxed">
                    {t(`services.${service.slug}.howItWorks.${index}.description`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Internal links to the other 5 services */}
        <section className="py-16 bg-brand-navy/60 border-t border-brand-cyan/10">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
              {t('servicePage.otherTitleStart')}{' '}
              <span className="text-gradient">{t('servicePage.otherTitleAccent')}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  to={other.path}
                  className="glass-card p-6 rounded-2xl group block"
                >
                  <h3 className="text-lg font-bold text-white group-hover:text-brand-cyan mb-2 transition-colors">
                    {t(`services.${other.slug}.title`)}
                  </h3>
                  <p className="text-sm text-brand-mist mb-4 line-clamp-2">
                    {t(`services.${other.slug}.summary`)}
                  </p>
                  <span className="inline-flex items-center text-sm font-medium text-brand-cyan group-hover:text-white transition-colors">
                    {t('servicePage.exploreService')}
                    <ArrowRight size={14} className="ms-1 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Previous & Next service links */}
        <nav
          aria-label={t('servicePage.otherTitleAccent')}
          className="py-8 bg-brand-navy/40 border-t border-brand-cyan/10"
        >
          <div className="container mx-auto px-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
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
