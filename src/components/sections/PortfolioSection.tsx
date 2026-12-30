import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Film,
  Globe,
  PenTool,
  Printer,
  Shapes,
  Share2,
  Shirt,
} from 'lucide-react';
import {
  buildPortfolioItemsFromData,
  getCachedFullPortfolioData,
  getFeaturedPortfolioItems,
  getProjectPreviewImages,
  loadFullPortfolioData,
  portfolioCategories,
  portfolioCategoryMetaByLabel,
  portfolioSummaryByLabel,
  type DisplayPortfolioItem,
  type GeneratedPortfolioData,
  type OriginRect,
  type PortfolioCategory,
} from '@/data/portfolio';
import { SHOW_PORTFOLIO_SAMPLES, socials } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';
import { sanitizeHref } from '@/lib/sanitizeHref';
import { Button } from '@/components/ui/Button';
import type { LightboxEntry } from './PortfolioLightbox';
import type { PortfolioCategorySummary } from './PortfolioWallView';

const loadLightbox = () => import('./PortfolioLightbox');
const PortfolioLightbox = lazy(loadLightbox);
const loadWallView = () => import('./PortfolioWallView');
const PortfolioWallView = lazy(loadWallView);
const PortfolioFeaturedRail = lazy(() => import('./PortfolioFeaturedRail'));

const categoryIcons: Record<PortfolioCategory, React.ReactNode> = {
  'Social media': <Share2 size={24} className="text-brand-cyan" aria-hidden="true" />,
  'Reels & video': <Film size={24} className="text-brand-cyan" aria-hidden="true" />,
  'Logo & Branding': <Shapes size={24} className="text-brand-cyan" aria-hidden="true" />,
  'Print Media Designs': <Printer size={24} className="text-brand-cyan" aria-hidden="true" />,
  'Custom T-Shirt Designs': <Shirt size={24} className="text-brand-cyan" aria-hidden="true" />,
  'Digital illustrations': <PenTool size={24} className="text-brand-cyan" aria-hidden="true" />,
  Websites: <Globe size={24} className="text-brand-cyan" aria-hidden="true" />,
};

const categoryTabKeyMap: Record<'All' | PortfolioCategory, string> = {
  All: 'portfolio.tabs.all',
  'Social media': 'portfolio.categories.social-media',
  'Reels & video': 'portfolio.categories.reels-video',
  'Logo & Branding': 'portfolio.categories.logo-branding',
  'Print Media Designs': 'portfolio.categories.print-media',
  'Custom T-Shirt Designs': 'portfolio.categories.tshirt-design',
  'Digital illustrations': 'portfolio.categories.illustrations',
  Websites: 'portfolio.categories.websites',
};

const categoryGradients: Record<PortfolioCategory, string> = {
  'Social media': 'from-[#061F35] via-[#0B3760] to-[#075AA1]',
  'Reels & video': 'from-[#041729] via-[#093257] to-[#1EA4E0]/45',
  'Logo & Branding': 'from-[#072642] via-[#075AA1]/70 to-[#3FD6FF]/30',
  'Print Media Designs': 'from-[#051C32] via-[#0B385E] to-[#1EA4E0]/35',
  'Custom T-Shirt Designs': 'from-[#061F35] via-[#093B63] to-[#3FD6FF]/25',
  'Digital illustrations': 'from-[#031628] via-[#075AA1]/65 to-[#1EA4E0]/35',
  Websites: 'from-[#020911] via-[#061F35] to-[#1EA4E0]/40',
};

const samplePortfolioItems: DisplayPortfolioItem[] = portfolioCategories.map((category) => ({
  id: `placeholder-${portfolioCategoryMetaByLabel[category].slug}`,
  title: category,
  category,
  cover: '',
  description: 'Project details will appear here.',
  isSample: true,
  sampleGradient: categoryGradients[category],
}));

const FOLDER_PREVIEW_SLOTS = [
  'portfolio-folder-preview--left',
  'portfolio-folder-preview--center',
  'portfolio-folder-preview--right',
] as const;

interface ActiveLightboxState {
  items: LightboxEntry[];
  activeIndex: number;
  originRect: OriginRect | null;
  getOriginRect?: (index: number) => OriginRect | null;
}

