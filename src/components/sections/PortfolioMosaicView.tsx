import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  Play,
  X,
} from 'lucide-react';
import { WHATSAPP_NUMBER } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';
import { sanitizeHref } from '@/lib/sanitizeHref';
import { Button } from '@/components/ui/Button';
import type { DisplayPortfolioItem, OriginRect } from './PortfolioViewerModal';

type TileSpan = 'wide' | 'landscape' | 'portrait' | 'square';

interface MosaicTile {
  key: string;
  type: 'image' | 'video' | 'placeholder';
  span: TileSpan;
  src?: string;
  thumb?: string;
  w?: number;
  h?: number;
  isMp4?: boolean;
  embedSrc?: string | null;
  caption?: string;
  alt: string;
  gradientStyle?: React.CSSProperties;
  ariaLabel: string;
}

interface PortfolioMosaicViewProps {
  item: DisplayPortfolioItem;
  title: string;
  categoryLabel: string;
  categoryIcon: React.ReactNode;
  countsText: string;
  backLabel: string;
  onBack: () => void;
  onExpandedChange?: (expanded: boolean) => void;
}

const FLIP_DURATION_MS = 320;
const FLIP_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';
const REDUCED_FADE_MS = 180;
const PUSH_DISTANCE_PX = 14;
const whatsappDigits = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Exact 6x14 dense packing on desktop (12 tiles, 0 trailing holes)
const DUMMY_SPAN_PATTERN: readonly TileSpan[] = [
  'wide',      // 4x2
  'portrait',  // 2x4
  'wide',      // 4x2
  'landscape', // 3x2
  'landscape', // 3x2
  'wide',      // 4x2
  'square',    // 2x3
  'wide',      // 4x2
  'square',    // 2x3
  'wide',      // 4x2
  'landscape', // 3x2
  'landscape', // 3x2
];

// Navy to cobalt gradients with soft glow — varied per dummy tile, zero text
const DUMMY_GRADIENTS: readonly React.CSSProperties[] = [
  { backgroundImage: 'radial-gradient(circle at 22% 24%, rgba(63,214,255,0.22), transparent 55%), linear-gradient(135deg, #041322 0%, #093058 58%, #075aa1 100%)' },
  { backgroundImage: 'radial-gradient(circle at 78% 20%, rgba(43,227,139,0.16), transparent 52%), linear-gradient(160deg, #031120 0%, #0a2d52 52%, #0e4a87 100%)' },
  { backgroundImage: 'radial-gradient(circle at 50% 80%, rgba(30,164,224,0.26), transparent 60%), linear-gradient(125deg, #05192e 0%, #0b3760 55%, #075aa1 100%)' },
  { backgroundImage: 'radial-gradient(circle at 18% 72%, rgba(63,214,255,0.2), transparent 56%), linear-gradient(145deg, #041526 0%, #082b4d 50%, #104b88 100%)' },
  { backgroundImage: 'radial-gradient(circle at 80% 70%, rgba(30,164,224,0.22), transparent 55%), linear-gradient(135deg, #03101d 0%, #09345d 56%, #0b4f91 100%)' },
  { backgroundImage: 'radial-gradient(circle at 30% 25%, rgba(63,214,255,0.24), transparent 58%), linear-gradient(155deg, #051a30 0%, #0c3b69 54%, #075aa1 100%)' },
  { backgroundImage: 'radial-gradient(circle at 65% 28%, rgba(43,227,139,0.14), transparent 50%), linear-gradient(170deg, #031221 0%, #083055 58%, #0f4c8a 100%)' },
  { backgroundImage: 'radial-gradient(circle at 25% 50%, rgba(30,164,224,0.25), transparent 58%), linear-gradient(120deg, #041425 0%, #0a345c 50%, #075aa1 100%)' },
  { backgroundImage: 'radial-gradient(circle at 75% 78%, rgba(63,214,255,0.2), transparent 54%), linear-gradient(165deg, #041222 0%, #082c50 56%, #125296 100%)' },
  { backgroundImage: 'radial-gradient(circle at 42% 20%, rgba(63,214,255,0.22), transparent 52%), linear-gradient(130deg, #05182b 0%, #0a3661 58%, #075aa1 100%)' },
  { backgroundImage: 'radial-gradient(circle at 82% 34%, rgba(30,164,224,0.24), transparent 58%), linear-gradient(145deg, #03111f 0%, #093259 54%, #0d4b89 100%)' },
  { backgroundImage: 'radial-gradient(circle at 18% 28%, rgba(43,227,139,0.15), transparent 52%), linear-gradient(135deg, #041628 0%, #0a355e 52%, #075aa1 100%)' },
];

