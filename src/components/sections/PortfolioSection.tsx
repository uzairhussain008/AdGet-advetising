import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  Globe,
  Layers,
  Megaphone,
  MessageCircle,
  Palette,
  Play,
  Search,
  Share2,
  X,
} from 'lucide-react';
import {
  portfolioCategories,
  portfolioItems,
  type PortfolioCategory,
  type PortfolioItem,
} from '@/data/portfolio';
import { SHOW_PORTFOLIO_SAMPLES, WHATSAPP_NUMBER, socials } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';
import { sanitizeHref } from '@/lib/supabase';

interface DisplayPortfolioItem extends PortfolioItem {
  isSample?: boolean;
  sampleGradient?: string;
}

interface MediaSlide {
  type: 'video' | 'image' | 'sample';
  src?: string;
  alt: string;
  isMp4?: boolean;
  embedSrc?: string | null;
  gradient?: string;
  category: PortfolioCategory;
}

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

const whatsappDigits = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');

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
      if (parsed.pathname.startsWith('/embed/')) {
        return { isMp4: false, embedSrc: parsed.toString() };
      }
      const vParam = parsed.searchParams.get('v');
      if (vParam) {
        return { isMp4: false, embedSrc: `https://www.youtube.com/embed/${vParam}` };
      }
      if (parsed.pathname.startsWith('/shorts/')) {
        const shortId = parsed.pathname.split('/shorts/')[1]?.split('/')[0];
        if (shortId) {
          return { isMp4: false, embedSrc: `https://www.youtube.com/embed/${shortId}` };
        }
      }
    }

    if (host === 'youtu.be') {
      const id = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (id) {
        return { isMp4: false, embedSrc: `https://www.youtube.com/embed/${id}` };
      }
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

const defaultDisplayItems: DisplayPortfolioItem[] =
  portfolioItems.length > 0
    ? portfolioItems
    : SHOW_PORTFOLIO_SAMPLES
      ? samplePortfolioItems
      : [];

const PortfolioSection: React.FC = () => {
  const { t, lang } = useI18n();
  const isRtl = lang === 'ar';
  const displayItems = defaultDisplayItems;

  const [activeCategory, setActiveCategory] = useState<'All' | PortfolioCategory>('All');
  const [showAll, setShowAll] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<DisplayPortfolioItem | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  const modalRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);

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

  const slides = useMemo<MediaSlide[]>(() => {
    if (!selectedItem) return [];
    const resolvedTitle = getItemTitle(selectedItem);

    if (selectedItem.isSample) {
      return [
        {
          type: 'sample',
          alt: resolvedTitle,
          gradient: selectedItem.sampleGradient,
          category: selectedItem.category,
        },
      ];
    }

    const built: MediaSlide[] = [];

    if (selectedItem.video) {
      const { isMp4, embedSrc } = getVideoEmbedSrc(selectedItem.video);
      if (embedSrc) {
        built.push({
          type: 'video',
          src: embedSrc,
          isMp4,
          embedSrc,
          alt: t('portfolio.modal.videoLabel', { title: resolvedTitle }),
          category: selectedItem.category,
        });
      }
    }

    const rawImages = [selectedItem.cover, ...(selectedItem.gallery ?? [])];
    const seen = new Set<string>();
    rawImages.forEach((rawPath, index) => {
      const safeSrc = sanitizeHref(rawPath);
      if (safeSrc && !seen.has(safeSrc)) {
        seen.add(safeSrc);
        built.push({
          type: 'image',
          src: safeSrc,
          alt: t('portfolio.modal.imageLabel', {
            title: resolvedTitle,
            index: String(index + 1),
          }),
          category: selectedItem.category,
        });
      }
    });

    if (built.length === 0) {
      built.push({
        type: 'sample',
        alt: resolvedTitle,
        gradient: 'from-[#061F35] via-[#0B3760] to-[#075AA1]',
        category: selectedItem.category,
      });
    }

    return built;
  }, [selectedItem, getItemTitle, t]);

  const openModal = (item: DisplayPortfolioItem, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelectedItem(item);
    setActiveSlideIndex(0);
  };

  const closeModal = useCallback(() => {
    setSelectedItem(null);
    setActiveSlideIndex(0);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const goPrevSlide = useCallback(() => {
    if (slides.length <= 1) return;
    setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goNextSlide = useCallback(() => {
    if (slides.length <= 1) return;
    setActiveSlideIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  // Modal keyboard controls (Esc, Left/Right arrows, Tab focus trap) + scroll lock
  useEffect(() => {
    if (!selectedItem) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const modalEl = modalRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

    requestAnimationFrame(() => {
      const firstFocusable = modalEl?.querySelector<HTMLElement>(focusableSelector);
      firstFocusable?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (isRtl) {
          goNextSlide();
        } else {
          goPrevSlide();
        }
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (isRtl) {
          goPrevSlide();
        } else {
          goNextSlide();
        }
        return;
      }

      if (e.key === 'Tab' && modalEl) {
        const focusables = Array.from(
          modalEl.querySelectorAll<HTMLElement>(focusableSelector)
        ).filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !modalEl.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !modalEl.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem, closeModal, goPrevSlide, goNextSlide, isRtl]);

  if (displayItems.length === 0) {
    return null;
  }

  const behanceUrl = sanitizeHref(socials.behance);
  const currentSlide = slides[activeSlideIndex] ?? slides[0];
  const safeSelectedLink = selectedItem?.link ? sanitizeHref(selectedItem.link) : null;
  const selectedTitle = selectedItem ? getItemTitle(selectedItem) : '';
  const selectedDescription = selectedItem ? getItemDescription(selectedItem) : undefined;
  const selectedWhatsAppHref = selectedItem
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        t('portfolio.modal.whatsappSimilar', { title: selectedTitle })
      )}`
    : '';

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || slides.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (deltaX > 40) {
      if (isRtl) {
        goNextSlide();
      } else {
        goPrevSlide();
      }
    } else if (deltaX < -40) {
      if (isRtl) {
        goPrevSlide();
      } else {
        goNextSlide();
      }
    }
  };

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

      {/* Modal Viewer */}
      {selectedItem && currentSlide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-brand-navy border border-brand-cyan/30 shadow-[0_24px_60px_rgba(2,9,17,0.9)] p-4 sm:p-6"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label={t('portfolio.modal.closeAria')}
              className="absolute top-3 end-3 sm:top-4 sm:end-4 z-20 w-9 h-9 rounded-full bg-brand-abyss/90 border border-brand-cyan/30 hover:border-brand-cyan text-white inline-flex items-center justify-center transition-colors"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
              {/* Media Stage */}
              <div className="md:col-span-7 space-y-3 min-w-0">
                <div
                  className="relative aspect-[4/5] max-h-[65vh] w-full overflow-hidden rounded-2xl bg-brand-abyss border border-brand-cyan/20 flex items-center justify-center"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  {currentSlide.type === 'sample' ? (
                    <div
                      className={`w-full h-full bg-gradient-to-br ${
                        currentSlide.gradient ?? 'from-[#061F35] via-[#0B3760] to-[#075AA1]'
                      } grid-pattern flex flex-col items-center justify-center gap-4 p-6 text-center`}
                    >
                      <div className="w-20 h-20 rounded-2xl bg-brand-abyss/70 border border-brand-cyan/35 flex items-center justify-center">
                        {categoryIcons[currentSlide.category]}
                      </div>
                      <span className="text-xs font-medium text-brand-mist">
                        {t('portfolio.modal.sampleNote')}
                      </span>
                    </div>
                  ) : currentSlide.type === 'video' ? (
                    currentSlide.isMp4 && currentSlide.src ? (
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        poster={sanitizeHref(selectedItem.cover) ?? undefined}
                        className="w-full h-full object-contain bg-black"
                      >
                        <source src={currentSlide.src} />
                      </video>
                    ) : currentSlide.embedSrc ? (
                      <iframe
                        src={currentSlide.embedSrc}
                        title={currentSlide.alt}
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                        referrerPolicy="no-referrer"
                        className="w-full h-full border-0"
                      />
                    ) : null
                  ) : (
                    currentSlide.src && (
                      <img
                        src={currentSlide.src}
                        alt={currentSlide.alt}
                        width={1080}
                        height={1350}
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    )
                  )}

                  {slides.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={goPrevSlide}
                        aria-label={t('portfolio.modal.prevSlide')}
                        className="absolute start-2.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-brand-abyss/85 border border-brand-cyan/35 hover:border-brand-cyan text-white inline-flex items-center justify-center transition-colors"
                      >
                        <ChevronLeft size={20} className="rtl:rotate-180" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={goNextSlide}
                        aria-label={t('portfolio.modal.nextSlide')}
                        className="absolute end-2.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-brand-abyss/85 border border-brand-cyan/35 hover:border-brand-cyan text-white inline-flex items-center justify-center transition-colors"
                      >
                        <ChevronRight size={20} className="rtl:rotate-180" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnail strip */}
                {slides.length > 1 && (
                  <div
                    className="flex items-center gap-2 overflow-x-auto pb-1"
                    role="tablist"
                    aria-label={t('portfolio.modal.thumbnailsAria')}
                  >
                    {slides.map((slide, idx) => {
                      const isActive = idx === activeSlideIndex;
                      return (
                        <button
                          key={`${slide.type}-${slide.src ?? idx}`}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={t('portfolio.modal.viewSlide', { index: String(idx + 1) })}
                          onClick={() => setActiveSlideIndex(idx)}
                          className={`relative w-14 h-16 rounded-lg overflow-hidden border shrink-0 transition-all ${
                            isActive
                              ? 'border-brand-cyan ring-2 ring-brand-cyan/60'
                              : 'border-brand-cyan/20 opacity-75 hover:opacity-100'
                          }`}
                        >
                          {slide.type === 'video' ? (
                            <div className="w-full h-full bg-brand-abyss flex items-center justify-center text-brand-cyan">
                              <Play size={16} aria-hidden="true" />
                            </div>
                          ) : slide.src ? (
                            <img
                              src={slide.src}
                              alt={slide.alt}
                              width={108}
                              height={135}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Project Details */}
              <div className="md:col-span-5 space-y-4 pt-1 pe-6 md:pe-0 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-brand-abyss border border-brand-cyan/30 text-xs font-medium text-brand-cyan">
                    {getCategoryLabel(selectedItem.category)}
                  </span>
                  {selectedItem.year && (
                    <span className="text-xs text-brand-mist tabular-nums">
                      {selectedItem.year}
                    </span>
                  )}
                </div>

                <h3
                  id="portfolio-modal-title"
                  className="text-xl sm:text-2xl font-bold text-white leading-snug"
                >
                  {selectedTitle}
                </h3>

                {selectedItem.client && (
                  <p className="text-xs text-brand-mist">
                    {t('portfolio.modal.clientPrefix', { client: selectedItem.client })}
                  </p>
                )}

                {selectedDescription && (
                  <p className="text-sm text-brand-mist leading-relaxed">
                    {selectedDescription}
                  </p>
                )}

                {selectedItem.tags && selectedItem.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedItem.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-brand-abyss/80 border border-brand-cyan/15 text-xs text-white/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-3 border-t border-brand-cyan/15 flex flex-col gap-2.5">
                  <a
                    href={selectedWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-sm px-5 py-2.5 transition-colors text-center"
                  >
                    <MessageCircle size={16} className="shrink-0" aria-hidden="true" />
                    <span>{t('portfolio.modal.getSimilar')}</span>
                  </a>

                  {safeSelectedLink && (
                    <a
                      href={safeSelectedLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-full border border-brand-cyan/35 bg-brand-abyss/70 hover:border-brand-cyan text-white font-semibold text-sm px-5 py-2.5 transition-colors"
                    >
                      <span>{t('portfolio.modal.viewOnBehance')}</span>
                      <ExternalLink size={15} className="rtl:-scale-x-100 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioSection;
