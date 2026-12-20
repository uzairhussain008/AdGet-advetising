import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Clock,
  CreditCard,
  HelpCircle,
  MessageCircle,
  RefreshCw,
  Shield,
} from 'lucide-react';
import { faqData, type FaqItem } from '@/data/faqData';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';
import { Button } from '@/components/ui/Button';

const FaqDecoration = lazy(() => import('./FaqDecoration'));

const DESKTOP_INITIAL_COUNT = 8;
const MOBILE_INITIAL_COUNT = 6;

const mobileBandIcons = [
  { id: 'mb-q', icon: HelpCircle, delay: '0s' },
  { id: 'mb-rev', icon: RefreshCw, delay: '-1.1s' },
  { id: 'mb-shield', icon: Shield, delay: '-2.2s' },
  { id: 'mb-clock', icon: Clock, delay: '-0.6s' },
  { id: 'mb-card', icon: CreditCard, delay: '-1.7s' },
  { id: 'mb-msg', icon: MessageCircle, delay: '-2.8s' },
] as const;

interface IndexedFaq {
  item: FaqItem;
  index: number;
  column: 0 | 1;
}

const indexedFaqs: IndexedFaq[] = faqData.map((item, index) => ({
  item,
  index,
  column: (index % 2) as 0 | 1,
}));

const colZeroFaqs = indexedFaqs.filter((entry) => entry.column === 0);
const colOneFaqs = indexedFaqs.filter((entry) => entry.column === 1);

