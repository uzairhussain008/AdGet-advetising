import React, { useState } from 'react';
import { Check, ChevronDown, ChevronRight, MessageCircle, Layers, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
    <section id="pricing" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-blue-400 mb-2">
            Pricing &amp; Plans
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Pick how you want to <span className="text-gradient">work</span>
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
            Choose ongoing monthly content and social media management, or book a focused one-time project.
          </p>
        </div>

        {/* Two Entry Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
          <a
            href="#monthly-plans"
            className="glass-card p-6 md:p-8 rounded-2xl border border-white/10 hover:border-blue-500/40 transition-all group flex items-start justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/15 flex items-center justify-center text-blue-400 flex-shrink-0">
                <Layers size={22} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                  Monthly plans
                </h3>
                <p className="text-sm text-gray-300 mt-1">
                  Ongoing content and management, billed monthly.
                </p>
              </div>
            </div>
            <ChevronRight
              size={20}
              className="text-blue-400 mt-1 transition-transform group-hover:translate-x-1 flex-shrink-0"
              aria-hidden="true"
            />
          </a>

          <a
            href="#one-time-projects"
            className="glass-card p-6 md:p-8 rounded-2xl border border-white/10 hover:border-blue-500/40 transition-all group flex items-start justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/15 flex items-center justify-center text-blue-400 flex-shrink-0">
                <Briefcase size={22} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                  One-time projects
                </h3>
                <p className="text-sm text-gray-300 mt-1">
                  Need one thing done?
                </p>
              </div>
            </div>
            <ChevronRight
              size={20}
              className="text-blue-400 mt-1 transition-transform group-hover:translate-x-1 flex-shrink-0"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Monthly Plans Block */}
        <div id="monthly-plans" className="scroll-mt-28 mb-16">
          <div className="mb-8 border-b border-white/10 pb-4">
            <h3 className="text-2xl font-bold text-white">Monthly plans</h3>
            <p className="text-sm text-gray-300 mt-1">
              Social media posts, Instagram reels, captions, scheduling, and Facebook &amp; Instagram management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {monthlyPlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-2xl overflow-hidden transition-all duration-300 border shadow-lg ${
                  plan.badge
                    ? 'border-blue-500/60 shadow-blue-950/30'
                    : 'border-border hover:border-blue-500/40'
                }`}
              >
                <div className="p-8 h-full flex flex-col bg-card">
                  <div className="mb-6">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h4 className="text-2xl font-bold text-white">{plan.title}</h4>
                      {plan.badge && (
                        <span className="text-xs px-2.5 py-1 rounded bg-blue-600 text-white font-semibold">
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-1.5 mb-3">
                      <span className="text-3xl md:text-4xl font-bold text-white">{plan.price}</span>
                      <span className="text-sm text-gray-300">{plan.period}</span>
                    </div>
                    <p className="text-sm text-gray-300">{plan.description}</p>
                  </div>

                  <div className="flex-grow mb-8 pt-6 border-t border-white/10">
                    <p className="text-xs uppercase tracking-wider text-blue-400 font-semibold mb-4">
                      What&apos;s included
                    </p>
                    <ul className="space-y-2.5">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-sm text-gray-200">
                          <Check size={16} className="text-blue-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    asChild
                    className="mt-auto w-full bg-blue-700 hover:bg-blue-600 text-white gap-2"
                  >
                    <a
                      href={buildWhatsAppQuoteUrl(`${plan.title} Monthly Plan (${plan.price}${plan.period})`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={16} aria-hidden="true" />
                      Get a quote
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Add to your plan */}
          <div className="mt-10 max-w-3xl mx-auto">
            <div className="rounded-xl border border-white/10 bg-card overflow-hidden">
              <div className="px-6 py-4 border-b border-white/10 bg-dark-lighter">
                <h4 className="text-base font-bold text-white">Add to your plan</h4>
              </div>
              <div className="divide-y divide-white/10">
                {planAddOns.map((addon) => (
                  <div
                    key={addon.id}
                    className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-medium text-white">{addon.title}</p>
                      {addon.note && <p className="text-xs text-gray-300">{addon.note}</p>}
                    </div>
                    <span className="text-sm font-semibold text-blue-300">{addon.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* One-time Projects Block */}
        <div id="one-time-projects" className="scroll-mt-28 mb-12">
          <div className="mb-8 border-b border-white/10 pb-4">
            <h3 className="text-2xl font-bold text-white">One-time projects</h3>
            <p className="text-sm text-gray-300 mt-1">
              Standalone deliverables scoped individually without a monthly retainer.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-card divide-y divide-white/10 overflow-hidden">
            {oneTimeProjects.map((project) => (
              <div
                key={project.id}
                className="p-5 sm:px-8 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
              >
                <div>
                  <h4 className="text-lg font-semibold text-white">{project.title}</h4>
                  {project.details && (
                    <p className="text-sm text-gray-300 mt-0.5">{project.details}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between sm:justify-end gap-4">
                  <span className="text-base font-bold text-blue-300">{project.price}</span>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="border-electric/50 text-white hover:bg-electric/10 gap-2"
                  >
                    <a
                      href={buildWhatsAppQuoteUrl(project.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={14} aria-hidden="true" />
                      Get a quote
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing note & Collapsible Draft Terms */}
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <p className="text-sm text-gray-300">{pricingNote}</p>

          <div className="text-left rounded-xl border border-white/10 bg-card overflow-hidden">
            <button
              type="button"
              onClick={() => setTermsOpen((prev) => !prev)}
              aria-expanded={termsOpen}
              aria-controls="pricing-terms-panel"
              className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors"
            >
              <span className="text-sm font-semibold text-white">Terms (Draft)</span>
              <ChevronDown
                size={18}
                className={`text-blue-400 transition-transform duration-200 ${
                  termsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              id="pricing-terms-panel"
              hidden={!termsOpen}
              className="px-6 pb-5 pt-2 border-t border-white/10 space-y-3"
            >
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-300">
                {draftPricingTerms.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
              <p className="text-xs text-gray-400 pt-2 border-t border-white/5">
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
