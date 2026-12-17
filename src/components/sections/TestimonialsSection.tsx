import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import { approvedTestimonials, type Testimonial } from '@/data/testimonials';
import { clients } from '@/data/clients';
import { SHOW_CLIENT_PLACEHOLDERS } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';
import { sanitizeHref } from '@/lib/sanitizeHref';

const COLUMN_CONFIGS = [
  { id: 'col-0', duration: '30s', reverse: false, visibilityClass: 'flex' },
  { id: 'col-1', duration: '40s', reverse: true, visibilityClass: 'hidden sm:flex' },
  { id: 'col-2', duration: '36s', reverse: false, visibilityClass: 'hidden lg:flex' },
] as const;

const getInitials = (name: string): string => {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const rotateItems = (items: Testimonial[], offset: number): Testimonial[] => {
  if (items.length === 0) return [];
  const shift = ((offset % items.length) + items.length) % items.length;
  return [...items.slice(shift), ...items.slice(0, shift)];
};

interface TestimonialCardProps {
  item: Testimonial;
  ratingAria: (rating: number) => string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ item, ratingAria }) => {
  const hasRating =
    typeof item.rating === 'number' && Number.isFinite(item.rating) && item.rating >= 1;
  const starCount = hasRating ? Math.min(5, Math.max(1, Math.round(item.rating ?? 5))) : 0;
  const safeAvatar = item.avatar ? sanitizeHref(item.avatar) : null;
  const initials = getInitials(item.name);

  return (
    <article
      tabIndex={0}
      className="rounded-[18px] bg-[var(--surface-1)]/90 border border-[var(--edge)] backdrop-blur-md p-5 flex flex-col gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
    >
      {hasRating && (
        <div
          className="flex items-center gap-1 text-amber-400"
          aria-label={ratingAria(starCount)}
        >
          {Array.from({ length: starCount }).map((_, starIdx) => (
            <Star key={starIdx} size={14} fill="currentColor" aria-hidden="true" />
          ))}
        </div>
      )}

      <blockquote className="text-[14px] leading-relaxed text-white/90">
        &ldquo;{item.quote}&rdquo;
      </blockquote>

      <div className="pt-3 mt-auto border-t border-white/[0.07] flex items-center gap-3">
        {safeAvatar ? (
          <img
            src={safeAvatar}
            alt={item.name}
            width={38}
            height={38}
            loading="lazy"
            decoding="async"
            className="w-9 h-9 rounded-full object-cover border border-[var(--edge-strong)] shrink-0"
          />
        ) : (
          <span
            aria-hidden="true"
            className="w-9 h-9 rounded-full bg-[var(--surface-2)] border border-[var(--edge-strong)] text-brand-cyan text-xs font-semibold inline-flex items-center justify-center shrink-0"
          >
            {initials}
          </span>
        )}
        <div className="min-w-0">
          <p className="text-sm font-semibold text-white truncate">{item.name}</p>
          <p className="text-xs text-[var(--text-muted)] truncate">
            {item.role}
            {item.company ? ` · ${item.company}` : ''}
          </p>
        </div>
      </div>
    </article>
  );
};

const TestimonialsSection: React.FC = () => {
  const { t } = useI18n();
  const items = approvedTestimonials;
  const count = items.length;

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const marqueeColumns = useMemo(() => {
    if (count < 3) return [];
    const step = Math.max(1, Math.floor(count / 3));
    return COLUMN_CONFIGS.map((config, colIdx) => ({
      ...config,
      items: rotateItems(items, colIdx * step),
    }));
  }, [count, items]);

  if (count === 0) {
    return null;
  }

  const useMarquee = count >= 3 && !prefersReducedMotion;
  const hasRealClients = clients.length > 0;
  const showLogoRow = hasRealClients || SHOW_CLIENT_PLACEHOLDERS;
  const logoItems = hasRealClients
    ? clients
    : Array.from({ length: 6 }, (_, index) => ({
        id: `testimonial-logo-placeholder-${index + 1}`,
        name: t('brandsSlider.placeholderLogo'),
      }));

  const ratingAria = (rating: number) =>
    t('testimonials.ratingAria', { rating: String(rating) });

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className={`section-padding bg-brand-navy/35 border-y border-[var(--edge)] content-vis-testimonials overflow-hidden ${
        isInView ? '' : 'is-paused'
      }`}
    >
      <div className="container mx-auto px-4 max-w-[1120px]">
        <div className="text-center mb-10">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
            {t('testimonials.eyebrow')}
          </p>
          <h2 className="font-bold text-white">
            {t('testimonials.titleStart')}{' '}
            <span className="text-gradient">{t('testimonials.titleAccent')}</span>
          </h2>
        </div>

        {useMarquee ? (
          <div
            role="region"
            aria-label={t('testimonials.carouselAria')}
            className="testimonials-marquee testimonials-marquee-mask grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[480px] overflow-hidden"
          >
            {marqueeColumns.map((col) => (
              <div
                key={col.id}
                className={`${col.visibilityClass} flex-col overflow-hidden`}
              >
                <div
                  className={`testimonials-marquee-track ${
                    col.reverse ? 'testimonials-marquee-track--down' : 'testimonials-marquee-track--up'
                  }`}
                  style={{ animationDuration: col.duration }}
                >
                  <div className="flex flex-col gap-4 pb-4">
                    {col.items.map((item) => (
                      <TestimonialCard
                        key={`${col.id}-a-${item.id}`}
                        item={item}
                        ratingAria={ratingAria}
                      />
                    ))}
                  </div>
                  <div className="flex flex-col gap-4 pb-4" aria-hidden="true">
                    {col.items.map((item) => (
                      <TestimonialCard
                        key={`${col.id}-b-${item.id}`}
                        item={item}
                        ratingAria={ratingAria}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            role="region"
            aria-label={t('testimonials.carouselAria')}
            className={`grid gap-4 mx-auto ${
              count === 1
                ? 'grid-cols-1 max-w-[520px]'
                : count === 2
                  ? 'grid-cols-1 sm:grid-cols-2 max-w-[820px]'
                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {items.map((item) => (
              <TestimonialCard key={item.id} item={item} ratingAria={ratingAria} />
            ))}
          </div>
        )}

        {/* Slim Client Logos Row reusing marquee data */}
        {showLogoRow && (
          <div
            aria-label={t('testimonials.trustedRowLabel')}
            className="mt-10 pt-7 border-t border-[var(--edge)] flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            {logoItems.map((logo) => {
              const logoUrl =
                'logoUrl' in logo && typeof logo.logoUrl === 'string'
                  ? sanitizeHref(logo.logoUrl)
                  : null;
              return (
                <div
                  key={logo.id}
                  className="h-10 px-4 rounded-lg border border-dashed border-brand-cyan/20 bg-brand-abyss/50 flex items-center justify-center shrink-0"
                >
                  {logoUrl ? (
                    <img
                      src={logoUrl}
                      alt={logo.name}
                      width={110}
                      height={32}
                      loading="lazy"
                      decoding="async"
                      className="max-h-6 w-auto object-contain opacity-85"
                    />
                  ) : (
                    <span className="text-xs font-medium text-[var(--text-muted)] whitespace-nowrap">
                      {logo.name}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsSection;