const FaqSection: React.FC = () => {
  const { t } = useI18n();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [showDecoration, setShowDecoration] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [openByCol, setOpenByCol] = useState<{ 0: string | null; 1: string | null }>({
    0: null,
    1: null,
  });

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1100) {
        setShowDecoration(true);
      }
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  const toggleItem = (id: string, column: 0 | 1) => {
    const isDesktopTwoCol =
      typeof window !== 'undefined' && window.innerWidth >= 1024;

    setOpenByCol((prev) => {
      const nextVal = prev[column] === id ? null : id;
      if (isDesktopTwoCol) {
        return { ...prev, [column]: nextVal };
      }
      // Single column on mobile/tablet: keep only one open overall
      return { 0: column === 0 ? nextVal : null, 1: column === 1 ? nextVal : null };
    });
  };

  const renderCard = ({ item, index, column }: IndexedFaq) => {
    const isOpen = openByCol[column] === item.id;
    const panelId = `faq-panel-${item.id}`;
    const triggerId = `faq-trigger-${item.id}`;

    // Keep every Q&A in the prerendered DOM while enforcing 8 visible (desktop) / 6 (mobile/tablet) when collapsed
    const visibilityClass = showAll
      ? 'block'
      : index < MOBILE_INITIAL_COUNT
        ? 'block'
        : index < DESKTOP_INITIAL_COUNT
          ? 'hidden lg:block'
          : 'hidden';

    return (
      <div
        key={item.id}
        style={{ '--faq-order': index } as React.CSSProperties}
        className={`faq-accordion-card ${isOpen ? 'is-open' : ''} ${visibilityClass} rounded-[14px]`}
      >
        <button
          id={triggerId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => toggleItem(item.id, column)}
          className="faq-accordion-trigger w-full h-[56px] px-4 flex items-center justify-between gap-3 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-[14px]"
        >
          <span className="text-[13.5px] sm:text-[14px] font-semibold text-white leading-tight line-clamp-2">
            {t(`faq.items.${item.id}.q`)}
          </span>
          <ChevronDown
            size={16}
            className={`faq-accordion-chevron shrink-0 text-brand-cyan ${isOpen ? 'is-open' : ''}`}
            aria-hidden="true"
          />
        </button>

        <div
          id={panelId}
          role="region"
          aria-labelledby={triggerId}
          aria-hidden={!isOpen}
          className={`faq-accordion-panel ${isOpen ? 'is-open' : ''}`}
        >
          <div className="faq-accordion-panel-inner">
            <p className="px-4 pb-3.5 pt-0.5 text-[13.5px] text-[var(--text-muted)] leading-relaxed border-t border-white/[0.06]">
              {t(`faq.items.${item.id}.a`, {
                whatsapp: WHATSAPP_DISPLAY,
                email: CONTACT_EMAIL,
              })}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      id="faq"
      className="section-padding bg-brand-navy/60 border-y border-white/[0.08] overflow-visible"
    >
      <div ref={wrapperRef} className="relative w-full overflow-visible">
        {showDecoration && (
          <Suspense fallback={null}>
            <FaqDecoration wrapperRef={wrapperRef} />
          </Suspense>
        )}

        <div className="container mx-auto px-4 relative z-10 overflow-visible max-w-[1160px]">
          <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-10">
            {/* Left Sticky Intro (~36% on desktop) */}
            <div className="lg:w-[36%] lg:sticky lg:top-28 shrink-0 space-y-5">
              <div>
                <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
                  {t('faq.eyebrow')}
                </p>
                <h2 className="font-bold text-white leading-tight mb-2.5">
                  {t('faq.titleStart')}{' '}
                  <span className="text-gradient">{t('faq.titleAccent')}</span>
                </h2>
                <p className="text-sm sm:text-[15px] text-[var(--text-muted)] leading-relaxed line-clamp-2">
                  {t('faq.subtitle')}
                </p>
              </div>

              {/* Still have a question? glass card */}
              <div className="faq-help-card rounded-[24px] p-5 space-y-3.5">
                <div className="flex items-start gap-3">
                  <span
                    className="w-9 h-9 rounded-xl bg-[#2BE38B]/12 border border-[#2BE38B]/30 flex items-center justify-center text-[#2BE38B] shrink-0"
                    aria-hidden="true"
                  >
                    <MessageCircle size={17} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-semibold text-white leading-snug">
                      {t('faq.stillHaveQuestionTitle')}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[var(--text-muted)] mt-1 leading-relaxed">
                      {t('faq.stillHaveQuestionDesc')}
                    </p>
                  </div>
                </div>

                <Button
                  variant="shiny"
                  tone="green"
                  size="sm"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={15} className="text-[#2BE38B] shrink-0" aria-hidden="true" />
                  <span>{t('faq.askOnWhatsapp')}</span>
                </Button>
              </div>

              {/* Mobile / Tablet Floating Icon Band (hidden >= 1100px where gutter floats appear) */}
              <div className="faq-mobile-band" aria-hidden="true">
                {mobileBandIcons.map(({ id, icon: Icon, delay }) => (
                  <span
                    key={id}
                    className="faq-mobile-chip"
                    style={{ animationDelay: delay }}
                  >
                    <Icon size={17} strokeWidth={1.9} className="text-[#2BE38B]" />
                  </span>
                ))}
              </div>
            </div>

            {/* Right Dual-Column Compact Accordion (~64% on desktop) */}
            <div className="lg:w-[64%] min-w-0">
              <div className="flex flex-col gap-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:items-start">
                <div className="contents lg:flex lg:flex-col lg:gap-3">
                  {colZeroFaqs.map(renderCard)}
                </div>
                <div className="contents lg:flex lg:flex-col lg:gap-3">
                  {colOneFaqs.map(renderCard)}
                </div>
              </div>

              {faqData.length > MOBILE_INITIAL_COUNT && (
                <div className="mt-4 flex justify-start">
                  <Button
                    variant="text"
                    size="sm"
                    onClick={() => setShowAll((prev) => !prev)}
                    aria-expanded={showAll}
                  >
                    {showAll ? (
                      <span>{t('faq.showFewer')}</span>
                    ) : (
                      <>
                        <span className="hidden lg:inline">
                          {t('faq.showAllDesktop', { count: String(faqData.length) })}
                        </span>
                        <span className="lg:hidden">
                          {t('faq.showAllMobile', { count: String(faqData.length) })}
                        </span>
                      </>
                    )}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
