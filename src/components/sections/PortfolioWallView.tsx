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

interface PreparedWallColumn {
  tiles: WallTile[];
  unitCopies: number; // copies in each half; total copies per column = 2 * unitCopies <= MAX_REPEATS_PER_COL
  duration: number;
}

interface PortfolioWallViewProps {
  categoryData: PortfolioCategorySummary;
  categoryLabel: string;
  categoryDescriptor: string;
  countsLine: string;
  categoryIcon: React.ReactNode;
  categoryGradient: string;
  isLoading?: boolean;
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

const SKELETON_RATIOS = [1.25, 0.85, 1.35, 1.0, 0.75, 1.4, 1.1, 0.9, 1.2, 0.8, 1.3, 1.05] as const;

const DUMMY_GRADIENTS = [
  'from-[#072642] via-[#0B416D] to-[#1EA4E0]/45',
  'from-[#051B31] via-[#093860] to-[#3FD6FF]/30',
  'from-[#062238] via-[#0A3558] to-[#2BE38B]/28',
  'from-[#04192C] via-[#0D3F68] to-[#1EA4E0]/40',
  'from-[#07233B] via-[#075AA1]/70 to-[#3FD6FF]/32',
  'from-[#051E34] via-[#083A5E] to-[#2BE38B]/22',
] as const;

const MAX_TILES_PER_COLUMN = 12;
const MAX_REPEATS_PER_COL = 6;
const MAX_WALL_IMAGES = 120;
const WALL_SPEED_PX_PER_SEC = 18;
const FALLBACK_DURATION_SEC = 60;
const WALL_GAP_PX = 12;
const SET_LABEL_HEIGHT_PX = 58;

const clampRatio = (ratio: number): number =>
  Number.isFinite(ratio) && ratio > 0 ? Math.min(1.8, Math.max(0.6, ratio)) : 1.25;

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

const getTileRatioFromData = (w?: number, h?: number): { ratio: number; hasExplicit: boolean } => {
  if (
    typeof w === 'number' &&
    typeof h === 'number' &&
    Number.isFinite(w) &&
    Number.isFinite(h) &&
    w > 0 &&
    h > 0
  ) {
    return { ratio: clampRatio(h / w), hasExplicit: true };
  }
  return { ratio: 1.25, hasExplicit: false };
};

const PortfolioWallView: React.FC<PortfolioWallViewProps> = ({
  categoryData,
  categoryLabel,
  categoryDescriptor,
  countsLine,
  categoryIcon,
  categoryGradient,
  isLoading = false,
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
  const [wallMetrics, setWallMetrics] = useState<{ width: number; height: number }>({
    width: 1180,
    height: 600,
  });

  const touchResumeTimerRef = useRef<number | null>(null);
  const backBtnRef = useRef<HTMLButtonElement | null>(null);
  const tileBtnRefs = useRef<Map<number, HTMLButtonElement | null>>(new Map());
  const wallViewportRef = useRef<HTMLDivElement | null>(null);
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

  useEffect(() => {
    const nextId = activeSet?.id ?? null;
    if (prevSetIdRef.current !== nextId || nextId === null) {
      prevSetIdRef.current = nextId;
      requestAnimationFrame(() => {
        backBtnRef.current?.focus({ preventScroll: true });
      });
    }
  }, [activeSet]);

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

  // Build tiles & lightbox entries from portfolio data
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

    if (activeSet) {
      const imgs = getProjectPreviewImages(activeSet);
      const setTitle = getItemTitle(activeSet);
      if (imgs.length === 0) {
        const dummy = buildDummyTiles(`${categoryData.slug}-${activeSet.id}`);
        return { tiles: dummy.tiles, lightboxEntries: dummy.entries, isSetWallView: false };
      }

      const rawTiles: WallTile[] = imgs.map((img, idx) => {
        const { ratio, hasExplicit } = getTileRatioFromData(img.w, img.h);
        return {
          id: `${activeSet.id}-img-${idx}`,
          kind: 'image',
          src: img.src,
          mid: img.mid,
          thumb: img.thumb || img.src,
          w: img.w,
          h: img.h,
          ratio,
          hasExplicitDimensions: hasExplicit,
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

    if (isLoading) {
      return { tiles: [], lightboxEntries: [], isSetWallView: categoryData.layout === 'projects' };
    }

    if (categoryData.isPlaceholder) {
      const dummy = buildDummyTiles(categoryData.slug);
      return { tiles: dummy.tiles, lightboxEntries: dummy.entries, isSetWallView: false };
    }

    if (categoryData.layout === 'projects') {
      const setTiles: WallTile[] = categoryData.projects.map((proj, idx) => {
        const imgs = getProjectPreviewImages(proj);
        const first = imgs[0];
        const { ratio, hasExplicit } = getTileRatioFromData(first?.w, first?.h);
        return {
          id: `set-${proj.id}`,
          kind: 'set',
          src: first?.src || proj.cover || '',
          mid: first?.mid,
          thumb: first?.thumb || first?.src || proj.cover || '',
          w: first?.w,
          h: first?.h,
          ratio,
          hasExplicitDimensions: hasExplicit,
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

    const rawGallery: WallTile[] = categoryData.projects.flatMap((proj) => {
      const projTitle = getItemTitle(proj);
      const imgs = getProjectPreviewImages(proj);
      return imgs.map((img, idx) => {
        const { ratio, hasExplicit } = getTileRatioFromData(img.w, img.h);
        return {
          id: `${proj.id}-g-${idx}`,
          kind: 'image' as const,
          src: img.src,
          mid: img.mid,
          thumb: img.thumb || img.src,
          w: img.w,
          h: img.h,
          ratio,
          hasExplicitDimensions: hasExplicit,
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
  }, [activeSet, categoryData, categoryGradient, categoryIcon, categoryLabel, formatDesignsOnly, getItemTitle, isLoading]);

  const isSmallStaticSet = isInsideSet && tiles.length > 0 && tiles.length < 3;

  // Observe ONLY the wall container width with ResizeObserver; derive wallHeight & colWidth mathematically
  useLayoutEffect(() => {
    const el = wallViewportRef.current;
    if (!el || isLoading || isSmallStaticSet || !isHydrated || prefersReducedMotion) return;

    const measureWidth = () => {
      const width = el.clientWidth;
      const vh = typeof window !== 'undefined' ? window.innerHeight || 900 : 900;
      const height = Math.min(vh * 0.7, 640);
      if (Number.isFinite(width) && width > 0 && Number.isFinite(height) && height > 0) {
        setWallMetrics((prev) =>
          Math.abs(prev.width - width) < 2 && Math.abs(prev.height - height) < 2
            ? prev
            : { width, height }
        );
      }
    };

    measureWidth();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measureWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeSet?.id, categoryData.slug, isHydrated, isLoading, isSmallStaticSet, prefersReducedMotion]);

  useEffect(() => {
    tileBtnRefs.current.clear();
  }, [tiles]);

  // Compute balanced shortest-column masonry, repeats (max 6 per col), <= 120 <img> total, and 18 px/s duration from data
  const { preparedColumns, metricsInvalid } = useMemo(() => {
    const safeWallWidth = wallMetrics.width;
    const safeWallHeight = wallMetrics.height;
    if (
      !Number.isFinite(safeWallWidth) ||
      safeWallWidth <= 0 ||
      !Number.isFinite(safeWallHeight) ||
      safeWallHeight <= 0 ||
      colCount <= 0
    ) {
      return { preparedColumns: [] as PreparedWallColumn[], metricsInvalid: true };
    }

    const totalCols = Math.min(colCount, Math.max(1, tiles.length));
    const colWidth = (safeWallWidth - WALL_GAP_PX * Math.max(0, totalCols - 1)) / totalCols;
    if (!Number.isFinite(colWidth) || colWidth <= 0) {
      return { preparedColumns: [] as PreparedWallColumn[], metricsInvalid: true };
    }

    const cappedTiles = tiles.slice(0, totalCols * MAX_TILES_PER_COLUMN);
    const buckets: WallTile[][] = Array.from({ length: totalCols }, () => []);
    const bucketHeights = new Array<number>(totalCols).fill(0);

    // Greedy shortest-column placement using data dimensions
    for (const tile of cappedTiles) {
      let shortestIdx = 0;
      for (let c = 1; c < totalCols; c += 1) {
        if (bucketHeights[c] < bucketHeights[shortestIdx]) {
          shortestIdx = c;
        }
      }
      const tileH =
        colWidth * clampRatio(tile.ratio) +
        (tile.kind === 'set' ? SET_LABEL_HEIGHT_PX : 0) +
        WALL_GAP_PX;
      buckets[shortestIdx].push(tile);
      bucketHeights[shortestIdx] += Number.isFinite(tileH) && tileH > 0 ? tileH : colWidth * 1.25;
    }

    const nonEmpty = buckets
      .map((colTiles, idx) => ({ colTiles, singlePassHeight: bucketHeights[idx] }))
      .filter((col) => col.colTiles.length > 0 && Number.isFinite(col.singlePassHeight) && col.singlePassHeight > 0);

    if (nonEmpty.length === 0) {
      return { preparedColumns: [] as PreparedWallColumn[], metricsInvalid: true };
    }

    const maxHalfCopies = Math.floor(MAX_REPEATS_PER_COL / 2); // 3 copies per half -> <= 6 repeats per column
    const cols: PreparedWallColumn[] = nonEmpty.map(({ colTiles, singlePassHeight }) => {
      // Repeat unit height must be >= wallHeight so 2 units >= 2 * wallHeight
      const desiredHalfCopies = Math.ceil(safeWallHeight / singlePassHeight);
      const unitCopies = Math.min(maxHalfCopies, Math.max(1, desiredHalfCopies));
      const unitHeight = singlePassHeight * unitCopies;
      const computedDuration = unitHeight / WALL_SPEED_PX_PER_SEC;
      const duration =
        Number.isFinite(computedDuration) && computedDuration > 0
          ? Math.max(12, Math.round(computedDuration * 10) / 10)
          : FALLBACK_DURATION_SEC;
      return { tiles: colTiles, unitCopies, duration };
    });

    // Enforce global <= 120 <img> cap per wall (reduce repeats cleanly if exceeded)
    const countWallImgs = (list: PreparedWallColumn[]) =>
      list.reduce((sum, c) => sum + c.tiles.length * c.unitCopies * 2, 0);

    let guard = 0;
    while (countWallImgs(cols) > MAX_WALL_IMAGES && guard < 24) {
      guard += 1;
      let highestIdx = -1;
      let highestTotal = 0;
      for (let i = 0; i < cols.length; i += 1) {
        if (cols[i].unitCopies > 1 && cols[i].tiles.length * cols[i].unitCopies * 2 > highestTotal) {
          highestTotal = cols[i].tiles.length * cols[i].unitCopies * 2;
          highestIdx = i;
        }
      }
      if (highestIdx !== -1) {
        cols[highestIdx].unitCopies -= 1;
        const unitHeight =
          nonEmpty[highestIdx].singlePassHeight * cols[highestIdx].unitCopies;
        const nextDur = unitHeight / WALL_SPEED_PX_PER_SEC;
        cols[highestIdx].duration =
          Number.isFinite(nextDur) && nextDur > 0
            ? Math.max(12, Math.round(nextDur * 10) / 10)
            : FALLBACK_DURATION_SEC;
      } else {
        // Even at minimum 2x repeats per column, trim longest column's tile list if needed
        let longestIdx = 0;
        for (let i = 1; i < cols.length; i += 1) {
          if (cols[i].tiles.length > cols[longestIdx].tiles.length) longestIdx = i;
        }
        if (cols[longestIdx].tiles.length <= 1) break;
        cols[longestIdx].tiles = cols[longestIdx].tiles.slice(0, -1);
      }
    }

    return { preparedColumns: cols, metricsInvalid: false };
  }, [colCount, tiles, wallMetrics.height, wallMetrics.width]);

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
  const useStaticMasonry = !isHydrated || prefersReducedMotion || metricsInvalid;

  const headerTitle = activeSet ? getItemTitle(activeSet) : categoryLabel;
  const activeSetCount = activeSet ? getProjectPreviewImages(activeSet).length : 0;

  const imgSizes = isInsideSet
    ? '(min-width: 640px) 30vw, 46vw'
    : '(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw';

  const renderTileButton = (tile: WallTile, keyStr: string, isSecondaryCopy: boolean) => {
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
          style={{ aspectRatio: `1 / ${tile.ratio.toFixed(3)}` }}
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

        {/* Set cover label sits below the image */}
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
      {/* Header: Title, descriptor, counts, Back */}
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
              {activeSet ? t('portfolio.mosaic.back') : t('portfolio.backToAll')}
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

      {isLoading ? (
        <div
          aria-busy="true"
          aria-label={headerTitle}
          className={`portfolio-wall-static ${isInsideSet ? 'portfolio-wall-static--set' : ''}`}
        >
          {SKELETON_RATIOS.map((ratio, idx) => (
            <div
              key={`skeleton-${idx}`}
              className="mb-3 break-inside-avoid rounded-[16px] border border-[var(--glass-border)] bg-[var(--surface-1)] overflow-hidden"
            >
              <div
                className="w-full bg-[var(--surface-2)] animate-pulse"
                style={{ aspectRatio: `1 / ${ratio}` }}
              />
            </div>
          ))}
        </div>
      ) : isSmallStaticSet ? (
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
            tiles.slice(0, Math.min(MAX_WALL_IMAGES, colCount * MAX_TILES_PER_COLUMN)).map((tile) => (
              <div key={tile.id} className="mb-3 break-inside-avoid">
                {renderTileButton(tile, tile.id, false)}
              </div>
            ))
          ) : (
            <div
              className="portfolio-wall-grid"
              style={{ gridTemplateColumns: `repeat(${preparedColumns.length}, minmax(0, 1fr))` }}
            >
              {preparedColumns.map((col, colIdx) => {
                const isUp = colIdx % 2 === 0;
                const repeatedGroupTiles = Array.from({ length: col.unitCopies }, (_, rIdx) =>
                  col.tiles.map((tile) => ({ tile, rIdx }))
                ).flat();

                return (
                  <div key={`col-${colIdx}`} className="portfolio-wall-col">
                    <div
                      className={`portfolio-wall-track ${
                        isUp ? 'portfolio-wall-track--up' : 'portfolio-wall-track--down'
                      }`}
                      style={{ '--wall-dur': `${col.duration}s` } as React.CSSProperties}
                    >
                      <div className="portfolio-wall-group">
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
