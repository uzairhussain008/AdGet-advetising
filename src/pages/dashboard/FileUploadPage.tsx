import React from 'react';
import { ExternalLink, FileSpreadsheet, FolderOpen, MessageCircle } from 'lucide-react';
import PortalShell from '@/components/dashboard/PortalShell';
import {
  demoFileMonths,
  demoMonthlyReportRow,
  demoPortalProfile,
} from '@/data/demoPortal';
import { WHATSAPP_URL } from '@/data/site';

const FileUploadPage: React.FC = () => {
  return (
    <PortalShell>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-brand-cyan/15">
          <div>
            <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1">
              Shared folders
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Files
            </h1>
            <p className="text-sm text-brand-mist mt-1">
              Sample Google Drive links grouped by month. {demoPortalProfile.disclaimer}
            </p>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start sm:self-center inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss font-semibold text-sm transition-colors shadow-[0_0_20px_rgba(63,214,255,0.28)] whitespace-nowrap"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>Need help?</span>
          </a>
        </div>

        {/* Monthly report row */}
        <section aria-label="Monthly report" className="gradient-border-card rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-brand-cyan/15 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan shrink-0">
                <FileSpreadsheet size={20} aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">{demoMonthlyReportRow.title}</h2>
                <p className="text-sm text-brand-mist mt-0.5">{demoMonthlyReportRow.subtitle}</p>
              </div>
            </div>

            <a
              href={demoMonthlyReportRow.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-brand-cyan/45 bg-brand-abyss/70 hover:bg-brand-navy text-white font-semibold text-sm transition-colors shrink-0"
            >
              <span>Open in Google Drive</span>
              <ExternalLink size={14} className="text-brand-cyan" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Monthly grouped Google Drive links */}
        <div className="space-y-6">
          {demoFileMonths.map((group) => (
            <section
              key={group.id}
              aria-labelledby={`files-${group.id}`}
              className="glass-card rounded-2xl border border-brand-cyan/20 overflow-hidden"
            >
              <div className="px-6 py-4 bg-brand-navy/90 border-b border-brand-cyan/15">
                <h2 id={`files-${group.id}`} className="text-lg font-bold text-white">
                  {group.monthLabel}
                </h2>
              </div>

              <div className="divide-y divide-brand-cyan/10">
                {group.files.map((file) => (
                  <div
                    key={file.id}
                    className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <FolderOpen
                        size={18}
                        className="text-brand-cyan mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold text-white">{file.title}</p>
                        <p className="text-xs text-brand-mist mt-0.5">
                          {file.kind} · {file.updatedLabel}
                        </p>
                      </div>
                    </div>

                    <a
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan hover:text-white transition-colors shrink-0 py-1"
                    >
                      <span>Open link</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </PortalShell>
  );
};

export default FileUploadPage;
