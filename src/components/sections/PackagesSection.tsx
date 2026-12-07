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
  draftTermsPlaceholder,
  extraReelAddOn,
  formatAed,
  metaAdsAddOn,
  monthlyPlans,
  oneTimeProjects,
  pricingNote,
  type OneTimeProject,
} from '@/data/pricing';
import {
  ADVANCE_PERCENT,
  CONTACT_EMAIL,
  PAYMENT_METHODS,
  WHATSAPP_NUMBER,
} from '@/data/site';
import { sanitizeHref } from '@/lib/supabase';

type FlowMode = 'monthly' | 'one-time';

const projectIcons: Record<OneTimeProject['icon'], React.ReactNode> = {
  logo: <PenTool size={16} className="text-brand-cyan shrink-0" aria-hidden="true" />,
  brand: <Palette size={16} className="text-brand-cyan shrink-0" aria-hidden="true" />,
  templates: <LayoutGrid size={16} className="text-brand-cyan shrink-0" aria-hidden="true" />,
  reel: <Film size={16} className="text-brand-cyan shrink-0" aria-hidden="true" />,
  seo: <Search size={16} className="text-brand-cyan shrink-0" aria-hidden="true" />,
  website: <Globe size={16} className="text-brand-cyan shrink-0" aria-hidden="true" />,
};

const remainingPercent = 100 - ADVANCE_PERCENT;
const whatsappDigits = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');

