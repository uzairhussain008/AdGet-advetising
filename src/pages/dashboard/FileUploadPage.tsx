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
  formatDemoMonthLabel,
  formatDemoShortDate,
} from '@/data/demoPortal';
import { filesSamples } from '@/data/portalSamples';
import { usePortalAuth } from '@/hooks/usePortalAuth';
import { useToast } from '@/hooks/use-toast';
import { getIntlLocale, useI18n, type Lang } from '@/i18n/useI18n';
import { sanitizeHref, supabase, type PortalLink } from '@/lib/supabase';

const formatMonthHeading = (
  monthValue: string | null,
  lang: Lang,
  t: (key: string, vars?: Record<string, string | number>) => string
): string => {
  if (!monthValue) return t('portal.files.generalLinks');
  const parsed = new Date(
    monthValue.includes('T')
      ? monthValue
      : /^\d{4}-\d{2}$/.test(monthValue)
      ? `${monthValue}-01T12:00:00`
      : `${monthValue}T12:00:00`
  );
  if (Number.isNaN(parsed.getTime())) return monthValue;
  return parsed.toLocaleDateString(getIntlLocale(lang), {
    month: 'long',
    year: 'numeric',
  });
};

const FileUploadPage: React.FC = () => {
  const { isDemoMode, session, profile } = usePortalAuth();
  const { toast } = useToast();
  const { t, lang } = useI18n();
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
            title: t('portal.files.loadErrTitle'),
            description:
              err instanceof Error ? err.message : t('portal.files.loadErrDesc'),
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
  }, [isDemoMode, session, toast, t]);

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
          monthLabel: formatMonthHeading(row.month, lang, t),
          rows: [row],
        });
      }
    }
    return Array.from(groups.values());
  }, [links, lang, t]);

  if (isDemoMode) {
    return (
      <PortalShell>
        <div className="space-y-6">
          <div className="rounded-2xl bg-brand-navy/85 border border-brand-cyan/20 px-5 py-4">
            <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1">
              {t('portal.files.eyebrow')}
            </p>
            <h1 className="text-2xl font-extrabold text-white">{t('portal.files.title')}</h1>
            <p className="text-xs sm:text-sm text-brand-mist mt-1">
              {t('portal.files.demoSubtitle')} {t('portal.dashboard.demoDisclaimer')}
            </p>
          </div>

          <section aria-label={t('portal.files.reportAria')} className="gradient-border-card rounded-2xl p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-brand-cyan/15 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan shrink-0">
                  <FileSpreadsheet size={18} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-white">{t('portal.files.reportTitle')}</h2>
                  <p className="text-xs sm:text-sm text-brand-mist mt-0.5">
                    {t('portal.files.reportSubtitle', {
                      month: formatDemoMonthLabel(0, lang),
                    })}
                  </p>
                </div>
              </div>

              <a
                href={demoMonthlyReportRow.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full border border-brand-cyan/45 bg-brand-abyss/70 hover:bg-brand-navy text-white font-semibold text-sm transition-colors shrink-0"
              >
                <span>{t('portal.files.openDrive')}</span>
                <ExternalLink
                  size={14}
                  className="text-brand-cyan rtl:-scale-x-100"
                  aria-hidden="true"
                />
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
                    {formatDemoMonthLabel(group.offsetMonths, lang)}
                  </h2>
                </div>

                <div className="divide-y divide-brand-cyan/10">
                  {group.files.map((file) => {
                    const updatedText = file.isArchived
                      ? t('portal.files.archivedPrefix', {
                          month: formatDemoMonthLabel(file.offsetMonths ?? 0, lang),
                        })
                      : t('portal.files.updatedPrefix', {
                          date: formatDemoShortDate(file.offsetDays ?? 0, lang),
                        });
                    return (
                      <div
                        key={file.id}
                        className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <FolderOpen
                            size={17}
                            className="text-brand-cyan mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="font-semibold text-sm text-white">
                              {t(`portal.files.demoItems.${file.id}`)}
                            </p>
                            <p className="text-xs text-brand-mist mt-0.5">
                              {t(`portal.files.${file.kindKey}`)} · {updatedText}
                            </p>
                          </div>
                        </div>

                        <a
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan hover:text-white transition-colors shrink-0 py-1"
                        >
                          <span>{t('portal.files.openLink')}</span>
                          <ExternalLink size={14} className="rtl:-scale-x-100" aria-hidden="true" />
                        </a>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <PortalNeedHelpCard
            clientName={demoPortalProfile.greetingName}
            plan={t('portal.dashboard.demoPlan')}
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
            {t('portal.files.eyebrow')}
          </p>
          <h1 className="text-2xl font-extrabold text-white">{t('portal.files.title')}</h1>
          <p className="text-xs sm:text-sm text-brand-mist mt-1">
            {t('portal.files.liveSubtitle')}
          </p>
        </div>

        {loading ? (
          <div className="space-y-4 animate-pulse" aria-busy="true" aria-label={t('portal.shell.loadingAria')}>
            <div className="h-32 rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
            <div className="h-32 rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
          </div>
        ) : groupedLinks.length === 0 ? (
          <div className="space-y-3">
            <div className="glass-card rounded-2xl border border-brand-cyan/20 p-6 text-center">
              <p className="text-base font-semibold text-white">{t('portal.files.empty')}</p>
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
                        <div className="flex items-start gap-3 min-w-0">
                          <FolderOpen
                            size={17}
                            className="text-brand-cyan mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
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
                            <span>{t('portal.files.openLink')}</span>
                            <ExternalLink size={14} className="rtl:-scale-x-100" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="text-xs text-brand-mist">{t('portal.files.invalidUrl')}</span>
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
