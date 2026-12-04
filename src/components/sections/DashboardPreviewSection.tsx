
import React from 'react';
import { MessageSquare, FileText, Upload, Bell } from 'lucide-react';
import FeaturesList from './dashboard/FeaturesList';
import DashboardPreview from './dashboard/DashboardPreview';
import AdditionalFeatures from './dashboard/AdditionalFeatures';
import { dashboardFeatures } from '@/data/dashboardFeatures';

const DashboardPreviewSection = () => {
  return (
    <section id="dashboard" className="section-padding bg-dark relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-dark-lighter to-dark opacity-95"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-8 md:mb-16">
          <h3 className="uppercase tracking-widest text-blue-500 mb-2 text-lg">CLIENT PORTAL</h3>
          <h2 className="text-3xl font-bold text-zinc-50 md:text-4xl">Manage Everything From One Smart <span className="block md:inline">Dashboard</span></h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Track your campaigns, approve designs, chat with our team, and keep everything aligned — all in one place.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Features - Left Side */}
          <div className="lg:col-span-6 animate-on-scroll">
            <FeaturesList features={dashboardFeatures.slice(0, 3)} />
          </div>
          
          {/* Dashboard Preview - Right Side */}
          <div className="lg:col-span-6 animate-on-scroll" style={{
            animationDelay: "0.3s"
          }}>
            <DashboardPreview />
          </div>
          
          {/* Additional points on right side (visible on mobile when it wraps) */}
          <div className="lg:hidden space-y-4 mt-8">
            <AdditionalFeatures features={dashboardFeatures.slice(3)} />
          </div>
          
          {/* Hide these on mobile, show at bottom on desktop */}
          <div className="hidden lg:block lg:col-span-12 mt-8">
            <AdditionalFeatures features={dashboardFeatures.slice(3)} layout="horizontal" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreviewSection;
