import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { DisplayPortfolioItem, FeaturedPortfolioEntry } from '@/data/portfolio';
import { useI18n } from '@/i18n/useI18n';
import { sanitizeHref } from '@/lib/sanitizeHref';

interface PortfolioFeaturedRailProps {
  items: FeaturedPortfolioEntry[];
  isPaused?: boolean;
  getItemTitle: (item: DisplayPortfolioItem) => string;
  onOpenItem: (item: DisplayPortfolioItem, trigger: HTMLButtonElement) => void;
}

const normalizeDeg = (deg: number): number => {
  const mod = ((deg % 360) + 360) % 360;
  return mod > 180 ? mod - 360 : mod;
};

const AUTO_ROTATE_DEG_PER_MS = 0.0055;
const MAX_FEATURED_CARDS = 5;

const PortfolioFeaturedRail: React.FC<PortfolioFeaturedRailProps> = ({
  items,
  isPaused = false,
  getItemTitle,
  onOpenItem,
}) => {
  const { t } = useI18n();
  const visibleItems = useMemo(() => items.slice(0, MAX_FEATURED_CARDS), [items]);
  const count = visibleItems.length;
  const stepAngle = count > 0 ? 360 / count : 360;
  const radius = useMemo(
    () => (count <= 1 ? 0 : Math.max(152, Math.round((190 * count) / (2 * Math.PI)))),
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
      const totalAngle = angleRef.current + i * stepAngle;
      const diff = normalizeDeg(totalAngle);
      const absDiff = Math.abs(diff);
      if (absDiff < closestAbsDiff) {
        closestAbsDiff = absDiff;
        closestIndex = i;
      }
    }

    for (let i = 0; i < count; i += 1) {
      const slot = cardSlotRefs.current[i];
      if (!slot) continue;
      const totalAngle = angleRef.current + i * stepAngle;
      const diff = normalizeDeg(totalAngle);
      const rad = (diff * Math.PI) / 180;
      const cos = Math.cos(rad);
      const frontFactor = Math.max(0, cos);
      // Front card 160x210px (scale 1); side cards ~120x160px (scale 0.75) at opacity 0.75
      const scale = 0.75 + 0.25 * Math.pow(frontFactor, 2.2);
      const isFront = i === closestIndex;
      const opacity = isFront ? 1 : 0.75;

      slot.style.transform = `rotateY(${totalAngle.toFixed(2)}deg) translateZ(${radius}px) scale(${scale.toFixed(4)})`;
      slot.style.opacity = opacity.toFixed(2);
      slot.style.zIndex = String(Math.round((cos + 1) * 50));
      slot.style.pointerEvents = cos > -0.25 ? 'auto' : 'none';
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

  const scrollToMobileIndex = useCallback((index: number) => {
    const safeIdx = ((index % count) + count) % count;
    const cardEl = mobileCardRefs.current[safeIdx];
    if (!cardEl) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    cardEl.scrollIntoView({
      inline: 'center',
      block: 'nearest',
      behavior: reduced ? 'auto' : 'smooth',
    });
    activeIndexRef.current = safeIdx;
    setActiveIndex(safeIdx);
  }, [count]);

  const stepRing = useCallback(
    (deltaSteps: number) => {
      if (count <= 1) return;
      if (isFlatMode) {
        scrollToMobileIndex(activeIndexRef.current - deltaSteps);
        return;
      }
      velocityRef.current = 0;
      const baseAngle = snapTargetRef.current ?? Math.round(angleRef.current / stepAngle) * stepAngle;
      snapTargetRef.current = baseAngle + deltaSteps * stepAngle;
      startLoop();
    },
    [count, isFlatMode, scrollToMobileIndex, startLoop, stepAngle]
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
      const degDelta = dx * 0.34;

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

  if (count === 0) {
    return null;
  }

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
      className="py-6 mb-4 max-h-[340px] max-w-[1120px] mx-auto"
    >
      <div className="flex items-center justify-between gap-3 mb-3">
        <p className="text-[14px] font-medium text-[var(--text-muted)] leading-none m-0">
          {t('portfolio.featured.label')}
        </p>

        {count > 1 && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => stepRing(1)}
              aria-label={t('portfolio.featured.prev')}
              className="w-2.5 h-2.5 rounded-full bg-brand-cyan/35 hover:bg-brand-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan transition-colors"
            />
            <button
              type="button"
              onClick={() => stepRing(-1)}
              aria-label={t('portfolio.featured.next')}
              className="w-2.5 h-2.5 rounded-full bg-brand-cyan/75 hover:bg-brand-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan transition-colors"
            />
          </div>
        )}
      </div>

      {!isFlatMode ? (
        <div
          onPointerDown={handlePointerDown}
          className="featured-rail-stage cursor-grab active:cursor-grabbing"
        >
          <div
            className="featured-rail-ring"
            style={{ transform: `translateZ(${-radius}px)` }}
          >
            {visibleItems.map((entry, idx) => {
              const title = getItemTitle(entry.item);
              const safeMid = sanitizeHref(entry.mid || entry.thumb) ?? '';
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
                    className={`block w-[160px] h-[210px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan ${
                      isFocused ? 'rounded-[14px]' : 'rounded-[10px]'
                    }`}
                  >
                    <div
                      className={`featured-rail-card-surface border flex items-center justify-center transition-colors duration-200 ${
                        isFocused
                          ? 'rounded-[14px] border-brand-cyan/80 shadow-[0_12px_28px_rgba(2,9,17,0.72),0_0_18px_rgba(63,214,255,0.2)]'
                          : 'rounded-[10px] border-white/10 shadow-[0_8px_20px_rgba(2,9,17,0.5)]'
                      }`}
                    >
                      <img
                        src={safeMid}
                        alt={title}
                        width={entry.w || 160}
                        height={entry.h || 210}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        style={entry.w && entry.h ? { maxWidth: entry.w, maxHeight: entry.h } : undefined}
                        className="w-full h-full object-cover pointer-events-none select-none"
                      />
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div
          ref={mobileTrackRef}
          onScroll={handleMobileScroll}
          className="flex overflow-x-auto snap-x snap-mandatory gap-3 px-2 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {visibleItems.map((entry, idx) => {
            const title = getItemTitle(entry.item);
            const safeMid = sanitizeHref(entry.mid || entry.thumb) ?? '';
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
                className="shrink-0 w-[120px] h-[160px] snap-center rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                <div
                  className={`w-full h-full rounded-[10px] overflow-hidden bg-[var(--surface-1)] border transition-colors duration-200 ${
                    isFocused
                      ? 'border-brand-cyan shadow-[0_10px_22px_rgba(2,9,17,0.75)]'
                      : 'border-white/10 shadow-[0_8px_18px_rgba(2,9,17,0.6)]'
                  }`}
                >
                  <img
                    src={safeMid}
                    alt={title}
                    width={entry.w || 120}
                    height={entry.h || 160}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={entry.w && entry.h ? { maxWidth: entry.w, maxHeight: entry.h } : undefined}
                    className="w-full h-full object-cover pointer-events-none select-none"
                  />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PortfolioFeaturedRail;
