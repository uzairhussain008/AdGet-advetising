import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import type { OriginRect } from '@/data/portfolio';
import { buildWhatsAppMessageUrl } from '@/data/site';
import { sanitizeHref } from '@/lib/sanitizeHref';
import { Button } from '@/components/ui/Button';
import { useI18n } from '@/i18n/useI18n';

export interface LightboxEntry {
  id: string;
  src: string;
  mid?: string;
  thumb: string;
  w?: number;
  h?: number;
  ratio: number; // height / width
  title: string;
  alt?: string;
  categoryLabel: string;
  behanceUrl?: string;
  gradient?: string;
  isPlaceholder?: boolean;
  icon?: React.ReactNode;
}

interface PortfolioLightboxProps {
  items: LightboxEntry[];
  activeIndex: number;
  originRect: OriginRect | null;
  getOriginRect?: (index: number) => OriginRect | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

const FLIP_OPEN_MS = 320;
const FLIP_CLOSE_MS = 260;
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

const buildFlipTransform = (from: OriginRect, to: DOMRect): string => {
  const dx = from.left + from.width / 2 - (to.left + to.width / 2);
  const dy = from.top + from.height / 2 - (to.top + to.height / 2);
  const sx = Math.max(0.08, from.width / Math.max(1, to.width));
  const sy = Math.max(0.08, from.height / Math.max(1, to.height));
  return `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
};

const PortfolioLightbox: React.FC<PortfolioLightboxProps> = ({
  items,
  activeIndex,
  originRect,
  getOriginRect,
  onChangeIndex,
  onClose,
}) => {
  const { t } = useI18n();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const thumbsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const closingRef = useRef(false);
  const touchStartXRef = useRef<number | null>(null);
  const hasPlayedOpenRef = useRef(false);

  const [backdropShown, setBackdropShown] = useState(false);
  const [loadedFullSrc, setLoadedFullSrc] = useState<string | null>(null);
  const fullImgRef = useRef<HTMLImageElement | null>(null);

  const count = items.length;
  const safeIndex = count > 0 ? ((activeIndex % count) + count) % count : 0;
  const current = items[safeIndex];

  useLayoutEffect(() => {
    if (!current?.src) return;
    const img = fullImgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoadedFullSrc(current.src);
    } else {
      setLoadedFullSrc((prev) => (prev === current.src ? prev : null));
    }
  }, [current?.src]);

  const isReducedMotion = () =>
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  const handleClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    const stage = stageRef.current;
    const targetRect = getOriginRect?.(safeIndex) ?? originRect;

    setBackdropShown(false);

    if (stage && targetRect && !isReducedMotion()) {
      const currentRect = stage.getBoundingClientRect();
      stage.style.transition = `transform ${FLIP_CLOSE_MS}ms ${EASE}, opacity ${FLIP_CLOSE_MS}ms ease`;
      stage.style.transform = buildFlipTransform(targetRect, currentRect);
      stage.style.opacity = '0';
      window.setTimeout(onClose, FLIP_CLOSE_MS);
    } else if (stage) {
      stage.style.transition = 'opacity 180ms ease';
      stage.style.opacity = '0';
      window.setTimeout(onClose, 180);
    } else {
      onClose();
    }
  }, [getOriginRect, onClose, originRect, safeIndex]);

  const stepBy = useCallback(
    (delta: number) => {
      if (count <= 1 || closingRef.current) return;
      const next = (safeIndex + delta + count) % count;
      onChangeIndex(next);
      const stage = stageRef.current;
      if (stage && !isReducedMotion()) {
        stage.style.transition = 'none';
        stage.style.opacity = '0.45';
        stage.style.transform = `translate3d(${delta > 0 ? 18 : -18}px, 0, 0) scale(0.97)`;
        requestAnimationFrame(() => {
          if (!stageRef.current) return;
          stageRef.current.style.transition = `transform ${FLIP_OPEN_MS}ms ${EASE}, opacity 240ms ease`;
          stageRef.current.style.opacity = '1';
          stageRef.current.style.transform = 'translate3d(0, 0, 0) scale(1)';
        });
      }
    },
    [count, onChangeIndex, safeIndex]
  );

  // Initial FLIP open from triggering tile to viewport center
  useLayoutEffect(() => {
    if (hasPlayedOpenRef.current) return;
    hasPlayedOpenRef.current = true;

    const stage = stageRef.current;
    if (!stage) return;

    if (originRect && !isReducedMotion()) {
      const targetRect = stage.getBoundingClientRect();
      stage.style.transition = 'none';
      stage.style.transform = buildFlipTransform(originRect, targetRect);
      stage.style.opacity = '0.6';
      // Force layout before animating to center
      void stage.offsetWidth;
      requestAnimationFrame(() => {
        setBackdropShown(true);
        stage.style.transition = `transform ${FLIP_OPEN_MS}ms ${EASE}, opacity 260ms ease`;
        stage.style.transform = 'translate3d(0, 0, 0) scale(1)';
        stage.style.opacity = '1';
      });
    } else {
      stage.style.opacity = '0';
      requestAnimationFrame(() => {
        setBackdropShown(true);
        stage.style.transition = 'opacity 200ms ease';
        stage.style.opacity = '1';
      });
    }
  }, [originRect]);

  // Body scroll lock, initial focus, and keyboard navigation
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const isRtl = document.documentElement.dir === 'rtl';
        stepBy(isRtl ? -1 : 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const isRtl = document.documentElement.dir === 'rtl';
        stepBy(isRtl ? 1 : -1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [handleClose, stepBy]);

  // Keep active thumbnail visible in strip
  useEffect(() => {
    const btn = thumbsRef.current[safeIndex];
    btn?.scrollIntoView?.({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [safeIndex]);

  if (!current) return null;

  const behanceHref = sanitizeHref(current.behanceUrl);
  const waHref = buildWhatsAppMessageUrl(
    t('portfolio.modal.whatsappSimilar', {
      title: current.title,
      category: current.categoryLabel,
    })
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center p-4 sm:p-6"
    >
      {/* Dimmed, blurred backdrop */}
      <div
        onClick={handleClose}
        className={`portfolio-lightbox-backdrop fixed inset-0 bg-[#020911]/82 backdrop-blur-md ${
          backdropShown ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />

      {/* Top close & counter bar */}
      <div
        className={`fixed top-4 inset-x-4 sm:inset-x-6 z-[92] flex items-center justify-between transition-opacity duration-200 ${
          backdropShown ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="px-3 py-1 rounded-full border border-[var(--glass-border)] bg-[#041322]/85 text-xs font-medium text-white tabular-nums backdrop-blur-md">
          {t('portfolio.modal.counter', {
            current: String(safeIndex + 1),
            total: String(count),
          })}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={handleClose}
          aria-label={t('portfolio.modal.closeAria')}
          className="w-10 h-10 rounded-full border border-[var(--glass-border)] bg-[#041322]/90 text-white hover:border-brand-cyan hover:text-brand-cyan flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      {/* Main FLIP stage */}
      <div
        ref={stageRef}
        onTouchStart={(e) => {
          touchStartXRef.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartXRef.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
          const dx = endX - touchStartXRef.current;
          touchStartXRef.current = null;
          if (Math.abs(dx) > 48) {
            const isRtl = document.documentElement.dir === 'rtl';
            stepBy(dx < 0 ? (isRtl ? -1 : 1) : isRtl ? 1 : -1);
          }
        }}
        className="portfolio-lightbox-stage relative z-[91] w-full max-w-[920px] flex flex-col items-center gap-3"
      >
        <div className="relative w-full flex items-center justify-center">
          {count > 1 && (
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label={t('portfolio.modal.prevSlide')}
              className="hidden sm:flex absolute start-0 z-10 w-10 h-10 rounded-full border border-[var(--glass-border)] bg-[#041322]/85 text-white hover:border-brand-cyan hover:text-brand-cyan items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              <ChevronLeft size={20} className="rtl:rotate-180" aria-hidden="true" />
            </button>
          )}

          <div
            className={`relative rounded-[18px] overflow-hidden border border-[var(--glass-border)] bg-[var(--surface-1)] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] flex items-center justify-center ${
              current.src
                ? 'max-h-[60vh] sm:max-h-[64vh] max-w-full sm:max-w-[calc(100%-108px)]'
                : 'w-full max-w-[540px] max-h-[58vh]'
            }`}
            style={
              current.src
                ? current.w && current.h
                  ? { maxWidth: `min(100%, ${current.w}px)`, maxHeight: `min(64vh, ${current.h}px)` }
                  : { aspectRatio: `1 / ${current.ratio.toFixed(3)}` }
                : { aspectRatio: `1 / ${current.ratio.toFixed(3)}` }
            }
          >
            {current.src ? (
              (() => {
                const placeholderSrc =
                  current.mid && current.mid !== current.src
                    ? current.mid
                    : current.thumb && current.thumb !== current.src
                      ? current.thumb
                      : '';
                const isFullLoaded =
                  !placeholderSrc || loadedFullSrc === current.src;
                return (
                  <>
                    {placeholderSrc && (
                      <img
                        src={placeholderSrc}
                        alt=""
                        aria-hidden="true"
                        decoding="async"
                        draggable={false}
                        className={`absolute inset-0 w-full h-full object-contain pointer-events-none select-none transition-opacity duration-200 ${
                          isFullLoaded ? 'opacity-0' : 'opacity-100'
                        }`}
                      />
                    )}
                    <img
                      ref={fullImgRef}
                      key={current.src}
                      src={current.src}
                      alt={current.alt || current.title}
                      width={current.w}
                      height={current.h}
                      decoding="async"
                      onLoad={() => setLoadedFullSrc(current.src)}
                      className={`relative max-h-[60vh] sm:max-h-[64vh] w-auto h-auto max-w-full object-contain block transition-opacity duration-200 ${
                        isFullLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </>
                );
              })()
            ) : (
              <div
                className={`w-full h-full bg-gradient-to-br ${
                  current.gradient || 'from-[#061F35] via-[#0B3760] to-[#075AA1]'
                } relative flex items-center justify-center`}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(63,214,255,0.22),transparent_60%)]"
                />
                <span className="relative z-10 scale-150 opacity-85">
                  {current.icon}
                </span>
              </div>
            )}
          </div>

          {count > 1 && (
            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label={t('portfolio.modal.nextSlide')}
              className="hidden sm:flex absolute end-0 z-10 w-10 h-10 rounded-full border border-[var(--glass-border)] bg-[#041322]/85 text-white hover:border-brand-cyan hover:text-brand-cyan items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              <ChevronRight size={20} className="rtl:rotate-180" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Actions row */}
        <div
          className={`flex flex-wrap items-center justify-center gap-2.5 transition-opacity duration-200 ${
            backdropShown ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Button
            variant="shiny"
            tone="green"
            size="sm"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('portfolio.modal.getSimilar')}
          </Button>
          {behanceHref && (
            <Button
              variant="shiny"
              tone="cyan"
              size="sm"
              href={behanceHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{t('portfolio.modal.viewOnBehance')}</span>
              <ExternalLink size={14} className="rtl:-scale-x-100 shrink-0" aria-hidden="true" />
            </Button>
          )}
        </div>

        {/* Thumbnail strip */}
        {count > 1 && (
          <div
            role="list"
            aria-label={t('portfolio.modal.thumbnailsAria')}
            className={`max-w-full flex items-center gap-2 overflow-x-auto py-1 px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden transition-opacity duration-200 ${
              backdropShown ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {items.map((entry, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={entry.id}
                  ref={(el) => {
                    thumbsRef.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  aria-label={t('portfolio.modal.viewSlide', { index: String(idx + 1) })}
                  aria-current={isActive ? 'true' : undefined}
                  className={`w-11 h-11 rounded-[10px] overflow-hidden shrink-0 border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan ${
                    isActive
                      ? 'border-brand-cyan ring-1 ring-brand-cyan scale-105 opacity-100'
                      : 'border-white/15 opacity-55 hover:opacity-90'
                  }`}
                >
                  {entry.thumb || entry.src ? (
                    <img
                      src={entry.thumb || entry.src}
                      alt=""
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className={`w-full h-full bg-gradient-to-br ${
                        entry.gradient || 'from-[#061F35] to-[#075AA1]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default PortfolioLightbox;
