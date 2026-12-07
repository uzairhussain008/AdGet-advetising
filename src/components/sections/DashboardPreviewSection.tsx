import React from 'react';
import FeaturesList from './dashboard/FeaturesList';
import DashboardPreview from './dashboard/DashboardPreview';
import { dashboardFeatures } from '@/data/dashboardFeatures';

const DashboardPreviewSection = () => {
  return (
    <section id="portal-preview" className="py-16 md:py-20 bg-brand-navy/60 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="text-sm font-medium tracking-wider text-brand-cyan">
              Client portal (preview)
            </span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-brand-cyan/15 border border-brand-cyan/35 text-brand-cyan">
              Coming soon
            </span>
          </div>
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Client portal <span className="text-gradient">(preview)</span>
          </h2>
          <p className="mt-4 text-brand-mist max-w-2xl mx-auto">
            A dedicated space coming soon to share files, review designs, and see the content calendar.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <FeaturesList features={dashboardFeatures} />
          </div>

          <div className="lg:col-span-6">
            <DashboardPreview />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreviewSection;
