import React from 'react';
import { ArrowRight, CheckCircle2, ClipboardList, FileCheck2, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

const steps = [
  {
    step: '01',
    title: 'Brief',
    description:
      'Share your brand goals, target audience, and visual references via WhatsApp, email, or our inquiry form.',
    icon: ClipboardList,
  },
  {
    step: '02',
    title: 'First draft',
    description:
      'Our creative team prepares your initial posts, reel cuts, brand concepts, or website layouts for review.',
    icon: FileCheck2,
  },
  {
    step: '03',
    title: 'Revisions',
    description:
      'Send focused feedback on copy, layout, and creative direction so every detail fits your brand.',
    icon: RefreshCw,
  },
  {
    step: '04',
    title: 'Approve',
    description:
      'Review designs, share files, and see the content calendar inside our upcoming Client portal (preview).',
    icon: CheckCircle2,
    portalLink: true,
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="section-padding bg-brand-navy/60 border-y border-brand-cyan/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
            How it works
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Simple process, <span className="text-gradient">clear workflow</span>
          </h2>
          <p className="text-brand-mist max-w-2xl mx-auto">
            From your initial brief to final sign-off, a structured four-step workflow keeps every deliverable clear.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.step}
                className="glass-card p-6 rounded-2xl card-highlight group flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-brand-cyan/15 border border-brand-cyan/25 flex items-center justify-center text-brand-cyan group-hover:bg-brand-cyan group-hover:text-brand-abyss transition-colors duration-200">
                    <IconComponent size={20} aria-hidden="true" />
                  </div>
                  <span className="text-sm font-bold tracking-wider text-brand-cyan tabular-nums">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-2.5 text-white">
                  {item.title}
                </h3>

                <p className="text-brand-mist text-sm leading-relaxed flex-grow">
                  {item.description}
                </p>

                {item.portalLink && (
                  <div className="mt-4 pt-3 border-t border-brand-cyan/15 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-brand-mist">Client portal (preview)</span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-brand-cyan/15 border border-brand-cyan/35 text-brand-cyan">
                        Coming soon
                      </span>
                    </div>
                    <Link
                      to="/dashboard/"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-cyan hover:text-white transition-colors"
                    >
                      <span>Open Client portal (preview)</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
