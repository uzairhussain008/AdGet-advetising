import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  Play,
  X,
} from 'lucide-react';
import type { PortfolioCategory, PortfolioItem } from '@/data/portfolio';
import { WHATSAPP_NUMBER } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';
import { sanitizeHref } from '@/lib/sanitizeHref';

export interface DisplayPortfolioItem extends PortfolioItem {
  isSample?: boolean;
  sampleGradient?: string;
}

interface MediaSlide {
  type: 'video' | 'image' | 'sample';
  src?: string;
  alt: string;
  isMp4?: boolean;
  embedSrc?: string | null;
  gradient?: string;
  category: PortfolioCategory;
}

const whatsappDigits = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');

const getVideoEmbedSrc = (rawUrl: string): { isMp4: boolean; embedSrc: string | null } => {
  const clean = sanitizeHref(rawUrl);
  if (!clean) return { isMp4: false, embedSrc: null };

  if (/\.(mp4|webm|mov)(\?.*)?$/i.test(clean)) {
    return { isMp4: true, embedSrc: clean };
  }

  try {
    const parsed = new URL(clean, 'https://adgetadvertising.pages.dev');
    const host = parsed.hostname.toLowerCase();

    if (host.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) {
        return { isMp4: false, embedSrc: parsed.toString() };
      }
      const vParam = parsed.searchParams.get('v');
      if (vParam) {
        return { isMp4: false, embedSrc: `https://www.youtube.com/embed/${vParam}` };
      }
      if (parsed.pathname.startsWith('/shorts/')) {
        const shortId = parsed.pathname.split('/shorts/')[1]?.split('/')[0];
        if (shortId) {
          return { isMp4: false, embedSrc: `https://www.youtube.com/embed/${shortId}` };
        }
      }
    }

    if (host === 'youtu.be') {
      const id = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (id) {
        return { isMp4: false, embedSrc: `https://www.youtube.com/embed/${id}` };
      }
    }

    if (host === 'vimeo.com' || host === 'www.vimeo.com') {
      const id = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (id && /^\d+$/.test(id)) {
        return { isMp4: false, embedSrc: `https://player.vimeo.com/video/${id}` };
      }
    }

    return { isMp4: false, embedSrc: clean };
  } catch {
    return { isMp4: false, embedSrc: null };
  }
};

interface PortfolioViewerModalProps {
  item: DisplayPortfolioItem;
  title: string;
  description?: string;
  categoryLabel: string;
  categoryIcon: React.ReactNode;
  onClose: () => void;
}

