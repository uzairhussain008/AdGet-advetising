import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Mail,
  MessageCircle,
  Minus,
  Plus,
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

const PackagesSection: React.FC = () => {
  const { t } = useI18n();
  const [activeSwitch, setActiveSwitch] = useState<FlowMode>('monthly');
  const [selectedPlanId, setSelectedPlanId] = useState<string>('monthly-standard');
  const [includeMetaAds, setIncludeMetaAds] = useState<boolean>(false);
  const [extraReels, setExtraReels] = useState<number>(0);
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

  const monthlyComputation = useMemo(() => {
    const base = selectedPlan.priceAed;
    const ads = includeMetaAds ? metaAdsAddOn.priceAed : 0;
    const reelsTotal = extraReels * extraReelAddOn.unitPriceAed;
    const total = base + ads + reelsTotal;
    const advance = Math.round((total * ADVANCE_PERCENT) / 100);
    const remaining = total - advance;

    const parts = [selectedPlanTitle];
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

    return {
      total,
      advance,
      remaining,
      summaryLine: `${parts.join(' + ')} = ${formatAed(total)}${t('pricing.period')}`,
    };
  }, [selectedPlan, selectedPlanTitle, includeMetaAds, extraReels, t]);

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

    const lines = [
      t('messages.monthlyGreeting'),
      '',
      `${t('messages.monthlyPlanLabel')}: ${selectedPlanTitle} (${selectedPlan.price}${period})`,
      ...(addOnLines.length > 0
        ? [`${t('messages.monthlyAddOnsLabel')}:`, ...addOnLines]
        : [`${t('messages.monthlyAddOnsLabel')}: ${t('messages.monthlyAddOnsNone')}`]),
      `${t('messages.monthlyTotalLabel')}: ${formatAed(monthlyComputation.total)}${period}`,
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
    <section id="pricing" className="py-[56px] md:py-[88px] px-4 bg-brand-abyss relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-cobalt/10 via-transparent to-brand-cyan/5 pointer-events-none" />

      <div className="container mx-auto max-w-[1120px] relative z-10">
        {/* Compact Header + Segmented Switch */}
        <div className="text-center mb-6">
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
              href="#one-time-projects"
              onClick={(e) => {
                e.preventDefault();
                handleSegmentClick('one-time', 'one-time-projects');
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

                  <ul className="space-y-1.5">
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
                </div>
              );
            })}
          </div>

          {/* Minimal Add-ons + Slim Summary Bar (<120px on desktop) */}
          <div className="mt-5 max-w-[1000px] mx-auto border-t border-brand-cyan/15">
            {/* Slim Add-ons Row */}
            <div className="py-2.5 flex flex-wrap items-center justify-between gap-3 text-[14px] border-b border-brand-cyan/15">
              <span className="font-medium text-brand-mist shrink-0">
                {t('pricing.addons.label')}
              </span>

              <div className="flex flex-wrap items-center gap-4">
                <label
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border cursor-pointer transition-colors ${
                    includeMetaAds
                      ? 'border-[#2BE38B] text-white'
                      : 'border-brand-cyan/25 text-brand-mist hover:border-brand-cyan/50 hover:text-white'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={includeMetaAds}
                    onChange={(e) => setIncludeMetaAds(e.target.checked)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                      includeMetaAds
                        ? 'bg-[#2BE38B] border-[#2BE38B] text-[#04152A]'
                        : 'border-brand-mist/60 bg-transparent'
                    }`}
                  >
                    {includeMetaAds && <Check size={10} strokeWidth={3} />}
                  </span>
                  <span className="tabular-nums whitespace-nowrap">
                    {t('pricing.addons.metaAdsPill')}
                  </span>
                </label>

                <div className="inline-flex items-center gap-2 text-white whitespace-nowrap">
                  <span className="text-brand-mist">{t('pricing.addons.extraReels')}</span>
                  <button
                    type="button"
                    onClick={() => setExtraReels((prev) => Math.max(extraReelAddOn.min, prev - 1))}
                    disabled={extraReels <= extraReelAddOn.min}
                    aria-label={t('pricing.addons.decreaseReels')}
                    className="w-6 h-6 rounded-full border border-brand-cyan/30 hover:border-brand-cyan disabled:opacity-40 inline-flex items-center justify-center text-white transition-colors"
                  >
                    <Minus size={12} aria-hidden="true" />
                  </button>
                  <span
                    className="w-4 text-center font-semibold text-white tabular-nums"
                    aria-live="polite"
                  >
                    {extraReels}
                  </span>
                  <button
                    type="button"
                    onClick={() => setExtraReels((prev) => Math.min(extraReelAddOn.max, prev + 1))}
                    disabled={extraReels >= extraReelAddOn.max}
                    aria-label={t('pricing.addons.increaseReels')}
                    className="w-6 h-6 rounded-full border border-brand-cyan/30 hover:border-brand-cyan disabled:opacity-40 inline-flex items-center justify-center text-white transition-colors"
                  >
                    <Plus size={12} aria-hidden="true" />
                  </button>
                  <span className="text-brand-mist tabular-nums">
                    · {t('pricing.addons.extraReelsUnit')}
                  </span>
                </div>
              </div>
            </div>

            {/* Slim Summary Row */}
            <div className="pt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <p className="text-[14px] sm:text-base font-bold text-white tabular-nums">
                {monthlyComputation.summaryLine}
              </p>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => openModal('monthly')}
                  className="inline-flex items-center justify-center h-[38px] px-5 rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-sm transition-colors whitespace-nowrap"
                >
                  {t('pricing.summary.startNow')}
                </button>
                <a
                  href={askQuestionHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-[38px] px-2 text-sm font-medium text-brand-mist hover:text-brand-cyan transition-colors whitespace-nowrap"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>{t('pricing.summary.askQuestion')}</span>
                </a>
              </div>
            </div>

            <p className="mt-1.5 text-xs text-white/80 tabular-nums">
              {t('pricing.summary.advanceLine', {
                percent: ADVANCE_PERCENT,
                advance: formatAed(monthlyComputation.advance),
              })}
            </p>
          </div>
        </div>

        {/* One-time Projects Clean Single-Column List */}
        <div id="one-time-projects" className="scroll-mt-24 mt-10 max-w-[720px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-3">
            <h3 className="text-lg font-bold text-white">{t('pricing.oneTime.title')}</h3>
            <p className="text-xs text-brand-mist">{t('pricing.oneTime.subtitle')}</p>
          </div>

          <div className="divide-y divide-brand-cyan/15 border-y border-brand-cyan/15">
            {oneTimeProjects.map((project) => {
              const isChecked = selectedProjectIds.includes(project.id);
              return (
                <label
                  key={project.id}
                  className="flex items-center justify-between gap-4 min-h-[48px] py-2 cursor-pointer group hover:bg-white/[0.02] transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleProject(project.id)}
                    className="sr-only"
                  />

                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      aria-hidden="true"
                      className={`w-[18px] h-[18px] rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isChecked
                          ? 'bg-[#2BE38B] border-[#2BE38B] text-[#04152A]'
                          : 'border-brand-mist/60 group-hover:border-brand-cyan bg-transparent'
                      }`}
                    >
                      {isChecked && <Check size={11} strokeWidth={3} />}
                    </span>

                    <div className="min-w-0">
                      <p className="text-[16px] leading-tight font-medium text-white truncate">
                        {t(`pricing.oneTime.items.${project.id}.title`)}
                      </p>
                      <p className="text-[13px] leading-tight text-brand-mist mt-0.5 truncate">
                        {t(`pricing.oneTime.items.${project.id}.details`)}
                      </p>
                    </div>
                  </div>

                  <span className="text-[14px] font-medium text-brand-cyan tabular-nums whitespace-nowrap shrink-0">
                    {t(`pricing.oneTime.items.${project.id}.price`)}
                  </span>
                </label>
              );
            })}
          </div>

          <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <p className="text-sm font-semibold text-white tabular-nums">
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
              className="inline-flex items-center justify-center h-[38px] px-5 rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              {t('pricing.oneTime.getQuote')}
            </button>
          </div>

          <p className="mt-1.5 text-xs text-brand-mist">
            {t('pricing.oneTime.paymentLine', {
              percent: ADVANCE_PERCENT,
              remaining: remainingPercent,
            })}
          </p>
        </div>

        {/* Pricing note & Collapsible Draft Terms */}
        <div className="max-w-[720px] mx-auto mt-6 space-y-2.5">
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
