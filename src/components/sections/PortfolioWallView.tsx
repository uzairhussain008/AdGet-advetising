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
  title: string;
  alt?: string;
  setImageCount?: number;
  behanceUrl?: string;
  gradient?: string;
  project?: DisplayPortfolioItem;
  lightboxIndex?: number;
}

interface SeeAllGroup {
  id: string;
  title: string;
  totalCount: number;
  tiles: WallTile[];
}

interface PreparedWallColumn {
  tiles: WallTile[];
  unitCopies: number; // copies in each half; total copies per column = 2 * unitCopies <= MAX_REPEATS_PER_COL
  estimatedUnitHeight: number;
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
  onBackToTop: () => void;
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
const MAX_USER_VELOCITY = 2500;
const VELOCITY_FRICTION_PER_SEC = 3.6;
const EASE_BACK_MS = 600;
const WALL_GAP_PX = 12;
const SET_LABEL_HEIGHT_PX = 64;
const SEE_ALL_BATCH_SIZE = 48;

const clampRatio = (ratio: number): number =>
  Number.isFinite(ratio) && ratio > 0 ? Math.min(1.8, Math.max(0.6, ratio)) : 1.25;

const clampUserVel = (v: number): number =>
  Number.isFinite(v) ? Math.max(-MAX_USER_VELOCITY, Math.min(MAX_USER_VELOCITY, v)) : 0;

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

const getTileRatioFromData = (w?: number, h?: number): number => {
  if (
    typeof w === 'number' &&
    typeof h === 'number' &&
    Number.isFinite(w) &&
    Number.isFinite(h) &&
    w > 0 &&
    h > 0
  ) {
    return clampRatio(h / w);
  }
  return 1.25;
};

const distributeToMasonryColumns = (items: WallTile[], colCount: number): WallTile[][] => {
  const safeCols = Math.max(1, Math.min(colCount, items.length || 1));
  const cols: WallTile[][] = Array.from({ length: safeCols }, () => []);
  const heights = new Array<number>(safeCols).fill(0);

  for (const tile of items) {
    let shortest = 0;
    for (let c = 1; c < safeCols; c += 1) {
      if (heights[c] < heights[shortest]) shortest = c;
    }
    cols[shortest].push(tile);
    heights[shortest] += clampRatio(tile.ratio) + 0.08;
  }

  return cols;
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
  onBackToTop,
  onOpenLightbox,
}) => {
  const { t } = useI18n();
  const [activeSet, setActiveSet] = useState<DisplayPortfolioItem | null>(null);
  const [viewMode, setViewMode] = useState<'browse' | 'seeAll'>('browse');
  const [visibleSeeAllCount, setVisibleSeeAllCount] = useState(SEE_ALL_BATCH_SIZE);
  const [isHydrated, setIsHydrated] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [viewportBand, setViewportBand] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [wallMetrics, setWallMetrics] = useState<{ width: number; height: number }>({
    width: 1180,
    height: 792,
  });

  const backBtnRef = useRef<HTMLButtonElement | null>(null);
  const wallViewportRef = useRef<HTMLDivElement | null>(null);
  const seeAllSentinelRef = useRef<HTMLDivElement | null>(null);
  const tileBtnRefs = useRef<Map<number, HTMLButtonElement | null>>(new Map());
  const seeAllBtnRefs = useRef<Map<number, HTMLButtonElement | null>>(new Map());
  const trackRefs = useRef<Array<HTMLDivElement | null>>([]);
  const groupRefs = useRef<Array<HTMLDivElement | null>>([]);
  const unitHeightsRef = useRef<number[]>([]);
  const prevSetIdRef = useRef<string | null>(null);

  // Wall rAF scroll & physics refs
  const offsetRef = useRef(0);
  const userVelocityRef = useRef(0);
  const easeRef = useRef<{ elapsedMs: number; startVelocity: number } | null>(null);
  const isPointerDownRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const pointerStartYRef = useRef(0);
  const pointerLastYRef = useRef(0);
  const pointerLastTimeRef = useRef(0);
  const dragReleaseVelRef = useRef(0);
  const isWallVisibleRef = useRef(true);
  const isPausedRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const preparedColumnsRef = useRef<PreparedWallColumn[]>([]);
  const wallHeightRef = useRef(792);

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
    };
  }, []);

  useEffect(() => {
    const nextId = activeSet?.id ?? null;
    if (prevSetIdRef.current !== nextId || nextId === null) {
      prevSetIdRef.current = nextId;
      offsetRef.current = 0;
      userVelocityRef.current = 0;
      easeRef.current = null;
      setVisibleSeeAllCount(SEE_ALL_BATCH_SIZE);
      requestAnimationFrame(() => {
        backBtnRef.current?.focus({ preventScroll: true });
      });
    }
  }, [activeSet]);

  useEffect(() => {
    setVisibleSeeAllCount(SEE_ALL_BATCH_SIZE);
  }, [viewMode, categoryData.slug]);

  useEffect(() => {
    if (!activeSet || isLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setActiveSet(null);
        setViewMode('browse');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSet, isLightboxOpen]);

  // Build tiles for Browse wall + complete ordered groups/items for See all view
  const {
    tiles,
    lightboxEntries,
    isSetWallView,
    seeAllGroups,
    seeAllFlatTiles,
    seeAllLightboxEntries,
  } = useMemo(() => {
    const buildDummyTiles = (seedKey: string): { tiles: WallTile[]; entries: LightboxEntry[] } => {
      const base = DUMMY_RATIOS.map((ratio, idx) => ({
        id: `${seedKey}-dummy-${idx}`,
        kind: 'dummy' as const,
        src: '',
        thumb: '',
        ratio,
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

    const toLightboxEntries = (list: WallTile[]): LightboxEntry[] =>
      list.map((tile) => ({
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

    if (activeSet) {
      const imgs = getProjectPreviewImages(activeSet);
      const setTitle = getItemTitle(activeSet);
      if (imgs.length === 0) {
        const dummy = buildDummyTiles(`${categoryData.slug}-${activeSet.id}`);
        return {
          tiles: dummy.tiles,
          lightboxEntries: dummy.entries,
          isSetWallView: false,
          seeAllGroups: [] as SeeAllGroup[],
          seeAllFlatTiles: dummy.tiles,
          seeAllLightboxEntries: dummy.entries,
        };
      }

      const orderedSetTiles: WallTile[] = imgs.map((img, idx) => ({
        id: `${activeSet.id}-img-${idx}`,
        kind: 'image',
        src: img.src,
        mid: img.mid,
        thumb: img.thumb || img.src,
        w: img.w,
        h: img.h,
        ratio: getTileRatioFromData(img.w, img.h),
        title: setTitle,
        alt: img.alt || `${setTitle} design ${idx + 1}`,
        behanceUrl: activeSet.link,
        project: activeSet,
        lightboxIndex: idx,
      }));

      const shuffledWall = seededShuffle(orderedSetTiles, `${categoryData.slug}-${activeSet.id}`).map(
        (tile, idx) => ({ ...tile, lightboxIndex: idx })
      );

      return {
        tiles: shuffledWall,
        lightboxEntries: toLightboxEntries(shuffledWall),
        isSetWallView: false,
        seeAllGroups: [] as SeeAllGroup[],
        seeAllFlatTiles: orderedSetTiles,
        seeAllLightboxEntries: toLightboxEntries(orderedSetTiles),
      };
    }

    if (isLoading) {
      return {
        tiles: [] as WallTile[],
        lightboxEntries: [] as LightboxEntry[],
        isSetWallView: categoryData.layout === 'projects',
        seeAllGroups: [] as SeeAllGroup[],
        seeAllFlatTiles: [] as WallTile[],
        seeAllLightboxEntries: [] as LightboxEntry[],
      };
    }

    if (categoryData.isPlaceholder) {
      const dummy = buildDummyTiles(categoryData.slug);
      return {
        tiles: dummy.tiles,
        lightboxEntries: dummy.entries,
        isSetWallView: false,
        seeAllGroups: [] as SeeAllGroup[],
        seeAllFlatTiles: dummy.tiles,
        seeAllLightboxEntries: dummy.entries,
      };
    }

    if (categoryData.layout === 'projects') {
      const setTiles: WallTile[] = categoryData.projects.map((proj, idx) => {
        const imgs = getProjectPreviewImages(proj);
        const first = imgs[0];
        return {
          id: `set-${proj.id}`,
          kind: 'set',
          src: first?.src || proj.cover || '',
          mid: first?.mid,
          thumb: first?.thumb || first?.src || proj.cover || '',
          w: first?.w,
          h: first?.h,
          ratio: getTileRatioFromData(first?.w, first?.h),
          title: getItemTitle(proj),
          setImageCount: imgs.length || 1,
          gradient: categoryGradient,
          project: proj,
          lightboxIndex: idx,
        };
      });
      const shuffledSets = seededShuffle(setTiles, `${categoryData.slug}-sets`);

      let globalIdx = 0;
      const groups: SeeAllGroup[] = [];
      const flatEntriesList: WallTile[] = [];
      for (const proj of categoryData.projects) {
        const projTitle = getItemTitle(proj);
        const imgs = getProjectPreviewImages(proj);
        if (imgs.length === 0) continue;
        const groupTiles: WallTile[] = imgs.map((img, idx) => {
          const tile: WallTile = {
            id: `${proj.id}-sa-${idx}`,
            kind: 'image',
            src: img.src,
            mid: img.mid,
            thumb: img.thumb || img.src,
            w: img.w,
            h: img.h,
            ratio: getTileRatioFromData(img.w, img.h),
            title: projTitle,
            alt: img.alt || `${projTitle} design ${idx + 1}`,
            behanceUrl: proj.link,
            project: proj,
            lightboxIndex: globalIdx,
          };
          globalIdx += 1;
          flatEntriesList.push(tile);
          return tile;
        });
        groups.push({
          id: proj.id,
          title: projTitle,
          totalCount: groupTiles.length,
          tiles: groupTiles,
        });
      }

      return {
        tiles: shuffledSets,
        lightboxEntries: [] as LightboxEntry[],
        isSetWallView: true,
        seeAllGroups: groups,
        seeAllFlatTiles: flatEntriesList,
        seeAllLightboxEntries: toLightboxEntries(flatEntriesList),
      };
    }

    const orderedGallery: WallTile[] = categoryData.projects.flatMap((proj) => {
      const projTitle = getItemTitle(proj);
      const imgs = getProjectPreviewImages(proj);
      return imgs.map((img, idx) => ({
        id: `${proj.id}-g-${idx}`,
        kind: 'image' as const,
        src: img.src,
        mid: img.mid,
        thumb: img.thumb || img.src,
        w: img.w,
        h: img.h,
        ratio: getTileRatioFromData(img.w, img.h),
        title: projTitle,
        alt: img.alt || `${projTitle} design ${idx + 1}`,
        behanceUrl: proj.link,
        project: proj,
      }));
    });

    if (orderedGallery.length === 0) {
      const dummy = buildDummyTiles(categoryData.slug);
      return {
        tiles: dummy.tiles,
        lightboxEntries: dummy.entries,
        isSetWallView: false,
        seeAllGroups: [] as SeeAllGroup[],
        seeAllFlatTiles: dummy.tiles,
        seeAllLightboxEntries: dummy.entries,
      };
    }

    const orderedSeeAll = orderedGallery.map((tile, idx) => ({ ...tile, lightboxIndex: idx }));
    const shuffledWall = seededShuffle(orderedGallery, `${categoryData.slug}-gallery`).map(
      (tile, idx) => ({ ...tile, lightboxIndex: idx })
    );

    return {
      tiles: shuffledWall,
      lightboxEntries: toLightboxEntries(shuffledWall),
      isSetWallView: false,
      seeAllGroups: [] as SeeAllGroup[],
      seeAllFlatTiles: orderedSeeAll,
      seeAllLightboxEntries: toLightboxEntries(orderedSeeAll),
    };
  }, [
    activeSet,
    categoryData,
    categoryGradient,
    categoryIcon,
    categoryLabel,
    getItemTitle,
    isLoading,
  ]);

  const isSmallStaticSet = isInsideSet && tiles.length > 0 && tiles.length < 3;
  const isBrowseWallActive =
    viewMode === 'browse' && !isLoading && !isSmallStaticSet && isHydrated && !prefersReducedMotion;

  // Measure wall width + real CSS height via ResizeObserver (never inside rAF)
  useLayoutEffect(() => {
    const el = wallViewportRef.current;
    if (!el || !isBrowseWallActive) return;

    const measure = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      if (Number.isFinite(width) && width > 0 && Number.isFinite(height) && height > 0) {
        wallHeightRef.current = height;
        setWallMetrics((prev) =>
          Math.abs(prev.width - width) < 2 && Math.abs(prev.height - height) < 2
            ? prev
            : { width, height }
        );
      }
    };

    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeSet?.id, categoryData.slug, isBrowseWallActive]);

  useEffect(() => {
    tileBtnRefs.current.clear();
  }, [tiles]);

  useEffect(() => {
    seeAllBtnRefs.current.clear();
  }, [seeAllFlatTiles]);

  // Compute balanced shortest-column masonry, repeats (max 6 per col), and <= 120 <img> total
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
      .filter(
        (col) =>
          col.colTiles.length > 0 &&
          Number.isFinite(col.singlePassHeight) &&
          col.singlePassHeight > 0
      );

    if (nonEmpty.length === 0) {
      return { preparedColumns: [] as PreparedWallColumn[], metricsInvalid: true };
    }

    const maxHalfCopies = Math.floor(MAX_REPEATS_PER_COL / 2);
    const cols: PreparedWallColumn[] = nonEmpty.map(({ colTiles, singlePassHeight }) => {
      const desiredHalfCopies = Math.ceil(safeWallHeight / singlePassHeight);
      const unitCopies = Math.min(maxHalfCopies, Math.max(1, desiredHalfCopies));
      return {
        tiles: colTiles,
        unitCopies,
        estimatedUnitHeight: singlePassHeight * unitCopies,
      };
    });

    const countWallImgs = (list: PreparedWallColumn[]) =>
      list.reduce((sum, c) => sum + c.tiles.length * c.unitCopies * 2, 0);

    let guard = 0;
    while (countWallImgs(cols) > MAX_WALL_IMAGES && guard < 24) {
      guard += 1;
      let highestIdx = -1;
      let highestTotal = 0;
      for (let i = 0; i < cols.length; i += 1) {
        if (
          cols[i].unitCopies > 1 &&
          cols[i].tiles.length * cols[i].unitCopies * 2 > highestTotal
        ) {
          highestTotal = cols[i].tiles.length * cols[i].unitCopies * 2;
          highestIdx = i;
        }
      }
      if (highestIdx !== -1) {
        cols[highestIdx].unitCopies -= 1;
        cols[highestIdx].estimatedUnitHeight =
          nonEmpty[highestIdx].singlePassHeight * cols[highestIdx].unitCopies;
      } else {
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

  preparedColumnsRef.current = preparedColumns;

  const applyColumnTransforms = useCallback(() => {
    const cols = preparedColumnsRef.current;
    const units = unitHeightsRef.current;
    const offset = offsetRef.current;
    for (let i = 0; i < cols.length; i += 1) {
      const trackEl = trackRefs.current[i];
      const u = units[i] > 0 ? units[i] : cols[i]?.estimatedUnitHeight || 600;
      if (!trackEl || !Number.isFinite(u) || u <= 0) continue;
      const mod = ((offset % u) + u) % u;
      const isUp = i % 2 === 0;
      const y = isUp ? -mod : mod - u;
      trackEl.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
    }
  }, []);

  // Measure group 1 heights once after React layout commits (zero layout reads per rAF)
  useLayoutEffect(() => {
    if (!isBrowseWallActive || metricsInvalid) return;
    unitHeightsRef.current = preparedColumns.map((col, idx) => {
      const measured = groupRefs.current[idx]?.offsetHeight;
      return measured && measured > 0 ? measured : col.estimatedUnitHeight;
    });
    applyColumnTransforms();
  }, [applyColumnTransforms, isBrowseWallActive, metricsInvalid, preparedColumns]);

  const stopRaf = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  const ensureRafRunning = useCallback(() => {
    if (
      !isBrowseWallActive ||
      metricsInvalid ||
      rafIdRef.current !== null ||
      typeof window === 'undefined'
    ) {
      return;
    }

    let lastTime = performance.now();

    const tick = (now: number) => {
      const dtMs = Math.min(now - lastTime, 50);
      lastTime = now;
      const dtSec = dtMs / 1000;

      const isDriftPaused =
        isPausedRef.current || !isWallVisibleRef.current || Boolean(document.hidden);

      if (isPointerDownRef.current) {
        applyColumnTransforms();
        rafIdRef.current = requestAnimationFrame(tick);
        return;
      }

      if (Math.abs(userVelocityRef.current) > WALL_SPEED_PX_PER_SEC) {
        const v = userVelocityRef.current;
        offsetRef.current += v * dtSec;
        const decayed = v * Math.exp(-VELOCITY_FRICTION_PER_SEC * dtSec);
        if (Math.abs(decayed) <= WALL_SPEED_PX_PER_SEC) {
          easeRef.current = { elapsedMs: 0, startVelocity: decayed };
          userVelocityRef.current = 0;
        } else {
          userVelocityRef.current = decayed;
        }
        applyColumnTransforms();
        rafIdRef.current = requestAnimationFrame(tick);
        return;
      }

      if (Math.abs(userVelocityRef.current) > 0.01) {
        const base = isDriftPaused ? 0 : WALL_SPEED_PX_PER_SEC;
        easeRef.current = { elapsedMs: 0, startVelocity: base + userVelocityRef.current };
        userVelocityRef.current = 0;
      }

      if (easeRef.current) {
        easeRef.current.elapsedMs += dtMs;
        const progress = Math.min(1, easeRef.current.elapsedMs / EASE_BACK_MS);
        const eased = progress * progress * (3 - 2 * progress);
        const target = isDriftPaused ? 0 : WALL_SPEED_PX_PER_SEC;
        const vel =
          easeRef.current.startVelocity + (target - easeRef.current.startVelocity) * eased;
        offsetRef.current += vel * dtSec;
        if (progress >= 1) {
          easeRef.current = null;
        }
        applyColumnTransforms();
        rafIdRef.current = requestAnimationFrame(tick);
        return;
      }

      if (!isDriftPaused) {
        offsetRef.current += WALL_SPEED_PX_PER_SEC * dtSec;
        applyColumnTransforms();
        rafIdRef.current = requestAnimationFrame(tick);
        return;
      }

      rafIdRef.current = null;
    };

    rafIdRef.current = requestAnimationFrame(tick);
  }, [applyColumnTransforms, isBrowseWallActive, metricsInvalid]);

  // Track paused flag (only lightbox open, pointer pressed, or wall off-screen)
  useEffect(() => {
    isPausedRef.current = isLightboxOpen || !isSectionInView;
    if (!isPausedRef.current && isWallVisibleRef.current && isBrowseWallActive && !metricsInvalid) {
      ensureRafRunning();
    }
  }, [ensureRafRunning, isBrowseWallActive, isLightboxOpen, isSectionInView, metricsInvalid]);

  // Observe wall element viewport visibility
  useEffect(() => {
    const el = wallViewportRef.current;
    if (!el || !isBrowseWallActive || metricsInvalid) {
      stopRaf();
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      isWallVisibleRef.current = true;
      ensureRafRunning();
      return () => stopRaf();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        isWallVisibleRef.current = visible;
        if (visible && !isPausedRef.current) {
          ensureRafRunning();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    ensureRafRunning();

    return () => {
      observer.disconnect();
      stopRaf();
    };
  }, [ensureRafRunning, isBrowseWallActive, metricsInvalid, stopRaf]);

  useEffect(() => {
    if (typeof document === 'undefined' || !isBrowseWallActive) return;
    const onVisChange = () => {
      if (!document.hidden && isWallVisibleRef.current && !isPausedRef.current) {
        ensureRafRunning();
      }
    };
    document.addEventListener('visibilitychange', onVisChange);
    return () => document.removeEventListener('visibilitychange', onVisChange);
  }, [ensureRafRunning, isBrowseWallActive]);

  // Non-passive wheel listener attached ONLY to the wall element
  useEffect(() => {
    const el = wallViewportRef.current;
    if (!el || !isBrowseWallActive || metricsInvalid) return;

    const onWheel = (e: WheelEvent) => {
      if (isLightboxOpen) return;
      const rawDy =
        e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY;
      if (Math.abs(rawDy) < 0.01) return;
      e.preventDefault();
      easeRef.current = null;
      userVelocityRef.current = clampUserVel(userVelocityRef.current + rawDy * 0.9);
      ensureRafRunning();
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [ensureRafRunning, isBrowseWallActive, isLightboxOpen, metricsInvalid]);

  // Pointer drag 1:1 on wall + release inertia
  const handleWallPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isBrowseWallActive || metricsInvalid) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      isPointerDownRef.current = true;
      hasDraggedRef.current = false;
      pointerStartYRef.current = e.clientY;
      pointerLastYRef.current = e.clientY;
      pointerLastTimeRef.current = performance.now();
      dragReleaseVelRef.current = 0;
      userVelocityRef.current = 0;
      easeRef.current = null;
      ensureRafRunning();
    },
    [ensureRafRunning, isBrowseWallActive, metricsInvalid]
  );

  useEffect(() => {
    if (!isBrowseWallActive) return;

    const onPointerMove = (e: PointerEvent) => {
      if (!isPointerDownRef.current) return;
      const totalDy = e.clientY - pointerStartYRef.current;
      if (Math.abs(totalDy) > 5) {
        hasDraggedRef.current = true;
      }
      const now = performance.now();
      const dy = e.clientY - pointerLastYRef.current;
      const dtSec = Math.max(0.004, (now - pointerLastTimeRef.current) / 1000);
      offsetRef.current -= dy;
      const sampleVel = clampUserVel(-dy / dtSec);
      dragReleaseVelRef.current = dragReleaseVelRef.current * 0.35 + sampleVel * 0.65;
      pointerLastYRef.current = e.clientY;
      pointerLastTimeRef.current = now;
      applyColumnTransforms();
    };

    const onPointerUp = () => {
      if (!isPointerDownRef.current) return;
      isPointerDownRef.current = false;

      const elapsedSinceMove = performance.now() - pointerLastTimeRef.current;
      if (hasDraggedRef.current) {
        if (elapsedSinceMove < 90 && Math.abs(dragReleaseVelRef.current) > 0.5) {
          if (Math.abs(dragReleaseVelRef.current) > WALL_SPEED_PX_PER_SEC) {
            userVelocityRef.current = clampUserVel(dragReleaseVelRef.current);
          } else {
            easeRef.current = { elapsedMs: 0, startVelocity: dragReleaseVelRef.current };
          }
        } else {
          easeRef.current = { elapsedMs: 0, startVelocity: 0 };
        }
        window.setTimeout(() => {
          hasDraggedRef.current = false;
        }, 0);
      }
      ensureRafRunning();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [applyColumnTransforms, ensureRafRunning, isBrowseWallActive]);

  // Keyboard scrolling for Browse wall
  const handleWallKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (!isBrowseWallActive || metricsInvalid) return;
      const viewH = wallHeightRef.current || 640;
      let handled = true;

      if (e.key === 'ArrowDown') {
        offsetRef.current += 120;
      } else if (e.key === 'ArrowUp') {
        offsetRef.current -= 120;
      } else if (e.key === 'PageDown') {
        offsetRef.current += Math.round(viewH * 0.85);
      } else if (e.key === 'PageUp') {
        offsetRef.current -= Math.round(viewH * 0.85);
      } else if (e.key === 'Home') {
        offsetRef.current = 0;
      } else if (e.key === 'End') {
        const maxUnit = Math.max(600, ...(unitHeightsRef.current.length ? unitHeightsRef.current : [600]));
        offsetRef.current = Math.round(maxUnit * 0.5);
      } else {
        handled = false;
      }

      if (handled) {
        e.preventDefault();
        userVelocityRef.current = 0;
        easeRef.current = null;
        applyColumnTransforms();
      }
    },
    [applyColumnTransforms, isBrowseWallActive, metricsInvalid]
  );

  // Batch loading IntersectionObserver for See all mode
  useEffect(() => {
    if (viewMode !== 'seeAll' || visibleSeeAllCount >= seeAllFlatTiles.length) return;
    const sentinel = seeAllSentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisibleSeeAllCount((prev) =>
            Math.min(seeAllFlatTiles.length, prev + SEE_ALL_BATCH_SIZE)
          );
        }
      },
      { rootMargin: '320px' }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [seeAllFlatTiles.length, viewMode, visibleSeeAllCount]);

  const handleTileClick = useCallback(
    (tile: WallTile, trigger: HTMLButtonElement, isSeeAllSource = false) => {
      if (!isSeeAllSource && hasDraggedRef.current) {
        hasDraggedRef.current = false;
        return;
      }
      if (tile.kind === 'set' && tile.project) {
        setActiveSet(tile.project);
        setViewMode('browse');
        return;
      }
      const entries = isSeeAllSource ? seeAllLightboxEntries : lightboxEntries;
      if (tile.lightboxIndex === undefined || entries.length === 0) return;
      const rect = captureRect(trigger);
      const refMap = isSeeAllSource ? seeAllBtnRefs : tileBtnRefs;
      onOpenLightbox(entries, tile.lightboxIndex, rect, (idx) =>
        captureRect(refMap.current.get(idx) ?? null)
      );
    },
    [lightboxEntries, onOpenLightbox, seeAllLightboxEntries]
  );

  const headerTitle = activeSet ? getItemTitle(activeSet) : categoryLabel;
  const activeSetCount = activeSet ? getProjectPreviewImages(activeSet).length : 0;

  const imgSizes = isInsideSet
    ? '(min-width: 640px) 30vw, 46vw'
    : '(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw';

  const renderTileButton = (
    tile: WallTile,
    keyStr: string,
    options: { isSecondaryCopy?: boolean; isSeeAll?: boolean } = {}
  ) => {
    const isSecondaryCopy = Boolean(options.isSecondaryCopy);
    const isSeeAll = Boolean(options.isSeeAll);

    const ariaLabel =
      tile.kind === 'set'
        ? t('portfolio.wall.openSetAria', {
            title: tile.title,
            count: t('portfolio.seeAllCount', { count: String(tile.setImageCount ?? 1) }),
          })
        : tile.kind === 'dummy'
          ? t('portfolio.mosaic.placeholderTileAria', {
              index: String((tile.lightboxIndex ?? 0) + 1),
              total: String(isSeeAll ? seeAllFlatTiles.length : tiles.length),
            })
          : t('portfolio.openGalleryImage', {
              category: tile.title,
              index: String((tile.lightboxIndex ?? 0) + 1),
            });

    const hasMid = Boolean(tile.mid && tile.thumb && tile.mid !== tile.thumb);
    const imgSrc = tile.mid || tile.thumb || tile.src;
    const imgSrcSet = hasMid ? `${tile.thumb} 480w, ${tile.mid} 960w` : undefined;
    const refMap = isSeeAll ? seeAllBtnRefs : tileBtnRefs;

    return (
      <button
        key={keyStr}
        ref={
          !isSecondaryCopy && tile.lightboxIndex !== undefined
            ? (el) => {
                refMap.current.set(tile.lightboxIndex!, el);
              }
            : undefined
        }
        type="button"
        tabIndex={isSecondaryCopy ? -1 : 0}
        aria-hidden={isSecondaryCopy ? true : undefined}
        aria-label={isSecondaryCopy ? undefined : ariaLabel}
        onClick={(e) => handleTileClick(tile, e.currentTarget, isSeeAll)}
        className="portfolio-wall-tile group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
      >
        <div
          className="relative w-full overflow-hidden flex items-center justify-center bg-[#071b2e]"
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
              draggable={false}
              style={tile.w && tile.h ? { maxWidth: tile.w, maxHeight: tile.h } : undefined}
              className="w-full h-full object-cover block transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div
              className={`w-full h-full bg-gradient-to-br ${
                tile.gradient || categoryGradient
              } relative flex items-center justify-center`}
            >
              <span className="relative z-10">{categoryIcon}</span>
            </div>
          )}
        </div>

        {/* Brand set label + See all <n> chip sit on an opaque panel below the image */}
        {tile.kind === 'set' && (
          <div className="px-3 py-2.5 text-start border-t border-[rgba(63,214,255,0.22)] bg-[#071b2e]">
            <p className="text-sm font-semibold text-white leading-snug line-clamp-1">
              {tile.title}
            </p>
            {tile.setImageCount !== undefined && (
              <span className="mt-1.5 inline-flex items-center rounded-full border border-[rgba(63,214,255,0.28)] bg-[#0A2540] px-2 py-0.5 text-[11px] font-medium text-brand-cyan tabular-nums group-hover:border-brand-cyan group-hover:text-white transition-colors">
                {t('portfolio.seeAllCount', { count: String(tile.setImageCount) })}
              </span>
            )}
          </div>
        )}
      </button>
    );
  };

  // Compute batched See all groups & flat masonry columns
  const visibleSeeAllItems = useMemo(
    () => seeAllFlatTiles.slice(0, visibleSeeAllCount),
    [seeAllFlatTiles, visibleSeeAllCount]
  );

  const visibleSeeAllGroups = useMemo(() => {
    if (!isSetWallView) return [] as Array<SeeAllGroup & { visibleTiles: WallTile[] }>;
    let remaining = visibleSeeAllCount;
    const out: Array<SeeAllGroup & { visibleTiles: WallTile[] }> = [];
    for (const group of seeAllGroups) {
      if (remaining <= 0) break;
      const slice = group.tiles.slice(0, remaining);
      if (slice.length > 0) {
        out.push({ ...group, visibleTiles: slice });
        remaining -= slice.length;
      }
    }
    return out;
  }, [isSetWallView, seeAllGroups, visibleSeeAllCount]);

  const flatSeeAllColumns = useMemo(
    () => distributeToMasonryColumns(visibleSeeAllItems, colCount),
    [colCount, visibleSeeAllItems]
  );

  const hasMoreSeeAll = visibleSeeAllCount < seeAllFlatTiles.length;

  const footerCountsLabel = activeSet
    ? formatDesignsOnly(activeSetCount)
    : categoryData.isPlaceholder
      ? categoryDescriptor
      : countsLine;

  return (
    <div className="max-w-[1180px] mx-auto">
      {/* Compact header: Back + Title + Descriptor + Counts + Browse | See all */}
      <div className="mb-4 pb-3 border-b border-[rgba(63,214,255,0.22)] flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            ref={backBtnRef}
            variant="text"
            size="sm"
            onClick={() => {
              if (activeSet) {
                setActiveSet(null);
                setViewMode('browse');
              } else {
                onBackToAll();
              }
            }}
            className="-ms-1"
          >
            <ArrowLeft size={15} className="rtl:rotate-180 shrink-0" aria-hidden="true" />
            <span>
              {activeSet ? t('portfolio.mosaic.back') : t('portfolio.backToAll')}
            </span>
          </Button>

          <div
            role="group"
            aria-label={t('portfolio.viewMode.aria')}
            className="inline-flex items-center rounded-lg border border-[rgba(63,214,255,0.22)] bg-[#071b2e] p-0.5 shrink-0"
          >
            <button
              type="button"
              aria-pressed={viewMode === 'browse'}
              onClick={() => setViewMode('browse')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan ${
                viewMode === 'browse'
                  ? 'bg-[#0E3558] text-brand-cyan'
                  : 'text-[var(--text-muted)] hover:text-white'
              }`}
            >
              {t('portfolio.viewMode.browse')}
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'seeAll'}
              onClick={() => setViewMode('seeAll')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan ${
                viewMode === 'seeAll'
                  ? 'bg-[#0E3558] text-brand-cyan'
                  : 'text-[var(--text-muted)] hover:text-white'
              }`}
            >
              {t('portfolio.viewMode.seeAll')}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 min-w-0">
            <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight truncate">
              {headerTitle}
            </h3>
            {!activeSet && (
              <p className="text-xs sm:text-sm text-[var(--text-muted)] truncate">
                {categoryDescriptor}
              </p>
            )}
          </div>

          {!categoryData.isPlaceholder && (
            <p className="text-xs sm:text-sm font-medium text-brand-cyan/90 tabular-nums shrink-0">
              {footerCountsLabel}
            </p>
          )}
        </div>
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
              className="rounded-[16px] border border-[rgba(63,214,255,0.22)] bg-[#071b2e] overflow-hidden"
            >
              <div
                className="w-full bg-[var(--surface-2)] animate-pulse"
                style={{ aspectRatio: `1 / ${ratio}` }}
              />
            </div>
          ))}
        </div>
      ) : viewMode === 'seeAll' ? (
        <div
          role="region"
          aria-label={t('portfolio.seeAll.gridAria', { title: headerTitle })}
          className="space-y-8"
        >
          {isSetWallView ? (
            visibleSeeAllGroups.map((group) => {
              const groupCols = distributeToMasonryColumns(group.visibleTiles, colCount);
              return (
                <div key={group.id}>
                  <h4 className="mb-3 text-sm font-semibold text-white">
                    {t('portfolio.seeAll.groupHeading', {
                      title: group.title,
                      count: formatDesignsOnly(group.totalCount),
                    })}
                  </h4>
                  <div
                    className="grid gap-3 items-start"
                    style={{ gridTemplateColumns: `repeat(${groupCols.length}, minmax(0, 1fr))` }}
                  >
                    {groupCols.map((colTiles, cIdx) => (
                      <div key={`${group.id}-col-${cIdx}`} className="flex flex-col gap-3">
                        {colTiles.map((tile) =>
                          renderTileButton(tile, tile.id, { isSeeAll: true })
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          ) : (
            <div
              className="grid gap-3 items-start"
              style={{
                gridTemplateColumns: `repeat(${Math.max(1, flatSeeAllColumns.length)}, minmax(0, 1fr))`,
              }}
            >
              {flatSeeAllColumns.map((colTiles, cIdx) => (
                <div key={`seeall-col-${cIdx}`} className="flex flex-col gap-3">
                  {colTiles.map((tile) =>
                    renderTileButton(tile, tile.id, { isSeeAll: true })
                  )}
                </div>
              ))}
            </div>
          )}

          {hasMoreSeeAll && (
            <div ref={seeAllSentinelRef} className="pt-2 flex justify-center">
              <Button
                variant="shiny"
                tone="cyan"
                size="sm"
                onClick={() =>
                  setVisibleSeeAllCount((prev) =>
                    Math.min(seeAllFlatTiles.length, prev + SEE_ALL_BATCH_SIZE)
                  )
                }
              >
                {t('portfolio.seeAll.loadMore')}
              </Button>
            </div>
          )}
        </div>
      ) : isSmallStaticSet ? (
        <div
          role="region"
          aria-label={t('portfolio.wall.aria', { title: headerTitle })}
          className="flex flex-wrap items-center justify-center gap-3 max-w-[780px] mx-auto py-4 border-y border-[rgba(63,214,255,0.22)]"
        >
          {tiles.map((tile) => (
            <div
              key={tile.id}
              className={
                tiles.length === 1
                  ? 'w-full max-w-[360px]'
                  : 'w-[calc(50%-0.375rem)] max-w-[340px]'
              }
            >
              {renderTileButton(tile, tile.id)}
            </div>
          ))}
        </div>
      ) : prefersReducedMotion || !isHydrated || metricsInvalid ? (
        <div
          role="region"
          tabIndex={0}
          aria-label={t('portfolio.wall.aria', {
            title: isSetWallView ? categoryLabel : headerTitle,
          })}
          className="portfolio-wall portfolio-wall--reduced p-3"
        >
          <div
            className="grid gap-3 items-start"
            style={{
              gridTemplateColumns: `repeat(${Math.min(colCount, Math.max(1, tiles.length))}, minmax(0, 1fr))`,
            }}
          >
            {distributeToMasonryColumns(
              tiles.slice(0, Math.min(MAX_WALL_IMAGES, colCount * MAX_TILES_PER_COLUMN)),
              colCount
            ).map((colTiles, cIdx) => (
              <div key={`reduced-col-${cIdx}`} className="flex flex-col gap-3">
                {colTiles.map((tile) => renderTileButton(tile, tile.id))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div
          ref={wallViewportRef}
          role="region"
          tabIndex={0}
          aria-label={t('portfolio.wall.keyboardHintAria', {
            title: isSetWallView ? categoryLabel : headerTitle,
          })}
          onPointerDown={handleWallPointerDown}
          onKeyDown={handleWallKeyDown}
          className="portfolio-wall cursor-grab active:cursor-grabbing"
        >
          <div
            className="portfolio-wall-grid"
            style={{ gridTemplateColumns: `repeat(${preparedColumns.length}, minmax(0, 1fr))` }}
          >
            {preparedColumns.map((col, colIdx) => {
              const repeatedGroupTiles = Array.from({ length: col.unitCopies }, (_, rIdx) =>
                col.tiles.map((tile) => ({ tile, rIdx }))
              ).flat();

              return (
                <div key={`col-${colIdx}`} className="portfolio-wall-col">
                  <div
                    ref={(el) => {
                      trackRefs.current[colIdx] = el;
                    }}
                    className="portfolio-wall-track"
                  >
                    <div
                      ref={(el) => {
                        groupRefs.current[colIdx] = el;
                      }}
                      className="portfolio-wall-group"
                    >
                      {repeatedGroupTiles.map(({ tile, rIdx }) =>
                        renderTileButton(tile, `${tile.id}-g1-r${rIdx}`, {
                          isSecondaryCopy: rIdx > 0,
                        })
                      )}
                    </div>
                    <div className="portfolio-wall-group" aria-hidden="true">
                      {repeatedGroupTiles.map(({ tile, rIdx }) =>
                        renderTileButton(tile, `${tile.id}-g2-r${rIdx}`, {
                          isSecondaryCopy: true,
                        })
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Slim ending footer row directly under wall / gallery */}
      {!isLoading && (
        <div className="mt-3 flex items-center justify-between gap-4 text-[13px] text-[var(--text-muted)]">
          <p className="tabular-nums truncate">{footerCountsLabel}</p>
          <button
            type="button"
            onClick={onBackToTop}
            className="shrink-0 font-medium text-brand-cyan hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded"
          >
            {t('portfolio.footer.backToTop')}
          </button>
        </div>
      )}
    </div>
  );
};

export default PortfolioWallView;
