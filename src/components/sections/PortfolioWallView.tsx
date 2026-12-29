import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  getProjectPreviewImages,
  type DisplayPortfolioItem,
  type OriginRect,
  type PortfolioCategory,
} from '@/data/portfolio';
import { Button } from '@/components/ui/Button';
import { useI18n } from '@/i18n/useI18n';
import type { LightboxEntry } from './PortfolioLightbox';

export interface PortfolioCategorySummary {
  category: PortfolioCategory;
  slug: string;
  layout: 'projects' | 'gallery';
  projectCount: number;
  imageCount: number;
  previews: string[];
  projects: DisplayPortfolioItem[];
  isPlaceholder: boolean;
}

interface WallTile {
  id: string;
  kind: 'image' | 'set' | 'dummy';
  src: string;
  mid?: string;
  thumb: string;
  w?: number;
  h?: number;
  ratio: number; // height / width clamped 0.6..1.8
  hasExplicitDimensions: boolean;
  title: string;
  alt?: string;
  countLabel?: string;
  behanceUrl?: string;
  gradient?: string;
  project?: DisplayPortfolioItem;
  lightboxIndex?: number;
}

interface PortfolioWallViewProps {
  categoryData: PortfolioCategorySummary;
  categoryLabel: string;
  categoryDescriptor: string;
  countsLine: string;
  categoryIcon: React.ReactNode;
  categoryGradient: string;
  isSectionInView: boolean;
  isLightboxOpen: boolean;
  getItemTitle: (item: DisplayPortfolioItem) => string;
  formatDesignsOnly: (count: number) => string;
  onBackToAll: () => void;
  onOpenLightbox: (
    items: LightboxEntry[],
    index: number,
    originRect: OriginRect | null,
    getOriginRect: (index: number) => OriginRect | null
  ) => void;
}

const DUMMY_RATIOS = [
  1.2, 0.8, 1.5, 1.0, 0.7, 1.3, 1.4, 0.75, 1.15, 0.9, 1.6, 0.65,
  1.25, 0.85, 1.35, 1.05, 0.72, 1.45, 0.95, 1.1, 1.55, 0.78, 1.22, 0.88,
] as const;

const DUMMY_GRADIENTS = [
  'from-[#072642] via-[#0B416D] to-[#1EA4E0]/45',
  'from-[#051B31] via-[#093860] to-[#3FD6FF]/30',
  'from-[#062238] via-[#0A3558] to-[#2BE38B]/28',
  'from-[#04192C] via-[#0D3F68] to-[#1EA4E0]/40',
  'from-[#07233B] via-[#075AA1]/70 to-[#3FD6FF]/32',
  'from-[#051E34] via-[#083A5E] to-[#2BE38B]/22',
] as const;

const COLUMN_DURATIONS = [70, 90, 80, 100] as const;
const MAX_TILES_PER_COLUMN = 12;
const SET_SPEED_PX_PER_SEC = 18;
const WALL_GAP_PX = 12;

const clampRatio = (ratio: number): number => Math.min(1.8, Math.max(0.6, ratio));

