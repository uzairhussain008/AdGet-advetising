import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { allSocialLinks } from '@/data/socialLinks';
import {
  BRAND_NAME,
  WHATSAPP_URL,
  WHATSAPP_DISPLAY,
  CONTACT_EMAIL,
} from '@/data/site';
import { services } from '@/data/services';
import SocialIcon from '@/components/SocialIcon';
import { Tooltip } from '@/components/ui/tooltip';
import { useI18n } from '@/i18n/useI18n';

const Footer = () => {
  const { t } = useI18n();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-brand-navy py-14 border-t border-brand-cyan/15">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="min-w-0">
            <div className="mb-4">
              <picture>
                <source srcSet="/images/logo-full.webp" type="image/webp" />
                <img
                  src="/images/logo-full.png"
                  alt={BRAND_NAME}
                  width={813}
                  height={329}
                  loading="lazy"
                  className="h-11 w-auto"
                />
              </picture>
            </div>
            <p className="text-[var(--text-muted)] mb-3">
              {t('footer.tagline')}
            </p>
            <p className="text-sm text-brand-cyan font-medium mb-4">
              {t('footer.serving')}
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-4">
              {allSocialLinks.map((social) =>
                social.href ? (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    className="w-10 h-10 rounded-full bg-brand-abyss/60 border border-brand-cyan/25 flex items-center justify-center text-white hover:text-brand-abyss hover:bg-brand-cyan hover:border-brand-cyan transition-colors duration-200"
                  >
                    <SocialIcon name={social.name} size={16} />
                  </a>
                ) : (
                  <Tooltip key={social.name} text={t('contact.linkComingSoon')}>
                    <span
                      tabIndex={0}
                      role="img"
                      aria-label={t('contact.socialComingSoonAria', { name: social.name })}
                      className="w-10 h-10 rounded-full bg-brand-abyss/30 border border-white/10 flex items-center justify-center text-brand-mist/50 cursor-not-allowed"
                    >
                      <SocialIcon name={social.name} size={16} />
                    </span>
                  </Tooltip>
                )
              )}
            </div>
          </div>

          <div className="min-w-0">
            <h3 className="text-lg font-bold text-white mb-4">{t('footer.servicesHeading')}</h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={service.path}
                    className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200"
                  >
                    {t(`services.${service.slug}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="text-lg font-bold text-white mb-4">{t('footer.connectHeading')}</h3>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200 break-words"
                >
                  {t('footer.whatsappPrefix', { number: WHATSAPP_DISPLAY })}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200 break-words"
                >
                  {t('footer.emailPrefix', { email: CONTACT_EMAIL })}
                </a>
              </li>
              {allSocialLinks.map((social) => (
                <li key={social.name}>
                  {social.href ? (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200 break-words"
                    >
                      {social.name}: {social.handle}
                    </a>
                  ) : (
                    <Tooltip text={t('contact.linkComingSoon')}>
                      <span
                        tabIndex={0}
                        className="text-brand-mist/60 cursor-not-allowed inline-block"
                      >
                        {t('contact.socialComingSoonAria', { name: social.name })}
                      </span>
                    </Tooltip>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative min-w-0">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label={t('footer.backToTopAria')}
              className="absolute end-0 top-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200 bg-brand-cobalt hover:bg-brand-azure text-white"
            >
              <ArrowUp size={18} aria-hidden="true" />
            </button>
            <h3 className="text-lg font-bold text-white mb-4 pe-12">{t('footer.quickLinksHeading')}</h3>
            <ul className="space-y-2.5">
              <li>
                <Link to="/" className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200">
                  {t('footer.links.home')}
                </Link>
              </li>
              <li>
                <a href="/#how-it-works" className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200">
                  {t('footer.links.howItWorks')}
                </a>
              </li>
              <li>
                <a href="/#portfolio" className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200">
                  {t('footer.links.work')}
                </a>
              </li>
              <li>
                <a href="/#pricing" className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200">
                  {t('footer.links.pricing')}
                </a>
              </li>
              <li>
                <a href="/#faq" className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200">
                  {t('footer.links.faq')}
                </a>
              </li>
              <li>
                <a href="/#contact" className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200">
                  {t('footer.links.contact')}
                </a>
              </li>
              <li>
                <Link to="/privacy/" className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200">
                  {t('footer.links.privacy')}
                </Link>
              </li>
              <li>
                <Link to="/terms/" className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200">
                  {t('footer.links.terms')}
                </Link>
              </li>
            </ul>
            <p className="text-[var(--text-muted)] mt-8 text-sm">
              {t('footer.copyright', { year: String(new Date().getFullYear()), brand: BRAND_NAME })}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
