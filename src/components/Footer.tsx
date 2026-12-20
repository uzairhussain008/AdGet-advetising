import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowUp, Check, Copy } from 'lucide-react';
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
import { Button } from '@/components/ui/Button';
import { useI18n } from '@/i18n/useI18n';

const FooterWordmark = lazy(() => import('./FooterWordmark'));

const Footer: React.FC = () => {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const [mountWordmark, setMountWordmark] = useState(false);
  const wordmarkSentinelRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const el = wordmarkSentinelRef.current;
    if (!el || typeof window === 'undefined' || mountWordmark) return;

    if (typeof IntersectionObserver === 'undefined') {
      setMountWordmark(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMountWordmark(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mountWordmark]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  };

  return (
    <footer className="bg-brand-abyss pt-12 border-t border-brand-cyan/15 overflow-hidden">
      <div className="container mx-auto px-4 max-w-[1180px]">
        {/* Top Glass Panel with 4 Columns + Legal Row */}
        <div className="footer-glass-panel rounded-[26px] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6">
            {/* Column 1: Brand */}
            <div className="sm:col-span-2 lg:col-span-4 min-w-0 space-y-4">
              <Link to="/" aria-label={t('nav.homeAria')} className="inline-block">
                <picture>
                  <source srcSet="/images/logo-full.webp" type="image/webp" />
                  <img
                    src="/images/logo-full.png"
                    alt={BRAND_NAME}
                    width={813}
                    height={329}
                    loading="lazy"
                    className="h-10 w-auto"
                  />
                </picture>
              </Link>

              <p className="text-sm text-[var(--text-muted)] max-w-xs leading-relaxed">
                {t('footer.tagline')}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {allSocialLinks.map((social) =>
                  social.href ? (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.ariaLabel}
                      className="w-9 h-9 rounded-full bg-brand-abyss/65 border border-brand-cyan/25 flex items-center justify-center text-white hover:text-brand-abyss hover:bg-brand-cyan hover:border-brand-cyan transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                    >
                      <SocialIcon name={social.name} size={15} />
                    </a>
                  ) : (
                    <Tooltip key={social.name} text={t('contact.linkComingSoon')}>
                      <span
                        tabIndex={0}
                        role="img"
                        aria-label={t('contact.socialComingSoonAria', { name: social.name })}
                        className="w-9 h-9 rounded-full bg-brand-abyss/30 border border-white/10 flex items-center justify-center text-brand-mist/45 cursor-not-allowed"
                      >
                        <SocialIcon name={social.name} size={15} />
                      </span>
                    </Tooltip>
                  )
                )}
              </div>
            </div>

            {/* Column 2: Services (6 links) */}
            <div className="lg:col-span-3 min-w-0">
              <h3 className="text-sm font-semibold text-white tracking-wide mb-3.5">
                {t('footer.servicesHeading')}
              </h3>
              <ul className="space-y-2 text-sm">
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

            {/* Column 3: Company */}
            <div className="lg:col-span-2 min-w-0">
              <h3 className="text-sm font-semibold text-white tracking-wide mb-3.5">
                {t('footer.companyHeading')}
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/"
                    className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200"
                  >
                    {t('footer.links.home')}
                  </Link>
                </li>
                <li>
                  <a
                    href="/#portfolio"
                    className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200"
                  >
                    {t('footer.links.portfolio')}
                  </a>
                </li>
                <li>
                  <a
                    href="/#pricing"
                    className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200"
                  >
                    {t('footer.links.pricing')}
                  </a>
                </li>
                <li>
                  <a
                    href="/#faq"
                    className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200"
                  >
                    {t('footer.links.faq')}
                  </a>
                </li>
                <li>
                  <a
                    href="/#contact"
                    className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200"
                  >
                    {t('footer.links.contact')}
                  </a>
                </li>
                <li>
                  <Link
                    to="/dashboard/login/"
                    className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200"
                  >
                    {t('footer.links.login')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Connect */}
            <div className="sm:col-span-2 lg:col-span-3 min-w-0 space-y-3">
              <h3 className="text-sm font-semibold text-white tracking-wide mb-3.5">
                {t('footer.connectHeading')}
              </h3>
              <div className="space-y-2.5 text-sm">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200 break-words"
                >
                  {t('footer.whatsappPrefix', { number: WHATSAPP_DISPLAY })}
                </a>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-[var(--text-muted)] hover:text-brand-cyan transition-colors duration-200 break-all"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <Button
                    variant="shiny"
                    tone={copied ? 'green' : 'cyan'}
                    size="sm"
                    onClick={handleCopyEmail}
                    aria-label={copied ? t('contact.copiedAria') : t('contact.copyAria')}
                    className="!h-[28px] !px-2.5 !text-[11px] shrink-0"
                  >
                    {copied ? (
                      <Check size={12} className="text-[#2BE38B] shrink-0" aria-hidden="true" />
                    ) : (
                      <Copy size={12} className="shrink-0" aria-hidden="true" />
                    )}
                    <span>{copied ? t('contact.copied') : t('contact.copy')}</span>
                  </Button>
                </div>

                <div className="pt-1">
                  <p className="text-xs font-medium text-white/80">
                    {t('footer.workingHoursLabel')}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5 leading-relaxed">
                    {t('footer.workingHours')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Thin Legal Row */}
          <div className="mt-8 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link
                to="/privacy/"
                className="hover:text-brand-cyan transition-colors duration-200"
              >
                {t('footer.links.privacy')}
              </Link>
              <Link
                to="/terms/"
                className="hover:text-brand-cyan transition-colors duration-200"
              >
                {t('footer.links.terms')}
              </Link>
              <span>
                {t('footer.copyright', {
                  year: String(new Date().getFullYear()),
                  brand: BRAND_NAME,
                })}
              </span>
            </div>

            <Button
              variant="shiny"
              tone="cyan"
              size="sm"
              onClick={scrollToTop}
              aria-label={t('footer.backToTopAria')}
              className="!w-9 !h-9 !p-0 self-start sm:self-auto shrink-0"
            >
              <ArrowUp size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>

      {/* Lazily Initialised Giant Cropped Interactive Wordmark */}
      <div
        ref={wordmarkSentinelRef}
        className="w-full h-[120px] sm:h-[170px] lg:h-[220px] mt-6 overflow-hidden select-none"
        aria-hidden="true"
      >
        {mountWordmark && (
          <Suspense fallback={null}>
            <FooterWordmark />
          </Suspense>
        )}
      </div>
    </footer>
  );
};

export default Footer;
