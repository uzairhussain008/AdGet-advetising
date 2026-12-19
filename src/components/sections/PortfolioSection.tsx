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
  generatedCategoryByLabel,
  getFeaturedPortfolioItems,
  portfolioCategories,
  portfolioCategoryMetaByLabel,
  portfolioItems,
  type PortfolioCategory,
} from '@/data/portfolio';
import { SHOW_PORTFOLIO_SAMPLES, socials } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';
import { sanitizeHref } from '@/lib/sanitizeHref';
import { Button } from '@/components/ui/Button';
import type { DisplayPortfolioItem, OriginRect } from './PortfolioViewerModal';
import type {
  PortfolioCategorySummary,
  PortfolioViewerModalState,
} from './PortfolioCategoryView';

const PortfolioViewerModal = lazy(() => import('./PortfolioViewerModal'));
const loadCategoryView = () => import('./PortfolioCategoryView');
const PortfolioCategoryView = lazy(loadCategoryView);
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

const samplePortfolioItems: DisplayPortfolioItem[] = [
  {
    id: 'placeholder-social-media',
    title: 'Social media',
    category: 'Social media',
    cover: '',
    description: 'Project details will appear here.',
    isSample: true,
    sampleGradient: categoryGradients['Social media'],
  },
  {
    id: 'placeholder-reels-video',
    title: 'Reels & video',
    category: 'Reels & video',
    cover: '',
    description: 'Project details will appear here.',
    isSample: true,
    sampleGradient: categoryGradients['Reels & video'],
  },
  {
    id: 'placeholder-logo-branding',
    title: 'Logo & Branding',
    category: 'Logo & Branding',
    cover: '',
    description: 'Project details will appear here.',
    isSample: true,
    sampleGradient: categoryGradients['Logo & Branding'],
  },
  {
    id: 'placeholder-print-media',
    title: 'Print Media Designs',
    category: 'Print Media Designs',
    cover: '',
    description: 'Project details will appear here.',
    isSample: true,
    sampleGradient: categoryGradients['Print Media Designs'],
  },
  {
    id: 'placeholder-tshirt-design',
    title: 'Custom T-Shirt Designs',
    category: 'Custom T-Shirt Designs',
    cover: '',
    description: 'Project details will appear here.',
    isSample: true,
    sampleGradient: categoryGradients['Custom T-Shirt Designs'],
  },
  {
    id: 'placeholder-illustrations',
    title: 'Digital illustrations',
    category: 'Digital illustrations',
    cover: '',
    description: 'Project details will appear here.',
    isSample: true,
    sampleGradient: categoryGradients['Digital illustrations'],
  },
  {
    id: 'placeholder-websites',
    title: 'Websites',
    category: 'Websites',
    cover: '',
    description: 'Project details will appear here.',
    isSample: true,
    sampleGradient: categoryGradients.Websites,
  },
];

const defaultDisplayItems: DisplayPortfolioItem[] =
  portfolioItems.length > 0
    ? portfolioItems
    : SHOW_PORTFOLIO_SAMPLES
      ? samplePortfolioItems
      : [];

const FOLDER_PREVIEW_SLOTS = [
  'portfolio-folder-preview--left',
  'portfolio-folder-preview--center',
  'portfolio-folder-preview--right',
] as const;

const captureRect = (el: HTMLElement | null): OriginRect | null => {
  if (!el || typeof el.getBoundingClientRect !== 'function') return null;
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  };
};

interface ActiveModalState extends PortfolioViewerModalState {
  originRect: OriginRect | null;
}

