import React, { useMemo } from 'react';
import { Check, ExternalLink, Eye, FolderOpen, MessageSquare } from 'lucide-react';
import { CalendarGuide } from '@/components/portal/guides/CalendarGuide';
import { FilesGuide } from '@/components/portal/guides/FilesGuide';
import { NeedsOkGuide } from '@/components/portal/guides/NeedsOkGuide';
import { ThisMonthGuide } from '@/components/portal/guides/ThisMonthGuide';
import { getIntlLocale, useI18n, type Lang } from '@/i18n/useI18n';
import { getStatusTranslationKey, portalStatusBadgeMeta } from '@/lib/portalHelp';
import { sanitizeHref } from '@/lib/sanitizeHref';
import type {
  ItemComment,
  PortalItem,
  PortalLink,
  Profile,
  WebsiteProgress,
  WebsiteStage,
} from '@/lib/supabase';

const websiteStageKeys: readonly WebsiteStage[] = ['brief', 'design', 'build', 'review', 'live'];

const formatItemDate = (value: string | null, lang: Lang): string | null => {
  if (!value) return null;
  const parsed = new Date(value.includes('T') ? value : `${value}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString(getIntlLocale(lang), {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const formatCommentTimestamp = (value: string, lang: Lang): string => {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed.toLocaleDateString(getIntlLocale(lang), {
    month: 'short',
    day: 'numeric',
  });
};

const getWeekStartKey = (
  dateStr: string,
  lang: Lang,
  t: (key: string, vars?: Record<string, string | number>) => string
): { key: string; label: string } => {
  const date = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T12:00:00`);
  if (Number.isNaN(date.getTime())) {
    return { key: 'unscheduled', label: t('portal.calendar.unscheduled') };
  }
  const day = date.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(date);
  monday.setDate(date.getDate() + diffToMonday);
  const key = monday.toISOString().slice(0, 10);
  const formatted = monday.toLocaleDateString(getIntlLocale(lang), {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return { key, label: t('portal.calendar.weekOf', { date: formatted }) };
};

const formatCalendarDateShort = (
  dateStr: string | null,
  lang: Lang,
  t: (key: string, vars?: Record<string, string | number>) => string
): string => {
  if (!dateStr) return t('portal.calendar.dateTbc');
  const parsed = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString(getIntlLocale(lang), {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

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

interface AdminClientPreviewProps {
  client: Profile;
  items: PortalItem[];
  links: PortalLink[];
  commentsByItem: Record<string, ItemComment[]>;
  websiteProgress: WebsiteProgress | null;
}

export const AdminClientPreview: React.FC<AdminClientPreviewProps> = ({
  client,
  items,
  links,
  commentsByItem,
  websiteProgress,
}) => {
  const { t, lang } = useI18n();
  const clientDisplayName = client.full_name?.trim() || t('portal.admin.unnamedClient');

  const currentMonthPrefix = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  }, []);

  const metrics = useMemo(() => {
    const thisMonthItems = items.filter((item) =>
      item.month ? item.month.startsWith(currentMonthPrefix) : false
    );

    const calcCounts = (kind: 'post' | 'reel') => {
      const ofKind = thisMonthItems.filter((item) => item.kind === kind);
      const done = ofKind.filter(
        (item) => item.status === 'approved' || item.status === 'published'
      ).length;
      const total = ofKind.length;
      const percentage = total > 0 ? Math.round((done / total) * 100) : 0;
      return { done, total, percentage };
    };

    return {
      thisMonthCount: thisMonthItems.length,
      posts: calcCounts('post'),
      reels: calcCounts('reel'),
      awaiting: items.filter((item) => item.status === 'awaiting_approval'),
    };
  }, [items, currentMonthPrefix]);

  const liveWeeks = useMemo(() => {
    const groups = new Map<string, { id: string; weekLabel: string; items: PortalItem[] }>();
    for (const item of items) {
      const { key, label } = item.scheduled_for
        ? getWeekStartKey(item.scheduled_for, lang, t)
        : { key: 'unscheduled', label: t('portal.calendar.unscheduled') };
      const existing = groups.get(key);
      if (existing) {
        existing.items.push(item);
      } else {
        groups.set(key, { id: key, weekLabel: label, items: [item] });
      }
    }
    return Array.from(groups.values());
  }, [items, lang, t]);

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

  const activeStageKey = websiteProgress?.stage ?? 'brief';
  const activeStageIdx = websiteStageKeys.indexOf(activeStageKey);

  return (
    <div className="space-y-6">
      {/* Read-only admin preview banner */}
      <div
        role="status"
        className="rounded-2xl border border-brand-cyan/35 bg-brand-cyan/10 px-4 py-3.5 flex items-start sm:items-center gap-3 text-sm text-white"
      >
        <Eye size={18} className="text-brand-cyan shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
        <p className="font-medium break-words">
          {t('portal.admin.clientViewBanner', { name: clientDisplayName })}
        </p>
      </div>

      {/* Client greeting card */}
      <div className="rounded-2xl bg-brand-navy/85 border border-brand-cyan/20 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium tracking-wider text-brand-cyan">
            {t('portal.dashboard.thisMonth')}
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white break-words">
            {t('portal.dashboard.hi', { name: clientDisplayName })}
          </h2>
        </div>

        {client.plan && (
          <span className="self-start sm:self-center inline-flex items-center px-3.5 py-1.5 rounded-full bg-brand-abyss border border-brand-cyan/35 text-xs sm:text-sm font-medium text-brand-cyan whitespace-nowrap">
            {client.plan}
          </span>
        )}
      </div>

      {/* Progress cards (This month) */}
      <section aria-label={t('portal.dashboard.progressAria')} className="space-y-3">
        {metrics.thisMonthCount === 0 && !websiteProgress ? (
          <ThisMonthGuide />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Posts card */}
            <div className="glass-card rounded-2xl p-4 border border-brand-cyan/20 min-h-[120px] flex flex-col justify-between gap-2">
              <div className="flex items-baseline justify-between gap-2 min-w-0">
                <h3 className="text-sm font-bold text-white">
                  {t('portal.dashboard.postsTitle')}
                </h3>
                <span className="text-base font-bold text-brand-cyan tabular-nums">
                  {t('portal.dashboard.countOf', {
                    done: metrics.posts.done,
                    total: metrics.posts.total,
                  })}
                </span>
              </div>
              <div
                className="w-full h-2 rounded-full bg-brand-abyss border border-brand-cyan/20 overflow-hidden"
                role="progressbar"
                aria-valuenow={metrics.posts.done}
                aria-valuemin={0}
                aria-valuemax={Math.max(metrics.posts.total, 1)}
                aria-label={t('portal.dashboard.postsLiveCaption')}
              >
                <div
                  className="h-full rounded-full bg-brand-gradient"
                  style={{ width: `${metrics.posts.percentage}%` }}
                />
              </div>
              <p className="text-xs text-brand-mist">
                {t('portal.dashboard.postsLiveCaption')}
              </p>
            </div>

            {/* Reels card */}
            <div className="glass-card rounded-2xl p-4 border border-brand-cyan/20 min-h-[120px] flex flex-col justify-between gap-2">
              <div className="flex items-baseline justify-between gap-2 min-w-0">
                <h3 className="text-sm font-bold text-white">
                  {t('portal.dashboard.reelsTitle')}
                </h3>
                <span className="text-base font-bold text-brand-cyan tabular-nums">
                  {t('portal.dashboard.countOf', {
                    done: metrics.reels.done,
                    total: metrics.reels.total,
                  })}
                </span>
              </div>
              <div
                className="w-full h-2 rounded-full bg-brand-abyss border border-brand-cyan/20 overflow-hidden"
                role="progressbar"
                aria-valuenow={metrics.reels.done}
                aria-valuemin={0}
                aria-valuemax={Math.max(metrics.reels.total, 1)}
                aria-label={t('portal.dashboard.reelsLiveCaption')}
              >
                <div
                  className="h-full rounded-full bg-brand-gradient"
                  style={{ width: `${metrics.reels.percentage}%` }}
                />
              </div>
              <p className="text-xs text-brand-mist">
                {t('portal.dashboard.reelsLiveCaption')}
              </p>
            </div>

            {/* Website stage card */}
            <div className="glass-card rounded-2xl p-4 border border-brand-cyan/20 min-h-[120px] flex flex-col justify-between gap-2">
              <div className="flex items-baseline justify-between gap-2 min-w-0">
                <h3 className="text-sm font-bold text-white">
                  {t('portal.dashboard.websiteTitle')}
                </h3>
                {websiteProgress ? (
                  <span className="text-xs font-semibold text-brand-cyan">
                    {t('portal.dashboard.stageLabel', {
                      stage: t(`portal.stages.${websiteProgress.stage}`),
                    })}
                  </span>
                ) : (
                  <span className="text-xs text-brand-mist">
                    {t('portal.dashboard.noActiveBuild')}
                  </span>
                )}
              </div>

              {websiteProgress ? (
                <>
                  <ol
                    className="flex items-center justify-between gap-1"
                    aria-label={t('portal.dashboard.stagesAria')}
                  >
                    {websiteStageKeys.map((stageKey, index) => {
                      const isCurrent = stageKey === websiteProgress.stage;
                      const isCompleted = activeStageIdx > -1 && index < activeStageIdx;
                      return (
                        <li key={stageKey} className="flex-1 min-w-0 text-center">
                          <div
                            className={`py-1 px-1 rounded-md text-[10px] sm:text-[11px] font-semibold border transition-colors truncate ${
                              isCurrent
                                ? 'bg-brand-cyan text-brand-abyss border-brand-cyan shadow-[0_0_12px_rgba(63,214,255,0.35)]'
                                : isCompleted
                                ? 'bg-brand-cobalt/50 text-white border-brand-cyan/30'
                                : 'bg-brand-abyss/70 text-brand-mist border-white/10'
                            }`}
                            aria-current={isCurrent ? 'step' : undefined}
                          >
                            {t(`portal.stages.${stageKey}`)}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                  <p className="text-xs text-brand-mist truncate">
                    {websiteProgress.note || t('portal.dashboard.milestoneProgress')}
                  </p>
                </>
              ) : (
                <p className="text-xs text-brand-mist">
                  {t('portal.dashboard.noBuildHint')}
                </p>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Needs your OK */}
      <section
        aria-labelledby="admin-preview-needs-ok"
        className="gradient-border-card rounded-2xl p-5 sm:p-6 shadow-[0_0_28px_rgba(63,214,255,0.12)]"
      >
        <div className="mb-4 pb-3 border-b border-brand-cyan/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 id="admin-preview-needs-ok" className="text-lg sm:text-xl font-bold text-white">
              {t('portal.dashboard.liveOkHeading')}
            </h3>
            <p className="text-xs sm:text-sm text-brand-mist mt-0.5">
              {t('portal.dashboard.liveOkSubtitle')}
            </p>
          </div>
          {metrics.awaiting.length > 0 && (
            <span className="self-start sm:self-center inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border bg-amber-500/15 text-amber-300 border-amber-400/45 tabular-nums shrink-0">
              {t('portal.dashboard.waitingCount', { count: metrics.awaiting.length })}
            </span>
          )}
        </div>

        {metrics.awaiting.length === 0 ? (
          items.length === 0 ? (
            <NeedsOkGuide />
          ) : (
            <div className="rounded-xl bg-brand-abyss/60 border border-brand-cyan/15 p-5 text-center">
              <p className="text-sm sm:text-base font-medium text-white">
                {t('portal.dashboard.nothingWaiting')}
              </p>
            </div>
          )
        ) : (
          <div className="space-y-4">
            {metrics.awaiting.map((item) => {
              const safePreview = sanitizeHref(item.preview_url);
              const scheduledLabel = formatItemDate(item.scheduled_for, lang);
              const itemComments = commentsByItem[item.id] ?? [];
              const statusBadge = portalStatusBadgeMeta[item.status];

              return (
                <article
                  key={item.id}
                  className="rounded-xl bg-brand-abyss/80 border border-brand-cyan/20 p-4 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-brand-mist">
                        <span className="font-semibold text-brand-cyan">
                          {t(`portal.kinds.${item.kind}`)}
                        </span>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${statusBadge.style}`}
                        >
                          {t(getStatusTranslationKey(item.status))}
                        </span>
                        {scheduledLabel && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>
                              {t('portal.dashboard.scheduledDate', { date: scheduledLabel })}
                            </span>
                          </>
                        )}
                      </div>
                      <h4 className="text-base font-bold text-white break-words">{item.title}</h4>
                    </div>

                    {safePreview && (
                      <a
                        href={safePreview}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan hover:text-white transition-colors shrink-0 py-1"
                      >
                        <span>{t('portal.dashboard.openPreview')}</span>
                        <ExternalLink size={14} className="rtl:-scale-x-100" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  {itemComments.length > 0 && (
                    <div className="rounded-xl bg-brand-navy/70 border border-brand-cyan/15 p-3 space-y-2">
                      <p className="text-xs font-semibold text-brand-cyan">
                        {t('portal.dashboard.comments')}
                      </p>
                      <ul className="space-y-2">
                        {itemComments.map((comment) => {
                          const isClientAuthor = comment.author_id === client.id;
                          return (
                            <li key={comment.id} className="text-xs sm:text-sm">
                              <div className="flex items-center gap-2 text-xs text-brand-mist mb-0.5">
                                <span className="font-semibold text-white">
                                  {isClientAuthor
                                    ? clientDisplayName
                                    : t('portal.dashboard.team')}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{formatCommentTimestamp(comment.created_at, lang)}</span>
                              </div>
                              <p className="text-brand-mist break-words">{comment.body}</p>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:flex sm:flex-row gap-2.5">
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      title={t('portal.admin.clientViewOnlyClientHint')}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-6 py-2.5 rounded-full bg-emerald-500/40 text-brand-abyss/80 font-semibold text-sm opacity-55 cursor-not-allowed"
                    >
                      <Check size={16} aria-hidden="true" />
                      <span>{t('portal.dashboard.approve')}</span>
                    </button>

                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      title={t('portal.admin.clientViewOnlyClientHint')}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-6 py-2.5 rounded-full border border-brand-cyan/35 bg-brand-navy/40 text-white/70 font-semibold text-sm opacity-55 cursor-not-allowed"
                    >
                      <MessageSquare size={16} className="text-brand-cyan/70" aria-hidden="true" />
                      <span>{t('portal.dashboard.requestChanges')}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Calendar preview */}
      <section aria-labelledby="admin-preview-calendar" className="space-y-4">
        <div>
          <p className="text-xs font-medium tracking-wider text-brand-cyan">
            {t('portal.calendar.eyebrow')}
          </p>
          <h3 id="admin-preview-calendar" className="text-xl font-bold text-white">
            {t('portal.calendar.title')}
          </h3>
        </div>

        {liveWeeks.length === 0 ? (
          <CalendarGuide />
        ) : (
          <div className="space-y-4">
            {liveWeeks.map((week) => (
              <div
                key={week.id}
                className="glass-card rounded-2xl border border-brand-cyan/20 overflow-hidden"
              >
                <div className="px-5 py-3.5 bg-brand-navy/90 border-b border-brand-cyan/15">
                  <h4 className="text-base font-bold text-white">{week.weekLabel}</h4>
                </div>
                <div className="divide-y divide-brand-cyan/10">
                  {week.items.map((item) => {
                    const meta = portalStatusBadgeMeta[item.status] ?? {
                      label: item.status,
                      style: 'bg-slate-500/15 text-slate-300 border-slate-400/35',
                    };
                    const statusKey = getStatusTranslationKey(item.status);
                    return (
                      <div
                        key={item.id}
                        className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-sm text-white break-words">{item.title}</p>
                          <p className="text-xs text-brand-mist mt-0.5">
                            {formatCalendarDateShort(item.scheduled_for, lang, t)}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border border-brand-cyan/25 bg-brand-abyss text-brand-cyan">
                            {t(`portal.kinds.${item.kind}`)}
                          </span>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${meta.style}`}
                          >
                            {statusKey ? t(statusKey) : meta.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Files preview */}
      <section aria-labelledby="admin-preview-files" className="space-y-4">
        <div>
          <p className="text-xs font-medium tracking-wider text-brand-cyan">
            {t('portal.files.eyebrow')}
          </p>
          <h3 id="admin-preview-files" className="text-xl font-bold text-white">
            {t('portal.files.title')}
          </h3>
        </div>

        {groupedLinks.length === 0 ? (
          <FilesGuide clientName={client.full_name} />
        ) : (
          <div className="space-y-4">
            {groupedLinks.map((group) => (
              <div
                key={group.id}
                className="glass-card rounded-2xl border border-brand-cyan/20 overflow-hidden"
              >
                <div className="px-5 py-3.5 bg-brand-navy/90 border-b border-brand-cyan/15">
                  <h4 className="text-base font-bold text-white">{group.monthLabel}</h4>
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
                            <p className="font-semibold text-sm text-white break-words">
                              {row.label}
                            </p>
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
                          <span className="text-xs text-brand-mist">
                            {t('portal.files.invalidUrl')}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
