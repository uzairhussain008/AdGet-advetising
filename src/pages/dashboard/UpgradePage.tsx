import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ModernSidebar from '@/components/dashboard/ModernSidebar';
import { useMarket } from '@/hooks/use-market';

const UpgradePage = () => {
  const { marketPath } = useMarket();

  return (
    <div className="flex flex-col md:flex-row h-screen bg-[#000000]">
      <ModernSidebar />

      <div className="flex-1 overflow-auto ml-0 md:ml-64">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 bg-[#0a0a0a] border-b border-[#1a1a1a] p-4 flex items-center justify-between gap-4 pl-16 md:pl-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo-navbar.webp"
              alt="AdGet Advertising"
              width={120}
              height={77}
              className="h-7 w-auto"
            />
            <h1 className="text-xl font-bold text-white">Packages Overview</h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-blue-500/20 border border-blue-400/40 text-blue-300 text-xs font-medium">
              Demo preview
            </span>
          </div>

          <Link to="/dashboard">
            <Button variant="ghost" className="text-gray-300 hover:text-white">
              <ArrowLeft size={16} className="mr-2" />
              Back to Dashboard
            </Button>
          </Link>
        </div>

        <div className="p-4 sm:p-6 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-2">
              Service Plans &amp; Custom Quotes
            </h2>
            <p className="text-gray-300 max-w-xl mx-auto">
              Client portal access is included with active projects. To configure a monthly plan or a one-time branding/web project, use the interactive package calculator on the main site.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-2">Monthly plans</h3>
              <p className="text-sm text-gray-300 mb-4">
                Recurring creative deliverables billed monthly.
              </p>
              <ul className="space-y-2.5 mb-6 text-sm text-gray-200">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-blue-400 flex-shrink-0" />
                  10, 20, or 30 Social Media Posts
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-blue-400 flex-shrink-0" />
                  Social Media Management
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-blue-400 flex-shrink-0" />
                  Basic Video Editing &amp; Short Reels
                </li>
              </ul>
              <a href={`${marketPath}#packages`}>
                <Button className="w-full bg-blue-700 hover:bg-blue-600 text-white">
                  Configure Monthly Plan
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </a>
            </div>

            <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-2">One-time projects</h3>
              <p className="text-sm text-gray-300 mb-4">
                Single-delivery identity and website builds.
              </p>
              <ul className="space-y-2.5 mb-6 text-sm text-gray-200">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-blue-400 flex-shrink-0" />
                  Logo Design &amp; Branding Kit
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-blue-400 flex-shrink-0" />
                  Stationery Design
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-blue-400 flex-shrink-0" />
                  Landing Page or Full Website
                </li>
              </ul>
              <a href={`${marketPath}#packages`}>
                <Button variant="outline" className="w-full border-blue-500/40 text-white hover:bg-blue-500/10">
                  Configure One-Time Project
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </a>
            </div>
          </div>

          <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-white mb-2">Policy Questions</h3>
            <p className="text-sm text-gray-300">
              Payment methods, revision rules, and turnaround schedules: [Policy to be confirmed by AdGet]
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpgradePage;
