import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GalleryHorizontalEnd,
  LayoutGrid,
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

export interface OriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface MediaSlide {
  type: 'video' | 'image' | 'sample';
  src?: string;
  thumb?: string;
  w?: number;
  h?: number;
  alt: string;
  isMp4?: boolean;
  embedSrc?: string | null;
  gradient?: string;
  category: PortfolioCategory;
}

const FLIP_DURATION_MS = 280;
const FLIP_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';
const whatsappDigits = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const computeFlipTransform = (origin: OriginRect, target: DOMRect): string => {
  const originCx = origin.left + origin.width / 2;
  const originCy = origin.top + origin.height / 2;
  const targetCx = target.left + target.width / 2;
  const targetCy = target.top + target.height / 2;
  const dx = originCx - targetCx;
  const dy = originCy - targetCy;
  const scaleX = target.width > 0 ? origin.width / target.width : 0.35;
  const scaleY = target.height > 0 ? origin.height / target.height : 0.35;
  const scale = Math.max(0.2, Math.min(0.85, Math.min(scaleX, scaleY)));
  return `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
};

const isRectVisibleInViewport = (rect: OriginRect): boolean => {
  if (typeof window === 'undefined') return false;
  if (rect.width <= 0 || rect.height <= 0) return false;
  return (
    rect.left + rect.width > -40 &&
    rect.left < window.innerWidth + 40 &&
    rect.top + rect.height > -40 &&
    rect.top < window.innerHeight + 40
  );
};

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
  initialSlideIndex?: number;
  originRect?: OriginRect | null;
  getOriginElement?: () => HTMLElement | null;
  title: string;
  description?: string;
  categoryLabel: string;
  categoryIcon: React.ReactNode;
  onClose: () => void;
}

const PortfolioViewerModal: React.FC<PortfolioViewerModalProps> = ({
  item,
  initialSlideIndex = 0,
  originRect = null,
  getOriginElement,
  title,
  description,
  categoryLabel,
  categoryIcon,
  onClose,
}) => {
  const { t, lang } = useI18n();
  const isRtl = lang === 'ar';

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
          thumb: sanitizeHref(item.cover) ?? undefined,
          isMp4,
          embedSrc,
          alt: t('portfolio.modal.videoLabel', { title }),
          category: item.category,
        });
      }
    }

    const seen = new Set<string>();
    if (item.images && item.images.length > 0) {
      item.images.forEach((img, index) => {
        const safeSrc = sanitizeHref(img.src);
        if (safeSrc && !seen.has(safeSrc)) {
          seen.add(safeSrc);
          const safeThumb = img.thumb ? sanitizeHref(img.thumb) : null;
          built.push({
            type: 'image',
            src: safeSrc,
            thumb: safeThumb ?? safeSrc,
            w: img.w,
            h: img.h,
            alt: t('portfolio.modal.imageLabel', {
              title,
              index: String(index + 1),
            }),
            category: item.category,
          });
        }
      });
    } else {
      const rawImages = [item.cover, ...(item.gallery ?? [])];
      rawImages.forEach((rawPath, index) => {
        const safeSrc = sanitizeHref(rawPath);
        if (safeSrc && !seen.has(safeSrc)) {
          seen.add(safeSrc);
          built.push({
            type: 'image',
            src: safeSrc,
            thumb: safeSrc,
            alt: t('portfolio.modal.imageLabel', {
              title,
              index: String(index + 1),
            }),
            category: item.category,
          });
        }
      });
    }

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

  const clampedInitialIndex =
    initialSlideIndex >= 0 && initialSlideIndex < slides.length ? initialSlideIndex : 0;

  const [activeSlideIndex, setActiveSlideIndex] = useState(clampedInitialIndex);
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
  const [backdropVisible, setBackdropVisible] = useState(false);

  const modalRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const isClosingRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);
  const originRectRef = useRef<OriginRect | null>(originRect);

  useEffect(() => {
    originRectRef.current = originRect;
  }, [originRect]);

  useEffect(() => {
    setActiveSlideIndex(clampedInitialIndex);
    setViewMode('carousel');
  }, [item.id, clampedInitialIndex]);

  // FLIP enter animation (280ms, transform + opacity only)
  useIsomorphicLayoutEffect(() => {
    const modalEl = modalRef.current;
    if (!modalEl) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      modalEl.style.transition = 'none';
      modalEl.style.transform = 'translate3d(0, 0, 0) scale(1)';
      modalEl.style.opacity = '1';
      setBackdropVisible(true);
      return;
    }

    const targetRect = modalEl.getBoundingClientRect();
    const startRect = originRectRef.current;
    const invertedTransform =
      startRect && isRectVisibleInViewport(startRect)
        ? computeFlipTransform(startRect, targetRect)
        : 'translate3d(0, 14px, 0) scale(0.92)';

    modalEl.style.transition = 'none';
    modalEl.style.transform = invertedTransform;
    modalEl.style.opacity = '0.25';

    // Commit initial inverted frame before playing transition
    void modalEl.getBoundingClientRect();

    const frameId = requestAnimationFrame(() => {
      setBackdropVisible(true);
      modalEl.style.transition = `transform ${FLIP_DURATION_MS}ms ${FLIP_EASING}, opacity ${FLIP_DURATION_MS}ms ease`;
      modalEl.style.transform = 'translate3d(0, 0, 0) scale(1)';
      modalEl.style.opacity = '1';
    });

    return () => {
      cancelAnimationFrame(frameId);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  // FLIP exit animation back to the triggering card
  const requestClose = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    const modalEl = modalRef.current;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (!modalEl || reducedMotion) {
      onClose();
      return;
    }

    const currentTarget = modalEl.getBoundingClientRect();
    const liveOriginEl = getOriginElement?.() ?? null;
    let destinationRect: OriginRect | null = originRectRef.current;

    if (liveOriginEl && typeof liveOriginEl.getBoundingClientRect === 'function') {
      const liveRect = liveOriginEl.getBoundingClientRect();
      if (isRectVisibleInViewport(liveRect)) {
        destinationRect = {
          left: liveRect.left,
          top: liveRect.top,
          width: liveRect.width,
          height: liveRect.height,
        };
      }
    }

    const exitTransform =
      destinationRect && isRectVisibleInViewport(destinationRect)
        ? computeFlipTransform(destinationRect, currentTarget)
        : 'translate3d(0, 14px, 0) scale(0.92)';

    setBackdropVisible(false);
    modalEl.style.transition = `transform ${FLIP_DURATION_MS}ms ${FLIP_EASING}, opacity ${FLIP_DURATION_MS}ms ease`;
    modalEl.style.transform = exitTransform;
    modalEl.style.opacity = '0';

    closeTimerRef.current = window.setTimeout(() => {
      onClose();
    }, FLIP_DURATION_MS);
  }, [getOriginElement, onClose]);

  // Preload only the next image when viewing in carousel mode
  useEffect(() => {
    if (viewMode !== 'carousel' || slides.length <= 1 || typeof window === 'undefined') {
      return;
    }
    const nextSlide = slides[(activeSlideIndex + 1) % slides.length];
    if (nextSlide?.type === 'image' && nextSlide.src) {
      const preloader = new window.Image();
      preloader.decoding = 'async';
      preloader.src = nextSlide.src;
    }
  }, [activeSlideIndex, slides, viewMode]);

  useEffect(() => {
    if (viewMode !== 'carousel') return;
    const activeThumb = thumbRefs.current[activeSlideIndex];
    if (activeThumb && typeof activeThumb.scrollIntoView === 'function') {
      activeThumb.scrollIntoView({
        block: 'nearest',
        inline: 'center',
        behavior: 'auto',
      });
    }
  }, [activeSlideIndex, viewMode]);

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
        requestClose();
        return;
      }

      if (viewMode === 'carousel' && e.key === 'ArrowLeft') {
        e.preventDefault();
        if (isRtl) {
          goNextSlide();
        } else {
          goPrevSlide();
        }
        return;
      }

      if (viewMode === 'carousel' && e.key === 'ArrowRight') {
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
  }, [requestClose, goPrevSlide, goNextSlide, isRtl, viewMode]);

  const currentSlide = slides[activeSlideIndex] ?? slides[0];
  const safeSelectedLink = item.link ? sanitizeHref(item.link) : null;
  const whatsAppHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    t('portfolio.modal.whatsappSimilar', { title, category: categoryLabel })
  )}`;
  const canShowGrid = slides.length > 1;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || slides.length <= 1 || viewMode !== 'carousel') return;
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
      data-ripple-disable
      className={`portfolio-zoom-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#020911]/82 backdrop-blur-md p-0 sm:p-6 ${
        backdropVisible ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="portfolio-modal-title"
        className="portfolio-zoom-dialog relative w-full h-dvh sm:h-auto max-w-none sm:max-w-4xl max-h-none sm:max-h-[92vh] overflow-y-auto rounded-none sm:rounded-2xl bg-brand-navy border-0 sm:border sm:border-brand-cyan/30 shadow-[0_24px_60px_rgba(2,9,17,0.9)] p-4 pt-5 sm:p-6"
      >
        <button
          type="button"
          onClick={requestClose}
          aria-label={t('portfolio.modal.closeAria')}
          className="fixed sm:absolute top-3 end-3 sm:top-4 sm:end-4 z-30 w-9 h-9 rounded-full bg-brand-abyss/90 border border-brand-cyan/35 hover:border-brand-cyan text-white inline-flex items-center justify-center transition-colors motion-reduce:transition-none"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          {/* Media Stage Column */}
          <div className="md:col-span-7 space-y-3 min-w-0">
            {/* Top Viewer Toolbar: Counter + Carousel|Grid Toggle */}
            <div className="flex items-center justify-between gap-3 pe-11 sm:pe-0">
              <span className="text-xs font-medium text-[var(--text-muted)] tabular-nums">
                {t('portfolio.modal.counter', {
                  current: String(activeSlideIndex + 1),
                  total: String(slides.length),
                })}
              </span>

              {canShowGrid && (
                <div
                  role="tablist"
                  aria-label={t('portfolio.modal.viewModeAria')}
                  className="inline-flex items-center rounded-lg bg-brand-abyss border border-brand-cyan/25 p-0.5"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'carousel'}
                    onClick={() => setViewMode('carousel')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors motion-reduce:transition-none ${
                      viewMode === 'carousel'
                        ? 'bg-brand-cyan text-brand-abyss font-semibold'
                        : 'text-brand-mist hover:text-white'
                    }`}
                  >
                    <GalleryHorizontalEnd size={13} aria-hidden="true" />
                    <span>{t('portfolio.modal.carousel')}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'grid'}
                    onClick={() => setViewMode('grid')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors motion-reduce:transition-none ${
                      viewMode === 'grid'
                        ? 'bg-brand-cyan text-brand-abyss font-semibold'
                        : 'text-brand-mist hover:text-white'
                    }`}
                  >
                    <LayoutGrid size={13} aria-hidden="true" />
                    <span>{t('portfolio.modal.grid')}</span>
                  </button>
                </div>
              )}
            </div>

            {viewMode === 'grid' && canShowGrid ? (
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2 max-h-[60dvh] sm:max-h-[66vh] overflow-y-auto rounded-2xl bg-brand-abyss/80 border border-brand-cyan/20 p-2">
                {slides.map((slide, idx) => {
                  const isActive = idx === activeSlideIndex;
                  const gridThumb = slide.thumb ?? slide.src;
                  return (
                    <button
                      key={`grid-${slide.type}-${slide.src ?? idx}`}
                      type="button"
                      aria-label={t('portfolio.modal.gridTileAria', {
                        index: String(idx + 1),
                      })}
                      onClick={() => {
                        setActiveSlideIndex(idx);
                        setViewMode('carousel');
                      }}
                      className={`group relative aspect-square w-full overflow-hidden rounded-lg border bg-brand-navy transition-all motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan ${
                        isActive
                          ? 'border-brand-cyan ring-2 ring-brand-cyan/60'
                          : 'border-brand-cyan/20 hover:border-brand-cyan/60'
                      }`}
                    >
                      {slide.type === 'video' ? (
                        <div className="relative w-full h-full flex items-center justify-center bg-brand-abyss">
                          {gridThumb && (
                            <img
                              src={gridThumb}
                              alt={slide.alt}
                              width={360}
                              height={360}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover opacity-50"
                            />
                          )}
                          <span className="absolute inset-0 flex items-center justify-center text-brand-cyan">
                            <span className="w-9 h-9 rounded-full bg-brand-abyss/85 border border-brand-cyan/50 flex items-center justify-center">
                              <Play size={16} className="fill-brand-cyan ms-0.5" aria-hidden="true" />
                            </span>
                          </span>
                        </div>
                      ) : gridThumb ? (
                        <img
                          src={gridThumb}
                          alt={slide.alt}
                          width={360}
                          height={360}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ) : (
              <>
                <div
                  className="relative aspect-[4/5] max-h-[56dvh] sm:max-h-[65vh] w-full overflow-hidden rounded-2xl bg-brand-abyss border border-brand-cyan/20 flex items-center justify-center"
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
                      <span className="text-xs font-medium text-[var(--text-muted)]">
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
                        width={currentSlide.w ?? 1080}
                        height={currentSlide.h ?? 1350}
                        loading="eager"
                        decoding="async"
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
                        className="absolute start-2.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-brand-abyss/85 border border-brand-cyan/35 hover:border-brand-cyan text-white inline-flex items-center justify-center transition-colors motion-reduce:transition-none"
                      >
                        <ChevronLeft size={20} className="rtl:rotate-180" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={goNextSlide}
                        aria-label={t('portfolio.modal.nextSlide')}
                        className="absolute end-2.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-brand-abyss/85 border border-brand-cyan/35 hover:border-brand-cyan text-white inline-flex items-center justify-center transition-colors motion-reduce:transition-none"
                      >
                        <ChevronRight size={20} className="rtl:rotate-180" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnail strip */}
                {slides.length > 1 && (
                  <div
                    className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]"
                    role="tablist"
                    aria-label={t('portfolio.modal.thumbnailsAria')}
                  >
                    {slides.map((slide, idx) => {
                      const isActive = idx === activeSlideIndex;
                      return (
                        <button
                          key={`${slide.type}-${slide.src ?? idx}`}
                          ref={(el) => {
                            thumbRefs.current[idx] = el;
                          }}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={t('portfolio.modal.viewSlide', { index: String(idx + 1) })}
                          onClick={() => setActiveSlideIndex(idx)}
                          className={`relative w-14 h-16 rounded-lg overflow-hidden border shrink-0 transition-all motion-reduce:transition-none ${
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
                              src={slide.thumb ?? slide.src}
                              alt={slide.alt}
                              width={108}
                              height={135}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover"
                            />
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Project Details */}
          <div className="md:col-span-5 space-y-4 pt-1 pe-2 md:pe-6 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-brand-cyan">{categoryLabel}</span>
              {item.year && (
                <>
                  <span className="text-brand-mist/50" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[var(--text-muted)] tabular-nums">{item.year}</span>
                </>
              )}
            </div>

            <h3
              id="portfolio-modal-title"
              className="text-xl sm:text-2xl font-bold text-white leading-snug"
            >
              {title}
            </h3>

            {item.client && (
              <p className="text-xs text-[var(--text-muted)]">
                {t('portfolio.modal.clientPrefix', { client: item.client })}
              </p>
            )}

            {description && (
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{description}</p>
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
                className="btn-glow btn-glow--solid min-h-[44px] w-full inline-flex items-center justify-center gap-2 font-semibold text-sm px-5 py-2.5 text-center"
              >
                <MessageCircle size={16} className="shrink-0" aria-hidden="true" />
                <span>{t('portfolio.modal.getSimilar')}</span>
              </a>

              {safeSelectedLink && (
                <a
                  href={safeSelectedLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow btn-glow--cyan min-h-[44px] w-full inline-flex items-center justify-center gap-2 hover:text-brand-cyan font-semibold text-sm px-5 py-2.5"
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