const hashSeed = (input: string): number => {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const seededShuffle = <T,>(list: T[], seedStr: string): T[] => {
  const arr = [...list];
  let seed = hashSeed(seedStr);
  const next = () => {
    seed += 0x6d2b79f5;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const captureRect = (el: HTMLElement | null): OriginRect | null => {
  if (!el || typeof el.getBoundingClientRect !== 'function') return null;
  const r = el.getBoundingClientRect();
  if (r.width <= 0 || r.height <= 0) return null;
  return { left: r.left, top: r.top, width: r.width, height: r.height };
};

const PortfolioWallView: React.FC<PortfolioWallViewProps> = ({
  categoryData,
  categoryLabel,
  categoryDescriptor,
  countsLine,
  categoryIcon,
  categoryGradient,
  isSectionInView,
  isLightboxOpen,
  getItemTitle,
  formatDesignsOnly,
  onBackToAll,
  onOpenLightbox,
}) => {
  const { t } = useI18n();
  const [activeSet, setActiveSet] = useState<DisplayPortfolioItem | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTouchPaused, setIsTouchPaused] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [viewportBand, setViewportBand] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [loadedRatios, setLoadedRatios] = useState<Record<string, number>>({});
  const [wallMetrics, setWallMetrics] = useState<{ width: number; height: number }>({
    width: 1180,
    height: 600,
  });
  const [groupHeights, setGroupHeights] = useState<Record<string, number>>({});

  const touchResumeTimerRef = useRef<number | null>(null);
  const backBtnRef = useRef<HTMLButtonElement | null>(null);
  const tileBtnRefs = useRef<Map<number, HTMLButtonElement | null>>(new Map());
  const wallViewportRef = useRef<HTMLDivElement | null>(null);
  const groupRefs = useRef<Array<HTMLDivElement | null>>([]);
  const prevSetIdRef = useRef<string | null>(null);

  const isInsideSet = activeSet !== null;
  const colCount = isInsideSet
    ? viewportBand === 'mobile'
      ? 2
      : 3
    : viewportBand === 'desktop'
      ? 4
      : viewportBand === 'tablet'
        ? 3
        : 2;

  // Detect client hydration, reduced motion, and responsive breakpoint band
  useEffect(() => {
    setIsHydrated(true);
    const mqMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const mqLg = window.matchMedia?.('(min-width: 1024px)');
    const mqSm = window.matchMedia?.('(min-width: 640px)');

    const sync = () => {
      setPrefersReducedMotion(Boolean(mqMotion?.matches));
      if (mqLg?.matches) setViewportBand('desktop');
      else if (mqSm?.matches) setViewportBand('tablet');
      else setViewportBand('mobile');
    };
    sync();

    mqMotion?.addEventListener('change', sync);
    mqLg?.addEventListener('change', sync);
    mqSm?.addEventListener('change', sync);

    return () => {
      mqMotion?.removeEventListener('change', sync);
      mqLg?.removeEventListener('change', sync);
      mqSm?.removeEventListener('change', sync);
      if (touchResumeTimerRef.current !== null) {
        window.clearTimeout(touchResumeTimerRef.current);
      }
    };
  }, []);

  // Move focus cleanly to the Back button when entering a category or switching to/from a set
  useEffect(() => {
    const nextId = activeSet?.id ?? null;
    if (prevSetIdRef.current !== nextId || nextId === null) {
      prevSetIdRef.current = nextId;
      requestAnimationFrame(() => {
        backBtnRef.current?.focus({ preventScroll: true });
      });
    }
  }, [activeSet]);

  // Allow Esc inside a set wall (when no lightbox is open) to return to the category wall
  useEffect(() => {
    if (!activeSet || isLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setActiveSet(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSet, isLightboxOpen]);

  const handleTouchStart = useCallback(() => {
    if (touchResumeTimerRef.current !== null) {
      window.clearTimeout(touchResumeTimerRef.current);
      touchResumeTimerRef.current = null;
    }
    setIsTouchPaused(true);
  }, []);

  const handleTouchEnd = useCallback(() => {
    if (touchResumeTimerRef.current !== null) {
      window.clearTimeout(touchResumeTimerRef.current);
    }
    touchResumeTimerRef.current = window.setTimeout(() => {
      touchResumeTimerRef.current = null;
      setIsTouchPaused(false);
    }, 1500);
  }, []);

  // Build wall tiles & lightbox entries for either: set wall, category image wall, category set wall, or 24 dummy placeholders
  const { tiles, lightboxEntries, isSetWallView } = useMemo(() => {
    const buildDummyTiles = (seedKey: string): { tiles: WallTile[]; entries: LightboxEntry[] } => {
      const base = DUMMY_RATIOS.map((ratio, idx) => ({
        id: `${seedKey}-dummy-${idx}`,
        kind: 'dummy' as const,
        src: '',
        thumb: '',
        ratio,
        hasExplicitDimensions: true,
        title: categoryLabel,
        gradient: DUMMY_GRADIENTS[idx % DUMMY_GRADIENTS.length],
        lightboxIndex: idx,
      }));
      const shuffled = seededShuffle(base, seedKey).map((tile, i) => ({
        ...tile,
        lightboxIndex: i,
      }));
      const entries: LightboxEntry[] = shuffled.map((tile) => ({
        id: tile.id,
        src: '',
        thumb: '',
        ratio: tile.ratio,
        title: categoryLabel,
        categoryLabel,
        gradient: tile.gradient,
        isPlaceholder: true,
        icon: categoryIcon,
      }));
      return { tiles: shuffled, entries };
    };

    // Level 2: Inside a specific set (project folder)
    if (activeSet) {
      const imgs = getProjectPreviewImages(activeSet);
      const setTitle = getItemTitle(activeSet);
      if (imgs.length === 0) {
        const dummy = buildDummyTiles(`${categoryData.slug}-${activeSet.id}`);
        return { tiles: dummy.tiles, lightboxEntries: dummy.entries, isSetWallView: false };
      }

      const rawTiles: WallTile[] = imgs.map((img, idx) => {
        const hasDims = Boolean(img.w && img.h && img.w > 0 && img.h > 0);
        const ratio = hasDims ? clampRatio((img.h as number) / (img.w as number)) : 1.25;
        return {
          id: `${activeSet.id}-img-${idx}`,
          kind: 'image',
          src: img.src,
          mid: img.mid,
          thumb: img.thumb || img.src,
          w: img.w,
          h: img.h,
          ratio,
          hasExplicitDimensions: hasDims,
          title: setTitle,
          alt: img.alt || `${setTitle} design ${idx + 1}`,
          behanceUrl: activeSet.link,
          project: activeSet,
          lightboxIndex: idx,
        };
      });

      const shuffled = seededShuffle(rawTiles, `${categoryData.slug}-${activeSet.id}`).map(
        (tile, idx) => ({ ...tile, lightboxIndex: idx })
      );
      const entries: LightboxEntry[] = shuffled.map((tile) => ({
        id: tile.id,
        src: tile.src,
        mid: tile.mid,
        thumb: tile.thumb,
        w: tile.w,
        h: tile.h,
        ratio: tile.ratio,
        title: tile.title,
        alt: tile.alt,
        categoryLabel,
        behanceUrl: tile.behanceUrl,
      }));
      return { tiles: shuffled, lightboxEntries: entries, isSetWallView: false };
    }

    // Level 1 placeholder: no real images yet -> 24 varied dummy tiles (no text)
    if (categoryData.isPlaceholder) {
      const dummy = buildDummyTiles(categoryData.slug);
      return { tiles: dummy.tiles, lightboxEntries: dummy.entries, isSetWallView: false };
    }

    // Level 1 real projects layout (social media brand sets, brand systems)
    if (categoryData.layout === 'projects') {
      const setTiles: WallTile[] = categoryData.projects.map((proj, idx) => {
        const imgs = getProjectPreviewImages(proj);
        const first = imgs[0];
        const hasDims = Boolean(first?.w && first?.h && first.w > 0 && first.h > 0);
        const ratio = hasDims
          ? clampRatio((first.h as number) / (first.w as number))
          : 1.25;
        return {
          id: `set-${proj.id}`,
          kind: 'set',
          src: first?.src || proj.cover || '',
          mid: first?.mid,
          thumb: first?.thumb || first?.src || proj.cover || '',
          w: first?.w,
          h: first?.h,
          ratio,
          hasExplicitDimensions: hasDims,
          title: getItemTitle(proj),
          countLabel: formatDesignsOnly(imgs.length || 1),
          gradient: categoryGradient,
          project: proj,
          lightboxIndex: idx,
        };
      });
      const shuffled = seededShuffle(setTiles, `${categoryData.slug}-sets`);
      return { tiles: shuffled, lightboxEntries: [], isSetWallView: true };
    }

    // Level 1 real gallery layout (images directly in the wall)
    const rawGallery: WallTile[] = categoryData.projects.flatMap((proj) => {
      const projTitle = getItemTitle(proj);
      const imgs = getProjectPreviewImages(proj);
      return imgs.map((img, idx) => {
        const hasDims = Boolean(img.w && img.h && img.w > 0 && img.h > 0);
        const ratio = hasDims ? clampRatio((img.h as number) / (img.w as number)) : 1.25;
        return {
          id: `${proj.id}-g-${idx}`,
          kind: 'image' as const,
          src: img.src,
          mid: img.mid,
          thumb: img.thumb || img.src,
          w: img.w,
          h: img.h,
          ratio,
          hasExplicitDimensions: hasDims,
          title: projTitle,
          alt: img.alt || `${projTitle} design ${idx + 1}`,
          behanceUrl: proj.link,
          project: proj,
        };
      });
    });

    if (rawGallery.length === 0) {
      const dummy = buildDummyTiles(categoryData.slug);
      return { tiles: dummy.tiles, lightboxEntries: dummy.entries, isSetWallView: false };
    }

    const shuffled = seededShuffle(rawGallery, `${categoryData.slug}-gallery`).map(
      (tile, idx) => ({ ...tile, lightboxIndex: idx })
    );
    const entries: LightboxEntry[] = shuffled.map((tile) => ({
      id: tile.id,
      src: tile.src,
      mid: tile.mid,
      thumb: tile.thumb,
      w: tile.w,
      h: tile.h,
      ratio: tile.ratio,
      title: tile.title,
      alt: tile.alt,
      categoryLabel,
      behanceUrl: tile.behanceUrl,
    }));
    return { tiles: shuffled, lightboxEntries: entries, isSetWallView: false };
  }, [activeSet, categoryData, categoryGradient, categoryIcon, categoryLabel, formatDesignsOnly, getItemTitle]);

  const isSmallStaticSet = isInsideSet && tiles.length > 0 && tiles.length < 3;

  // Distribute tiles across columns (capped at 12 distinct tiles per column)
  const columns = useMemo(() => {
    const capped = tiles.slice(0, colCount * MAX_TILES_PER_COLUMN);
    const buckets: WallTile[][] = Array.from({ length: colCount }, () => []);
    capped.forEach((tile, idx) => {
      buckets[idx % colCount].push(tile);
    });
    return buckets.filter((col) => col.length > 0);
  }, [tiles, colCount]);

  // Measure wall viewport and column group heights for seamless >=2x track height and constant ~18px/s set speed
  useLayoutEffect(() => {
    const el = wallViewportRef.current;
    if (!el || isSmallStaticSet || !isHydrated || prefersReducedMotion) return;

    const measure = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      if (width > 0 && height > 0) {
        setWallMetrics((prev) =>
          Math.abs(prev.width - width) < 2 && Math.abs(prev.height - height) < 2
            ? prev
            : { width, height }
        );
      }

      const nextHeights: Record<string, number> = {};
      let changed = false;
      const scopeKey = `${activeSet?.id ?? categoryData.slug}-${columns.length}`;
      columns.forEach((_, idx) => {
        const gEl = groupRefs.current[idx];
        const h = gEl?.offsetHeight ?? 0;
        const heightKey = `${scopeKey}-${idx}`;
        if (h > 0) {
          nextHeights[heightKey] = h;
          if (Math.abs((groupHeights[heightKey] ?? 0) - h) >= 2) {
            changed = true;
          }
        }
      });
      if (changed) {
        setGroupHeights(nextHeights);
      }
    };

    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    columns.forEach((_, idx) => {
      const gEl = groupRefs.current[idx];
      if (gEl) observer.observe(gEl);
    });
    return () => observer.disconnect();
  }, [activeSet?.id, categoryData.slug, columns, groupHeights, isHydrated, isSmallStaticSet, prefersReducedMotion]);

  // Reset stored tile button refs cleanly when tile list changes
  useEffect(() => {
    tileBtnRefs.current.clear();
  }, [tiles]);

  const handleImageLoad = useCallback(
    (tileId: string, hasExplicit: boolean, e: React.SyntheticEvent<HTMLImageElement>) => {
      if (hasExplicit) return;
      const img = e.currentTarget;
      if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
      const nextRatio = clampRatio(img.naturalHeight / img.naturalWidth);
      setLoadedRatios((prev) => {
        const existing = prev[tileId];
        if (existing !== undefined && Math.abs(existing - nextRatio) < 0.03) return prev;
        return { ...prev, [tileId]: nextRatio };
      });
    },
    []
  );

  const handleTileClick = useCallback(
    (tile: WallTile, trigger: HTMLButtonElement) => {
      if (tile.kind === 'set' && tile.project) {
        setActiveSet(tile.project);
        return;
      }
      if (tile.lightboxIndex === undefined || lightboxEntries.length === 0) return;
      const rect = captureRect(trigger);
      onOpenLightbox(lightboxEntries, tile.lightboxIndex, rect, (idx) =>
        captureRect(tileBtnRefs.current.get(idx) ?? null)
      );
    },
    [lightboxEntries, onOpenLightbox]
  );

  const isWallPaused =
    !isSectionInView || isLightboxOpen || isHovered || isFocused || isTouchPaused;
  const useStaticMasonry = !isHydrated || prefersReducedMotion;

  const headerTitle = activeSet ? getItemTitle(activeSet) : categoryLabel;
  const activeSetCount = activeSet ? getProjectPreviewImages(activeSet).length : 0;

  const imgSizes = isInsideSet
    ? '(min-width: 640px) 30vw, 46vw'
    : '(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw';

  const colWidth = Math.max(
    120,
    (wallMetrics.width - WALL_GAP_PX * (Math.max(1, columns.length) - 1)) /
      Math.max(1, columns.length)
  );

  const renderTileButton = (tile: WallTile, keyStr: string, isSecondaryCopy: boolean) => {
    const ratio = loadedRatios[tile.id] ?? tile.ratio;
    const ariaLabel =
      tile.kind === 'set'
        ? t('portfolio.wall.openSetAria', {
            title: tile.title,
            count: tile.countLabel ?? '',
          })
        : tile.kind === 'dummy'
          ? t('portfolio.mosaic.placeholderTileAria', {
              index: String((tile.lightboxIndex ?? 0) + 1),
              total: String(tiles.length),
            })
          : t('portfolio.openGalleryImage', {
              category: tile.title,
              index: String((tile.lightboxIndex ?? 0) + 1),
            });

    const hasMid = Boolean(tile.mid && tile.thumb && tile.mid !== tile.thumb);
    const imgSrc = tile.mid || tile.thumb || tile.src;
    const imgSrcSet = hasMid ? `${tile.thumb} 480w, ${tile.mid} 960w` : undefined;

    return (
      <button
        key={keyStr}
        ref={
          !isSecondaryCopy && tile.lightboxIndex !== undefined
            ? (el) => {
                tileBtnRefs.current.set(tile.lightboxIndex!, el);
              }
            : undefined
        }
        type="button"
        tabIndex={isSecondaryCopy ? -1 : 0}
        aria-hidden={isSecondaryCopy ? true : undefined}
        aria-label={isSecondaryCopy ? undefined : ariaLabel}
        onClick={(e) => handleTileClick(tile, e.currentTarget)}
        className="portfolio-wall-tile group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
      >
        <div
          className="relative w-full overflow-hidden flex items-center justify-center bg-[var(--surface-1)]"
          style={{ aspectRatio: `1 / ${ratio.toFixed(3)}` }}
        >
          {imgSrc ? (
            <img
              src={imgSrc}
              srcSet={imgSrcSet}
              sizes={imgSrcSet ? imgSizes : undefined}
              alt={isSecondaryCopy ? '' : tile.alt || tile.title}
              width={tile.w}
              height={tile.h}
              loading="lazy"
              decoding="async"
              style={tile.w && tile.h ? { maxWidth: tile.w, maxHeight: tile.h } : undefined}
              onLoad={(e) => handleImageLoad(tile.id, tile.hasExplicitDimensions, e)}
              className="w-full h-full object-cover block transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div
              className={`w-full h-full bg-gradient-to-br ${
                tile.gradient || categoryGradient
              } relative flex items-center justify-center`}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_28%_22%,rgba(63,214,255,0.22),transparent_62%)]"
              />
              <span className="relative z-10 opacity-75 group-hover:opacity-100 transition-opacity">
                {categoryIcon}
              </span>
            </div>
          )}
        </div>

        {/* Set cover label sits below the image (never overlaid on top of the image) */}
        {tile.kind === 'set' && (
          <div className="px-3 py-2.5 text-start border-t border-[var(--glass-border)] bg-[var(--surface-1)]">
            <p className="text-sm font-semibold text-white leading-snug line-clamp-2">
              {tile.title}
            </p>
            {tile.countLabel && (
              <p className="mt-0.5 text-[11px] font-medium text-brand-cyan tabular-nums">
                {tile.countLabel}
              </p>
            )}
          </div>
        )}
      </button>
    );
  };

  return (
    <div className="max-w-[1180px] mx-auto">
      {/* Header: Title, descriptor, counts (only when real), Back */}
      <div className="mb-6 pb-4 border-b border-brand-cyan/15 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="min-w-0">
          <Button
            ref={backBtnRef}
            variant="text"
            size="sm"
            onClick={() => (activeSet ? setActiveSet(null) : onBackToAll())}
            className="mb-2 -ms-1"
          >
            <ArrowLeft size={15} className="rtl:rotate-180 shrink-0" aria-hidden="true" />
            <span>
              {activeSet
                ? t('portfolio.mosaic.back')
                : t('portfolio.backToAll')}
            </span>
          </Button>

          <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight truncate">
            {headerTitle}
          </h3>
          {!activeSet && (
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {categoryDescriptor}
            </p>
          )}
        </div>

        {!categoryData.isPlaceholder && (
          <p className="text-xs sm:text-sm font-medium text-brand-cyan/90 tabular-nums shrink-0">
            {activeSet ? formatDesignsOnly(activeSetCount) : countsLine}
          </p>
        )}
      </div>

      {/* Small sets (< 3 images): static & centered */}
      {isSmallStaticSet ? (
        <div
          role="region"
          aria-label={t('portfolio.wall.aria', { title: headerTitle })}
          className="flex flex-wrap items-center justify-center gap-4 max-w-[780px] mx-auto py-4"
        >
          {tiles.map((tile) => (
            <div
              key={tile.id}
              className={
                tiles.length === 1
                  ? 'w-full max-w-[360px]'
                  : 'w-[calc(50%-0.5rem)] max-w-[340px]'
              }
            >
              {renderTileButton(tile, tile.id, false)}
            </div>
          ))}
        </div>
      ) : (
        /* Drifting Masonry Wall (or static CSS columns under reduced motion / no JS) */
        <div
          ref={wallViewportRef}
          role="region"
          aria-label={t('portfolio.wall.aria', {
            title: isSetWallView ? categoryLabel : headerTitle,
          })}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsFocused(false);
            }
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          className={
            useStaticMasonry
              ? `portfolio-wall-static ${isInsideSet ? 'portfolio-wall-static--set' : ''}`
              : `portfolio-wall ${isWallPaused ? 'is-paused' : ''}`
          }
        >
          {useStaticMasonry ? (
            tiles.slice(0, colCount * MAX_TILES_PER_COLUMN).map((tile) => (
              <div key={tile.id} className="mb-3 break-inside-avoid">
                {renderTileButton(tile, tile.id, false)}
              </div>
            ))
          ) : (
            <div
              className="portfolio-wall-grid"
              style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
            >
              {columns.map((colTiles, colIdx) => {
                const isUp = colIdx % 2 === 0;
                const singlePassHeight = colTiles.reduce((sum, tile) => {
                  const ratio = loadedRatios[tile.id] ?? tile.ratio;
                  const labelExtra = tile.kind === 'set' ? 58 : 0;
                  return sum + colWidth * ratio + labelExtra + WALL_GAP_PX;
                }, 0);
                const repeatCount =
                  singlePassHeight > 0
                    ? Math.min(
                        16,
                        Math.max(1, Math.ceil((wallMetrics.height + WALL_GAP_PX) / singlePassHeight))
                      )
                    : 1;
                const estimatedGroupHeight = singlePassHeight * repeatCount;
                const heightKey = `${activeSet?.id ?? categoryData.slug}-${columns.length}-${colIdx}`;
                const effectiveGroupHeight = groupHeights[heightKey] || estimatedGroupHeight;
                const duration = isInsideSet
                  ? Math.max(12, Math.round((effectiveGroupHeight / SET_SPEED_PX_PER_SEC) * 10) / 10)
                  : COLUMN_DURATIONS[colIdx % COLUMN_DURATIONS.length];

                const repeatedGroupTiles = Array.from({ length: repeatCount }, (_, rIdx) =>
                  colTiles.map((tile) => ({ tile, rIdx }))
                ).flat();

                return (
                  <div key={`col-${colIdx}`} className="portfolio-wall-col">
                    <div
                      className={`portfolio-wall-track ${
                        isUp ? 'portfolio-wall-track--up' : 'portfolio-wall-track--down'
                      }`}
                      style={{ '--wall-dur': `${duration}s` } as React.CSSProperties}
                    >
                      <div
                        ref={(el) => {
                          groupRefs.current[colIdx] = el;
                        }}
                        className="portfolio-wall-group"
                      >
                        {repeatedGroupTiles.map(({ tile, rIdx }) =>
                          renderTileButton(tile, `${tile.id}-g1-r${rIdx}`, rIdx > 0)
                        )}
                      </div>
                      <div className="portfolio-wall-group" aria-hidden="true">
                        {repeatedGroupTiles.map(({ tile, rIdx }) =>
                          renderTileButton(tile, `${tile.id}-g2-r${rIdx}`, true)
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PortfolioWallView;