const PackagesSection: React.FC = () => {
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

  const monthlyComputation = useMemo(() => {
    const base = selectedPlan.priceAed;
    const ads = includeMetaAds ? metaAdsAddOn.priceAed : 0;
    const reelsTotal = extraReels * extraReelAddOn.unitPriceAed;
    const total = base + ads + reelsTotal;
    const advance = Math.round((total * ADVANCE_PERCENT) / 100);
    const remaining = total - advance;

    const parts = [selectedPlan.title];
    if (includeMetaAds) parts.push('Meta Ads management');
    if (extraReels > 0) {
      parts.push(`${extraReels} ${extraReels === 1 ? 'extra reel' : 'extra reels'}`);
    }

    return {
      total,
      advance,
      remaining,
      summaryLine: `${parts.join(' + ')} = ${formatAed(total)} /month`,
    };
  }, [selectedPlan, includeMetaAds, extraReels]);

  const oneTimeComputation = useMemo(() => {
    const selected = oneTimeProjects.filter((p) => selectedProjectIds.includes(p.id));
    const numericTotal = selected.reduce(
      (sum, item) => sum + (item.startingPriceAed ?? 0),
      0
    );
    const hasCustom = selected.some((item) => item.startingPriceAed === null);

    let priceSummary = 'Select projects above';
    if (selected.length > 0) {
      if (numericTotal > 0 && hasCustom) {
        priceSummary = `from ${formatAed(numericTotal)} + custom quote`;
      } else if (numericTotal > 0) {
        priceSummary = `from ${formatAed(numericTotal)}`;
      } else {
        priceSummary = 'Custom quote';
      }
    }

    return {
      selected,
      numericTotal,
      hasCustom,
      priceSummary,
    };
  }, [selectedProjectIds]);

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

  const buildMonthlyMessage = (includeContactDetails: boolean) => {
    const addOnLines: string[] = [];
    if (includeMetaAds) {
      addOnLines.push(`- Meta Ads management: ${formatAed(metaAdsAddOn.priceAed)} /month (ad budget separate)`);
    }
    if (extraReels > 0) {
      addOnLines.push(
        `- Extra reels: ${extraReels} x ${formatAed(extraReelAddOn.unitPriceAed)} = ${formatAed(
          extraReels * extraReelAddOn.unitPriceAed
        )}`
      );
    }

    const lines = [
      `Hi AdGet Advertising, I'd like to get started with a monthly plan.`,
      '',
      `Plan: ${selectedPlan.title} (${selectedPlan.price}${selectedPlan.period})`,
      ...(addOnLines.length > 0 ? ['Add-ons:', ...addOnLines] : ['Add-ons: None']),
      `Monthly total: ${formatAed(monthlyComputation.total)} /month`,
      `${ADVANCE_PERCENT}% advance: ${formatAed(monthlyComputation.advance)}`,
      `Remaining ${remainingPercent}% after delivery: ${formatAed(monthlyComputation.remaining)}`,
    ];

    if (includeContactDetails) {
      const trimmedName = clientName.trim();
      const trimmedBrand = clientBrand.trim();
      if (trimmedName) lines.push(`Name: ${trimmedName}`);
      if (trimmedBrand) lines.push(`Brand: ${trimmedBrand}`);
    }

    return lines.join('\n');
  };

  const buildOneTimeMessage = () => {
    const projectLines =
      oneTimeComputation.selected.length > 0
        ? oneTimeComputation.selected.map((p) => `- ${p.title} (${p.price})`)
        : ['- General one-time project quote'];

    const lines = [
      `Hi AdGet Advertising, I'd like a quote for one-time projects.`,
      '',
      'Selected projects:',
      ...projectLines,
      `Estimated total: ${oneTimeComputation.priceSummary}`,
      `Payment terms: ${ADVANCE_PERCENT}% advance to start, remaining ${remainingPercent}% on completion.`,
    ];

    const trimmedName = clientName.trim();
    const trimmedBrand = clientBrand.trim();
    if (trimmedName) lines.push(`Name: ${trimmedName}`);
    if (trimmedBrand) lines.push(`Brand: ${trimmedBrand}`);

    return lines.join('\n');
  };

  const askQuestionHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    `Hi AdGet Advertising, I have a question about this selection:\n${monthlyComputation.summaryLine}`
  )}`;

  const modalMessage =
    modalMode === 'monthly' ? buildMonthlyMessage(true) : buildOneTimeMessage();

  const modalWhatsAppHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    modalMessage
  )}`;

  const modalSubject =
    modalMode === 'monthly'
      ? `Plan request: ${selectedPlan.title}`
      : 'Project quote request';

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
            Pricing &amp; plans
          </p>
          <h2 className="font-bold text-white mb-4">
            Pick how you want to <span className="text-gradient">work</span>
          </h2>

          <div
            className="inline-flex items-center p-1 rounded-full bg-brand-navy border border-brand-cyan/25"
            role="navigation"
            aria-label="Pricing sections"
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
              Monthly plans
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
              One-time projects
            </a>
          </div>
        </div>

        {/* Monthly Plans Block */}
        <div id="monthly-plans" className="scroll-mt-24">
          <div
            role="radiogroup"
            aria-label="Monthly plans"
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
                        {plan.title}
                      </h3>
                    </div>

                    {plan.badge && (
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-brand-cyan text-brand-abyss font-semibold whitespace-nowrap shrink-0">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-[14px] text-brand-mist mb-3 truncate">{plan.description}</p>

                  <div className="flex items-baseline gap-1.5 tabular-nums">
                    <span className="text-[36px] leading-none font-bold text-white">
                      {plan.price}
                    </span>
                    <span className="text-[14px] text-brand-mist">{plan.period}</span>
                  </div>

                  <div className="my-3.5 border-t border-brand-cyan/15" />

                  <p className="text-[14px] font-bold text-white mb-2.5">{plan.headline}</p>

                  <ul className="space-y-1.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-[14px] leading-snug text-white/90"
                      >
                        <Check
                          size={14}
                          className="text-[#2BE38B] mt-1 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Add to your plan + Summary bar */}
          <div className="mt-4 max-w-[1000px] mx-auto rounded-2xl border border-brand-cyan/20 bg-brand-navy p-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-brand-cyan/15">
              <span className="text-sm font-semibold text-white shrink-0">Add to your plan</span>

              <div className="flex flex-wrap items-center gap-3">
                {/* Meta Ads Toggle Chip */}
                <label
                  className={`inline-flex items-center gap-2.5 min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm cursor-pointer transition-colors ${
                    includeMetaAds
                      ? 'bg-brand-cyan/15 border-brand-cyan text-white'
                      : 'bg-brand-abyss/70 border-brand-cyan/20 text-brand-mist hover:border-brand-cyan/45 hover:text-white'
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
                    className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                      includeMetaAds
                        ? 'bg-[#2BE38B] border-[#2BE38B] text-[#04152A]'
                        : 'border-brand-mist/60 bg-transparent'
                    }`}
                  >
                    {includeMetaAds && <Check size={12} strokeWidth={3} />}
                  </span>
                  <span className="tabular-nums">
                    {metaAdsAddOn.title} {metaAdsAddOn.price}{' '}
                    <span className="text-brand-mist">({metaAdsAddOn.note})</span>
                  </span>
                </label>

                {/* Extra Reels Stepper Chip */}
                <div
                  className={`inline-flex items-center gap-2.5 min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm transition-colors ${
                    extraReels > 0
                      ? 'bg-brand-cyan/15 border-brand-cyan text-white'
                      : 'bg-brand-abyss/70 border-brand-cyan/20 text-brand-mist'
                  }`}
                >
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={extraReels > 0}
                      onChange={(e) => setExtraReels(e.target.checked ? 1 : 0)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                        extraReels > 0
                          ? 'bg-[#2BE38B] border-[#2BE38B] text-[#04152A]'
                          : 'border-brand-mist/60 bg-transparent'
                      }`}
                    >
                      {extraReels > 0 && <Check size={12} strokeWidth={3} />}
                    </span>
                    <span>
                      {extraReelAddOn.title}{' '}
                      <span className="text-brand-mist">({extraReelAddOn.unitLabel})</span>
                    </span>
                  </label>

                  <div className="inline-flex items-center gap-1.5 ml-1">
                    <button
                      type="button"
                      onClick={() => setExtraReels((prev) => Math.max(extraReelAddOn.min, prev - 1))}
                      disabled={extraReels <= extraReelAddOn.min}
                      aria-label="Decrease extra reels"
                      className="w-7 h-7 rounded-lg bg-brand-navy border border-brand-cyan/30 hover:border-brand-cyan disabled:opacity-40 inline-flex items-center justify-center text-white transition-colors"
                    >
                      <Minus size={13} aria-hidden="true" />
                    </button>
                    <span
                      className="w-6 text-center text-sm font-semibold text-white tabular-nums"
                      aria-live="polite"
                    >
                      {extraReels}
                    </span>
                    <button
                      type="button"
                      onClick={() => setExtraReels((prev) => Math.min(extraReelAddOn.max, prev + 1))}
                      disabled={extraReels >= extraReelAddOn.max}
                      aria-label="Increase extra reels"
                      className="w-7 h-7 rounded-lg bg-brand-navy border border-brand-cyan/30 hover:border-brand-cyan disabled:opacity-40 inline-flex items-center justify-center text-white transition-colors"
                    >
                      <Plus size={13} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="text-sm sm:text-base font-bold text-white tabular-nums">
                  {monthlyComputation.summaryLine}
                </p>
                <p className="text-xs sm:text-sm text-brand-mist tabular-nums">
                  Start with a {ADVANCE_PERCENT}% advance: {formatAed(monthlyComputation.advance)}.
                  The remaining {remainingPercent}% is due after delivery.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => openModal('monthly')}
                  className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-sm transition-colors whitespace-nowrap"
                >
                  Get started
                </button>
                <a
                  href={askQuestionHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full border border-brand-cyan/35 hover:border-brand-cyan text-sm font-medium text-white hover:text-brand-cyan transition-colors whitespace-nowrap"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>Ask a question</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* One-time Projects Block */}
        <div id="one-time-projects" className="scroll-mt-24 mt-6">
          <div className="max-w-[920px] mx-auto rounded-2xl border border-brand-cyan/15 bg-brand-navy p-5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-3.5">
              <h3 className="text-lg font-bold text-white">One-time projects</h3>
              <p className="text-xs text-brand-mist">
                Select one or more deliverables for a fixed-scope project.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {oneTimeProjects.map((project) => {
                const isChecked = selectedProjectIds.includes(project.id);
                return (
                  <label
                    key={project.id}
                    className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border cursor-pointer transition-colors min-h-[52px] ${
                      isChecked
                        ? 'bg-brand-cyan/10 border-brand-cyan text-white'
                        : 'bg-brand-abyss/55 border-brand-cyan/15 hover:border-brand-cyan/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleProject(project.id)}
                      className="sr-only"
                    />
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="mt-0.5">{projectIcons[project.icon]}</span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white leading-tight truncate">
                          {project.title}
                        </p>
                        <p className="text-xs text-brand-mist leading-tight mt-0.5 truncate">
                          {project.details}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-xs sm:text-sm font-semibold text-brand-cyan tabular-nums whitespace-nowrap">
                        {project.price}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                          isChecked
                            ? 'bg-[#2BE38B] border-[#2BE38B] text-[#04152A]'
                            : 'border-brand-mist/60 bg-transparent'
                        }`}
                      >
                        {isChecked && <Check size={12} strokeWidth={3} />}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Slim One-time Summary */}
            <div className="mt-3.5 pt-3.5 border-t border-brand-cyan/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-white tabular-nums">
                  {oneTimeComputation.selected.length} selected{' '}
                  <span className="text-brand-cyan font-bold">
                    · {oneTimeComputation.priceSummary}
                  </span>
                </p>
                <p className="text-xs text-brand-mist">
                  Projects start with a {ADVANCE_PERCENT}% advance; the remaining {remainingPercent}
                  % is due after the project is completed.
                </p>
              </div>

              <button
                type="button"
                onClick={() => openModal('one-time')}
                className="inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                Get a quote
              </button>
            </div>
          </div>
        </div>

        {/* Pricing note & Collapsible Draft Terms */}
        <div className="max-w-[920px] mx-auto mt-4 space-y-2.5">
          <p className="text-xs text-brand-mist text-center">{pricingNote}</p>

          <div className="rounded-xl border border-brand-cyan/20 bg-brand-navy overflow-hidden">
            <button
              type="button"
              onClick={() => setTermsOpen((prev) => !prev)}
              aria-expanded={termsOpen}
              aria-controls="pricing-terms-panel"
              className="w-full px-4 py-2.5 flex items-center justify-between text-left hover:bg-brand-cyan/[0.04] transition-colors"
            >
              <span className="text-xs sm:text-sm font-semibold text-white">Terms (Draft)</span>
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
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-brand-mist">
                {draftPricingTerms.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
              <p className="text-xs text-brand-mist/85 pt-2 border-t border-brand-cyan/10">
                {draftTermsPlaceholder}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Get Started / Get a Quote Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="bg-brand-navy border border-brand-cyan/30 text-white max-w-lg rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white">
              How would you like to continue?
            </DialogTitle>
            <DialogDescription className="text-sm text-brand-mist">
              {modalMode === 'monthly'
                ? monthlyComputation.summaryLine
                : `One-time projects (${oneTimeComputation.selected.length} selected · ${oneTimeComputation.priceSummary})`}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="quote-client-name" className="block text-xs font-medium text-brand-mist mb-1">
                  Your name (optional)
                </label>
                <input
                  id="quote-client-name"
                  type="text"
                  maxLength={80}
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Your name"
                  className="w-full min-h-[42px] rounded-xl bg-brand-abyss/80 border border-brand-cyan/25 px-3.5 py-2 text-sm text-white placeholder:text-brand-mist/55 focus:border-brand-cyan focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="quote-client-brand" className="block text-xs font-medium text-brand-mist mb-1">
                  Your brand (optional)
                </label>
                <input
                  id="quote-client-brand"
                  type="text"
                  maxLength={80}
                  value={clientBrand}
                  onChange={(e) => setClientBrand(e.target.value)}
                  placeholder="Your brand"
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
                <span>WhatsApp</span>
              </a>

              <a
                href={modalMailtoHref}
                onClick={() => setHasContinued(true)}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-brand-cyan/40 bg-brand-abyss hover:border-brand-cyan text-white font-semibold text-sm px-4 py-3 transition-colors"
              >
                <Mail size={18} aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>

            {hasContinued && (
              <div className="rounded-xl bg-brand-abyss/80 border border-brand-cyan/25 p-4 space-y-2.5">
                <h4 className="text-sm font-bold text-brand-cyan">What happens next</h4>
                <ol className="space-y-2 text-xs sm:text-sm text-white/90">
                  <li>
                    <span className="font-semibold text-white">(a)</span> Pay the {ADVANCE_PERCENT}%
                    advance
                    {modalMode === 'monthly'
                      ? ` (${formatAed(monthlyComputation.advance)})`
                      : ''}
                    .{' '}
                    {PAYMENT_METHODS.length === 0 ? (
                      <span className="text-brand-mist">
                        We will send the payment details on WhatsApp or email.
                      </span>
                    ) : (
                      <ul className="mt-1.5 space-y-1 pl-4">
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
                                    Pay link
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
                    <span className="font-semibold text-white">(b)</span> We continue the
                    conversation on WhatsApp or email.
                  </li>
                  <li>
                    <span className="font-semibold text-white">(c)</span> You receive your client
                    portal login.
                  </li>
                  <li>
                    <span className="font-semibold text-white">(d)</span> The remaining{' '}
                    {remainingPercent}% is due after delivery.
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
