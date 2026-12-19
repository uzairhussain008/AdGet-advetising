import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, LayoutGrid, Play, Search, X } from 'lucide-react';
import {
  getProjectPreviewImages,
  type PortfolioCategory,
  type PortfolioImage,
} from '@/data/portfolio';
import { getIntlLocale, useI18n } from '@/i18n/useI18n';
import { sanitizeHref } from '@/lib/sanitizeHref';
import { Button } from '@/components/ui/Button';
import type { DisplayPortfolioItem } from './PortfolioViewerModal';

const loadMosaicView = () => import('./PortfolioMosaicView');
const PortfolioMosaicView = lazy(loadMosaicView);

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

export interface PortfolioViewerModalState {
  item: DisplayPortfolioItem;
  initialSlideIndex: number;
  overrideTitle?: string;
}

interface PortfolioCategoryViewProps {
  categoryData: PortfolioCategorySummary;
  categoryLabel: string;
  categoryDescriptor: string;
  countsLine: string;
  categoryIcon: React.ReactNode;
  categoryGradient: string;
  isSectionInView: boolean;
  isViewerOpen: boolean;
  getItemTitle: (item: DisplayPortfolioItem) => string;
  formatDesignsOnly: (count: number) => string;
  onBackToAll: () => void;
  onOpenModal: (state: PortfolioViewerModalState, trigger: HTMLButtonElement) => void;
  onMosaicExpandedChange?: (expanded: boolean) => void;
}

interface GalleryTile {
  key: string;
  thumb: string;
  w?: number;
  h?: number;
  alt: string;
  slideIndex: number;
  imageNumber: number;
}

const MAX_ITEMS_PER_ROW = 14;
const ROW_DURATIONS_SEC = [45, 60, 75] as const;

const hashSeed = (input: string): number => {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
};

