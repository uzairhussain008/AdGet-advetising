import React, { useState } from 'react';
import { Briefcase, Check, ChevronDown, ChevronRight, Layers, MessageCircle } from 'lucide-react';
import {
  monthlyPlans,
  planAddOns,
  oneTimeProjects,
  pricingNote,
  draftPricingTerms,
  draftTermsPlaceholder,
} from '@/data/pricing';
import { buildWhatsAppQuoteUrl } from '@/data/site';

const PackagesSection = () => {
  const [termsOpen, setTermsOpen] = useState(false);

  return (
    <section id="pricing" className="section-padding bg-brand-abyss relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-cobalt/10 via-transparent to-brand-cyan/5 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
            Pricing &amp; plans
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Pick how you want to <span className="text-gradient">work</span>
          </h2>
          <p className="mt-4 text-brand-mist max-w-2xl mx-auto">
            Choose ongoing monthly content and social media management, or book a focused one-time project.
          </p>
        </div>

        {/* Two Entry Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
          <a
            href="#monthly-plans"
            className="glass-card p-6 md:p-8 rounded-2xl group flex items-start justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-cyan/15 border border-brand-cyan/25 flex items-center justify-center text-brand-cyan shrink-0">
                <Layers size={22} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-brand-cyan transition-colors">
                  Monthly plans
                </h3>
                <p className="text-sm text-brand-mist mt-1">
                  Ongoing content and management, billed monthly.
                </p>
              </div>
            </div>
            <ChevronRight
              size={20}
              className="text-brand-cyan mt-1 transition-transform group-hover:translate-x-1 shrink-0"
              aria-hidden="true"
            />
          </a>

          <a
            href="#one-time-projects"
            className="glass-card p-6 md:p-8 rounded-2xl group flex items-start justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-cyan/15 border border-brand-cyan/25 flex items-center justify-center text-brand-cyan shrink-0">
                <Briefcase size={22} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-brand-cyan transition-colors">
                  One-time projects
                </h3>
                <p className="text-sm text-brand-mist mt-1">
                  Need one thing done?
                </p>
              </div>
            </div>
            <ChevronRight
              size={20}
              className="text-brand-cyan mt-1 transition-transform group-hover:translate-x-1 shrink-0"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Monthly Plans Block */}
        <div id="monthly-plans" className="scroll-mt-24 mb-16">
          <div className="mb-8 border-b border-brand-cyan/15 pb-4">
            <h3 className="text-2xl font-bold text-white">Monthly plans</h3>
            <p className="text-sm text-brand-mist mt-1">
              Social media posts, Instagram reels, captions, scheduling, and Facebook &amp; Instagram management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {monthlyPlans.map((plan) => {
              const isRecommended = Boolean(plan.badge);
              return (
                <div
                  key={plan.id}
                  className={`relative rounded-2xl overflow-hidden transition-all duration-300 packages-card ${
                    isRecommended
                      ? 'gradient-border-card shadow-[0_0_32px_rgba(63,214,255,0.2)]'
                      : 'border border-brand-cyan/15 bg-brand-navy hover:border-brand-cyan/40'
                  }`}
                >
                  <div className="p-8 h-full flex flex-col">
                    <div className="mb-6">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <h4 className="text-2xl font-bold text-white">{plan.title}</h4>
                        {plan.badge && (
                          <span className="text-xs px-3 py-1 rounded-full bg-brand-cyan text-brand-abyss font-semibold">
                            {plan.badge}
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline gap-1.5 mb-3 tabular-nums">
                        <span className="text-3xl md:text-4xl font-bold text-white">{plan.price}</span>
                        <span className="text-sm text-brand-mist">{plan.period}</span>
                      </div>
                      <p className="text-sm text-brand-mist">{plan.description}</p>
                    </div>

                    <div className="flex-grow mb-8 pt-6 border-t border-brand-cyan/15">
                      <p className="text-xs font-semibold tracking-wider text-brand-cyan mb-4">
                        What&apos;s included
                      </p>
                      <ul className="space-y-2.5">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3 text-sm text-white/90">
                            <Check size={16} className="text-brand-cyan mt-0.5 shrink-0" aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={buildWhatsAppQuoteUrl(`${plan.title} Monthly Plan (${plan.price}${plan.period})`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-auto w-full inline-flex items-center justify-center gap-2 rounded-full py-3 px-5 text-sm font-semibold transition-all duration-200 ${
                        isRecommended
                          ? 'bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss shadow-[0_0_20px_rgba(63,214,255,0.28)]'
                          : 'bg-brand-cobalt hover:bg-brand-azure text-white'
                      }`}
                    >
                      <MessageCircle size={16} aria-hidden="true" />
                      <span>Get a quote</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add to your plan */}
          <div className="mt-10 max-w-3xl mx-auto">
            <div className="rounded-2xl border border-brand-cyan/20 bg-brand-navy overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-cyan/15 bg-brand-abyss/50">
                <h4 className="text-base font-bold text-white">Add to your plan</h4>
              </div>
              <div className="divide-y divide-brand-cyan/10">
                {planAddOns.map((addon) => (
                  <div
                    key={addon.id}
                    className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-medium text-white">{addon.title}</p>
                      {addon.note && <p className="text-xs text-brand-mist">{addon.note}</p>}
                    </div>
                    <span className="text-sm font-semibold text-brand-cyan tabular-nums">{addon.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* One-time Projects Block */}
        <div id="one-time-projects" className="scroll-mt-24 mb-12">
          <div className="mb-8 border-b border-brand-cyan/15 pb-4">
            <h3 className="text-2xl font-bold text-white">One-time projects</h3>
            <p className="text-sm text-brand-mist mt-1">
              Standalone deliverables scoped individually without a monthly retainer.
            </p>
          </div>

          <div className="rounded-2xl border border-brand-cyan/20 bg-brand-navy divide-y divide-brand-cyan/10 overflow-hidden">
            {oneTimeProjects.map((project) => (
              <div
                key={project.id}
                className="p-5 sm:px-8 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-brand-cyan/[0.04] transition-colors"
              >
                <div>
                  <h4 className="text-lg font-semibold text-white">{project.title}</h4>
                  {project.details && (
                    <p className="text-sm text-brand-mist mt-0.5">{project.details}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between sm:justify-end gap-4">
                  <span className="text-base font-bold text-brand-cyan tabular-nums">{project.price}</span>
                  <a
                    href={buildWhatsAppQuoteUrl(project.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/45 bg-brand-abyss/60 hover:bg-brand-cyan hover:text-brand-abyss text-white font-semibold text-sm px-4 py-2 transition-colors"
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    <span>Get a quote</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing note & Collapsible Draft Terms */}
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <p className="text-sm text-brand-mist">{pricingNote}</p>

          <div className="text-left rounded-2xl border border-brand-cyan/20 bg-brand-navy overflow-hidden">
            <button
              type="button"
              onClick={() => setTermsOpen((prev) => !prev)}
              aria-expanded={termsOpen}
              aria-controls="pricing-terms-panel"
              className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-brand-cyan/[0.04] transition-colors"
            >
              <span className="text-sm font-semibold text-white">Terms (Draft)</span>
              <ChevronDown
                size={18}
                className={`text-brand-cyan transition-transform duration-200 ${
                  termsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              id="pricing-terms-panel"
              hidden={!termsOpen}
              className="px-6 pb-5 pt-3 border-t border-brand-cyan/15 space-y-3"
            >
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-brand-mist">
                {draftPricingTerms.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
              <p className="text-xs text-brand-mist/90 pt-2 border-t border-brand-cyan/10">
                {draftTermsPlaceholder}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;
