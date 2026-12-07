import React from 'react';
import { Calendar, CheckCircle2, FolderOpen } from 'lucide-react';

const DashboardPreview: React.FC = () => {
  return (
    <div className="relative">
      <div className="bg-brand-navy rounded-2xl overflow-hidden border border-brand-cyan/20 shadow-lg">
        <div className="bg-brand-abyss py-2.5 px-4 flex items-center justify-between gap-2 border-b border-brand-cyan/15">
          <div className="flex space-x-2" aria-hidden="true">
            <span className="h-2.5 w-2.5 bg-brand-cyan rounded-full" />
            <span className="h-2.5 w-2.5 bg-brand-azure rounded-full" />
            <span className="h-2.5 w-2.5 bg-brand-mist rounded-full" />
          </div>
          <div className="text-xs text-brand-mist font-medium">
            Client portal (preview)
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-brand-cyan/15 border border-brand-cyan/35 text-brand-cyan text-xs font-semibold">
            Coming soon
          </span>
        </div>

        <div className="p-5 bg-brand-navy/90 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-brand-abyss/80 p-3.5 rounded-xl border border-brand-cyan/15">
              <div className="flex items-center gap-2 text-brand-cyan text-xs font-semibold mb-1">
                <FolderOpen size={14} aria-hidden="true" />
                <span>Share files</span>
              </div>
              <p className="text-xs text-brand-mist">Monthly Google Drive folders</p>
            </div>
            <div className="bg-brand-abyss/80 p-3.5 rounded-xl border border-brand-cyan/15">
              <div className="flex items-center gap-2 text-brand-cyan text-xs font-semibold mb-1">
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Review designs</span>
              </div>
              <p className="text-xs text-brand-mist">Approve or request changes</p>
            </div>
            <div className="bg-brand-abyss/80 p-3.5 rounded-xl border border-brand-cyan/15">
              <div className="flex items-center gap-2 text-brand-cyan text-xs font-semibold mb-1">
                <Calendar size={14} aria-hidden="true" />
                <span>Content calendar</span>
              </div>
              <p className="text-xs text-brand-mist">Week-by-week post status</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPreview;