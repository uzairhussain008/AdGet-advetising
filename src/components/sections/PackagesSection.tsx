import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  Brush,
  Check,
  ChevronDown,
  Film,
  Globe,
  LayoutGrid,
  MessageCircle,
  Minus,
  Palette,
  PenTool,
  Plus,
  Printer,
  Search,
  Shirt,
} from 'lucide-react';
import {
  extraReelAddOn,
  formatAed,
  metaAdsAddOn,
  monthlyPlans,
  oneTimeProjects,
  pricingTerms,
  type OneTimeProject,
} from '@/data/pricing';
import {
  ADVANCE_PERCENT,
  CONTACT_EMAIL,
  WHATSAPP_NUMBER,
} from '@/data/site';
import { Button } from '@/components/ui/Button';
import { useI18n } from '@/i18n/useI18n';

const PricingQuoteModal = lazy(() => import('./PricingQuoteModal'));

type FlowMode = 'monthly' | 'one-time';

const remainingPercent = 100 - ADVANCE_PERCENT;
const whatsappDigits = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');

const projectIcons: Record<OneTimeProject['icon'], React.ElementType> = {
  logo: PenTool,
  brand: Palette,
  templates: LayoutGrid,
  reel: Film,
  seo: Search,
  website: Globe,
  tshirt: Shirt,
  illustration: Brush,
  print: Printer,
};