const PortfolioSection: React.FC = () => {
  const { t } = useI18n();

  const featuredItems = useMemo(() => getFeaturedPortfolioItems(5), []);

  const [fullData, setFullData] = useState<GeneratedPortfolioData | null>(() =>
    getCachedFullPortfolioData()
  );
  const [isFullLoading, setIsFullLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'All' | PortfolioCategory>('All');
  const [lightbox, setLightbox] = useState<ActiveLightboxState | null>(null);
  const [railShouldMount, setRailShouldMount] = useState(false);
  const [isSectionInView, setIsSectionInView] = useState(true);

  const sectionRef = useRef<HTMLElement | null>(null);
  const railSentinelRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const fullLoadTriggeredRef = useRef(Boolean(getCachedFullPortfolioData()));

  const ensureFullDataLoaded = useCallback(() => {
    const cached = getCachedFullPortfolioData();
    if (cached) {
      setFullData(cached);
      setIsFullLoading(false);
      return;
    }
    if (fullLoadTriggeredRef.current || typeof window === 'undefined') return;
    fullLoadTriggeredRef.current = true;
    setIsFullLoading(true);
    loadFullPortfolioData()
      .then((data) => {
        setFullData(data);
      })
      .catch(() => {
        fullLoadTriggeredRef.current = false;
      })
      .finally(() => {
        setIsFullLoading(false);
      });
  }, []);

  // Track visibility (for pausing drifting wall animations offscreen)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setIsSectionInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Fetch /portfolio-data/portfolio.json only when #portfolio is within 600px of viewport
  useEffect(() => {
    if (fullData || typeof window === 'undefined') return;
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      ensureFullDataLoaded();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          ensureFullDataLoaded();
          observer.disconnect();
        }
      },
      { rootMargin: '600px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ensureFullDataLoaded, fullData]);

  // Mount Featured rail when approaching viewport
  useEffect(() => {
    if (featuredItems.length === 0 || railShouldMount || typeof window === 'undefined') {
      return;
    }

    const el = railSentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRailShouldMount(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRailShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [featuredItems.length, railShouldMount]);

  const fullItems = useMemo<DisplayPortfolioItem[]>(
    () => (fullData ? buildPortfolioItemsFromData(fullData) : []),
    [fullData]
  );

  const getCategoryLabel = useCallback(
    (cat: PortfolioCategory) => t(portfolioCategoryMetaByLabel[cat].labelKey),
    [t]
  );

  const getItemTitle = useCallback(
    (item: DisplayPortfolioItem) =>
      item.isSample ? getCategoryLabel(item.category) : item.title,
    [getCategoryLabel]
  );

  const getTabLabel = useCallback(
    (cat: 'All' | PortfolioCategory) => t(categoryTabKeyMap[cat]),
    [t]
  );

  const getCategoryDescriptor = useCallback(
    (cat: PortfolioCategory) => t(portfolioCategoryMetaByLabel[cat].descriptorKey),
    [t]
  );

  const formatCountsLine = useCallback(
    (layout: 'projects' | 'gallery', projectCount: number, imageCount: number) => {
      const designLabel =
        imageCount === 1
          ? t('portfolio.counts.designSingle')
          : t('portfolio.counts.designPlural');

      if (layout === 'gallery') {
        return t('portfolio.counts.designsFormat', {
          count: String(imageCount),
          designLabel,
        });
      }

      const brandLabel =
        projectCount === 1
          ? t('portfolio.counts.brandSingle')
          : t('portfolio.counts.brandPlural');

      return t('portfolio.counts.projectsFormat', {
        brands: String(projectCount),
        brandLabel,
        designs: String(imageCount),
        designLabel,
      });
    },
    [t]
  );

  const formatDesignsOnly = useCallback(
    (count: number) =>
      t('portfolio.counts.designsFormat', {
        count: String(count),
        designLabel:
          count === 1
            ? t('portfolio.counts.designSingle')
            : t('portfolio.counts.designPlural'),
      }),
    [t]
  );

  const categorySummaries = useMemo<PortfolioCategorySummary[]>(() => {
    return portfolioCategories
      .map((category): PortfolioCategorySummary | null => {
        const meta = portfolioCategoryMetaByLabel[category];
        const summary = portfolioSummaryByLabel.get(category);

        if (summary) {
          const projects = fullItems.filter((item) => item.category === category);
          const previews = (summary.previews ?? [])
            .map((p) => p?.mid || p?.thumb)
            .filter((src): src is string => Boolean(src))
            .slice(0, 3);

          return {
            category,
            slug: summary.slug,
            layout: summary.layout,
            projectCount: summary.projectCount,
            imageCount: summary.imageCount,
            previews,
            projects,
            isPlaceholder: false,
          };
        }

        if (!SHOW_PORTFOLIO_SAMPLES) {
          return null;
        }

        const sample = samplePortfolioItems.find((item) => item.category === category);
        if (!sample) return null;

        return {
          category,
          slug: meta.slug,
          layout: meta.defaultLayout,
          projectCount: 1,
          imageCount: 1,
          previews: [],
          projects: [sample],
          isPlaceholder: true,
        };
      })
      .filter((entry): entry is PortfolioCategorySummary => entry !== null);
  }, [fullItems]);

  const filterTabs: Array<'All' | PortfolioCategory> = useMemo(
    () => ['All', ...categorySummaries.map((entry) => entry.category)],
    [categorySummaries]
  );

  const activeCategoryData = useMemo(
    () =>
      activeCategory === 'All'
        ? null
        : categorySummaries.find((entry) => entry.category === activeCategory) ?? null,
    [activeCategory, categorySummaries]
  );

  const scrollSectionIntoView = useCallback((onlyIfAbove = false) => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined') return;
    const rect = el.getBoundingClientRect();
    if (!onlyIfAbove || rect.top < 0 || rect.top > 120) {
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, []);

  const selectCategory = useCallback(
    (next: 'All' | PortfolioCategory) => {
      setLightbox(null);
      if (next !== 'All') {
        ensureFullDataLoaded();
        void loadWallView();
      }
      setActiveCategory(next);
      scrollSectionIntoView(true);
    },
    [ensureFullDataLoaded, scrollSectionIntoView]
  );

  const openLightbox = useCallback(
    (
      items: LightboxEntry[],
      index: number,
      originRect: OriginRect | null,
      getOriginRect?: (idx: number) => OriginRect | null
    ) => {
      lastTriggerRef.current = document.activeElement as HTMLElement | null;
      void loadLightbox();
      setLightbox({ items, activeIndex: index, originRect, getOriginRect });
    },
    []
  );

  const openFeaturedItem = useCallback(
    (summaryItem: DisplayPortfolioItem, trigger: HTMLButtonElement) => {
      ensureFullDataLoaded();
      const resolvedItem =
        fullItems.find((candidate) => candidate.id === summaryItem.id) ?? summaryItem;
      const imgs = getProjectPreviewImages(resolvedItem);
      const itemTitle = getItemTitle(resolvedItem);
      const catLabel = getCategoryLabel(resolvedItem.category);
      const entries: LightboxEntry[] =
        imgs.length > 0
          ? imgs.map((img, idx) => ({
              id: `${resolvedItem.id}-f-${idx}`,
              src: img.src,
              mid: img.mid,
              thumb: img.thumb || img.src,
              w: img.w,
              h: img.h,
              ratio: img.w && img.h ? Math.min(1.8, Math.max(0.6, img.h / img.w)) : 1.25,
              title: itemTitle,
              alt: img.alt || `${itemTitle} design ${idx + 1}`,
              categoryLabel: catLabel,
              behanceUrl: resolvedItem.link,
            }))
          : [
              {
                id: `${resolvedItem.id}-f-0`,
                src: '',
                thumb: '',
                ratio: 1.25,
                title: itemTitle,
                categoryLabel: catLabel,
                gradient: categoryGradients[resolvedItem.category],
                isPlaceholder: true,
                icon: categoryIcons[resolvedItem.category],
              },
            ];
      const rect = trigger.getBoundingClientRect();
      openLightbox(
        entries,
        0,
        rect.width > 0 && rect.height > 0
          ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
          : null
      );
    },
    [ensureFullDataLoaded, fullItems, getCategoryLabel, getItemTitle, openLightbox]
  );

  const closeLightbox = useCallback(() => {
    setLightbox(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus?.({ preventScroll: true });
    });
  }, []);

  if (categorySummaries.length === 0) {
    return null;
  }

  const behanceUrl = sanitizeHref(socials.behance);
  const isLightboxOpen = lightbox !== null;
  const isWallDataLoading =
    activeCategoryData !== null && !activeCategoryData.isPlaceholder && !fullData && isFullLoading;

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className={`${
        activeCategory === 'All' ? 'section-padding' : 'py-10'
      } bg-brand-abyss`}
    >
      <div className="container mx-auto px-4">
        <div className={activeCategory === 'All' ? 'text-center mb-10' : 'text-center mb-4'}>
          {activeCategory === 'All' && (
            <>
              <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
                {t('portfolio.eyebrow')}
              </p>
              <h2 className="font-bold mb-3 text-white">
                {t('portfolio.titleStart')}{' '}
                <span className="text-gradient">{t('portfolio.titleAccent')}</span>
              </h2>
              <p className="text-[var(--text-muted)] max-w-2xl mx-auto text-base">
                {t('portfolio.subtitle')}
              </p>
            </>
          )}

          {filterTabs.length > 1 && (
            <div className={activeCategory === 'All' ? 'mt-7 space-y-2.5' : 'space-y-1.5'}>
              <div
                className="flex flex-nowrap overflow-x-auto justify-start sm:flex-wrap sm:justify-center gap-2 pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                role="group"
                aria-label={t('portfolio.filterAria')}
              >
                {filterTabs.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <Button
                      key={category}
                      variant="shiny"
                      tone={isActive ? 'green' : 'cyan'}
                      size="sm"
                      onMouseEnter={() => {
                        if (category !== 'All') {
                          void loadWallView();
                          ensureFullDataLoaded();
                        }
                      }}
                      onFocus={() => {
                        if (category !== 'All') {
                          void loadWallView();
                          ensureFullDataLoaded();
                        }
                      }}
                      onClick={() => selectCategory(category)}
                      aria-pressed={isActive}
                      className={`shrink-0 ${
                        isActive ? 'text-[#A6F7CF]' : 'text-white'
                      }`}
                    >
                      {getTabLabel(category)}
                    </Button>
                  );
                })}
              </div>
              {activeCategory === 'All' && (
                <p className="text-xs text-[var(--text-muted)]">{t('portfolio.moreBeingAdded')}</p>
              )}
            </div>
          )}
        </div>

        {/* "All" View: 7 Glass Folder Cards + Compact Minimal Featured Ring */}
        {activeCategory === 'All' && (
          <>
            {featuredItems.length > 0 && (
              <div ref={railSentinelRef} className="content-vis-auto">
                {railShouldMount ? (
                  <Suspense fallback={<div className="mb-4 h-[316px]" aria-hidden="true" />}>
                    <PortfolioFeaturedRail
                      items={featuredItems}
                      isPaused={isLightboxOpen || !isSectionInView}
                      getItemTitle={getItemTitle}
                      onOpenItem={openFeaturedItem}
                    />
                  </Suspense>
                ) : (
                  <div className="mb-4 h-[316px]" aria-hidden="true" />
                )}
              </div>
            )}

            <div className="flex flex-wrap justify-center gap-4 sm:gap-5 max-w-[1160px] mx-auto">
              {categorySummaries.map((cat) => {
                const catLabel = getCategoryLabel(cat.category);
                const catDescriptor = getCategoryDescriptor(cat.category);
                const catCounts = formatCountsLine(
                  cat.layout,
                  cat.projectCount,
                  cat.imageCount
                );
                const previewThumbs = cat.previews
                  .map((src) => sanitizeHref(src))
                  .filter((src): src is string => Boolean(src))
                  .slice(0, 3);
                const gradient = categoryGradients[cat.category];

                const slotThumbs: Array<string | null> =
                  previewThumbs.length === 1
                    ? [null, previewThumbs[0], null]
                    : previewThumbs.length === 2
                      ? [previewThumbs[1], previewThumbs[0], null]
                      : [
                          previewThumbs[1] ?? null,
                          previewThumbs[0] ?? null,
                          previewThumbs[2] ?? null,
                        ];

                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onMouseEnter={() => {
                      void loadWallView();
                      ensureFullDataLoaded();
                    }}
                    onFocus={() => {
                      void loadWallView();
                      ensureFullDataLoaded();
                    }}
                    onClick={() => selectCategory(cat.category)}
                    aria-label={t('portfolio.folderOpenAria', {
                      category: catLabel,
                      counts: cat.isPlaceholder ? catDescriptor : catCounts,
                    })}
                    className="portfolio-folder-card group w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-brand-abyss rounded-[16px]"
                  >
                    <span className="portfolio-folder-tab self-start" aria-hidden="true">
                      <span className="portfolio-folder-tab-dot" />
                    </span>

                    <div className="portfolio-folder-body">
                      <div className="portfolio-folder-previews" aria-hidden="true">
                        {FOLDER_PREVIEW_SLOTS.map((slotClass, slotIdx) => {
                          const thumb = slotThumbs[slotIdx];
                          const isCenter = slotIdx === 1;
                          return (
                            <div
                              key={`${cat.slug}-fan-${slotIdx}`}
                              className={`portfolio-folder-preview ${slotClass}`}
                            >
                              {thumb ? (
                                <img
                                  src={thumb}
                                  alt=""
                                  width={80}
                                  height={100}
                                  loading="lazy"
                                  decoding="async"
                                  className="w-full h-full object-cover object-top"
                                />
                              ) : (
                                <div
                                  className={`w-full h-full bg-gradient-to-br ${gradient} grid-pattern flex items-center justify-center`}
                                >
                                  <span className={isCenter ? 'opacity-95' : 'opacity-40'}>
                                    {categoryIcons[cat.category]}
                                  </span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      <div className="portfolio-folder-pocket">
                        <h3 className="text-[16px] sm:text-[17px] font-semibold text-white group-hover:text-brand-cyan transition-colors leading-snug line-clamp-2">
                          {catLabel}
                        </h3>
                        <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5">
                          {cat.isPlaceholder ? (
                            <p className="text-xs text-[var(--text-muted)] line-clamp-2 leading-snug min-w-0">
                              {catDescriptor}
                            </p>
                          ) : (
                            <p className="text-[11px] sm:text-xs font-medium text-[var(--text-muted)] tabular-nums truncate min-w-0">
                              {catCounts}
                            </p>
                          )}
                          <span className="ms-auto inline-flex items-center gap-1.5 shrink-0">
                            {!cat.isPlaceholder && (
                              <span className="inline-flex items-center rounded-full border border-[rgba(63,214,255,0.28)] bg-[#0A2540] px-2 py-0.5 text-[11px] font-medium text-brand-cyan tabular-nums group-hover:border-brand-cyan group-hover:text-white transition-colors">
                                {t('portfolio.seeAllCount', { count: String(cat.imageCount) })}
                              </span>
                            )}
                            <ArrowRight
                              size={14}
                              className="portfolio-folder-arrow shrink-0 text-brand-cyan rtl:rotate-180"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="sr-only">
              <h3>{t('portfolio.indexHeading')}</h3>
              <ul>
                {fullItems.length > 0
                  ? fullItems.map((item) => (
                      <li key={`index-${item.id}`}>
                        {getItemTitle(item)} ({getCategoryLabel(item.category)})
                      </li>
                    ))
                  : categorySummaries.map((cat) => (
                      <li key={`index-cat-${cat.slug}`}>{getCategoryLabel(cat.category)}</li>
                    ))}
              </ul>
            </div>
          </>
        )}

        {/* Single flow: Folder -> Drifting Masonry Wall -> (Sets) Set's Wall -> FLIP Enlarge */}
        {activeCategory !== 'All' && activeCategoryData && (
          <Suspense fallback={null}>
            <PortfolioWallView
              key={activeCategoryData.slug}
              categoryData={activeCategoryData}
              categoryLabel={getCategoryLabel(activeCategoryData.category)}
              categoryDescriptor={getCategoryDescriptor(activeCategoryData.category)}
              countsLine={formatCountsLine(
                activeCategoryData.layout,
                activeCategoryData.projectCount,
                activeCategoryData.imageCount
              )}
              categoryIcon={categoryIcons[activeCategoryData.category]}
              categoryGradient={categoryGradients[activeCategoryData.category]}
              isLoading={isWallDataLoading || (!activeCategoryData.isPlaceholder && !fullData)}
              isSectionInView={isSectionInView}
              isLightboxOpen={isLightboxOpen}
              getItemTitle={getItemTitle}
              formatDesignsOnly={formatDesignsOnly}
              onBackToAll={() => selectCategory('All')}
              onBackToTop={() => scrollSectionIntoView(false)}
              onOpenLightbox={openLightbox}
            />
          </Suspense>
        )}

        {behanceUrl && (
          <div className="text-center mt-10">
            <Button
              variant="shiny"
              tone="cyan"
              href={behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{t('portfolio.moreOnBehance')}</span>
              <ExternalLink size={15} className="rtl:-scale-x-100 shrink-0" aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>

      {/* Shared FLIP Enlarge Lightbox */}
      {lightbox && (
        <Suspense fallback={null}>
          <PortfolioLightbox
            items={lightbox.items}
            activeIndex={lightbox.activeIndex}
            originRect={lightbox.originRect}
            getOriginRect={lightbox.getOriginRect}
            onChangeIndex={(next) =>
              setLightbox((prev) => (prev ? { ...prev, activeIndex: next } : null))
            }
            onClose={closeLightbox}
          />
        </Suspense>
      )}
    </section>
  );
};

export default PortfolioSection;
