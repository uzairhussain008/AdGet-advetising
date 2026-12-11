import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Film,
  Globe,
  LayoutGrid,
  Mail,
  MessageCircle,
  Minus,
  Palette,
  PenTool,
  Plus,
  Search,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  draftPricingTerms,
  extraReelAddOn,
  formatAed,
  metaAdsAddOn,
  monthlyPlans,
  oneTimeProjects,
  type OneTimeProject,
} from '@/data/pricing';
import {
  ADVANCE_PERCENT,
  CONTACT_EMAIL,
  PAYMENT_METHODS,
  WHATSAPP_NUMBER,
} from '@/data/site';
import { sanitizeHref } from '@/lib/supabase';
import { useI18n } from '@/i18n/useI18n';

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
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalMode, setModalMode] = useState<FlowMode>('monthly');
  const [clientName, setClientName] = useState<string>('');
  const [clientBrand, setClientBrand] = useState<string>('');
  const [hasContinued, setHasContinued] = useState<boolean>(false);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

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
    <section id="pricing" className="py-[56px] md:py-[88px] bg-brand-abyss relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-cobalt/10 via-transparent to-brand-cyan/5 pointer-events-none" />

      <div className="container mx-auto max-w-[1120px] px-4 relative z-10">
        {/* Compact Header + Segmented Switch */}
        <div className="text-center mb-8">
          <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1.5">
            {t('pricing.eyebrow')}
          </p>
          <h2 className="font-bold text-white mb-4">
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
        <div id="monthly-plans" className="scroll-mt-24">
          <div className="text-center mb-6">
            <h3 className="text-[28px] leading-tight font-bold text-white">
              {t('pricing.monthlyBlock.title')}
            </h3>
            <p className="mt-1.5 text-sm text-brand-mist">
              {t('pricing.monthlyBlock.subtitle')}
            </p>
          </div>

          <div
            role="radiogroup"
            aria-label={t('pricing.switch.monthly')}
            className="grid grid-cols-1 md:grid-cols-3 gap-[20px] max-w-[1000px] mx-auto justify-items-center"
          >
            {monthlyPlans.map((plan, index) => {
              const isSelected = selectedPlanId === plan.id;
              const isStandard = Boolean(plan.badge);

              return (
                <div
                  key={plan.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedPlanId(plan.id)}
                  onKeyDown={(e) => handlePlanKeyDown(e, index)}
                  className={`w-full max-w-[320px] p-[24px] rounded-[16px] cursor-pointer select-none transition-all duration-200 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan ${
                    isStandard
                      ? `bg-brand-navy border ${
                          isSelected
                            ? 'border-brand-cyan ring-2 ring-brand-cyan shadow-[0_0_28px_rgba(63,214,255,0.28)]'
                            : 'border-brand-cyan/60 shadow-[0_0_22px_rgba(63,214,255,0.16)] hover:border-brand-cyan'
                        }`
                      : `bg-brand-navy border ${
                          isSelected
                            ? 'border-brand-cyan ring-2 ring-brand-cyan'
                            : 'border-brand-cyan/15 hover:border-brand-cyan/40'
                        }`
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'border-brand-cyan bg-brand-cyan/20'
                            : 'border-brand-mist/50 bg-transparent'
                        }`}
                      >
                        {isSelected && <span className="w-2 h-2 rounded-full bg-brand-cyan" />}
                      </span>
                      <h3 className="text-[18px] leading-snug font-semibold text-white truncate">
                        {t(`pricing.plans.${plan.id}.title`)}
                      </h3>
                    </div>

                    {plan.badge && (
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-brand-cyan text-brand-abyss font-semibold whitespace-nowrap shrink-0">
                        {t('pricing.recommended')}
                      </span>
                    )}
                  </div>

                  <p className="text-[14px] text-brand-mist mb-3 truncate">
                    {t(`pricing.plans.${plan.id}.description`)}
                  </p>

                  <div className="flex items-baseline gap-1.5 tabular-nums">
                    <span className="text-[36px] leading-none font-bold text-white">
                      {plan.price}
                    </span>
                    <span className="text-[14px] text-brand-mist">{t('pricing.period')}</span>
                  </div>

                  <div className="my-3.5 border-t border-brand-cyan/15" />

                  <p className="text-[14px] font-bold text-white mb-2.5">
                    {t(`pricing.plans.${plan.id}.headline`)}
                  </p>

                  <ul className="space-y-1.5 flex-1">
                    {plan.features.map((_, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start gap-2 text-[14px] leading-snug text-white/90"
                      >
                        <Check
                          size={14}
                          className="text-[#2BE38B] mt-1 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{t(`pricing.plans.${plan.id}.features.${featureIndex}`)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-brand-cyan/15">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPlanId(plan.id);
                          openModal('monthly');
                        }}
                        onKeyDown={(e) => e.stopPropagation()}
                        className="flex-1 min-w-[112px] min-h-[38px] inline-flex items-center justify-center px-3.5 py-1.5 rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-xs sm:text-[13px] text-center leading-tight transition-colors"
                      >
                        {t('pricing.summary.startNow')}
                      </button>
                      <a
                        href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                          t('messages.askQuestion', {
                            summary: buildPlanSummary(plan.id, plan.priceAed).summaryLine,
                          })
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => e.stopPropagation()}
                        className="flex-1 min-w-[112px] min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full border border-brand-cyan/35 hover:border-brand-cyan text-white hover:text-brand-cyan font-medium text-xs sm:text-[13px] text-center leading-tight transition-colors"
                      >
                        <MessageCircle size={13} className="shrink-0" aria-hidden="true" />
                        <span>{t('pricing.summary.askQuestion')}</span>
                      </a>
                    </div>
                    <p className="mt-2 text-center text-[11px] text-brand-mist tabular-nums">
                      {t('pricing.cardAdvanceNote', { percent: ADVANCE_PERCENT })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Vertical Hairline-Divided Add-ons List + Summary Bar */}
          <div className="mt-8 max-w-[1000px] mx-auto">
            <p className="text-sm font-medium text-brand-mist mb-2.5">
              {t('pricing.addons.label')}
            </p>

            <div className="divide-y divide-brand-cyan/15 border-y border-brand-cyan/15">
              {/* 1. Meta Ads management */}
              <button
                type="button"
                role="checkbox"
                aria-checked={includeMetaAds}
                onClick={() => setIncludeMetaAds((prev) => !prev)}
                className="w-full py-3 flex items-center justify-between gap-4 text-start hover:bg-white/[0.02] transition-colors"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    aria-hidden="true"
                    className={`w-[18px] h-[18px] rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      includeMetaAds
                        ? 'bg-[#2BE38B] border-[#2BE38B] text-[#04152A]'
                        : 'border-brand-mist/60 bg-transparent'
                    }`}
                  >
                    {includeMetaAds && <Check size={11} strokeWidth={3} />}
                  </span>
                  <span className="min-w-0 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="text-[15px] font-medium text-white">
                      {t('pricing.addons.metaAdsName')}
                    </span>
                    <span className="text-[13px] text-brand-mist">
                      · {t('pricing.addons.metaAdsNote')}
                    </span>
                  </span>
                </span>
                <span className="text-[14px] font-medium text-brand-cyan tabular-nums whitespace-nowrap shrink-0">
                  {t('pricing.addons.metaAdsPrice')}
                </span>
              </button>

              {/* 2. Extra reels */}
              <div className="py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 hover:bg-white/[0.02] transition-colors">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={extraReels > 0}
                  onClick={() => setExtraReels((prev) => (prev > 0 ? 0 : 1))}
                  className="flex items-center gap-3 min-w-0 flex-1 text-start"
                >
                  <span
                    aria-hidden="true"
                    className={`w-[18px] h-[18px] rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      extraReels > 0
                        ? 'bg-[#2BE38B] border-[#2BE38B] text-[#04152A]'
                        : 'border-brand-mist/60 bg-transparent'
                    }`}
                  >
                    {extraReels > 0 && <Check size={11} strokeWidth={3} />}
                  </span>
                  <span className="min-w-0 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="text-[15px] font-medium text-white">
                      {t('pricing.addons.extraReels')}
                    </span>
                    <span className="text-[13px] text-brand-mist">
                      · {t('pricing.addons.extraReelsNote')}
                    </span>
                  </span>
                </button>

                <div className="flex items-center gap-3 shrink-0 ms-auto">
                  {extraReels > 0 && (
                    <div className="inline-flex items-center gap-1.5 text-white">
                      <button
                        type="button"
                        onClick={() => setExtraReels((prev) => Math.max(extraReelAddOn.min, prev - 1))}
                        aria-label={t('pricing.addons.decreaseReels')}
                        className="w-6 h-6 rounded-full border border-brand-cyan/35 hover:border-brand-cyan inline-flex items-center justify-center text-white transition-colors"
                      >
                        <Minus size={12} aria-hidden="true" />
                      </button>
                      <span
                        className="w-5 text-center text-sm font-semibold text-white tabular-nums"
                        aria-live="polite"
                      >
                        {extraReels}
                      </span>
                      <button
                        type="button"
                        onClick={() => setExtraReels((prev) => Math.min(extraReelAddOn.max, prev + 1))}
                        disabled={extraReels >= extraReelAddOn.max}
                        aria-label={t('pricing.addons.increaseReels')}
                        className="w-6 h-6 rounded-full border border-brand-cyan/35 hover:border-brand-cyan disabled:opacity-40 inline-flex items-center justify-center text-white transition-colors"
                      >
                        <Plus size={12} aria-hidden="true" />
                      </button>
                    </div>
                  )}
                  <span className="text-[14px] font-medium text-brand-cyan tabular-nums whitespace-nowrap">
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
                className="w-full py-3 flex items-center justify-between gap-4 text-start hover:bg-white/[0.02] transition-colors"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    aria-hidden="true"
                    className={`w-[18px] h-[18px] rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      includeWebsite
                        ? 'bg-[#2BE38B] border-[#2BE38B] text-[#04152A]'
                        : 'border-brand-mist/60 bg-transparent'
                    }`}
                  >
                    {includeWebsite && <Check size={11} strokeWidth={3} />}
                  </span>
                  <span className="min-w-0 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="text-[15px] font-medium text-white">
                      {t('pricing.addons.websiteName')}
                    </span>
                    <span className="text-[13px] text-brand-mist">
                      · {t('pricing.addons.websiteNote')}
                    </span>
                  </span>
                </span>
                <span className="text-[14px] font-medium text-brand-cyan tabular-nums whitespace-nowrap shrink-0">
                  {t('pricing.addons.websitePrice')}
                </span>
              </button>
            </div>

            {/* Two actions under add-ons list */}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                href={askQuestionHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-full border border-brand-cyan/35 hover:border-brand-cyan text-white hover:text-brand-cyan text-sm font-medium transition-colors whitespace-nowrap"
              >
                <MessageCircle size={14} className="shrink-0" aria-hidden="true" />
                <span>{t('pricing.summary.askQuestion')}</span>
              </a>
              <button
                type="button"
                onClick={() => openModal('monthly')}
                className="inline-flex items-center justify-center min-h-[38px] px-5 py-1.5 rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-sm transition-colors whitespace-nowrap"
              >
                {t('pricing.addons.getQuote')}
              </button>
            </div>

            {/* Slim Summary Line + Full Payment Line */}
            <div className="mt-4 pt-3 border-t border-brand-cyan/15">
              <p className="text-[14px] sm:text-base font-bold text-white tabular-nums">
                {monthlyComputation.summaryLine}
              </p>

              <p className="mt-1.5 text-xs text-white/80 tabular-nums">
                {t('pricing.summary.advanceLine', {
                  percent: ADVANCE_PERCENT,
                  advance: formatAed(monthlyComputation.advance),
                })}
              </p>
            </div>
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
            <p className="mt-2 text-sm text-brand-mist max-w-[540px] mx-auto">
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
                  onClick={() => toggleProject(project.id)}
                  className={`w-full max-w-[300px] min-h-[150px] p-[18px] rounded-[16px] bg-brand-abyss/90 cursor-pointer flex flex-col justify-between transition-all duration-200 hover:-translate-y-[2px] ${
                    isChecked
                      ? 'border border-brand-cyan shadow-[0_0_24px_rgba(63,214,255,0.22)]'
                      : 'border border-brand-cyan/20 hover:border-brand-cyan/50'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span
                        aria-hidden="true"
                        className={`w-9 h-9 rounded-[10px] border flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-brand-cyan/20 border-brand-cyan/45 text-brand-cyan'
                            : 'bg-brand-navy border-brand-cyan/20 text-brand-cyan'
                        }`}
                      >
                        <IconComponent size={18} />
                      </span>

                      {isChecked && (
                        <span
                          aria-hidden="true"
                          className="w-6 h-6 rounded-full bg-[#2BE38B] text-[#04152A] flex items-center justify-center shrink-0 shadow-sm"
                        >
                          <Check size={14} strokeWidth={3} />
                        </span>
                      )}
                    </div>

                    <h4 className="text-[17px] leading-snug font-semibold text-white break-words">
                      {titleText}
                    </h4>
                    <p
                      title={detailsText}
                      className="mt-1 text-[13px] leading-snug text-brand-mist truncate"
                    >
                      {detailsText}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-pressed={isChecked}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleProject(project.id);
                    }}
                    className={`mt-4 self-start inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-[13px] tabular-nums whitespace-nowrap transition-colors ${
                      isChecked
                        ? 'bg-[#2BE38B] border-[#2BE38B] text-[#04152A] font-semibold hover:bg-[#12B76A] hover:border-[#12B76A]'
                        : 'bg-brand-navy/80 border-brand-cyan/35 text-brand-cyan font-medium hover:border-brand-cyan hover:text-white'
                    }`}
                  >
                    {isChecked && <Check size={13} strokeWidth={3} aria-hidden="true" />}
                    <span>{priceText}</span>
                  </button>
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
                  <span className="text-brand-mist font-medium">
                    {t('pricing.oneTime.selectPrompt')}
                  </span>
                )}
              </p>

              <button
                type="button"
                onClick={() => openModal('one-time')}
                className="inline-flex items-center justify-center h-[38px] px-5 rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                {t('pricing.oneTime.getQuote')}
              </button>
            </div>

            <p className="mt-2 text-xs text-brand-mist">
              {t('pricing.oneTime.paymentLine', {
                percent: ADVANCE_PERCENT,
                remaining: remainingPercent,
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Pricing note & Collapsible Draft Terms */}
      <div className="container mx-auto max-w-[1120px] px-4 relative z-10">
        <div className="max-w-[720px] mx-auto mt-8 space-y-2.5">
          <p className="text-xs text-brand-mist text-center">{t('pricing.note')}</p>

          <div className="rounded-xl border border-brand-cyan/20 bg-brand-navy overflow-hidden">
            <button
              type="button"
              onClick={() => setTermsOpen((prev) => !prev)}
              aria-expanded={termsOpen}
              aria-controls="pricing-terms-panel"
              className="w-full px-4 py-2.5 flex items-center justify-between text-start hover:bg-brand-cyan/[0.04] transition-colors"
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
              className="px-4 pb-4 pt-2.5 border-t border-brand-cyan/15 space-y-2.5"
            >
              <ul className="list-disc ps-5 space-y-1 text-xs sm:text-sm text-brand-mist">
                {draftPricingTerms.map((_, idx) => (
                  <li key={idx}>{t(`pricing.terms.items.${idx}`)}</li>
                ))}
              </ul>
              <p className="text-xs text-brand-mist/85 pt-2 border-t border-brand-cyan/10">
                {t('pricing.terms.placeholder')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky summary bar while at least one project is selected */}
      {selectedProjectIds.length > 0 && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-[45] bg-brand-navy/95 backdrop-blur-md border-t border-brand-cyan/30 px-4 py-3 shadow-[0_-8px_28px_rgba(4,21,42,0.75)]">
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
              <button
                type="button"
                onClick={() => openModal('one-time')}
                className="inline-flex items-center justify-center h-[36px] px-4 rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0"
              >
                {t('pricing.oneTime.getQuote')}
              </button>
            </div>
            <p className="text-[11px] leading-snug text-brand-mist">
              {t('pricing.oneTime.paymentLine', {
                percent: ADVANCE_PERCENT,
                remaining: remainingPercent,
              })}
            </p>
          </div>
        </div>
      )}

      {/* Start Now / Get a Quote Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="bg-brand-navy border border-brand-cyan/30 text-white max-w-lg rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white">
              {t('pricing.modal.title')}
            </DialogTitle>
            <DialogDescription className="text-sm text-brand-mist">
              {modalMode === 'monthly'
                ? monthlyComputation.summaryLine
                : t('pricing.modal.oneTimeDesc', {
                    count: oneTimeComputation.selected.length,
                    summary: oneTimeComputation.priceSummary,
                  })}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="quote-client-name"
                  className="block text-xs font-medium text-brand-mist mb-1"
                >
                  {t('pricing.modal.nameLabel')}
                </label>
                <input
                  id="quote-client-name"
                  type="text"
                  maxLength={80}
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder={t('pricing.modal.namePlaceholder')}
                  className="w-full min-h-[42px] rounded-xl bg-brand-abyss/80 border border-brand-cyan/25 px-3.5 py-2 text-sm text-white placeholder:text-brand-mist/55 focus:border-brand-cyan focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="quote-client-brand"
                  className="block text-xs font-medium text-brand-mist mb-1"
                >
                  {t('pricing.modal.brandLabel')}
                </label>
                <input
                  id="quote-client-brand"
                  type="text"
                  maxLength={80}
                  value={clientBrand}
                  onChange={(e) => setClientBrand(e.target.value)}
                  placeholder={t('pricing.modal.brandPlaceholder')}
                  className="w-full min-h-[42px] rounded-xl bg-brand-abyss/80 border border-brand-cyan/25 px-3.5 py-2 text-sm text-white placeholder:text-brand-mist/55 focus:border-brand-cyan focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={modalWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setHasContinued(true)}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-sm px-4 py-3 transition-colors"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>{t('pricing.modal.whatsapp')}</span>
              </a>

              <a
                href={modalMailtoHref}
                onClick={() => setHasContinued(true)}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-brand-cyan/40 bg-brand-abyss hover:border-brand-cyan text-white font-semibold text-sm px-4 py-3 transition-colors"
              >
                <Mail size={18} aria-hidden="true" />
                <span>{t('pricing.modal.email')}</span>
              </a>
            </div>

            {hasContinued && (
              <div className="rounded-xl bg-brand-abyss/80 border border-brand-cyan/25 p-4 space-y-2.5">
                <h4 className="text-sm font-bold text-brand-cyan">{t('pricing.modal.nextTitle')}</h4>
                <ol className="space-y-2 text-xs sm:text-sm text-white/90">
                  <li>
                    <span className="font-semibold text-white">(a)</span>{' '}
                    {t('pricing.modal.stepA', { percent: ADVANCE_PERCENT })}
                    {modalMode === 'monthly'
                      ? ` (${formatAed(monthlyComputation.advance)})`
                      : ''}
                    .{' '}
                    {PAYMENT_METHODS.length === 0 ? (
                      <span className="text-brand-mist">
                        {t('pricing.modal.stepADetailsFallback')}
                      </span>
                    ) : (
                      <ul className="mt-1.5 space-y-1 ps-4">
                        {PAYMENT_METHODS.map((method) => {
                          const safeMethodUrl = sanitizeHref(method.url);
                          return (
                            <li key={method.label} className="text-xs text-brand-mist">
                              <span className="font-medium text-white">{method.label}:</span>{' '}
                              {method.details}
                              {safeMethodUrl && (
                                <>
                                  {' '}
                                  <a
                                    href={safeMethodUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-brand-cyan underline hover:text-white"
                                  >
                                    {t('pricing.modal.payLink')}
                                  </a>
                                </>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                  <li>
                    <span className="font-semibold text-white">(b)</span>{' '}
                    {t('pricing.modal.stepB')}
                  </li>
                  <li>
                    <span className="font-semibold text-white">(c)</span>{' '}
                    {t('pricing.modal.stepC')}
                  </li>
                  <li>
                    <span className="font-semibold text-white">(d)</span>{' '}
                    {modalMode === 'monthly'
                      ? t('pricing.modal.stepDMonthly')
                      : t('pricing.modal.stepDOneTime', { remaining: remainingPercent })}
                  </li>
                </ol>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default PackagesSection;