const PortfolioSection: React.FC = () => {
  const { t } = useI18n();
  const displayItems = defaultDisplayItems;

  const featuredItems = useMemo(() => getFeaturedPortfolioItems(portfolioItems, 9), []);

  const [activeCategory, setActiveCategory] = useState<'All' | PortfolioCategory>('All');
  const [modalState, setModalState] = useState<ActiveModalState | null>(null);
  const [isMosaicExpanded, setIsMosaicExpanded] = useState(false);
  const [railShouldMount, setRailShouldMount] = useState(false);
  const [isSectionInView, setIsSectionInView] = useState(true);

  const sectionRef = useRef<HTMLElement | null>(null);
  const railSentinelRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Pause section animations whenever the portfolio section leaves the viewport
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

  const getCategoryLabel = useCallback(
    (cat: PortfolioCategory) => t(portfolioCategoryMetaByLabel[cat].labelKey),
    [t]
  );

  const getItemTitle = useCallback(
    (item: DisplayPortfolioItem) =>
      item.isSample ? getCategoryLabel(item.category) : item.title,
    [getCategoryLabel]
  );

  const getItemDescription = useCallback(
    (item: DisplayPortfolioItem) =>
      item.isSample ? t('portfolio.modal.sampleNote') : item.description,
    [t]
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
        const projects = displayItems.filter((item) => item.category === category);
        if (projects.length === 0) return null;

        const meta = portfolioCategoryMetaByLabel[category];
        const generated = generatedCategoryByLabel.get(category);

        if (generated) {
          return {
            category,
            slug: generated.slug,
            layout: generated.layout,
            projectCount: generated.projectCount,
            imageCount: generated.imageCount,
            previews: generated.previews.slice(0, 4),
            projects,
            isPlaceholder: false,
          };
        }

        const totalImages = projects.reduce(
          (sum, proj) => sum + (proj.images?.length ?? proj.gallery?.length ?? 1),
          0
        );
        const previews = projects
          .flatMap((proj) =>
            proj.images?.map((img) => img.thumb || img.src) ??
            proj.gallery ??
            (proj.cover ? [proj.cover] : [])
          )
          .filter(Boolean)
          .slice(0, 4);

        return {
          category,
          slug: meta.slug,
          layout: meta.defaultLayout,
          projectCount: projects.length,
          imageCount: totalImages,
          previews,
          projects,
          isPlaceholder: projects.every((proj) => Boolean(proj.isSample)),
        };
      })
      .filter((entry): entry is PortfolioCategorySummary => entry !== null);
  }, [displayItems]);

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

  const scrollSectionIntoViewIfNeeded = useCallback(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined') return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 0) {
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, []);

  const selectCategory = useCallback(
    (next: 'All' | PortfolioCategory) => {
      setIsMosaicExpanded(false);
      setActiveCategory(next);
      scrollSectionIntoViewIfNeeded();
    },
    [scrollSectionIntoViewIfNeeded]
  );

  const openModal = useCallback(
    (nextState: PortfolioViewerModalState, trigger: HTMLButtonElement) => {
      lastTriggerRef.current = trigger;
      setModalState({
        ...nextState,
        originRect: captureRect(trigger),
      });
    },
    []
  );

  const closeModal = useCallback(() => {
    setModalState(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus({ preventScroll: true });
    });
  }, []);

  const getOriginElement = useCallback(() => lastTriggerRef.current, []);

  if (displayItems.length === 0) {
    return null;
  }

  const behanceUrl = sanitizeHref(socials.behance);
  const isViewerOpen = modalState !== null || isMosaicExpanded;

  return (
    <section ref={sectionRef} id="portfolio" className="section-padding bg-brand-abyss">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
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

          {filterTabs.length > 1 && (
            <div className="mt-7 space-y-2.5">
              <div
                className="flex flex-nowrap overflow-x-auto justify-start sm:flex-wrap sm:justify-center gap-2.5 pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                role="group"
                aria-label={t('portfolio.filterAria')}
              >
                {filterTabs.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <Button
                      key={category}
                      variant="glow"
                      glow={isActive ? 'green' : 'cyan'}
                      size="sm"
                      onMouseEnter={() => {
                        if (category !== 'All') void loadCategoryView();
                      }}
                      onFocus={() => {
                        if (category !== 'All') void loadCategoryView();
                      }}
                      onClick={() => selectCategory(category)}
                      aria-pressed={isActive}
                      className={`shrink-0 ${
                        isActive ? '!border-[#2BE38B] text-[#2BE38B]' : 'text-white hover:text-brand-cyan'
                      }`}
                    >
                      {getTabLabel(category)}
                    </Button>
                  );
                })}
              </div>
              <p className="text-xs text-[var(--text-muted)]">{t('portfolio.moreBeingAdded')}</p>
            </div>
          )}
        </div>

        {/* "All" View: Lazy 3D Featured Rail + 7 Glass Folder Cards (4 + 3 centred on desktop, 2 cols on mobile/tablet) */}
        {activeCategory === 'All' && (
          <>
            {featuredItems.length > 0 && (
              <div ref={railSentinelRef} className="content-vis-auto">
                {railShouldMount ? (
                  <Suspense fallback={<div className="mb-10 h-[360px]" aria-hidden="true" />}>
                    <PortfolioFeaturedRail
                      items={featuredItems}
                      isPaused={isViewerOpen || !isSectionInView}
                      getItemTitle={getItemTitle}
                      getCategoryLabel={getCategoryLabel}
                      onOpenItem={(item, trigger) =>
                        openModal({ item, initialSlideIndex: 0 }, trigger)
                      }
                    />
                  </Suspense>
                ) : (
                  <div className="mb-10 h-[360px]" aria-hidden="true" />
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

                // Order up to 3 thumbs so index 0 sits center when only 1 thumb exists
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
                    onMouseEnter={() => void loadCategoryView()}
                    onFocus={() => void loadCategoryView()}
                    onClick={() => selectCategory(cat.category)}
                    aria-label={t('portfolio.folderOpenAria', {
                      category: catLabel,
                      counts: cat.isPlaceholder ? catDescriptor : catCounts,
                    })}
                    className="portfolio-folder-card group w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-brand-abyss rounded-[16px]"
                  >
                    {/* Top-left folder tab with glowing green dot */}
                    <span className="portfolio-folder-tab self-start" aria-hidden="true">
                      <span className="portfolio-folder-tab-dot" />
                    </span>

                    {/* Glass folder body */}
                    <div className="portfolio-folder-body">
                      {/* 3 preview thumbnails peeking out of the front pocket */}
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
                                  width={164}
                                  height={204}
                                  loading="lazy"
                                  decoding="async"
                                  className="w-full h-full object-cover"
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

                      {/* Front glass pocket with category title, counts, and arrow */}
                      <div className="portfolio-folder-pocket">
                        <h3 className="text-[17px] font-semibold text-white group-hover:text-brand-cyan transition-colors leading-snug line-clamp-2">
                          {catLabel}
                        </h3>
                        <div className="mt-1.5 flex items-center justify-between gap-2">
                          {cat.isPlaceholder ? (
                            <p className="text-xs text-[var(--text-muted)] line-clamp-2 leading-snug">
                              {catDescriptor}
                            </p>
                          ) : (
                            <p className="text-xs font-medium text-brand-cyan/90 tabular-nums truncate">
                              {catCounts}
                            </p>
                          )}
                          <ArrowRight
                            size={15}
                            className="portfolio-folder-arrow shrink-0 text-brand-cyan rtl:rotate-180"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Preserve static SSR project titles in initial HTML without visual clutter */}
            <div className="sr-only">
              <h3>{t('portfolio.indexHeading')}</h3>
              <ul>
                {displayItems.map((item) => (
                  <li key={`index-${item.id}`}>
                    {getItemTitle(item)} ({getCategoryLabel(item.category)})
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {/* Lazily loaded Category View (Header + Moving Scroll-Grid / Static Wrapped Fallback) */}
        {activeCategory !== 'All' && activeCategoryData && (
          <Suspense fallback={null}>
            <PortfolioCategoryView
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
              isSectionInView={isSectionInView}
              isViewerOpen={isViewerOpen}
              getItemTitle={getItemTitle}
              formatDesignsOnly={formatDesignsOnly}
              onBackToAll={() => selectCategory('All')}
              onOpenModal={openModal}
              onMosaicExpandedChange={setIsMosaicExpanded}
            />
          </Suspense>
        )}

        {/* More work on Behance CTA */}
        {behanceUrl && (
          <div className="text-center mt-10">
            <Button
              variant="glow"
              glow="cyan"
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

      {/* Lazily loaded FLIP Zoom Viewer Modal */}
      {modalState && (
        <Suspense fallback={null}>
          <PortfolioViewerModal
            item={modalState.item}
            initialSlideIndex={modalState.initialSlideIndex}
            originRect={modalState.originRect}
            getOriginElement={getOriginElement}
            title={modalState.overrideTitle ?? getItemTitle(modalState.item)}
            description={getItemDescription(modalState.item)}
            categoryLabel={getCategoryLabel(modalState.item.category)}
            categoryIcon={categoryIcons[modalState.item.category]}
            onClose={closeModal}
          />
        </Suspense>
      )}
    </section>
  );
};

export default PortfolioSection;
