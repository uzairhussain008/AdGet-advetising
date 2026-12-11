import React, { Suspense, lazy, useCallback, useMemo, useRef, useState } from 'react';
import {
  ExternalLink,
  Film,
  Globe,
  Layers,
  Megaphone,
  Palette,
  Play,
  Search,
  Share2,
} from 'lucide-react';
import {
  portfolioCategories,
  portfolioItems,
  type PortfolioCategory,
} from '@/data/portfolio';
import { SHOW_PORTFOLIO_SAMPLES, socials } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';
import { sanitizeHref } from '@/lib/sanitizeHref';
import type { DisplayPortfolioItem } from './PortfolioViewerModal';

const PortfolioViewerModal = lazy(() => import('./PortfolioViewerModal'));

const categoryIcons: Record<PortfolioCategory, React.ReactNode> = {
  'Social media': <Share2 size={32} className="text-brand-cyan" aria-hidden="true" />,
  'Reels & video': <Film size={32} className="text-brand-cyan" aria-hidden="true" />,
  Branding: <Palette size={32} className="text-brand-cyan" aria-hidden="true" />,
  Websites: <Globe size={32} className="text-brand-cyan" aria-hidden="true" />,
  'Ad creatives': <Megaphone size={32} className="text-brand-cyan" aria-hidden="true" />,
  SEO: <Search size={32} className="text-brand-cyan" aria-hidden="true" />,
};

const categoryTabKeyMap: Record<'All' | PortfolioCategory, string> = {
  All: 'portfolio.tabs.all',
  'Social media': 'portfolio.tabs.socialMedia',
  'Reels & video': 'portfolio.tabs.reelsVideo',
  Branding: 'portfolio.tabs.branding',
  Websites: 'portfolio.tabs.websites',
  'Ad creatives': 'portfolio.tabs.adCreatives',
  SEO: 'portfolio.tabs.seo',
};

const samplePortfolioItems: DisplayPortfolioItem[] = [
  {
    id: 'sample-social-design',
    title: 'Social media design',
    category: 'Social media',
    cover: '',
    description: 'Project details will appear here.',
    isSample: true,
    sampleGradient: 'from-[#061F35] via-[#0B3760] to-[#075AA1]',
  },
  {
    id: 'sample-reels-video',
    title: 'Reels & video production',
    category: 'Reels & video',
    cover: '',
    description: 'Project details will appear here.',
    isSample: true,
    sampleGradient: 'from-[#041729] via-[#093257] to-[#1EA4E0]/45',
  },
  {
    id: 'sample-branding',
    title: 'Brand identity system',
    category: 'Branding',
    cover: '',
    description: 'Project details will appear here.',
    isSample: true,
    sampleGradient: 'from-[#072642] via-[#075AA1]/70 to-[#3FD6FF]/30',
  },
  {
    id: 'sample-websites',
    title: 'Website design & build',
    category: 'Websites',
    cover: '',
    description: 'Project details will appear here.',
    isSample: true,
    sampleGradient: 'from-[#020911] via-[#061F35] to-[#1EA4E0]/40',
  },
  {
    id: 'sample-ad-creatives',
    title: 'Ad creative campaign',
    category: 'Ad creatives',
    cover: '',
    description: 'Project details will appear here.',
    isSample: true,
    sampleGradient: 'from-[#061F35] via-[#075AA1]/60 to-[#020911]',
  },
  {
    id: 'sample-seo',
    title: 'Website SEO setup',
    category: 'SEO',
    cover: '',
    description: 'Project details will appear here.',
    isSample: true,
    sampleGradient: 'from-[#041B2E] via-[#0A3B63] to-[#3FD6FF]/25',
  },
  {
    id: 'sample-social-carousel',
    title: 'Monthly content pack',
    category: 'Social media',
    cover: '',
    description: 'Project details will appear here.',
    isSample: true,
    sampleGradient: 'from-[#020911] via-[#0B3357] to-[#075AA1]',
  },
  {
    id: 'sample-reels-launch',
    title: 'Product launch reel',
    category: 'Reels & video',
    cover: '',
    description: 'Project details will appear here.',
    isSample: true,
    sampleGradient: 'from-[#061F35] via-[#1EA4E0]/35 to-[#041322]',
  },
];

