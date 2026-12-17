import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { FeaturedPortfolioEntry, PortfolioCategory } from '@/data/portfolio';
import { useI18n } from '@/i18n/useI18n';
import { sanitizeHref } from '@/lib/sanitizeHref';
import type { DisplayPortfolioItem } from './PortfolioViewerModal';

interface PortfolioFeaturedRailProps {
  items: FeaturedPortfolioEntry[];
  isPaused?: boolean;
  getItemTitle: (item: DisplayPortfolioItem) => string;
  getCategoryLabel: (cat: PortfolioCategory) => string;
  onOpenItem: (item: DisplayPortfolioItem, trigger: HTMLButtonElement) => void;
}

const normalizeDeg = (deg: number): number => {
  const mod = ((deg % 360) + 360) % 360;
  return mod > 180 ? mod - 360 : mod;
};

const AUTO_ROTATE_DEG_PER_MS = 0.0055;

const PortfolioFeaturedRail: React.FC<PortfolioFeaturedRailProps> = ({
  items,
  isPaused = false,
  getItemTitle,
  getCategoryLabel,
  onOpenItem,
}) => {
  const { t } = useI18n();
  const count = items.length;
  const stepAngle = count > 0 ? 360 / count : 360;
  const radius = useMemo(
    () => (count <= 1 ? 0 : Math.max(240, Math.round((235 * count) / (2 * Math.PI)))),
    [count]
  );

  const [isFlatMode, setIsFlatMode] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardSlotRefs = useRef<Array<HTMLDivElement | null>>([]);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const mobileCardRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const snapTargetRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragLastXRef = useRef(0);
  const dragLastTimeRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isFocusWithinRef = useRef(false);
  const isInViewRef = useRef(false);
  const isExternallyPausedRef = useRef(isPaused);
  const rafIdRef = useRef<number | null>(null);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mobileMq = window.matchMedia('(max-width: 767px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncMode = () => {
      setIsFlatMode(mobileMq.matches || motionMq.matches);
    };

    syncMode();
    mobileMq.addEventListener('change', syncMode);
    motionMq.addEventListener('change', syncMode);
    return () => {
      mobileMq.removeEventListener('change', syncMode);
      motionMq.removeEventListener('change', syncMode);
    };
  }, []);

  const applyRingTransforms = useCallback(() => {
    if (count === 0) return;

    let closestIndex = 0;
    let closestAbsDiff = Number.POSITIVE_INFINITY;

    for (let i = 0; i < count; i += 1) {
      const slot = cardSlotRefs.current[i];
      const totalAngle = angleRef.current + i * stepAngle;
      const diff = normalizeDeg(totalAngle);
      const absDiff = Math.abs(diff);

      if (absDiff < closestAbsDiff) {
        closestAbsDiff = absDiff;
        closestIndex = i;
      }

      if (slot) {
        const rad = (diff * Math.PI) / 180;
        const cos = Math.cos(rad);
        const frontFactor = Math.max(0, cos);
        const scale = 0.88 + 0.24 * Math.pow(frontFactor, 1.5);
        const opacity = 0.35 + 0.65 * ((cos + 1) / 2);

        slot.style.transform = `rotateY(${totalAngle.toFixed(2)}deg) translateZ(${radius}px) scale(${scale.toFixed(4)})`;
        slot.style.opacity = opacity.toFixed(3);
        slot.style.zIndex = String(Math.round((cos + 1) * 50));
        slot.style.pointerEvents = cos > -0.15 ? 'auto' : 'none';
      }
    }

    if (closestIndex !== activeIndexRef.current) {
      activeIndexRef.current = closestIndex;
      setActiveIndex(closestIndex);
    }
  }, [count, radius, stepAngle]);

  const stopLoop = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  const startLoop = useCallback(() => {
    if (isFlatMode || count <= 1 || rafIdRef.current !== null || typeof window === 'undefined') {
      return;
    }

    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTimestamp, 48);
      lastTimestamp = now;

      let shouldContinue = false;

      if (isDraggingRef.current) {
        shouldContinue = true;
      } else if (Math.abs(velocityRef.current) > 0.002) {
        angleRef.current += velocityRef.current * dt;
        const decay = Math.pow(0.93, dt / 16);
        velocityRef.current *= decay;

        if (Math.abs(velocityRef.current) < 0.035) {
          velocityRef.current = 0;
          snapTargetRef.current = Math.round(angleRef.current / stepAngle) * stepAngle;
        }
        applyRingTransforms();
        shouldContinue = true;
      } else if (snapTargetRef.current !== null) {
        const diff = snapTargetRef.current - angleRef.current;
        if (Math.abs(diff) < 0.25) {
          angleRef.current = snapTargetRef.current;
          snapTargetRef.current = null;
        } else {
          const ease = 1 - Math.pow(0.84, dt / 16);
          angleRef.current += diff * ease;
          shouldContinue = true;
        }
        applyRingTransforms();
      } else if (
        isInViewRef.current &&
        !isExternallyPausedRef.current &&
        !isHoveredRef.current &&
        !isFocusWithinRef.current &&
        !document.hidden
      ) {
        angleRef.current -= AUTO_ROTATE_DEG_PER_MS * dt;
        applyRingTransforms();
        shouldContinue = true;
      }

      if (shouldContinue) {
        rafIdRef.current = requestAnimationFrame(tick);
      } else {
        rafIdRef.current = null;
      }
    };

    rafIdRef.current = requestAnimationFrame(tick);
  }, [applyRingTransforms, count, isFlatMode, stepAngle]);

  useEffect(() => {
    if (isFlatMode) {
      stopLoop();
      return;
    }

    applyRingTransforms();

    const container = containerRef.current;
    if (!container || typeof IntersectionObserver === 'undefined') {
      isInViewRef.current = true;
      startLoop();
      return () => stopLoop();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        isInViewRef.current = visible;
        if (visible) {
          startLoop();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      stopLoop();
    };
  }, [applyRingTransforms, isFlatMode, startLoop, stopLoop]);

  useEffect(() => {
    isExternallyPausedRef.current = isPaused;
    if (!isPaused && !isFlatMode && isInViewRef.current) {
      startLoop();
    }
  }, [isPaused, isFlatMode, startLoop]);

  useEffect(() => {
    if (typeof document === 'undefined' || isFlatMode) return;
    const onVisibility = () => {
      if (!document.hidden && isInViewRef.current) {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [isFlatMode, startLoop]);

  const stepRing = useCallback(
    (deltaSteps: number) => {
      if (count <= 1 || isFlatMode) return;
      velocityRef.current = 0;
      const baseAngle = snapTargetRef.current ?? Math.round(angleRef.current / stepAngle) * stepAngle;
      snapTargetRef.current = baseAngle + deltaSteps * stepAngle;
      startLoop();
    },
    [count, isFlatMode, startLoop, stepAngle]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (isFlatMode || count <= 1) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      isDraggingRef.current = true;
      hasDraggedRef.current = false;
      velocityRef.current = 0;
      snapTargetRef.current = null;
      dragStartXRef.current = e.clientX;
      dragLastXRef.current = e.clientX;
      dragLastTimeRef.current = performance.now();
      startLoop();
    },
    [count, isFlatMode, startLoop]
  );

  useEffect(() => {
    if (isFlatMode) return;

    const handleWindowPointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const dxTotal = e.clientX - dragStartXRef.current;
      if (Math.abs(dxTotal) > 6) {
        hasDraggedRef.current = true;
      }

      const now = performance.now();
      const dx = e.clientX - dragLastXRef.current;
      const dt = Math.max(now - dragLastTimeRef.current, 8);
      const degDelta = dx * 0.32;

      angleRef.current += degDelta;
      velocityRef.current = Math.max(-0.85, Math.min(0.85, degDelta / dt));
      dragLastXRef.current = e.clientX;
      dragLastTimeRef.current = now;
      applyRingTransforms();
    };

    const handleWindowPointerUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;

      if (hasDraggedRef.current) {
        if (Math.abs(velocityRef.current) < 0.035) {
          velocityRef.current = 0;
          snapTargetRef.current = Math.round(angleRef.current / stepAngle) * stepAngle;
        }
        startLoop();
        window.setTimeout(() => {
          hasDraggedRef.current = false;
        }, 0);
      } else {
        startLoop();
      }
    };

    window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
    window.addEventListener('pointerup', handleWindowPointerUp);
    window.addEventListener('pointercancel', handleWindowPointerUp);

    return () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerUp);
      window.removeEventListener('pointercancel', handleWindowPointerUp);
    };
  }, [applyRingTransforms, isFlatMode, startLoop, stepAngle]);

  const handle3DCardClick = useCallback(
    (index: number, item: DisplayPortfolioItem, trigger: HTMLButtonElement) => {
      if (hasDraggedRef.current) {
        hasDraggedRef.current = false;
        return;
      }

      const desiredBase = -index * stepAngle;
      const diff = normalizeDeg(angleRef.current - desiredBase);

      if (index === activeIndexRef.current && Math.abs(diff) < Math.min(12, stepAngle * 0.35)) {
        onOpenItem(item, trigger);
        return;
      }

      velocityRef.current = 0;
      snapTargetRef.current = angleRef.current - diff;
      startLoop();
    },
    [onOpenItem, startLoop, stepAngle]
  );

  const handleMobileScroll = useCallback(() => {
    const track = mobileTrackRef.current;
    if (!track || count === 0) return;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let nearestIdx = 0;
    let nearestDist = Number.POSITIVE_INFINITY;

    for (let i = 0; i < count; i += 1) {
      const cardEl = mobileCardRefs.current[i];
      if (!cardEl) continue;
      const cardCenter = cardEl.offsetLeft + cardEl.offsetWidth / 2;
      const dist = Math.abs(trackCenter - cardCenter);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearestIdx = i;
      }
    }

    if (nearestIdx !== activeIndexRef.current) {
      activeIndexRef.current = nearestIdx;
      setActiveIndex(nearestIdx);
    }
  }, [count]);

  const scrollToMobileIndex = useCallback((index: number) => {
    const cardEl = mobileCardRefs.current[index];
    if (!cardEl) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    cardEl.scrollIntoView({
      inline: 'center',
      block: 'nearest',
      behavior: reduced ? 'auto' : 'smooth',
    });
    activeIndexRef.current = index;
    setActiveIndex(index);
  }, []);

  if (count === 0) {
    return null;
  }

  const renderCardBody = (
    entry: FeaturedPortfolioEntry,
    isFocused: boolean
  ) => {
    const safeThumb = sanitizeHref(entry.thumb) ?? '';
    const title = getItemTitle(entry.item);
    const catLabel = getCategoryLabel(entry.item.category);

    return (
      <div
        className={`featured-rail-card-surface border transition-colors duration-200 ${
          isFocused
            ? 'border-brand-cyan shadow-[0_14px_34px_rgba(2,9,17,0.85),0_0_24px_rgba(63,214,255,0.28)]'
            : 'border-[var(--edge)] shadow-[0_12px_26px_rgba(2,9,17,0.75)]'
        }`}
      >
        <img
          src={safeThumb}
          alt={title}
          width={200}
          height={250}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#020911] via-[#020911]/55 to-transparent pointer-events-none"
        />
        <div className="absolute inset-x-0 bottom-0 p-3 flex flex-col items-start gap-1.5 text-start pointer-events-none">
          <span className="inline-flex items-center max-w-full px-2 py-0.5 rounded-full bg-[var(--surface-2)]/90 border border-[var(--edge-strong)] text-[10px] font-medium text-brand-cyan truncate backdrop-blur-sm">
            {catLabel}
          </span>
          <span className="text-[13px] font-semibold text-white leading-snug line-clamp-2">
            {title}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        if (!isFlatMode && isInViewRef.current) startLoop();
      }}
      onFocusCapture={() => {
        isFocusWithinRef.current = true;
      }}
      onBlurCapture={(e) => {
        if (!containerRef.current?.contains(e.relatedTarget as Node | null)) {
          isFocusWithinRef.current = false;
          if (!isFlatMode && isInViewRef.current) startLoop();
        }
      }}
      aria-roledescription="carousel"
      aria-label={t('portfolio.featured.carouselAria')}
      className="mb-10 max-w-[1120px] mx-auto"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-baseline gap-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-cyan">
            {t('portfolio.featured.label')}
          </span>
          {!isFlatMode && (
            <span className="text-xs text-[var(--text-muted)]">
              {t('portfolio.featured.hint')}
            </span>
          )}
        </div>

        {!isFlatMode && count > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepRing(1)}
              aria-label={t('portfolio.featured.prev')}
              className="w-8 h-8 rounded-full bg-[var(--surface-1)] border border-[var(--edge)] hover:border-[var(--edge-strong)] text-white hover:text-brand-cyan flex items-center justify-center transition-colors"
            >
              <ChevronLeft size={16} className="rtl:rotate-180" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => stepRing(-1)}
              aria-label={t('portfolio.featured.next')}
              className="w-8 h-8 rounded-full bg-[var(--surface-1)] border border-[var(--edge)] hover:border-[var(--edge-strong)] text-white hover:text-brand-cyan flex items-center justify-center transition-colors"
            >
              <ChevronRight size={16} className="rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {!isFlatMode ? (
        <div
          onPointerDown={handlePointerDown}
          className="featured-rail-stage cursor-grab active:cursor-grabbing rounded-[18px] border border-[var(--edge)] bg-[var(--surface-1)]/45"
        >
          <div
            className="featured-rail-ring"
            style={{ transform: `translateZ(${-radius}px)` }}
          >
            {items.map((entry, idx) => {
              const title = getItemTitle(entry.item);
              const isFocused = idx === activeIndex;
              return (
                <div
                  key={entry.item.id}
                  ref={(el) => {
                    cardSlotRefs.current[idx] = el;
                  }}
                  className="featured-rail-card-3d"
                >
                  <button
                    type="button"
                    onClick={(e) => handle3DCardClick(idx, entry.item, e.currentTarget)}
                    aria-label={t('portfolio.featured.openProjectAria', { title })}
                    aria-pressed={isFocused}
                    className="block w-[200px] h-[250px] rounded-[16px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                  >
                    {renderCardBody(entry, isFocused)}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div>
          <div
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((entry, idx) => {
              const title = getItemTitle(entry.item);
              const isFocused = idx === activeIndex;
              return (
                <button
                  key={entry.item.id}
                  ref={(el) => {
                    mobileCardRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={(e) => onOpenItem(entry.item, e.currentTarget)}
                  aria-label={t('portfolio.featured.openProjectAria', { title })}
                  className="shrink-0 w-[200px] h-[250px] snap-center rounded-[16px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                >
                  {renderCardBody(entry, isFocused)}
                </button>
              );
            })}
          </div>

          {count > 1 && (
            <div className="mt-3 flex items-center justify-center gap-1.5">
              {items.map((entry, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={`${entry.item.id}-dot`}
                    type="button"
                    onClick={() => scrollToMobileIndex(idx)}
                    aria-label={t('portfolio.featured.dotAria', { index: String(idx + 1) })}
                    aria-current={active ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      active
                        ? 'w-5 bg-brand-cyan'
                        : 'w-2 bg-brand-cyan/30 hover:bg-brand-cyan/60'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PortfolioFeaturedRail;