const seededShuffle = <T,>(items: readonly T[], seedKey: string): T[] => {
  const result = [...items];
  let state = hashSeed(seedKey) || 1;
  const nextRand = () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRand() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

const partitionIntoRows = <T,>(items: readonly T[], targetRows: number): T[][] => {
  if (items.length === 0) return [];
  const rowCount = Math.max(1, Math.min(targetRows, Math.floor(items.length / 3) || 1));
  const capped = items.slice(0, rowCount * MAX_ITEMS_PER_ROW);
  const rows: T[][] = Array.from({ length: rowCount }, () => []);

  capped.forEach((item, index) => {
    rows[index % rowCount].push(item);
  });

  return rows.filter((row) => row.length > 0);
};

const PortfolioCategoryView: React.FC<PortfolioCategoryViewProps> = ({
  categoryData,
  categoryLabel,
  categoryDescriptor,
  countsLine,
  categoryIcon,
  categoryGradient,
  isSectionInView,
  isViewerOpen,
  getItemTitle,
  formatDesignsOnly,
  onBackToAll,
  onOpenModal,
  onMosaicExpandedChange,
}) => {
  const { t, lang } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<DisplayPortfolioItem | null>(null);
  const [showGalleryMosaic, setShowGalleryMosaic] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isGridInView, setIsGridInView] = useState(true);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);
  const [isTouchPaused, setIsTouchPaused] = useState(false);
  const [isDocHidden, setIsDocHidden] = useState(false);

  const scrollGridRef = useRef<HTMLDivElement | null>(null);
  const lastProjectTriggerRef = useRef<HTMLButtonElement | null>(null);
  const viewMosaicBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setIsHydrated(true);
    if (typeof window === 'undefined') return;

    const desktopMq = window.matchMedia('(min-width: 768px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncMedia = () => {
      setIsDesktop(desktopMq.matches);
      setPrefersReducedMotion(motionMq.matches);
    };

    syncMedia();
    desktopMq.addEventListener('change', syncMedia);
    motionMq.addEventListener('change', syncMedia);

    const onVisibility = () => {
      setIsDocHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      desktopMq.removeEventListener('change', syncMedia);
      motionMq.removeEventListener('change', syncMedia);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    const el = scrollGridRef.current;
    if (!el || typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setIsGridInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [categoryData.slug, isHydrated]);

  const sortedProjects = useMemo(() => {
    const locale = getIntlLocale(lang);
    return [...categoryData.projects].sort((a, b) =>
      getItemTitle(a).localeCompare(getItemTitle(b), locale, {
        numeric: true,
        sensitivity: 'base',
      })
    );
  }, [categoryData.projects, getItemTitle, lang]);

  const showSearch = categoryData.layout === 'projects' && sortedProjects.length > 8;
  const trimmedSearch = searchQuery.trim();
  const isSearching = showSearch && trimmedSearch.length > 0;

  const visibleProjects = useMemo(() => {
    if (!isSearching) return sortedProjects;
    const lowered = trimmedSearch.toLowerCase();
    return sortedProjects.filter((proj) => {
      const titleMatch = getItemTitle(proj).toLowerCase().includes(lowered);
      const clientMatch = proj.client?.toLowerCase().includes(lowered) ?? false;
      return titleMatch || clientMatch;
    });
  }, [getItemTitle, isSearching, sortedProjects, trimmedSearch]);

  const shuffledProjects = useMemo(
    () => seededShuffle(visibleProjects, `${categoryData.slug}:projects`),
    [categoryData.slug, visibleProjects]
  );

  const galleryPayload = useMemo(() => {
    if (categoryData.layout !== 'gallery') {
      return null;
    }

    const projects = categoryData.projects;
    const isSampleGallery = projects.every((proj) => proj.isSample);

    if (isSampleGallery) {
      return {
        isSampleGallery: true as const,
        virtualItem: projects[0],
        tiles: [] as GalleryTile[],
      };
    }

    const allImages: PortfolioImage[] = [];
    const seenSrc = new Set<string>();
    let firstVideo: string | undefined;
    let firstLink: string | undefined;
    let firstDescription: string | undefined;
    let firstClient: string | undefined;
    let firstYear: string | undefined;
    const tagSet = new Set<string>();

    for (const proj of projects) {
      if (!firstVideo && proj.video) firstVideo = proj.video;
      if (!firstLink && proj.link) firstLink = proj.link;
      if (!firstDescription && proj.description) firstDescription = proj.description;
      if (!firstClient && proj.client) firstClient = proj.client;
      if (!firstYear && proj.year) firstYear = proj.year;
      proj.tags?.forEach((tag) => tagSet.add(tag));

      for (const img of getProjectPreviewImages(proj)) {
        const safeSrc = sanitizeHref(img.src);
        if (safeSrc && !seenSrc.has(safeSrc)) {
          seenSrc.add(safeSrc);
          allImages.push(img);
        }
      }
    }

    const videoOffset = firstVideo && sanitizeHref(firstVideo) ? 1 : 0;

    const virtualItem: DisplayPortfolioItem = {
      id: `gallery--${categoryData.slug}`,
      title: categoryLabel,
      category: categoryData.category,
      cover: allImages[0]?.thumb ?? allImages[0]?.src ?? '',
      gallery: allImages.map((img) => img.src),
      images: allImages,
      video: firstVideo,
      link: firstLink,
      description: firstDescription ?? categoryDescriptor,
      client: firstClient,
      year: firstYear,
      tags: tagSet.size > 0 ? Array.from(tagSet) : undefined,
    };

    const tiles: GalleryTile[] = allImages
      .map((img, idx) => {
        const safeThumb = sanitizeHref(img.thumb || img.src);
        if (!safeThumb) return null;
        return {
          key: `${categoryData.slug}-img-${idx}`,
          thumb: safeThumb,
          w: img.w,
          h: img.h,
          alt: t('portfolio.modal.imageLabel', {
            title: categoryLabel,
            index: String(idx + 1),
          }),
          slideIndex: idx + videoOffset,
          imageNumber: idx + 1,
        };
      })
      .filter((tile): tile is GalleryTile => tile !== null);

    return {
      isSampleGallery: false as const,
      virtualItem,
      tiles: seededShuffle(tiles, `${categoryData.slug}:gallery`),
    };
  }, [categoryData, categoryDescriptor, categoryLabel, t]);

  const targetRowCount = isDesktop ? 3 : 2;
  const isSampleProjects =
    categoryData.layout === 'projects' && visibleProjects.every((proj) => proj.isSample);

  const projectRows = useMemo(
    () => partitionIntoRows(shuffledProjects, targetRowCount),
    [shuffledProjects, targetRowCount]
  );

  const galleryRows = useMemo(
    () =>
      galleryPayload && !galleryPayload.isSampleGallery
        ? partitionIntoRows(galleryPayload.tiles, targetRowCount)
        : [],
    [galleryPayload, targetRowCount]
  );

  const shouldUseMovingGrid =
    isHydrated &&
    !prefersReducedMotion &&
    !isSearching &&
    (categoryData.layout === 'projects'
      ? !isSampleProjects && shuffledProjects.length >= 3
      : Boolean(galleryPayload && !galleryPayload.isSampleGallery && galleryPayload.tiles.length >= 3));

  const isRowsPaused =
    !isSectionInView ||
    !isGridInView ||
    isViewerOpen ||
    isHoverPaused ||
    isFocusPaused ||
    isTouchPaused ||
    isDocHidden;

  const gridPauseHandlers = {
    onMouseEnter: () => setIsHoverPaused(true),
    onMouseLeave: () => setIsHoverPaused(false),
    onFocus: () => setIsFocusPaused(true),
    onBlur: (e: React.FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
        setIsFocusPaused(false);
      }
    },
    onTouchStart: () => setIsTouchPaused(true),
    onTouchEnd: () => setIsTouchPaused(false),
    onTouchCancel: () => setIsTouchPaused(false),
  };

  const renderProjectCard = (project: DisplayPortfolioItem, isClone: boolean, keySuffix: string) => {
    const itemTitle = getItemTitle(project);
    const projectImages = getProjectPreviewImages(project);
    const firstFour = projectImages.slice(0, 4);
    const designCount = projectImages.length || 1;
    const hasVideo = Boolean(project.video && sanitizeHref(project.video));

    return (
      <button
        key={`${project.id}-${keySuffix}`}
        type="button"
        tabIndex={isClone ? -1 : undefined}
        onMouseEnter={() => void loadMosaicView()}
        onFocus={() => void loadMosaicView()}
        onClick={(e) => {
          lastProjectTriggerRef.current = e.currentTarget;
          setSelectedProject(project);
        }}
        className="portfolio-scroll-card group flex flex-col text-start rounded-[14px] bg-[var(--surface-1)]/85 border border-[var(--edge)] hover:border-brand-cyan/60 transition-colors duration-200 shadow-[0_12px_26px_-10px_rgba(2,9,17,0.85)] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan motion-reduce:transition-none"
      >
        <div className="relative flex-1 w-full overflow-hidden bg-brand-abyss/80">
          {project.isSample || firstFour.length === 0 ? (
            <div
              className={`w-full h-full bg-gradient-to-br ${
                project.sampleGradient ?? categoryGradient
              } grid-pattern flex items-center justify-center`}
            >
              <div className="w-12 h-12 rounded-xl bg-brand-abyss/70 border border-brand-cyan/30 flex items-center justify-center">
                {categoryIcon}
              </div>
            </div>
          ) : firstFour.length === 1 ? (
            <img
              src={sanitizeHref(firstFour[0].thumb || firstFour[0].src) ?? ''}
              alt={isClone ? '' : itemTitle}
              width={200}
              height={186}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:!transform-none"
            />
          ) : (
            <div className="grid grid-cols-2 grid-rows-2 gap-1 w-full h-full p-1 bg-brand-navy/60">
              {firstFour.map((img, idx) => (
                <img
                  key={`${project.id}-m-${idx}`}
                  src={sanitizeHref(img.thumb || img.src) ?? ''}
                  alt=""
                  width={96}
                  height={92}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover rounded-[6px] ${
                    firstFour.length === 2 ? 'row-span-2' : firstFour.length === 3 && idx === 0 ? 'row-span-2' : ''
                  }`}
                />
              ))}
            </div>
          )}

          {hasVideo && (
            <span
              aria-label={isClone ? undefined : t('portfolio.containsVideo')}
              aria-hidden={isClone ? 'true' : undefined}
              className="absolute top-2 end-2 w-7 h-7 rounded-full bg-brand-abyss/85 border border-brand-cyan/40 text-brand-cyan flex items-center justify-center backdrop-blur-sm"
            >
              <Play size={12} className="fill-brand-cyan ms-0.5" aria-hidden="true" />
            </span>
          )}
        </div>

        <div className="px-2.5 py-2 bg-[var(--surface-1)]/95 border-t border-[var(--edge)]">
          <h4 className="text-xs sm:text-[13px] font-semibold text-white group-hover:text-brand-cyan transition-colors leading-snug line-clamp-1">
            {itemTitle}
          </h4>
          <p className="text-[11px] text-[var(--text-muted)] tabular-nums mt-0.5">
            {formatDesignsOnly(designCount)}
          </p>
        </div>
      </button>
    );
  };

  const renderGalleryCard = (
    tile: GalleryTile,
    virtualItem: DisplayPortfolioItem,
    isClone: boolean,
    keySuffix: string
  ) => {
    const hasDimensions =
      typeof tile.w === 'number' &&
      tile.w > 0 &&
      typeof tile.h === 'number' &&
      tile.h > 0;

    return (
      <button
        key={`${tile.key}-${keySuffix}`}
        type="button"
        tabIndex={isClone ? -1 : undefined}
        aria-label={
          isClone
            ? undefined
            : t('portfolio.openGalleryImage', {
                category: categoryLabel,
                index: String(tile.imageNumber),
              })
        }
        onClick={(e) =>
          onOpenModal(
            {
              item: virtualItem,
              initialSlideIndex: tile.slideIndex,
              overrideTitle: categoryLabel,
            },
            e.currentTarget
          )
        }
        style={
          hasDimensions
            ? ({ aspectRatio: `${tile.w} / ${tile.h}` } as React.CSSProperties)
            : undefined
        }
        className="portfolio-scroll-gallery-card group relative flex items-center justify-center rounded-[14px] bg-[var(--surface-1)]/85 border border-[var(--edge)] hover:border-brand-cyan/60 backdrop-blur-md transition-colors duration-200 shadow-[0_12px_26px_-10px_rgba(2,9,17,0.85)] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan motion-reduce:transition-none"
      >
        <img
          src={tile.thumb}
          alt={isClone ? '' : tile.alt}
          width={tile.w}
          height={tile.h}
          loading="lazy"
          decoding="async"
          className={`${
            hasDimensions ? 'w-full h-full object-cover' : 'h-full w-auto max-w-none block'
          } transition-transform duration-200 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:!transform-none`}
        />
      </button>
    );
  };

  // Entering a project folder shows its dense FLIP mosaic
  if (categoryData.layout === 'projects' && selectedProject) {
    const projImages = getProjectPreviewImages(selectedProject);
    const projCounts = selectedProject.isSample
      ? t('portfolio.mosaic.samplePendingCount')
      : formatDesignsOnly(projImages.length + (selectedProject.video ? 1 : 0) || 1);

    return (
      <Suspense fallback={null}>
        <PortfolioMosaicView
          item={selectedProject}
          title={getItemTitle(selectedProject)}
          categoryLabel={categoryLabel}
          categoryIcon={categoryIcon}
          countsText={projCounts}
          backLabel={t('portfolio.mosaic.back')}
          onBack={() => {
            setSelectedProject(null);
            onMosaicExpandedChange?.(false);
            requestAnimationFrame(() => {
              lastProjectTriggerRef.current?.focus({ preventScroll: true });
            });
          }}
          onExpandedChange={onMosaicExpandedChange}
        />
      </Suspense>
    );
  }

  // Gallery categories with no real images show the 12-tile dummy mosaic immediately;
  // real gallery categories keep moving rows with a "View mosaic" switch.
  if (
    categoryData.layout === 'gallery' &&
    galleryPayload &&
    (galleryPayload.isSampleGallery || showGalleryMosaic)
  ) {
    const isSample = galleryPayload.isSampleGallery;
    const galleryCounts = isSample
      ? t('portfolio.mosaic.samplePendingCount')
      : formatDesignsOnly(galleryPayload.tiles.length);

    return (
      <Suspense fallback={null}>
        <PortfolioMosaicView
          item={galleryPayload.virtualItem}
          title={categoryLabel}
          categoryLabel={categoryLabel}
          categoryIcon={categoryIcon}
          countsText={galleryCounts}
          backLabel={isSample ? t('portfolio.backToAll') : t('portfolio.mosaic.back')}
          onBack={() => {
            onMosaicExpandedChange?.(false);
            if (isSample) {
              onBackToAll();
            } else {
              setShowGalleryMosaic(false);
              requestAnimationFrame(() => {
                viewMosaicBtnRef.current?.focus({ preventScroll: true });
              });
            }
          }}
          onExpandedChange={onMosaicExpandedChange}
        />
      </Suspense>
    );
  }

  return (
    <div className="max-w-[1180px] mx-auto">
      {/* Category Header */}
      <div className="mb-7 pb-5 border-b border-brand-cyan/15">
        <button
          type="button"
          onClick={onBackToAll}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-cyan hover:text-white transition-colors mb-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan motion-reduce:transition-none"
        >
          <ArrowLeft size={16} className="rtl:rotate-180" aria-hidden="true" />
          <span>{t('portfolio.backToAll')}</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
              {categoryLabel}
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-muted)] mt-1">
              {categoryDescriptor}
            </p>
            <p className="text-xs sm:text-sm font-medium text-brand-cyan/90 tabular-nums mt-1.5">
              {countsLine}
            </p>
          </div>

          {categoryData.layout === 'gallery' && galleryPayload && !galleryPayload.isSampleGallery && (
            <Button
              ref={viewMosaicBtnRef}
              variant="glow"
              glow="cyan"
              size="sm"
              onMouseEnter={() => void loadMosaicView()}
              onFocus={() => void loadMosaicView()}
              onClick={() => setShowGalleryMosaic(true)}
              className="shrink-0 self-start md:self-auto"
            >
              <LayoutGrid size={15} className="text-brand-cyan shrink-0" aria-hidden="true" />
              <span>{t('portfolio.mosaic.viewMosaic')}</span>
            </Button>
          )}

          {showSearch && (
            <div className="relative w-full md:w-72 shrink-0">
              <Search
                size={16}
                className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-brand-mist"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('portfolio.searchPlaceholder')}
                aria-label={t('portfolio.searchAria', { category: categoryLabel })}
                className="glass-input w-full h-10 text-sm ps-9 pe-9"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={t('portfolio.searchClear')}
                  className="absolute end-2.5 top-1/2 -translate-y-1/2 text-brand-mist hover:text-white p-1"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Layout A: Projects (Moving Scroll-Grid or Static Wrapped Fallback) */}
      {categoryData.layout === 'projects' && (
        <>
          {visibleProjects.length === 0 ? (
            <div className="rounded-[16px] border border-brand-cyan/15 bg-brand-navy/60 p-8 text-center space-y-3">
              <p className="text-sm text-[var(--text-muted)]">
                {t('portfolio.noSearchResults', { query: trimmedSearch })}
              </p>
              <Button
                variant="glow"
                glow="cyan"
                size="sm"
                onClick={() => setSearchQuery('')}
              >
                {t('portfolio.searchClear')}
              </Button>
            </div>
          ) : shouldUseMovingGrid ? (
            <div
              ref={scrollGridRef}
              aria-label={t('portfolio.scrollGridAria', { category: categoryLabel })}
              {...gridPauseHandlers}
              className={`portfolio-scroll-rows ${isRowsPaused ? 'is-paused' : ''}`}
            >
              {projectRows.map((rowItems, rowIndex) => {
                const direction = rowIndex % 2 === 0 ? 'left' : 'right';
                const duration = ROW_DURATIONS_SEC[rowIndex] ?? 60;
                return (
                  <div key={`${categoryData.slug}-row-${rowIndex}`} className="portfolio-scroll-row">
                    <div
                      className={`portfolio-scroll-track portfolio-scroll-track--${direction}`}
                      style={{ '--row-duration': `${duration}s` } as React.CSSProperties}
                    >
                      <div className="portfolio-scroll-group">
                        {rowItems.map((project) => renderProjectCard(project, false, `r${rowIndex}-a`))}
                      </div>
                      <div className="portfolio-scroll-group" aria-hidden="true">
                        {rowItems.map((project) => renderProjectCard(project, true, `r${rowIndex}-b`))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div
              aria-label={t('portfolio.scrollGridAria', { category: categoryLabel })}
              className="flex flex-wrap justify-center gap-3.5 sm:gap-4"
            >
              {shuffledProjects
                .slice(0, targetRowCount * MAX_ITEMS_PER_ROW)
                .map((project) => renderProjectCard(project, false, 'static'))}
            </div>
          )}
        </>
      )}

      {/* Layout B: Flat Gallery (Moving Scroll-Grid or Static Wrapped Fallback) */}
      {categoryData.layout === 'gallery' && galleryPayload && (
        <>
          {galleryPayload.isSampleGallery ? (
            <div
              aria-label={t('portfolio.scrollGridAria', { category: categoryLabel })}
              className="flex flex-wrap justify-center gap-4"
            >
              {categoryData.projects.map((sampleProj) => {
                const itemTitle = getItemTitle(sampleProj);
                return (
                  <button
                    key={sampleProj.id}
                    type="button"
                    onClick={(e) =>
                      onOpenModal({ item: sampleProj, initialSlideIndex: 0 }, e.currentTarget)
                    }
                    className="portfolio-scroll-card group flex flex-col text-start rounded-[14px] bg-[var(--surface-1)]/85 border border-[var(--edge)] hover:border-brand-cyan/60 transition-colors duration-200 shadow-[0_12px_26px_-10px_rgba(2,9,17,0.85)] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan motion-reduce:transition-none"
                  >
                    <div
                      className={`flex-1 w-full bg-gradient-to-br ${
                        sampleProj.sampleGradient ?? categoryGradient
                      } grid-pattern flex items-center justify-center`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-brand-abyss/70 border border-brand-cyan/30 flex items-center justify-center">
                        {categoryIcon}
                      </div>
                    </div>
                    <div className="px-2.5 py-2 bg-[var(--surface-1)]/95 border-t border-[var(--edge)]">
                      <h4 className="text-xs sm:text-[13px] font-semibold text-white group-hover:text-brand-cyan transition-colors leading-snug line-clamp-1">
                        {itemTitle}
                      </h4>
                      <p className="text-[11px] text-[var(--text-muted)] tabular-nums mt-0.5">
                        {formatDesignsOnly(1)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : shouldUseMovingGrid ? (
            <div
              ref={scrollGridRef}
              aria-label={t('portfolio.scrollGridAria', { category: categoryLabel })}
              {...gridPauseHandlers}
              className={`portfolio-scroll-rows ${isRowsPaused ? 'is-paused' : ''}`}
            >
              {galleryRows.map((rowTiles, rowIndex) => {
                const direction = rowIndex % 2 === 0 ? 'left' : 'right';
                const duration = ROW_DURATIONS_SEC[rowIndex] ?? 60;
                return (
                  <div key={`${categoryData.slug}-grow-${rowIndex}`} className="portfolio-scroll-row">
                    <div
                      className={`portfolio-scroll-track portfolio-scroll-track--${direction}`}
                      style={{ '--row-duration': `${duration}s` } as React.CSSProperties}
                    >
                      <div className="portfolio-scroll-group">
                        {rowTiles.map((tile) =>
                          renderGalleryCard(tile, galleryPayload.virtualItem, false, `r${rowIndex}-a`)
                        )}
                      </div>
                      <div className="portfolio-scroll-group" aria-hidden="true">
                        {rowTiles.map((tile) =>
                          renderGalleryCard(tile, galleryPayload.virtualItem, true, `r${rowIndex}-b`)
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div
              aria-label={t('portfolio.scrollGridAria', { category: categoryLabel })}
              className="flex flex-wrap justify-center gap-3.5 sm:gap-4"
            >
              {galleryPayload.tiles
                .slice(0, targetRowCount * MAX_ITEMS_PER_ROW)
                .map((tile) => renderGalleryCard(tile, galleryPayload.virtualItem, false, 'static'))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default PortfolioCategoryView;