const PortfolioViewerModal: React.FC<PortfolioViewerModalProps> = ({
  item,
  title,
  description,
  categoryLabel,
  categoryIcon,
  onClose,
}) => {
  const { t, lang } = useI18n();
  const isRtl = lang === 'ar';
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const modalRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveSlideIndex(0);
  }, [item.id]);

  const slides = useMemo<MediaSlide[]>(() => {
    if (item.isSample) {
      return [
        {
          type: 'sample',
          alt: title,
          gradient: item.sampleGradient,
          category: item.category,
        },
      ];
    }

    const built: MediaSlide[] = [];

    if (item.video) {
      const { isMp4, embedSrc } = getVideoEmbedSrc(item.video);
      if (embedSrc) {
        built.push({
          type: 'video',
          src: embedSrc,
          isMp4,
          embedSrc,
          alt: t('portfolio.modal.videoLabel', { title }),
          category: item.category,
        });
      }
    }

    const rawImages = [item.cover, ...(item.gallery ?? [])];
    const seen = new Set<string>();
    rawImages.forEach((rawPath, index) => {
      const safeSrc = sanitizeHref(rawPath);
      if (safeSrc && !seen.has(safeSrc)) {
        seen.add(safeSrc);
        built.push({
          type: 'image',
          src: safeSrc,
          alt: t('portfolio.modal.imageLabel', {
            title,
            index: String(index + 1),
          }),
          category: item.category,
        });
      }
    });

    if (built.length === 0) {
      built.push({
        type: 'sample',
        alt: title,
        gradient: 'from-[#061F35] via-[#0B3760] to-[#075AA1]',
        category: item.category,
      });
    }

    return built;
  }, [item, title, t]);

  const goPrevSlide = useCallback(() => {
    if (slides.length <= 1) return;
    setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goNextSlide = useCallback(() => {
    if (slides.length <= 1) return;
    setActiveSlideIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const modalEl = modalRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

    requestAnimationFrame(() => {
      const firstFocusable = modalEl?.querySelector<HTMLElement>(focusableSelector);
      firstFocusable?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (isRtl) {
          goNextSlide();
        } else {
          goPrevSlide();
        }
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (isRtl) {
          goPrevSlide();
        } else {
          goNextSlide();
        }
        return;
      }

      if (e.key === 'Tab' && modalEl) {
        const focusables = Array.from(
          modalEl.querySelectorAll<HTMLElement>(focusableSelector)
        ).filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !modalEl.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !modalEl.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, goPrevSlide, goNextSlide, isRtl]);

  const currentSlide = slides[activeSlideIndex] ?? slides[0];
  const safeSelectedLink = item.link ? sanitizeHref(item.link) : null;
  const whatsAppHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    t('portfolio.modal.whatsappSimilar', { title })
  )}`;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || slides.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (deltaX > 40) {
      if (isRtl) {
        goNextSlide();
      } else {
        goPrevSlide();
      }
    } else if (deltaX < -40) {
      if (isRtl) {
        goPrevSlide();
      } else {
        goNextSlide();
      }
    }
  };

  if (!currentSlide) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="portfolio-modal-title"
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-brand-navy border border-brand-cyan/30 shadow-[0_24px_60px_rgba(2,9,17,0.9)] p-4 sm:p-6"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t('portfolio.modal.closeAria')}
          className="absolute top-3 end-3 sm:top-4 sm:end-4 z-20 w-9 h-9 rounded-full bg-brand-abyss/90 border border-brand-cyan/30 hover:border-brand-cyan text-white inline-flex items-center justify-center transition-colors"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          {/* Media Stage */}
          <div className="md:col-span-7 space-y-3 min-w-0">
            <div
              className="relative aspect-[4/5] max-h-[65vh] w-full overflow-hidden rounded-2xl bg-brand-abyss border border-brand-cyan/20 flex items-center justify-center"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {currentSlide.type === 'sample' ? (
                <div
                  className={`w-full h-full bg-gradient-to-br ${
                    currentSlide.gradient ?? 'from-[#061F35] via-[#0B3760] to-[#075AA1]'
                  } grid-pattern flex flex-col items-center justify-center gap-4 p-6 text-center`}
                >
                  <div className="w-20 h-20 rounded-2xl bg-brand-abyss/70 border border-brand-cyan/35 flex items-center justify-center">
                    {categoryIcon}
                  </div>
                  <span className="text-xs font-medium text-brand-mist">
                    {t('portfolio.modal.sampleNote')}
                  </span>
                </div>
              ) : currentSlide.type === 'video' ? (
                currentSlide.isMp4 && currentSlide.src ? (
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={sanitizeHref(item.cover) ?? undefined}
                    className="w-full h-full object-contain bg-black"
                  >
                    <source src={currentSlide.src} />
                  </video>
                ) : currentSlide.embedSrc ? (
                  <iframe
                    src={currentSlide.embedSrc}
                    title={currentSlide.alt}
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="no-referrer"
                    className="w-full h-full border-0"
                  />
                ) : null
              ) : (
                currentSlide.src && (
                  <img
                    src={currentSlide.src}
                    alt={currentSlide.alt}
                    width={1080}
                    height={1350}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                )
              )}

              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrevSlide}
                    aria-label={t('portfolio.modal.prevSlide')}
                    className="absolute start-2.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-brand-abyss/85 border border-brand-cyan/35 hover:border-brand-cyan text-white inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft size={20} className="rtl:rotate-180" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNextSlide}
                    aria-label={t('portfolio.modal.nextSlide')}
                    className="absolute end-2.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-brand-abyss/85 border border-brand-cyan/35 hover:border-brand-cyan text-white inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronRight size={20} className="rtl:rotate-180" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail strip */}
            {slides.length > 1 && (
              <div
                className="flex items-center gap-2 overflow-x-auto pb-1"
                role="tablist"
                aria-label={t('portfolio.modal.thumbnailsAria')}
              >
                {slides.map((slide, idx) => {
                  const isActive = idx === activeSlideIndex;
                  return (
                    <button
                      key={`${slide.type}-${slide.src ?? idx}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={t('portfolio.modal.viewSlide', { index: String(idx + 1) })}
                      onClick={() => setActiveSlideIndex(idx)}
                      className={`relative w-14 h-16 rounded-lg overflow-hidden border shrink-0 transition-all ${
                        isActive
                          ? 'border-brand-cyan ring-2 ring-brand-cyan/60'
                          : 'border-brand-cyan/20 opacity-75 hover:opacity-100'
                      }`}
                    >
                      {slide.type === 'video' ? (
                        <div className="w-full h-full bg-brand-abyss flex items-center justify-center text-brand-cyan">
                          <Play size={16} aria-hidden="true" />
                        </div>
                      ) : slide.src ? (
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          width={108}
                          height={135}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Project Details */}
          <div className="md:col-span-5 space-y-4 pt-1 pe-6 md:pe-0 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-brand-abyss border border-brand-cyan/30 text-xs font-medium text-brand-cyan">
                {categoryLabel}
              </span>
              {item.year && (
                <span className="text-xs text-brand-mist tabular-nums">{item.year}</span>
              )}
            </div>

            <h3
              id="portfolio-modal-title"
              className="text-xl sm:text-2xl font-bold text-white leading-snug"
            >
              {title}
            </h3>

            {item.client && (
              <p className="text-xs text-brand-mist">
                {t('portfolio.modal.clientPrefix', { client: item.client })}
              </p>
            )}

            {description && (
              <p className="text-sm text-brand-mist leading-relaxed">{description}</p>
            )}

            {item.tags && item.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg bg-brand-abyss/80 border border-brand-cyan/15 text-xs text-white/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="pt-3 border-t border-brand-cyan/15 flex flex-col gap-2.5">
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-sm px-5 py-2.5 transition-colors text-center"
              >
                <MessageCircle size={16} className="shrink-0" aria-hidden="true" />
                <span>{t('portfolio.modal.getSimilar')}</span>
              </a>

              {safeSelectedLink && (
                <a
                  href={safeSelectedLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-full border border-brand-cyan/35 bg-brand-abyss/70 hover:border-brand-cyan text-white font-semibold text-sm px-5 py-2.5 transition-colors"
                >
                  <span>{t('portfolio.modal.viewOnBehance')}</span>
                  <ExternalLink size={15} className="rtl:-scale-x-100 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioViewerModal;
