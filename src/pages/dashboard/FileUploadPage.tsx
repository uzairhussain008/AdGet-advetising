import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, FileSpreadsheet, FolderOpen } from 'lucide-react';
import PortalShell from '@/components/dashboard/PortalShell';
import {
  PortalGhostSampleCard,
  PortalNeedHelpCard,
} from '@/components/dashboard/PortalNeedHelpCard';
import {
  demoFileMonths,
  demoMonthlyReportRow,
  demoPortalProfile,
} from '@/data/demoPortal';
import { filesSamples } from '@/data/portalSamples';
import { usePortalAuth } from '@/hooks/usePortalAuth';
import { useToast } from '@/hooks/use-toast';
import { sanitizeHref, supabase, type PortalLink } from '@/lib/supabase';

const formatMonthHeading = (monthValue: string | null): string => {
  if (!monthValue) return 'General links';
  const parsed = new Date(
    monthValue.includes('T')
      ? monthValue
      : /^\d{4}-\d{2}$/.test(monthValue)
      ? `${monthValue}-01T12:00:00`
      : `${monthValue}T12:00:00`
  );
  if (Number.isNaN(parsed.getTime())) return monthValue;
  return parsed.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
};

const FileUploadPage: React.FC = () => {
  const { isDemoMode, session, profile } = usePortalAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [links, setLinks] = useState<PortalLink[]>([]);

  useEffect(() => {
    if (isDemoMode || !supabase || !session) return;
    let active = true;

    const load = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('links')
          .select('id, client_id, label, url, month')
          .order('month', { ascending: false, nullsFirst: false });

        if (error) throw error;
        if (active) {
          setLinks((data as PortalLink[] | null) ?? []);
        }
      } catch (err) {
        if (active) {
          toast({
            title: 'Could not load files',
            description: err instanceof Error ? err.message : 'Unable to fetch shared links.',
            variant: 'destructive',
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void load();
    return () => {
      active = false;
    };
  }, [isDemoMode, session, toast]);

  const groupedLinks = useMemo(() => {
    const groups = new Map<string, { id: string; monthLabel: string; rows: PortalLink[] }>();
    for (const row of links) {
      const key = row.month || 'general';
      const existing = groups.get(key);
      if (existing) {
        existing.rows.push(row);
      } else {
        groups.set(key, {
          id: key,
          monthLabel: formatMonthHeading(row.month),
          rows: [row],
        });
      }
    }
    return Array.from(groups.values());
  }, [links]);

  if (isDemoMode) {
    return (
      <PortalShell>
        <div className="space-y-6">
          <div className="rounded-2xl bg-brand-navy/85 border border-brand-cyan/20 px-5 py-4">
            <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1">
              Shared folders
            </p>
            <h1 className="text-2xl font-extrabold text-white">Files</h1>
            <p className="text-xs sm:text-sm text-brand-mist mt-1">
              Google Drive links grouped by month. {demoPortalProfile.disclaimer}
            </p>
          </div>

          <section aria-label="Monthly report" className="gradient-border-card rounded-2xl p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand-cyan/15 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan shrink-0">
                  <FileSpreadsheet size={18} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">{demoMonthlyReportRow.title}</h2>
                  <p className="text-xs sm:text-sm text-brand-mist mt-0.5">
                    {demoMonthlyReportRow.subtitle}
                  </p>
                </div>
              </div>

              <a
                href={demoMonthlyReportRow.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full border border-brand-cyan/45 bg-brand-abyss/70 hover:bg-brand-navy text-white font-semibold text-sm transition-colors shrink-0"
              >
                <span>Open in Google Drive</span>
                <ExternalLink size={14} className="text-brand-cyan" aria-hidden="true" />
              </a>
            </div>
          </section>

          <div className="space-y-5">
            {demoFileMonths.map((group) => (
              <section
                key={group.id}
                aria-labelledby={`files-${group.id}`}
                className="glass-card rounded-2xl border border-brand-cyan/20 overflow-hidden"
              >
                <div className="px-5 py-3.5 bg-brand-navy/90 border-b border-brand-cyan/15">
                  <h2 id={`files-${group.id}`} className="text-base font-bold text-white">
                    {group.monthLabel}
                  </h2>
                </div>

                <div className="divide-y divide-brand-cyan/10">
                  {group.files.map((file) => (
                    <div
                      key={file.id}
                      className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                    >
                      <div className="flex items-start gap-3">
                        <FolderOpen
                          size={17}
                          className="text-brand-cyan mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-semibold text-sm text-white">{file.title}</p>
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

          <PortalNeedHelpCard
            clientName={demoPortalProfile.greetingName}
            plan={demoPortalProfile.planLabel}
          />
        </div>
      </PortalShell>
    );
  }

  return (
    <PortalShell>
      <div className="space-y-6">
        <div className="rounded-2xl bg-brand-navy/85 border border-brand-cyan/20 px-5 py-4">
          <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1">
            Shared folders
          </p>
          <h1 className="text-2xl font-extrabold text-white">Files</h1>
          <p className="text-xs sm:text-sm text-brand-mist mt-1">
            Shared links and reports grouped by month.
          </p>
        </div>

        {loading ? (
          <div className="space-y-4 animate-pulse" aria-busy="true" aria-label="Loading files">
            <div className="h-32 rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
            <div className="h-32 rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
          </div>
        ) : groupedLinks.length === 0 ? (
          <div className="space-y-3">
            <div className="glass-card rounded-2xl border border-brand-cyan/20 p-6 text-center">
              <p className="text-base font-semibold text-white">No shared links yet.</p>
            </div>
            {filesSamples.map((sample) => (
              <PortalGhostSampleCard key={sample.id} sample={sample} />
            ))}
          </div>
        ) : (
          <div className="space-y-5">
            {groupedLinks.map((group) => (
              <section
                key={group.id}
                aria-labelledby={`files-${group.id}`}
                className="glass-card rounded-2xl border border-brand-cyan/20 overflow-hidden"
              >
                <div className="px-5 py-3.5 bg-brand-navy/90 border-b border-brand-cyan/15">
                  <h2 id={`files-${group.id}`} className="text-base font-bold text-white">
                    {group.monthLabel}
                  </h2>
                </div>

                <div className="divide-y divide-brand-cyan/10">
                  {group.rows.map((row) => {
                    const safeUrl = sanitizeHref(row.url);
                    return (
                      <div
                        key={row.id}
                        className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <div className="flex items-start gap-3">
                          <FolderOpen
                            size={17}
                            className="text-brand-cyan mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="font-semibold text-sm text-white">{row.label}</p>
                          </div>
                        </div>

                        {safeUrl ? (
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan hover:text-white transition-colors shrink-0 py-1"
                          >
                            <span>Open link</span>
                            <ExternalLink size={14} aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="text-xs text-brand-mist">Invalid link URL</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}

        <PortalNeedHelpCard clientName={profile?.full_name} plan={profile?.plan} />
      </div>
    </PortalShell>
  );
};

export default FileUploadPage;