const PackagesSection: React.FC = () => {
  const { t } = useI18n();
  const [activeSwitch, setActiveSwitch] = useState<FlowMode>('monthly');
  const [selectedPlanId, setSelectedPlanId] = useState<string>('monthly-standard');
  const [includeMetaAds, setIncludeMetaAds] = useState<boolean>(false);
  const [extraReels, setExtraReels] = useState<number>(0);
  const [includeWebsite, setIncludeWebsite] = useState<boolean>(false);
  const [selectedProjectIds, setSelectedProjectIds] = useState<string[]>([]);
  const [termsOpen, setTermsOpen] = useState<boolean>(false);

  // Modal state
  const [modalMounted, setModalMounted] = useState<boolean>(false);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalMode, setModalMode] = useState<FlowMode>('monthly');
  const [clientName, setClientName] = useState<string>('');
  const [clientBrand, setClientBrand] = useState<string>('');
  const [hasContinued, setHasContinued] = useState<boolean>(false);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const monthlyBlockRef = useRef<HTMLDivElement>(null);
  const [isMonthlyInView, setIsMonthlyInView] = useState<boolean>(true);
  const [isDocHidden, setIsDocHidden] = useState<boolean>(false);

  useEffect(() => {
    const el = monthlyBlockRef.current;
    if (!el || typeof window === 'undefined') return;

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          setIsMonthlyInView(entries.some((entry) => entry.isIntersecting));
        },
        { threshold: 0.05 }
      );
      observer.observe(el);
    }

    const onVisibility = () => {
      setIsDocHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const isMonthlyPaused = !isMonthlyInView || isDocHidden;

  const selectedPlan = useMemo(
    () => monthlyPlans.find((plan) => plan.id === selectedPlanId) ?? monthlyPlans[1],
    [selectedPlanId]
  );

  const selectedPlanTitle = t(`pricing.plans.${selectedPlan.id}.title`);

  const buildPlanSummary = useMemo(() => {
    return (planId: string, basePriceAed: number) => {
      const planTitle = t(`pricing.plans.${planId}.title`);
      const ads = includeMetaAds ? metaAdsAddOn.priceAed : 0;
      const reelsTotal = extraReels * extraReelAddOn.unitPriceAed;
      const total = basePriceAed + ads + reelsTotal;
      const advance = Math.round((total * ADVANCE_PERCENT) / 100);
      const remaining = total - advance;

      const parts = [planTitle];
      if (includeMetaAds) parts.push(t('pricing.addons.metaAdsName'));
      if (extraReels > 0) {
        parts.push(
          `${extraReels} ${
            extraReels === 1
              ? t('pricing.addons.extraReelSingular')
              : t('pricing.addons.extraReelPlural')
          }`
        );
      }
      if (includeWebsite) {
        parts.push(t('pricing.addons.websiteSummaryPart'));
      }

      const websiteSuffix = includeWebsite ? t('pricing.addons.websiteQuoteSuffix') : '';

      return {
        total,
        advance,
        remaining,
        summaryLine: `${parts.join(' + ')} = ${formatAed(total)}${t('pricing.period')}${websiteSuffix}`,
      };
    };
  }, [includeMetaAds, extraReels, includeWebsite, t]);

  const monthlyComputation = useMemo(
    () => buildPlanSummary(selectedPlan.id, selectedPlan.priceAed),
    [buildPlanSummary, selectedPlan.id, selectedPlan.priceAed]
  );

  const oneTimeComputation = useMemo(() => {
    const selected = oneTimeProjects.filter((p) => selectedProjectIds.includes(p.id));
    const numericTotal = selected.reduce(
      (sum, item) => sum + (item.startingPriceAed ?? 0),
      0
    );
    const hasCustom = selected.some((item) => item.startingPriceAed === null);

    let priceSummary = t('pricing.oneTime.selectPrompt');
    if (selected.length > 0) {
      if (numericTotal > 0 && hasCustom) {
        priceSummary = t('pricing.oneTime.fromPlusCustom', {
          amount: formatAed(numericTotal),
        });
      } else if (numericTotal > 0) {
        priceSummary = t('pricing.oneTime.fromAmount', {
          amount: formatAed(numericTotal),
        });
      } else {
        priceSummary = t('pricing.oneTime.customQuote');
      }
    }

    return {
      selected,
      numericTotal,
      hasCustom,
      priceSummary,
    };
  }, [selectedProjectIds, t]);

  const handlePlanKeyDown = (e: React.KeyboardEvent<HTMLDivElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIndex = (index + 1) % monthlyPlans.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIndex = (index - 1 + monthlyPlans.length) % monthlyPlans.length;
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      setSelectedPlanId(monthlyPlans[index].id);
      return;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      setSelectedPlanId(monthlyPlans[nextIndex].id);
      cardRefs.current[nextIndex]?.focus();
    }
  };

  const toggleProject = (id: string) => {
    setSelectedProjectIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openModal = (mode: FlowMode) => {
    setModalMode(mode);
    setHasContinued(false);
    setModalMounted(true);
    setModalOpen(true);
  };

  const buildMonthlyMessage = () => {
    const period = t('pricing.period');
    const addOnLines: string[] = [];
    if (includeMetaAds) {
      addOnLines.push(
        `- ${t('pricing.addons.metaAdsName')}: ${formatAed(metaAdsAddOn.priceAed)}${period} (${t('pricing.addons.metaAdsNote')})`
      );
    }
    if (extraReels > 0) {
      addOnLines.push(
        `- ${t('pricing.addons.extraReels')}: ${extraReels} x ${formatAed(extraReelAddOn.unitPriceAed)} = ${formatAed(
          extraReels * extraReelAddOn.unitPriceAed
        )}`
      );
    }
    if (includeWebsite) {
      addOnLines.push(t('messages.monthlyWebsiteLine'));
    }

    const totalLine = `${formatAed(monthlyComputation.total)}${period}${
      includeWebsite ? t('pricing.addons.websiteQuoteSuffix') : ''
    }`;

    const lines = [
      t('messages.monthlyGreeting'),
      '',
      `${t('messages.monthlyPlanLabel')}: ${selectedPlanTitle} (${selectedPlan.price}${period})`,
      ...(addOnLines.length > 0
        ? [`${t('messages.monthlyAddOnsLabel')}:`, ...addOnLines]
        : [`${t('messages.monthlyAddOnsLabel')}: ${t('messages.monthlyAddOnsNone')}`]),
      `${t('messages.monthlyTotalLabel')}: ${totalLine}`,
      '',
      `${t('pricing.modal.nextTitle')}:`,
      t('messages.nextStepA', {
        percent: ADVANCE_PERCENT,
        amount: formatAed(monthlyComputation.advance),
      }),
      t('messages.nextStepB'),
      t('messages.nextStepC'),
      t('messages.nextStepDMonthly', {
        amount: formatAed(monthlyComputation.remaining),
      }),
    ];

    const trimmedName = clientName.trim();
    const trimmedBrand = clientBrand.trim();
    if (trimmedName) lines.push(`${t('messages.clientNameLabel')}: ${trimmedName}`);
    if (trimmedBrand) lines.push(`${t('messages.clientBrandLabel')}: ${trimmedBrand}`);

    return lines.join('\n');
  };

  const buildOneTimeMessage = () => {
    const projectLines =
      oneTimeComputation.selected.length > 0
        ? oneTimeComputation.selected.map(
            (p) =>
              `- ${t(`pricing.oneTime.items.${p.id}.title`)} (${t(`pricing.oneTime.items.${p.id}.price`)})`
          )
        : [`- ${t('messages.oneTimeGeneral')}`];

    const lines = [
      t('messages.oneTimeGreeting'),
      '',
      `${t('messages.oneTimeSelectedLabel')}:`,
      ...projectLines,
      `${t('messages.oneTimeEstimatedLabel')}: ${oneTimeComputation.priceSummary}`,
      `${t('messages.oneTimeTermsLabel')}: ${t('pricing.oneTime.paymentLine', {
        percent: ADVANCE_PERCENT,
        remaining: remainingPercent,
      })}`,
    ];

    const trimmedName = clientName.trim();
    const trimmedBrand = clientBrand.trim();
    if (trimmedName) lines.push(`${t('messages.clientNameLabel')}: ${trimmedName}`);
    if (trimmedBrand) lines.push(`${t('messages.clientBrandLabel')}: ${trimmedBrand}`);

    return lines.join('\n');
  };

  const askQuestionHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    t('messages.askQuestion', { summary: monthlyComputation.summaryLine })
  )}`;

  const modalMessage =
    modalMode === 'monthly' ? buildMonthlyMessage() : buildOneTimeMessage();

  const modalWhatsAppHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    modalMessage
  )}`;

  const modalSubject =
    modalMode === 'monthly'
      ? t('messages.monthlySubject', { plan: selectedPlanTitle })
      : t('messages.oneTimeSubject');

  const modalMailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    modalSubject
  )}&body=${encodeURIComponent(modalMessage)}`;

  const handleSegmentClick = (mode: FlowMode, targetId: string) => {
    setActiveSwitch(mode);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="pricing" className="pt-[48px] pb-[56px] md:pt-[52px] md:pb-[72px] bg-brand-abyss relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-cobalt/10 via-transparent to-brand-cyan/5 pointer-events-none" />

      <div className="container mx-auto max-w-[1120px] px-4 relative z-10">
        {/* Compact Header + Segmented Switch */}
        <div className="text-center mb-5">
          <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1">
            {t('pricing.eyebrow')}
          </p>
          <h2 className="font-bold text-white mb-3">
            {t('pricing.titleStart')}{' '}
            <span className="text-gradient">{t('pricing.titleAccent')}</span>
          </h2>

          <div
            className="inline-flex items-center p-1 rounded-full bg-brand-navy border border-brand-cyan/25"
            role="navigation"
            aria-label={t('pricing.navAria')}
          >
            <a
              href="#monthly-plans"
              onClick={(e) => {
                e.preventDefault();
                handleSegmentClick('monthly', 'monthly-plans');
              }}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                activeSwitch === 'monthly'
                  ? 'bg-brand-cyan text-brand-abyss'
                  : 'text-brand-mist hover:text-white'
              }`}
            >
              {t('pricing.switch.monthly')}
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                handleSegmentClick('one-time', 'projects');
              }}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                activeSwitch === 'one-time'
                  ? 'bg-brand-cyan text-brand-abyss'
                  : 'text-brand-mist hover:text-white'
              }`}
            >
              {t('pricing.switch.oneTime')}
            </a>
          </div>
        </div>

        {/* Monthly Plans Block */}
        <div id="monthly-plans" ref={monthlyBlockRef} className="scroll-mt-24">
          <div className="text-center mb-6">
            <h3 className="text-[30px] leading-tight font-semibold text-white">
              {t('pricing.monthlyBlock.title')}
            </h3>
            <p className="mt-1.5 text-[15px] text-[var(--text-muted)]">
              {t('pricing.monthlyBlock.subtitle')}
            </p>
          </div>

          <div
            role="radiogroup"
            aria-label={t('pricing.switch.monthly')}
            className="grid grid-cols-1 md:grid-cols-3 gap-[22px] max-w-[1120px] mx-auto items-stretch"
          >
            {monthlyPlans.map((plan, index) => {
              const isSelected = selectedPlanId === plan.id;
              const isStandard = Boolean(plan.badge);
              const planDesc = t(`pricing.plans.${plan.id}.description`);
              const planAskHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                t('messages.askQuestion', {
                  summary: buildPlanSummary(plan.id, plan.priceAed).summaryLine,
                })
              )}`;

              return (
                <div
                  key={plan.id}
                  data-spotlight
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedPlanId(plan.id)}
                  onKeyDown={(e) => handlePlanKeyDown(e, index)}
                  className={`spotlight-card plan-soft-card w-full h-full cursor-pointer select-none flex flex-col focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-cyan/70 ${
                    isStandard ? 'plan-soft-card--recommended' : ''
                  } ${isStandard && isMonthlyPaused ? 'is-paused' : ''} ${
                    isSelected ? 'plan-soft-card--selected' : ''
                  }`}
                >
                  {isStandard && (
                    <>
                      <span aria-hidden="true" className="plan-recommended-glows" />
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 360 520"
                        preserveAspectRatio="none"
                        fill="none"
                        className="plan-recommended-curves"
                      >
                        <path
                          d="M-40 90 C 90 10, 220 150, 400 45"
                          stroke="#3FD6FF"
                          strokeWidth="1"
                        />
                        <path
                          d="M-40 165 C 110 85, 250 225, 400 120"
                          stroke="#2BE38B"
                          strokeWidth="1"
                        />
                        <path
                          d="M-40 420 C 120 330, 230 480, 400 370"
                          stroke="#3FD6FF"
                          strokeWidth="1"
                        />
                      </svg>
                      <span aria-hidden="true" className="plan-recommended-sheen" />
                      <span aria-hidden="true" className="plan-recommended-noise" />
                      <span aria-hidden="true" className="plan-recommended-streak" />
                    </>
                  )}
                  <span aria-hidden="true" className="plan-glass-border-glow" />

                  <div className="relative z-[3] flex flex-col flex-1">
                    {/* Top row: round radio + plan name (22px/500) + Recommended pill */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          aria-hidden="true"
                          className={`w-[18px] h-[18px] rounded-full border-[1.5px] flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? 'border-[#3FD6FF] ring-1 ring-[#3FD6FF]/35'
                              : 'border-white/30 bg-transparent'
                          }`}
                        >
                          {isSelected && (
                            <span className="w-[10px] h-[10px] rounded-full bg-[#3FD6FF]" />
                          )}
                        </span>
                        <h3 className="text-[22px] leading-snug font-medium text-white truncate">
                          {t(`pricing.plans.${plan.id}.title`)}
                        </h3>
                      </div>

                      {plan.badge && (
                        <span className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.08] border border-brand-cyan/35 text-white font-medium whitespace-nowrap shrink-0">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#2BE38B]"
                            aria-hidden="true"
                          />
                          <span>{t('pricing.recommended')}</span>
                        </span>
                      )}
                    </div>

                    {/* One-line description (14px muted, max 2 lines) */}
                    <p
                      title={planDesc}
                      className="mt-2 text-[14px] leading-snug text-[var(--text-muted)] line-clamp-2 min-h-[2.6em]"
                    >
                      {planDesc}
                    </p>

                    {/* Price row: AED top-aligned 13px muted, number 56px light (300), two-line suffix 11px muted */}
                    <div className="mt-4 flex items-center gap-2.5 tabular-nums">
                      <div dir="ltr" className="inline-flex items-start shrink-0">
                        <span className="text-[13px] font-normal text-[var(--text-muted)] me-1 mt-1.5">
                          AED
                        </span>
                        <span className="text-[56px] font-light leading-none tracking-[-0.03em] text-white">
                          {plan.priceAed.toLocaleString('en-US')}
                        </span>
                      </div>
                      <div className="flex flex-col text-[11px] leading-[1.3] text-[var(--text-muted)] min-w-0">
                        <span>{t('pricing.periodMonth')}</span>
                        <span>{t('pricing.vatSuffix')}</span>
                      </div>
                    </div>

                    {/* Call to action: full-width Start now, centred small Ask a question, tiny advance note */}
                    <div className="mt-5 flex flex-col items-center">
                      <Button
                        variant={isStandard ? 'cta' : 'shiny'}
                        tone={isStandard ? undefined : 'green'}
                        size="md"
                        fullWidth
                        arrow
                        paused={isStandard ? isMonthlyPaused : undefined}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPlanId(plan.id);
                          openModal('monthly');
                        }}
                        onKeyDown={(e) => e.stopPropagation()}
                      >
                        {t('pricing.summary.startNow')}
                      </Button>

                      <Button
                        variant="shiny"
                        tone="cyan"
                        size="sm"
                        href={planAskHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => e.stopPropagation()}
                        className="mt-2.5"
                      >
                        {t('pricing.summary.askQuestion')}
                      </Button>

                      <p className="mt-2 text-center text-[11px] text-[var(--text-muted)]/80 tabular-nums">
                        {t('pricing.cardAdvanceNote', { percent: ADVANCE_PERCENT })}
                      </p>
                    </div>

                    {/* 1px divider */}
                    <div className="my-5 border-t border-white/[0.1]" />

                    {/* Checklist: bold key-numbers line first, then thin green check icons with 15px text (max 6 lines) */}
                    <p className="text-[15px] font-semibold text-white leading-snug">
                      {t(`pricing.plans.${plan.id}.headline`)}
                    </p>

                    <ul className="mt-3 space-y-2.5 flex-1">
                      {plan.features.slice(0, 6).map((_, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-start gap-2.5 text-[15px] leading-[1.4] text-white/90"
                        >
                          <Check
                            size={16}
                            strokeWidth={1.65}
                            className="text-[#2BE38B] mt-[3px] shrink-0"
                            aria-hidden="true"
                          />
                          <span>
                            {t(`pricing.plans.${plan.id}.features.${featureIndex}`)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compact Checkbox Table for Add-ons (max-width 860px, <= 230px tall on desktop) */}
          <div className="mt-5 max-w-[860px] mx-auto">
            <div className="addon-table-shell">
              {/* Header row (28px, 12px text) */}
              <div className="hidden sm:grid sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_auto] items-center gap-3 px-3.5 h-[28px] border-b border-white/[0.08] text-[12px] font-medium text-[var(--text-muted)]">
                <span>{t('pricing.addons.colAddon')}</span>
                <span>{t('pricing.addons.colDetails')}</span>
                <span className="text-end">{t('pricing.addons.colPrice')}</span>
              </div>

              <div className="divide-y divide-white/[0.07]">
                {/* 1. Meta Ads management */}
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={includeMetaAds}
                  onClick={() => setIncludeMetaAds((prev) => !prev)}
                  className={`w-full min-h-[42px] sm:h-[42px] px-3.5 py-1.5 sm:py-0 grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5 text-start transition-colors rounded-[8px] ${
                    includeMetaAds
                      ? 'bg-[#2BE38B]/[0.07] hover:bg-[#2BE38B]/[0.1]'
                      : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      aria-hidden="true"
                      className={`addon-checkbox ${
                        includeMetaAds ? 'addon-checkbox--checked' : ''
                      }`}
                    >
                      {includeMetaAds && <Check size={12} strokeWidth={3} />}
                    </span>
                    <span className="text-[14px] font-medium text-white truncate">
                      {t('pricing.addons.metaAdsName')}
                    </span>
                  </span>
                  <span className="col-start-1 row-start-2 ps-7 sm:col-start-2 sm:row-start-1 sm:ps-0 text-[12px] text-[var(--text-muted)] truncate">
                    {t('pricing.addons.metaAdsNote')}
                  </span>
                  <span
                    className={`col-start-2 row-start-1 sm:col-start-3 text-end text-[13px] font-medium tabular-nums whitespace-nowrap ${
                      includeMetaAds ? 'text-[#2BE38B]' : 'text-white/90'
                    }`}
                  >
                    {t('pricing.addons.metaAdsPrice')}
                  </span>
                </button>

                {/* 2. Extra reels */}
                <div
                  className={`min-h-[42px] sm:h-[42px] px-3.5 py-1.5 sm:py-0 grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5 transition-colors rounded-[8px] ${
                    extraReels > 0
                      ? 'bg-[#2BE38B]/[0.07] hover:bg-[#2BE38B]/[0.1]'
                      : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={extraReels > 0}
                    onClick={() => setExtraReels((prev) => (prev > 0 ? 0 : 1))}
                    className="flex items-center gap-2.5 min-w-0 text-start"
                  >
                    <span
                      aria-hidden="true"
                      className={`addon-checkbox ${
                        extraReels > 0 ? 'addon-checkbox--checked' : ''
                      }`}
                    >
                      {extraReels > 0 && <Check size={12} strokeWidth={3} />}
                    </span>
                    <span className="text-[14px] font-medium text-white truncate">
                      {t('pricing.addons.extraReels')}
                    </span>
                  </button>

                  <span className="col-start-1 row-start-2 ps-7 sm:col-start-2 sm:row-start-1 sm:ps-0 text-[12px] text-[var(--text-muted)] truncate">
                    {t('pricing.addons.extraReelsNote')}
                  </span>

                  <div className="col-start-2 row-start-1 sm:col-start-3 flex items-center justify-end gap-2 shrink-0">
                    {extraReels > 0 && (
                      <div className="inline-flex items-center gap-1 text-white">
                        <button
                          type="button"
                          onClick={() =>
                            setExtraReels((prev) => Math.max(extraReelAddOn.min, prev - 1))
                          }
                          aria-label={t('pricing.addons.decreaseReels')}
                          className="w-5 h-5 rounded border border-white/25 hover:border-brand-cyan inline-flex items-center justify-center text-white transition-colors"
                        >
                          <Minus size={11} aria-hidden="true" />
                        </button>
                        <span
                          className="w-4 text-center text-xs font-semibold text-white tabular-nums"
                          aria-live="polite"
                        >
                          {extraReels}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setExtraReels((prev) => Math.min(extraReelAddOn.max, prev + 1))
                          }
                          disabled={extraReels >= extraReelAddOn.max}
                          aria-label={t('pricing.addons.increaseReels')}
                          className="w-5 h-5 rounded border border-white/25 hover:border-brand-cyan disabled:opacity-40 inline-flex items-center justify-center text-white transition-colors"
                        >
                          <Plus size={11} aria-hidden="true" />
                        </button>
                      </div>
                    )}
                    <span
                      className={`text-[13px] font-medium tabular-nums whitespace-nowrap ${
                        extraReels > 0 ? 'text-[#2BE38B]' : 'text-white/90'
                      }`}
                    >
                      {t('pricing.addons.extraReelsUnit')}
                    </span>
                  </div>
                </div>

                {/* 3. Website design and development */}
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={includeWebsite}
                  onClick={() => setIncludeWebsite((prev) => !prev)}
                  className={`w-full min-h-[42px] sm:h-[42px] px-3.5 py-1.5 sm:py-0 grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5 text-start transition-colors rounded-[8px] ${
                    includeWebsite
                      ? 'bg-[#2BE38B]/[0.07] hover:bg-[#2BE38B]/[0.1]'
                      : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      aria-hidden="true"
                      className={`addon-checkbox ${
                        includeWebsite ? 'addon-checkbox--checked' : ''
                      }`}
                    >
                      {includeWebsite && <Check size={12} strokeWidth={3} />}
                    </span>
                    <span className="text-[14px] font-medium text-white truncate">
                      {t('pricing.addons.websiteName')}
                    </span>
                  </span>
                  <span className="col-start-1 row-start-2 ps-7 sm:col-start-2 sm:row-start-1 sm:ps-0 text-[12px] text-[var(--text-muted)] truncate">
                    {t('pricing.addons.websiteNote')}
                  </span>
                  <span
                    className={`col-start-2 row-start-1 sm:col-start-3 text-end text-[13px] font-medium tabular-nums whitespace-nowrap ${
                      includeWebsite ? 'text-[#2BE38B]' : 'text-white/90'
                    }`}
                  >
                    {t('pricing.addons.websitePrice')}
                  </span>
                </button>

                {/* Summary row (44px on desktop, two small buttons) */}
                <div className="px-3.5 py-2 sm:py-0 sm:h-[44px] bg-white/[0.02] rounded-b-[12px] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <p className="text-[13px] sm:text-[13.5px] font-semibold text-white tabular-nums truncate min-w-0">
                    {monthlyComputation.summaryLine}
                  </p>

                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      variant="shiny"
                      tone="cyan"
                      size="sm"
                      href={askQuestionHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="!h-[30px] !px-3 !text-[12px]"
                    >
                      <MessageCircle size={12} className="shrink-0" aria-hidden="true" />
                      <span>{t('pricing.summary.askQuestion')}</span>
                    </Button>
                    <Button
                      variant="shiny"
                      tone="green"
                      size="sm"
                      onClick={() => openModal('monthly')}
                      className="!h-[30px] !px-3 !text-[12px]"
                    >
                      {t('pricing.addons.getQuote')}
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-2 text-center text-[11px] text-[var(--text-muted)] tabular-nums">
              {t('pricing.summary.advanceLine', {
                percent: ADVANCE_PERCENT,
                advance: formatAed(monthlyComputation.advance),
              })}
            </p>
          </div>
        </div>
      </div>

      {/* One-time Projects Full-Bleed Band */}
      <div
        id="projects"
        className="mt-[72px] w-full border-y border-brand-cyan/15 bg-brand-navy/55 py-14 md:py-16 px-4 relative z-10 scroll-mt-24"
      >
        <div className="container mx-auto max-w-[1000px]">
          <div className="text-center mb-8">
            <h3 className="text-[28px] leading-tight font-bold text-white">
              {t('pricing.oneTime.title')}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-muted)] max-w-[540px] mx-auto">
              {t('pricing.oneTime.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[940px] mx-auto justify-items-center">
            {oneTimeProjects.map((project) => {
              const isChecked = selectedProjectIds.includes(project.id);
              const IconComponent = projectIcons[project.icon];
              const titleText = t(`pricing.oneTime.items.${project.id}.title`);
              const detailsText = t(`pricing.oneTime.items.${project.id}.details`);
              const priceText = t(`pricing.oneTime.items.${project.id}.price`);

              return (
                <div
                  key={project.id}
                  data-spotlight
                  onClick={() => toggleProject(project.id)}
                  className={`spotlight-card project-glass-card w-full max-w-[300px] min-h-[150px] p-[18px] cursor-pointer flex flex-col justify-between transition-all duration-200 hover:-translate-y-[2px] border ${
                    isChecked
                      ? 'border-brand-cyan/70 ring-1 ring-inset ring-brand-cyan/40'
                      : 'border-white/[0.08] hover:border-brand-cyan/30'
                  }`}
                >
                  <div className="relative z-[3]">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span
                        aria-hidden="true"
                        className={`w-9 h-9 rounded-[12px] border flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-brand-cyan/15 border-brand-cyan/45 text-brand-cyan'
                            : 'bg-white/[0.04] border-white/[0.1] text-brand-cyan'
                        }`}
                      >
                        <IconComponent size={18} />
                      </span>
                    </div>

                    <h4 className="text-[18px] leading-snug font-semibold text-white break-words">
                      {titleText}
                    </h4>
                    <p
                      title={detailsText}
                      className="mt-1 text-[13px] leading-snug text-[var(--text-muted)] truncate"
                    >
                      {detailsText}
                    </p>
                  </div>

                  <Button
                    variant="shiny"
                    tone={isChecked ? 'green' : 'cyan'}
                    size="sm"
                    aria-pressed={isChecked}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleProject(project.id);
                    }}
                    className={`relative z-[3] mt-4 self-start tabular-nums ${
                      isChecked ? 'text-[#A6F7CF]' : 'text-white'
                    }`}
                  >
                    {isChecked && (
                      <Check size={13} strokeWidth={3} className="text-[#2BE38B]" aria-hidden="true" />
                    )}
                    <span>{priceText}</span>
                  </Button>
                </div>
              );
            })}
          </div>

          <div className="mt-7 max-w-[940px] mx-auto pt-4 border-t border-brand-cyan/15">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm font-semibold text-white tabular-nums">
                {oneTimeComputation.selected.length > 0 ? (
                  <>
                    {t('pricing.oneTime.selectedCount', {
                      count: oneTimeComputation.selected.length,
                    })}{' '}
                    <span className="text-brand-cyan font-bold">
                      · {oneTimeComputation.priceSummary}
                    </span>
                  </>
                ) : (
                  <span className="text-[var(--text-muted)] font-medium">
                    {t('pricing.oneTime.selectPrompt')}
                  </span>
                )}
              </p>

              <Button
                variant="shiny"
                tone="green"
                size="sm"
                onClick={() => openModal('one-time')}
                className="shrink-0"
              >
                {t('pricing.oneTime.getQuote')}
              </Button>
            </div>

            <p className="mt-2 text-xs text-[var(--text-muted)]">
              {t('pricing.oneTime.paymentLine', {
                percent: ADVANCE_PERCENT,
                remaining: remainingPercent,
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Pricing note & Collapsible Terms */}
      <div className="container mx-auto max-w-[1120px] px-4 relative z-10">
        <div className="max-w-[720px] mx-auto mt-8 space-y-2.5">
          <p className="text-xs text-[var(--text-muted)] text-center">{t('pricing.note')}</p>

          <div className="glass-card rounded-[22px] overflow-hidden">
            <button
              type="button"
              onClick={() => setTermsOpen((prev) => !prev)}
              aria-expanded={termsOpen}
              aria-controls="pricing-terms-panel"
              className="w-full px-5 py-3 flex items-center justify-between text-start hover:bg-white/[0.03] transition-colors"
            >
              <span className="text-xs sm:text-sm font-semibold text-white">
                {t('pricing.terms.title')}
              </span>
              <ChevronDown
                size={16}
                className={`text-brand-cyan transition-transform duration-200 ${
                  termsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              id="pricing-terms-panel"
              hidden={!termsOpen}
              className="px-4 pb-4 pt-2.5 border-t border-brand-cyan/15"
            >
              <ul className="list-disc ps-5 space-y-1.5 text-xs sm:text-sm text-brand-mist">
                {pricingTerms.map((_, idx) => (
                  <li key={idx}>{t(`pricing.terms.items.${idx}`)}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky summary bar while at least one project is selected */}
      {selectedProjectIds.length > 0 && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-[45] bg-[var(--surface-1)]/95 backdrop-blur-md border-t border-white/[0.1] px-4 py-3">
          <div className="max-w-[640px] mx-auto space-y-1.5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs sm:text-sm font-semibold text-white tabular-nums min-w-0">
                {t('pricing.oneTime.selectedCount', {
                  count: oneTimeComputation.selected.length,
                })}{' '}
                <span className="text-brand-cyan font-bold">
                  · {oneTimeComputation.priceSummary}
                </span>
              </p>
              <Button
                variant="shiny"
                tone="green"
                size="sm"
                onClick={() => openModal('one-time')}
                className="shrink-0"
              >
                {t('pricing.oneTime.getQuote')}
              </Button>
            </div>
            <p className="text-[11px] leading-snug text-[var(--text-muted)]">
              {t('pricing.oneTime.paymentLine', {
                percent: ADVANCE_PERCENT,
                remaining: remainingPercent,
              })}
            </p>
          </div>
        </div>
      )}

      {/* Lazily loaded Start Now / Get a Quote Modal */}
      {modalMounted && (
        <Suspense fallback={null}>
          <PricingQuoteModal
            open={modalOpen}
            onOpenChange={setModalOpen}
            modalMode={modalMode}
            monthlySummaryLine={monthlyComputation.summaryLine}
            monthlyAdvanceAed={monthlyComputation.advance}
            oneTimeCount={oneTimeComputation.selected.length}
            oneTimePriceSummary={oneTimeComputation.priceSummary}
            clientName={clientName}
            onClientNameChange={setClientName}
            clientBrand={clientBrand}
            onClientBrandChange={setClientBrand}
            hasContinued={hasContinued}
            onContinue={() => setHasContinued(true)}
            whatsAppHref={modalWhatsAppHref}
            mailtoHref={modalMailtoHref}
            remainingPercent={remainingPercent}
          />
        </Suspense>
      )}
    </section>
  );
};

export default PackagesSection;