const getSpanFromDimensions = (w?: number, h?: number): TileSpan => {
  if (typeof w !== 'number' || typeof h !== 'number' || w <= 0 || h <= 0) {
    return 'square';
  }
  const ratio = w / h;
  if (ratio >= 1.9) return 'wide';
  if (ratio >= 1.25) return 'landscape';
  if (ratio <= 0.85) return 'portrait';
  return 'square';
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
      if (parsed.pathname.startsWith('/embed/')) return { isMp4: false, embedSrc: parsed.toString() };
      const vParam = parsed.searchParams.get('v');
      if (vParam) return { isMp4: false, embedSrc: `https://www.youtube.com/embed/${vParam}` };
      if (parsed.pathname.startsWith('/shorts/')) {
        const shortId = parsed.pathname.split('/shorts/')[1]?.split('/')[0];
        if (shortId) return { isMp4: false, embedSrc: `https://www.youtube.com/embed/${shortId}` };
      }
    }
    if (host === 'youtu.be') {
      const id = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (id) return { isMp4: false, embedSrc: `https://www.youtube.com/embed/${id}` };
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

const captureRect = (el: HTMLElement | null): OriginRect | null => {
  if (!el || typeof el.getBoundingClientRect !== 'function') return null;
  const r = el.getBoundingClientRect();
  if (r.width <= 0 || r.height <= 0) return null;
  return { left: r.left, top: r.top, width: r.width, height: r.height };
};

const isRectVisible = (rect: OriginRect): boolean => {
  if (typeof window === 'undefined') return false;
  return (
    rect.width > 0 &&
    rect.height > 0 &&
    rect.left + rect.width > -40 &&
    rect.left < window.innerWidth + 40 &&
    rect.top + rect.height > -40 &&
    rect.top < window.innerHeight + 40
  );
};

const computeFlipState = (origin: OriginRect, target: DOMRect) => {
  const originCx = origin.left + origin.width / 2;
  const originCy = origin.top + origin.height / 2;
  const targetCx = target.left + target.width / 2;
  const targetCy = target.top + target.height / 2;
  const dx = originCx - targetCx;
  const dy = originCy - targetCy;
  const sx = target.width > 0 ? origin.width / target.width : 0.35;
  const sy = target.height > 0 ? origin.height / target.height : 0.35;
  const scale = Math.max(0.16, Math.min(0.95, Math.min(sx, sy)));
  const scaledRadius = Math.max(16, Math.min(48, Math.round(16 / scale)));
  return {
    transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
    borderRadius: `${scaledRadius}px`,
  };
};

const checkReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const PortfolioMosaicView: React.FC<PortfolioMosaicViewProps> = ({
  item,
  title,
  categoryLabel,
  categoryIcon,
  countsText,
  backLabel,
  onBack,
  onExpandedChange,
}) => {
  const { t, lang } = useI18n();
  const isRtl = lang === 'ar';

  const tiles = useMemo<MosaicTile[]>(() => {
    const built: MosaicTile[] = [];

    if (!item.isSample) {
      if (item.video) {
        const { isMp4, embedSrc } = getVideoEmbedSrc(item.video);
        if (embedSrc) {
          built.push({
            key: `${item.id}-video`,
            type: 'video',
            span: 'landscape',
            src: embedSrc,
            thumb: sanitizeHref(item.cover) ?? undefined,
            isMp4,
            embedSrc,
            caption: t('portfolio.modal.videoLabel', { title }),
            alt: t('portfolio.modal.videoLabel', { title }),
            ariaLabel: t('portfolio.modal.videoLabel', { title }),
          });
        }
      }

      const seen = new Set<string>();
      const sourceImages =
        item.images && item.images.length > 0
          ? item.images
          : [item.cover, ...(item.gallery ?? [])]
              .filter(Boolean)
              .map((src) => ({ src, thumb: src, w: undefined, h: undefined }));

      const imageTotal = sourceImages.length;
      sourceImages.forEach((img, idx) => {
        const safeSrc = sanitizeHref(img.src);
        if (!safeSrc || seen.has(safeSrc)) return;
        seen.add(safeSrc);
        const safeThumb = sanitizeHref(img.thumb || img.src) ?? safeSrc;
        const imageNumber = idx + 1;
        const totalForAria = imageTotal + (item.video ? 1 : 0);
        built.push({
          key: `${item.id}-img-${idx}`,
          type: 'image',
          span: getSpanFromDimensions(img.w, img.h),
          src: safeSrc,
          thumb: safeThumb,
          w: img.w,
          h: img.h,
          caption: t('portfolio.mosaic.captionLabel', { index: String(imageNumber) }),
          alt: t('portfolio.modal.imageLabel', { title, index: String(imageNumber) }),
          ariaLabel: t('portfolio.mosaic.tileAria', {
            title,
            index: String(imageNumber),
            total: String(totalForAria),
          }),
        });
      });
    }

    if (built.length > 0) {
      return built;
    }

    // 12 dummy gradient tiles until real images arrive (no text on dummies)
    return DUMMY_SPAN_PATTERN.map((span, idx) => ({
      key: `${item.id}-dummy-${idx}`,
      type: 'placeholder',
      span,
      alt: '',
      gradientStyle: DUMMY_GRADIENTS[idx % DUMMY_GRADIENTS.length],
      ariaLabel: t('portfolio.mosaic.placeholderTileAria', {
        index: String(idx + 1),
        total: String(DUMMY_SPAN_PATTERN.length),
      }),
    }));
  }, [item, t, title]);

  const isPlaceholderMosaic = tiles[0]?.type === 'placeholder';

  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [backdropVisible, setBackdropVisible] = useState(false);

  const gridRef = useRef<HTMLDivElement | null>(null);
  const tileRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const stageCardRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const originRectRef = useRef<OriginRect | null>(null);
  const isClosingRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const navDirectionRef = useRef<-1 | 0 | 1>(0);
  const hasEnteredRef = useRef(false);

  const isExpanded = expandedIndex !== null;

  // Apply sibling outward push offsets relative to the currently active tile
  const updateSiblingPush = useCallback((activeIdx: number | null) => {
    const tileEls = tileRefs.current;
    if (activeIdx === null || !tileEls[activeIdx]) {
      tileEls.forEach((el) => {
        if (!el) return;
        el.style.removeProperty('--push-x');
        el.style.removeProperty('--push-y');
      });
      return;
    }

    const activeRect = tileEls[activeIdx]?.getBoundingClientRect();
    if (!activeRect) return;
    const ax = activeRect.left + activeRect.width / 2;
    const ay = activeRect.top + activeRect.height / 2;

    tileEls.forEach((el, idx) => {
      if (!el || idx === activeIdx) return;
      const r = el.getBoundingClientRect();
      const dx = r.left + r.width / 2 - ax;
      const dy = r.top + r.height / 2 - ay;
      const dist = Math.hypot(dx, dy) || 1;
      const px = (dx / dist) * PUSH_DISTANCE_PX;
      const py = (dy / dist) * PUSH_DISTANCE_PX;
      el.style.setProperty('--push-x', `${px.toFixed(1)}px`);
      el.style.setProperty('--push-y', `${py.toFixed(1)}px`);
    });
  }, []);

  // Global animation pause + body scroll lock while expanded
  useEffect(() => {
    onExpandedChange?.(isExpanded);
    if (typeof document === 'undefined') return;

    const root = document.documentElement;
    if (isExpanded) {
      root.classList.add('portfolio-mosaic-expanded');
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        root.classList.remove('portfolio-mosaic-expanded');
        document.body.style.overflow = prevOverflow;
      };
    }

    root.classList.remove('portfolio-mosaic-expanded');
    return undefined;
  }, [isExpanded, onExpandedChange]);

  useEffect(() => {
    return () => {
      document.documentElement.classList.remove('portfolio-mosaic-expanded');
      onExpandedChange?.(false);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, [onExpandedChange]);

  const openTile = useCallback(
    (index: number) => {
      const tileEl = tileRefs.current[index] ?? null;
      originRectRef.current = captureRect(tileEl);
      hasEnteredRef.current = false;
      isClosingRef.current = false;
      navDirectionRef.current = 0;
      if (!checkReducedMotion()) {
        updateSiblingPush(index);
      }
      setExpandedIndex(index);
    },
    [updateSiblingPush]
  );

  // FLIP enter animation (320ms transform + border-radius; opacity fade on reduced motion)
  useIsomorphicLayoutEffect(() => {
    if (expandedIndex === null || hasEnteredRef.current) return;
    hasEnteredRef.current = true;

    const cardEl = stageCardRef.current;
    if (!cardEl) return;

    const reducedMotion = checkReducedMotion();

    if (reducedMotion) {
      cardEl.style.transition = 'none';
      cardEl.style.transform = 'none';
      cardEl.style.borderRadius = '20px';
      cardEl.style.opacity = '0';
      void cardEl.getBoundingClientRect();
      const frame = requestAnimationFrame(() => {
        setBackdropVisible(true);
        cardEl.style.transition = `opacity ${REDUCED_FADE_MS}ms ease`;
        cardEl.style.opacity = '1';
      });
      return () => cancelAnimationFrame(frame);
    }

    const targetRect = cardEl.getBoundingClientRect();
    const startRect = originRectRef.current;
    const initial =
      startRect && isRectVisible(startRect)
        ? computeFlipState(startRect, targetRect)
        : { transform: 'translate3d(0, 16px, 0) scale(0.88)', borderRadius: '16px' };

    cardEl.style.transition = 'none';
    cardEl.style.transform = initial.transform;
    cardEl.style.borderRadius = initial.borderRadius;
    cardEl.style.opacity = '0.9';

    void cardEl.getBoundingClientRect();

    const frame = requestAnimationFrame(() => {
      setBackdropVisible(true);
      cardEl.style.transition = `transform ${FLIP_DURATION_MS}ms ${FLIP_EASING}, border-radius ${FLIP_DURATION_MS}ms ${FLIP_EASING}, opacity 200ms ease`;
      cardEl.style.transform = 'translate3d(0, 0, 0) scale(1)';
      cardEl.style.borderRadius = '20px';
      cardEl.style.opacity = '1';
    });

    return () => cancelAnimationFrame(frame);
  }, [expandedIndex]);

  // Animated tile-to-tile transition on prev/next/swipe/thumbnail jump
  useIsomorphicLayoutEffect(() => {
    if (expandedIndex === null || !hasEnteredRef.current) return;
    const dir = navDirectionRef.current;
    if (dir === 0) return;
    navDirectionRef.current = 0;

    const cardEl = stageCardRef.current;
    if (!cardEl) return;

    const reducedMotion = checkReducedMotion();
    if (!reducedMotion) {
      updateSiblingPush(expandedIndex);
    }

    if (reducedMotion) {
      cardEl.style.transition = 'none';
      cardEl.style.opacity = '0.25';
      void cardEl.getBoundingClientRect();
      const frame = requestAnimationFrame(() => {
        cardEl.style.transition = `opacity ${REDUCED_FADE_MS}ms ease`;
        cardEl.style.opacity = '1';
      });
      return () => cancelAnimationFrame(frame);
    }

    const signedOffset = (isRtl ? -dir : dir) * 32;
    cardEl.style.transition = 'none';
    cardEl.style.transform = `translate3d(${signedOffset}px, 0, 0) scale(0.95)`;
    cardEl.style.borderRadius = '22px';
    cardEl.style.opacity = '0.42';

    void cardEl.getBoundingClientRect();

    const frame = requestAnimationFrame(() => {
      cardEl.style.transition = `transform ${FLIP_DURATION_MS}ms ${FLIP_EASING}, border-radius ${FLIP_DURATION_MS}ms ${FLIP_EASING}, opacity 240ms ease`;
      cardEl.style.transform = 'translate3d(0, 0, 0) scale(1)';
      cardEl.style.borderRadius = '20px';
      cardEl.style.opacity = '1';
    });

    return () => cancelAnimationFrame(frame);
  }, [expandedIndex, isRtl, updateSiblingPush]);

  const requestClose = useCallback(() => {
    if (expandedIndex === null || isClosingRef.current) return;
    isClosingRef.current = true;

    const cardEl = stageCardRef.current;
    const activeIdx = expandedIndex;
    const tileEl = tileRefs.current[activeIdx] ?? null;
    const reducedMotion = checkReducedMotion();

    const finalize = () => {
      setBackdropVisible(false);
      setExpandedIndex(null);
      hasEnteredRef.current = false;
      isClosingRef.current = false;
      updateSiblingPush(null);
      requestAnimationFrame(() => {
        tileEl?.focus({ preventScroll: true });
      });
    };

    if (!cardEl) {
      finalize();
      return;
    }

    setBackdropVisible(false);

    if (reducedMotion) {
      cardEl.style.transition = `opacity ${REDUCED_FADE_MS}ms ease`;
      cardEl.style.opacity = '0';
      closeTimerRef.current = window.setTimeout(finalize, REDUCED_FADE_MS);
      return;
    }

    const currentTarget = cardEl.getBoundingClientRect();
    const liveOrigin = captureRect(tileEl) ?? originRectRef.current;
    const dest =
      liveOrigin && isRectVisible(liveOrigin)
        ? computeFlipState(liveOrigin, currentTarget)
        : { transform: 'translate3d(0, 14px, 0) scale(0.88)', borderRadius: '16px' };

    updateSiblingPush(null);
    cardEl.style.transition = `transform ${FLIP_DURATION_MS}ms ${FLIP_EASING}, border-radius ${FLIP_DURATION_MS}ms ${FLIP_EASING}, opacity 260ms ease`;
    cardEl.style.transform = dest.transform;
    cardEl.style.borderRadius = dest.borderRadius;
    cardEl.style.opacity = liveOrigin && isRectVisible(liveOrigin) ? '0.92' : '0';

    closeTimerRef.current = window.setTimeout(finalize, FLIP_DURATION_MS);
  }, [expandedIndex, updateSiblingPush]);

  const goPrev = useCallback(() => {
    if (tiles.length <= 1 || expandedIndex === null) return;
    navDirectionRef.current = -1;
    setExpandedIndex((prev) => (prev === null ? null : (prev - 1 + tiles.length) % tiles.length));
  }, [expandedIndex, tiles.length]);

  const goNext = useCallback(() => {
    if (tiles.length <= 1 || expandedIndex === null) return;
    navDirectionRef.current = 1;
    setExpandedIndex((prev) => (prev === null ? null : (prev + 1) % tiles.length));
  }, [expandedIndex, tiles.length]);

  const jumpTo = useCallback(
    (idx: number) => {
      if (expandedIndex === null || idx === expandedIndex) return;
      navDirectionRef.current = idx > expandedIndex ? 1 : -1;
      setExpandedIndex(idx);
    },
    [expandedIndex]
  );

  // Focus trap + keyboard controls while expanded
  useEffect(() => {
    if (!isExpanded) return;

    const dialogEl = dialogRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

    const focusFrame = requestAnimationFrame(() => {
      if (closeBtnRef.current) {
        closeBtnRef.current.focus({ preventScroll: true });
      } else {
        dialogEl?.querySelector<HTMLElement>(focusableSelector)?.focus({ preventScroll: true });
      }
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        requestClose();
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (isRtl) goNext();
        else goPrev();
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (isRtl) goPrev();
        else goNext();
        return;
      }

      if (e.key === 'Tab' && dialogEl) {
        const focusables = Array.from(
          dialogEl.querySelectorAll<HTMLElement>(focusableSelector)
        ).filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null);

        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogEl.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogEl.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(focusFrame);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goNext, goPrev, isExpanded, isRtl, requestClose]);

  // Keep active thumbnail visible & preload adjacent real image
  useEffect(() => {
    if (expandedIndex === null) return;
    const activeThumb = thumbRefs.current[expandedIndex];
    if (activeThumb && typeof activeThumb.scrollIntoView === 'function') {
      activeThumb.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'auto' });
    }
    const nextTile = tiles[(expandedIndex + 1) % tiles.length];
    if (nextTile?.type === 'image' && nextTile.src && typeof window !== 'undefined') {
      const preloader = new window.Image();
      preloader.decoding = 'async';
      preloader.src = nextTile.src;
    }
  }, [expandedIndex, tiles]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || tiles.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (deltaX > 40) {
      if (isRtl) goNext();
      else goPrev();
    } else if (deltaX < -40) {
      if (isRtl) goPrev();
      else goNext();
    }
  };

  const activeTile = expandedIndex !== null ? tiles[expandedIndex] : null;
  const safeBehanceLink = item.link ? sanitizeHref(item.link) : null;
  const whatsAppHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    t('portfolio.modal.whatsappSimilar', { title, category: categoryLabel })
  )}`;

  const expandedPortal =
    isExpanded && activeTile && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-mosaic-dialog-title"
            data-ripple-disable
            className={`portfolio-mosaic-backdrop fixed inset-0 z-50 flex flex-col items-center justify-between gap-3 bg-[#020911]/86 backdrop-blur-md p-3 sm:p-5 ${
              backdropVisible ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={(e) => {
              if (e.target === e.currentTarget) requestClose();
            }}
          >
            {/* Top Bar */}
            <div className="w-full max-w-5xl flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0 flex items-center gap-2.5">
                <h4
                  id="portfolio-mosaic-dialog-title"
                  className="text-sm sm:text-base font-semibold text-white truncate"
                >
                  {title}
                </h4>
                <span className="text-xs font-medium text-brand-cyan/90 tabular-nums shrink-0">
                  {t('portfolio.modal.counter', {
                    current: String((expandedIndex ?? 0) + 1),
                    total: String(tiles.length),
                  })}
                </span>
              </div>

              <Button
                ref={closeBtnRef as React.Ref<HTMLButtonElement | HTMLAnchorElement>}
                variant="glow"
                glow="cyan"
                size="sm"
                onClick={requestClose}
                aria-label={t('portfolio.mosaic.closePreviewAria')}
                className="!w-9 !h-9 !p-0 shrink-0"
              >
                <X size={18} aria-hidden="true" />
              </Button>
            </div>

            {/* Large Centred FLIP Preview Stage */}
            <div
              className="relative flex-1 w-full max-w-5xl min-h-0 flex items-center justify-center"
              onClick={(e) => {
                if (e.target === e.currentTarget) requestClose();
              }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {tiles.length > 1 && (
                <Button
                  variant="glow"
                  glow="cyan"
                  size="sm"
                  onClick={goPrev}
                  aria-label={t('portfolio.modal.prevSlide')}
                  className="!absolute start-1 sm:start-2 top-1/2 -translate-y-1/2 z-20 !w-10 !h-10 !p-0"
                >
                  <ChevronLeft size={20} className="rtl:rotate-180" aria-hidden="true" />
                </Button>
              )}

              <div
                ref={stageCardRef}
                onClick={() => {
                  if (activeTile.type !== 'video') {
                    requestClose();
                  }
                }}
                role={activeTile.type !== 'video' ? 'button' : undefined}
                tabIndex={activeTile.type !== 'video' ? 0 : undefined}
                aria-label={
                  activeTile.type !== 'video'
                    ? t('portfolio.mosaic.closePreviewAria')
                    : undefined
                }
                onKeyDown={(e) => {
                  if (activeTile.type !== 'video' && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    requestClose();
                  }
                }}
                className="portfolio-mosaic-stage-card relative w-full h-full max-w-[min(86vw,920px)] max-h-[62vh] sm:max-h-[68vh] overflow-hidden rounded-[20px] bg-brand-navy border border-brand-cyan/30 shadow-[0_28px_72px_rgba(2,9,17,0.92)] flex items-center justify-center cursor-zoom-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                {activeTile.type === 'placeholder' ? (
                  <div
                    style={activeTile.gradientStyle}
                    className="w-full h-full flex flex-col items-center justify-center gap-4 p-6 text-center"
                  >
                    <div className="w-20 h-20 rounded-2xl bg-brand-abyss/65 border border-brand-cyan/35 flex items-center justify-center shadow-[0_0_40px_rgba(63,214,255,0.2)]">
                      {categoryIcon}
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-xs">
                      {t('portfolio.mosaic.placeholderPreviewNote')}
                    </p>
                  </div>
                ) : activeTile.type === 'video' ? (
                  activeTile.isMp4 && activeTile.src ? (
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={sanitizeHref(item.cover) ?? undefined}
                      className="w-full h-full object-contain bg-black cursor-auto"
                    >
                      <source src={activeTile.src} />
                    </video>
                  ) : activeTile.embedSrc ? (
                    <iframe
                      src={activeTile.embedSrc}
                      title={activeTile.alt}
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      referrerPolicy="no-referrer"
                      className="w-full h-full border-0 cursor-auto"
                    />
                  ) : null
                ) : (
                  activeTile.src && (
                    <img
                      src={activeTile.src}
                      alt={activeTile.alt}
                      width={activeTile.w ?? 1200}
                      height={activeTile.h ?? 900}
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-contain bg-brand-abyss/90"
                    />
                  )
                )}
              </div>

              {tiles.length > 1 && (
                <Button
                  variant="glow"
                  glow="cyan"
                  size="sm"
                  onClick={goNext}
                  aria-label={t('portfolio.modal.nextSlide')}
                  className="!absolute end-1 sm:end-2 top-1/2 -translate-y-1/2 z-20 !w-10 !h-10 !p-0"
                >
                  <ChevronRight size={20} className="rtl:rotate-180" aria-hidden="true" />
                </Button>
              )}
            </div>

            {/* Bottom Strip: Thin Thumbnails + CTAs */}
            <div className="w-full max-w-5xl flex flex-col items-center gap-2.5 shrink-0">
              {tiles.length > 1 && (
                <div
                  className="flex items-center gap-1.5 max-w-full overflow-x-auto pb-0.5 [scrollbar-width:thin]"
                  role="tablist"
                  aria-label={t('portfolio.modal.thumbnailsAria')}
                >
                  {tiles.map((tile, idx) => {
                    const isActive = idx === expandedIndex;
                    return (
                      <button
                        key={`mosaic-thumb-${tile.key}`}
                        ref={(el) => {
                          thumbRefs.current[idx] = el;
                        }}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={t('portfolio.modal.viewSlide', { index: String(idx + 1) })}
                        onClick={() => jumpTo(idx)}
                        className={`relative w-11 h-11 rounded-lg overflow-hidden border shrink-0 transition-opacity duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan ${
                          isActive
                            ? 'border-brand-cyan ring-2 ring-brand-cyan/60 opacity-100'
                            : 'border-white/15 opacity-55 hover:opacity-90'
                        }`}
                      >
                        {tile.type === 'placeholder' ? (
                          <div style={tile.gradientStyle} className="w-full h-full" />
                        ) : tile.type === 'video' ? (
                          <div className="w-full h-full bg-brand-abyss flex items-center justify-center text-brand-cyan">
                            <Play size={14} aria-hidden="true" />
                          </div>
                        ) : (
                          <img
                            src={tile.thumb ?? tile.src}
                            alt=""
                            width={44}
                            height={44}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <Button
                  variant="glow"
                  glow="green"
                  size="sm"
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={15} className="text-[#2BE38B] shrink-0" aria-hidden="true" />
                  <span>{t('portfolio.modal.getSimilar')}</span>
                </Button>

                {safeBehanceLink && (
                  <Button
                    variant="glow"
                    glow="cyan"
                    size="sm"
                    href={safeBehanceLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{t('portfolio.modal.viewOnBehance')}</span>
                    <ExternalLink size={14} className="rtl:-scale-x-100 shrink-0" aria-hidden="true" />
                  </Button>
                )}
              </div>

              <p className="text-[11px] text-[var(--text-muted)]/80 hidden sm:block">
                {t('portfolio.mosaic.clickToCloseHint')}
              </p>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div className="max-w-[1180px] mx-auto">
      {/* Folder / Mosaic Header */}
      <div className="mb-6 pb-4 border-b border-brand-cyan/15 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <Button
            variant="text"
            size="sm"
            onClick={onBack}
            className="mb-2 -ms-1"
          >
            <ArrowLeft size={15} className="rtl:rotate-180 shrink-0" aria-hidden="true" />
            <span>{backLabel}</span>
          </Button>

          <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
            {title}
          </h3>
          <p className="text-xs sm:text-sm font-medium text-brand-cyan/90 tabular-nums mt-1">
            {countsText}
          </p>
        </div>

        {isPlaceholderMosaic && (
          <p className="text-xs text-[var(--text-muted)]">
            {t('portfolio.mosaic.placeholderPreviewNote')}
          </p>
        )}
      </div>

      {/* Dense Mosaic Grid */}
      <div
        ref={gridRef}
        aria-label={t('portfolio.mosaic.gridAria', { title })}
        className={`portfolio-mosaic-grid ${isExpanded ? 'has-expanded' : ''}`}
      >
        {tiles.map((tile, idx) => {
          const isOrigin = expandedIndex === idx;
          return (
            <button
              key={tile.key}
              ref={(el) => {
                tileRefs.current[idx] = el;
              }}
              type="button"
              aria-label={tile.ariaLabel}
              onClick={() => openTile(idx)}
              style={tile.type === 'placeholder' ? tile.gradientStyle : undefined}
              className={`portfolio-mosaic-tile portfolio-mosaic-tile--${tile.span} ${
                isOrigin ? 'is-expanded-origin' : ''
              }`}
            >
              {tile.type === 'placeholder' ? (
                <div className="w-full h-full flex items-center justify-center relative">
                  <div className="w-10 h-10 rounded-xl bg-brand-abyss/45 border border-brand-cyan/25 flex items-center justify-center opacity-75">
                    {categoryIcon}
                  </div>
                </div>
              ) : tile.type === 'video' ? (
                <div className="relative w-full h-full bg-brand-abyss">
                  {tile.thumb ? (
                    <img
                      src={tile.thumb}
                      alt={tile.alt}
                      loading="lazy"
                      decoding="async"
                      className="portfolio-mosaic-img opacity-80"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#061F35] via-[#0B3760] to-[#075AA1]" />
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="w-11 h-11 rounded-full bg-brand-abyss/80 border border-brand-cyan/45 text-brand-cyan flex items-center justify-center backdrop-blur-sm">
                      <Play size={18} className="fill-brand-cyan ms-0.5" aria-hidden="true" />
                    </span>
                  </span>
                  {tile.caption && (
                    <span className="portfolio-mosaic-caption">{tile.caption}</span>
                  )}
                </div>
              ) : (
                <>
                  <img
                    src={tile.thumb ?? tile.src}
                    alt={tile.alt}
                    width={tile.w}
                    height={tile.h}
                    loading="lazy"
                    decoding="async"
                    className="portfolio-mosaic-img"
                  />
                  {tile.caption && (
                    <span className="portfolio-mosaic-caption">{tile.caption}</span>
                  )}
                </>
              )}
            </button>
          );
        })}
      </div>

      {expandedPortal}
    </div>
  );
};

export default PortfolioMosaicView;
