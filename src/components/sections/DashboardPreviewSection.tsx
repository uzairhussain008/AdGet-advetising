import React from 'react';
import FeaturesList from './dashboard/FeaturesList';
import DashboardPreview from './dashboard/DashboardPreview';
import { dashboardFeatures } from '@/data/dashboardFeatures';

const DashboardPreviewSection = () => {
  return (
    <section id="portal" className="py-16 md:py-20 bg-brand-navy/60 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-10 md:mb-12">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
            Client portal
          </p>
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Your <span className="text-gradient">client portal</span>
          </h2>
          <p className="mt-4 text-brand-mist max-w-2xl mx-auto">
            Approve designs, see your content calendar and find your files, in one place.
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
