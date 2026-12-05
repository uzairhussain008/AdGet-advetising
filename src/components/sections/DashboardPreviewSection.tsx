import React from 'react';
import FeaturesList from './dashboard/FeaturesList';
import DashboardPreview from './dashboard/DashboardPreview';
import { dashboardFeatures } from '@/data/dashboardFeatures';

const DashboardPreviewSection = () => {
  return (
    <section id="dashboard" className="py-16 md:py-20 bg-dark-lighter relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-dark to-dark-lighter opacity-95"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-10 md:mb-12">
          <p className="text-sm uppercase tracking-widest text-blue-400 mb-2">
            CLIENT PORTAL
          </p>
          <h2 className="text-3xl font-bold text-zinc-50 md:text-4xl">
            Manage Everything From One Smart <span className="text-gradient">Dashboard</span>
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
            Track your campaigns, approve designs, chat with our team, and keep everything aligned — all in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <FeaturesList features={dashboardFeatures.slice(0, 3)} />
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
