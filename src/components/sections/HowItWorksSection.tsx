import React from 'react';
import { ClipboardList, Clock, RefreshCw, Rocket } from 'lucide-react';
import { DELIVERY_TIME_NOTE } from '@/data/site';

const steps = [
  {
    step: '01',
    title: 'Share Your Brief',
    description:
      'Tell us about your brand, campaign goals, and visual references through our quick brief form, WhatsApp, or your client portal.',
    icon: ClipboardList,
  },
  {
    step: '02',
    title: 'First Draft in 48 Working Hours',
    description:
      `${DELIVERY_TIME_NOTE} — our creative team prepares your initial design concepts or video cuts promptly.`,
    icon: Clock,
  },
  {
    step: '03',
    title: 'Fast Revisions',
    description:
      'Leave direct feedback on every asset and request refinements until the typography, colors, and messaging hit the mark.',
    icon: RefreshCw,
  },
  {
    step: '04',
    title: 'Final Delivery',
    description:
      'Download organized, ready-to-publish files and editable source assets built for social, print, and web launch.',
    icon: Rocket,
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="section-padding bg-dark-lighter">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-blue-400 mb-2">
            How It Works
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Simple Process, <span className="text-gradient">Fast Results</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            From your initial brief to launch-ready creatives, our four-step workflow keeps every deliverable clear and on schedule.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.step}
                className="glass-card p-6 rounded-lg hover-scale card-highlight group flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500/15 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <IconComponent size={24} aria-hidden="true" />
                  </div>
                  <span className="text-sm font-bold tracking-widest text-blue-400">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-300 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