const defaultDisplayItems: DisplayPortfolioItem[] =
  portfolioItems.length > 0
    ? portfolioItems
    : SHOW_PORTFOLIO_SAMPLES
      ? samplePortfolioItems
      : [];

const PortfolioSection: React.FC = () => {
  const { t } = useI18n();
  const displayItems = defaultDisplayItems;

  const [activeCategory, setActiveCategory] = useState<'All' | PortfolioCategory>('All');
  const [showAll, setShowAll] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<DisplayPortfolioItem | null>(null);

  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const getItemTitle = useCallback(
    (item: DisplayPortfolioItem) =>
      item.isSample ? t(`portfolio.samples.${item.id}.title`) : item.title,
    [t]
  );

  const getItemDescription = useCallback(
    (item: DisplayPortfolioItem) =>
      item.isSample ? t('portfolio.modal.sampleNote') : item.description,
    [t]
  );

  const getCategoryLabel = useCallback(
    (cat: 'All' | PortfolioCategory) => t(categoryTabKeyMap[cat]),
    [t]
  );

  const populatedCategories = useMemo(
    () =>
      portfolioCategories.filter((cat) =>
        displayItems.some((item) => item.category === cat)
      ),
    [displayItems]
  );

  const filterTabs: Array<'All' | PortfolioCategory> = useMemo(
    () => ['All', ...populatedCategories],
    [populatedCategories]
  );

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return displayItems;
    return displayItems.filter((item) => item.category === activeCategory);
  }, [activeCategory, displayItems]);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All' && !showAll) {
      return filteredItems.slice(0, 8);
    }
    return filteredItems;
  }, [activeCategory, filteredItems, showAll]);

  const hasMoreOnAll = activeCategory === 'All' && filteredItems.length > 8 && !showAll;

  const openModal = (item: DisplayPortfolioItem, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelectedItem(item);
  };

  const closeModal = useCallback(() => {
    setSelectedItem(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  if (displayItems.length === 0) {
    return null;
  }

  const behanceUrl = sanitizeHref(socials.behance);

  return (
    <section id="portfolio" className="section-padding bg-brand-abyss">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
            {t('portfolio.eyebrow')}
          </p>
          <h2 className="font-bold mb-3 text-white">
            {t('portfolio.titleStart')}{' '}
            <span className="text-gradient">{t('portfolio.titleAccent')}</span>
          </h2>
          <p className="text-brand-mist max-w-2xl mx-auto text-base">
            {t('portfolio.subtitle')}
          </p>

          {filterTabs.length > 1 && (
            <div className="mt-7 space-y-2.5">
              <div
                className="flex flex-wrap justify-center gap-2.5"
                role="group"
                aria-label={t('portfolio.filterAria')}
              >
                {filterTabs.map((category) => (
                  <button
                    type="button"
                    key={category}
                    onClick={() => {
                      setActiveCategory(category);
                      setShowAll(false);
                    }}
                    aria-pressed={activeCategory === category}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                      activeCategory === category
                        ? 'bg-brand-cyan text-brand-abyss font-semibold shadow-[0_0_16px_rgba(63,214,255,0.3)]'
                        : 'bg-brand-navy text-white border border-brand-cyan/20 hover:border-brand-cyan/50'
                    }`}
                  >
                    {getCategoryLabel(category)}
                  </button>
                ))}
              </div>
              <p className="text-xs text-brand-mist">{t('portfolio.moreBeingAdded')}</p>
            </div>
          )}
        </div>

        {/* 4 columns on desktop (~250px wide), 2 columns on mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-[1060px] mx-auto">
          {visibleItems.map((item) => {
            const safeCover = item.cover ? sanitizeHref(item.cover) : null;
            const hasVideo = Boolean(item.video && sanitizeHref(item.video));
            const galleryCount = item.gallery?.length ?? 0;
            const itemTitle = getItemTitle(item);

            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => openModal(item, e.currentTarget)}
                className="group text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-[16px] min-w-0"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-brand-navy border border-brand-cyan/15 group-hover:border-brand-cyan/55 transition-all duration-300 shadow-lg group-hover:shadow-[0_0_24px_rgba(63,214,255,0.2)]">
                  {item.isSample || !safeCover ? (
                    <div
                      className={`w-full h-full bg-gradient-to-br ${
                        item.sampleGradient ?? 'from-[#061F35] via-[#0B3760] to-[#075AA1]'
                      } grid-pattern flex items-center justify-center`}
                    >
                      <div className="w-16 h-16 rounded-2xl bg-brand-abyss/65 border border-brand-cyan/30 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                        {categoryIcons[item.category]}
                      </div>
                    </div>
                  ) : (
                    <img
                      src={safeCover}
                      alt={itemTitle}
                      width={1080}
                      height={1350}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}

                  {hasVideo ? (
                    <span
                      aria-label={t('portfolio.containsVideo')}
                      className="absolute top-2.5 end-2.5 w-8 h-8 rounded-full bg-brand-abyss/80 border border-brand-cyan/40 text-brand-cyan flex items-center justify-center backdrop-blur-sm"
                    >
                      <Play size={14} className="fill-brand-cyan ms-0.5" aria-hidden="true" />
                    </span>
                  ) : galleryCount > 1 ? (
                    <span className="absolute top-2.5 end-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-abyss/80 border border-brand-cyan/35 text-xs font-medium text-white backdrop-blur-sm tabular-nums">
                      <Layers size={12} className="text-brand-cyan" aria-hidden="true" />
                      <span>{t('portfolio.filesCount', { count: String(galleryCount) })}</span>
                    </span>
                  ) : null}
                </div>

                {/* Caption under the cover */}
                <div className="pt-2.5 px-0.5 space-y-1.5">
                  <h3 className="text-sm sm:text-base font-semibold text-white group-hover:text-brand-cyan transition-colors leading-snug line-clamp-2">
                    {itemTitle}
                  </h3>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-brand-navy border border-brand-cyan/25 text-[11px] font-medium text-brand-cyan">
                      {getCategoryLabel(item.category)}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Show more button on All when > 8 items */}
        {hasMoreOnAll && (
          <div className="text-center mt-8">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-brand-navy border border-brand-cyan/35 hover:border-brand-cyan text-white text-sm font-semibold transition-colors"
            >
              {t('portfolio.showMore', { count: String(filteredItems.length - 8) })}
            </button>
          </div>
        )}

        {/* More work on Behance CTA */}
        {behanceUrl && (
          <div className="text-center mt-10">
            <a
              href={behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-cobalt hover:bg-brand-azure text-white font-semibold text-sm transition-colors shadow-[0_0_20px_rgba(7,90,161,0.35)]"
            >
              <span>{t('portfolio.moreOnBehance')}</span>
              <ExternalLink size={15} className="rtl:-scale-x-100" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>

      {/* Lazily loaded Portfolio Viewer Modal */}
      {selectedItem && (
        <Suspense fallback={null}>
          <PortfolioViewerModal
            item={selectedItem}
            title={getItemTitle(selectedItem)}
            description={getItemDescription(selectedItem)}
            categoryLabel={getCategoryLabel(selectedItem.category)}
            categoryIcon={categoryIcons[selectedItem.category]}
            onClose={closeModal}
          />
        </Suspense>
      )}
    </section>
  );
};

export default PortfolioSection;
