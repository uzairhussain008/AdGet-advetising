import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  RotateCcw,
} from 'lucide-react';
import PortalShell from '@/components/dashboard/PortalShell';
import { PortalNeedHelpCard } from '@/components/dashboard/PortalNeedHelpCard';
import { NeedsOkGuide } from '@/components/portal/guides/NeedsOkGuide';
import { ThisMonthGuide } from '@/components/portal/guides/ThisMonthGuide';
import {
  demoApprovalItems,
  demoMonthlyProgress,
  demoPortalProfile,
  formatDemoShortDate,
} from '@/data/demoPortal';
import { usePortalAuth } from '@/hooks/usePortalAuth';
import { useToast } from '@/hooks/use-toast';
import { getIntlLocale, useI18n, type Lang } from '@/i18n/useI18n';
import { getStatusTranslationKey, mapRespondError, portalStatusBadgeMeta } from '@/lib/portalHelp';
import { sanitizeHref } from '@/lib/sanitizeHref';
import {
  getSupabaseClient,
  type ItemComment,
  type PortalItem,
  type WebsiteProgress,
  type WebsiteStage,
} from '@/lib/supabase';

interface LocalDecision {
  status: 'pending' | 'approved' | 'changes-requested';
  note?: string;
}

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

const NewDashboard: React.FC = () => {
  const { isDemoMode, session, profile } = usePortalAuth();
  const { toast } = useToast();
  const { t, lang } = useI18n();

  // Demo mode state
  const [demoDecisions, setDemoDecisions] = useState<Record<string, LocalDecision>>({});
  const [openCommentId, setOpenCommentId] = useState<string | null>(null);
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});

  // Live Supabase mode state
  const [dataLoading, setDataLoading] = useState(false);
  const [items, setItems] = useState<PortalItem[]>([]);
  const [commentsByItem, setCommentsByItem] = useState<Record<string, ItemComment[]>>({});
  const [websiteProgress, setWebsiteProgress] = useState<WebsiteProgress | null>(null);
  const [busyItemId, setBusyItemId] = useState<string | null>(null);
  const [respondedItemIds, setRespondedItemIds] = useState<string[]>([]);

  const loadLivePortalData = useCallback(async () => {
    const userId = session?.user?.id;
    if (isDemoMode || !userId) return;
    setDataLoading(true);
    try {
      const supabase = await getSupabaseClient();
      if (!supabase) return;
      const [itemsRes, websiteRes] = await Promise.all([
        supabase
          .from('items')
          .select('id, client_id, kind, title, month, status, preview_url, scheduled_for')
          .eq('client_id', userId)
          .order('scheduled_for', { ascending: true, nullsFirst: false }),
        supabase
          .from('website_progress')
          .select('client_id, stage, note')
          .eq('client_id', userId)
          .maybeSingle(),
      ]);

      if (itemsRes.error) throw itemsRes.error;
      if (websiteRes.error) throw websiteRes.error;

      const fetchedItems = (itemsRes.data as PortalItem[] | null) ?? [];
      setItems(fetchedItems);

      setWebsiteProgress((websiteRes.data as WebsiteProgress | null) ?? null);

      const itemIds = fetchedItems.map((it) => it.id);

      if (itemIds.length > 0) {
        const supabaseComments = await getSupabaseClient();
        if (!supabaseComments) return;
        const commentsRes = await supabaseComments
          .from('comments')
          .select('id, item_id, author_id, body, created_at')
          .in('item_id', itemIds)
          .order('created_at', { ascending: true });

        if (commentsRes.error) throw commentsRes.error;
        const grouped: Record<string, ItemComment[]> = {};
        for (const row of (commentsRes.data as ItemComment[] | null) ?? []) {
          if (!grouped[row.item_id]) grouped[row.item_id] = [];
          grouped[row.item_id].push(row);
        }
        setCommentsByItem(grouped);
      } else {
        setCommentsByItem({});
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : t('portal.dashboard.loadErrDesc');
      toast({
        title: t('portal.dashboard.loadErrTitle'),
        description: message,
        variant: 'destructive',
      });
    } finally {
      setDataLoading(false);
    }
  }, [isDemoMode, session?.user?.id, toast, t]);

  useEffect(() => {
    setRespondedItemIds([]);
  }, [session?.user?.id]);

  useEffect(() => {
    if (!isDemoMode && session?.user?.id) {
      void loadLivePortalData();
    }
  }, [isDemoMode, session?.user?.id, loadLivePortalData]);

  // Live computed metrics for current month (YYYY-MM)
  const currentMonthPrefix = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  }, []);

  const liveMetrics = useMemo(() => {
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

    const posts = calcCounts('post');
    const reels = calcCounts('reel');
    const awaiting = items.filter((item) => item.status === 'awaiting_approval');
    return {
      thisMonthCount: thisMonthItems.length,
      posts,
      reels,
      awaiting,
    };
  }, [items, currentMonthPrefix]);

  const visibleReviewItems = useMemo(
    () =>
      items.filter(
        (item) => item.status === 'awaiting_approval' || respondedItemIds.includes(item.id)
      ),
    [items, respondedItemIds]
  );

  // Demo actions
  const handleDemoApprove = (id: string) => {
    setDemoDecisions((prev) => ({
      ...prev,
      [id]: { status: 'approved' },
    }));
    if (openCommentId === id) setOpenCommentId(null);
  };

  const handleDemoSubmitChanges = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    const note = (draftNotes[id] || '').trim();
    if (!note) return;
    setDemoDecisions((prev) => ({
      ...prev,
      [id]: { status: 'changes-requested', note },
    }));
    setOpenCommentId(null);
  };

  const handleDemoReset = (id: string) => {
    setDemoDecisions((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setOpenCommentId(null);
  };

  // Live Supabase RPC respond_to_item
  const handleLiveRespond = async (
    itemId: string,
    decision: 'approved' | 'changes_requested',
    noteText?: string
  ) => {
    const cleanedNote = (noteText || '').trim();
    if (decision === 'changes_requested' && !cleanedNote) {
      toast({
        title: t('portal.dashboard.addNoteTitle'),
        description: t('portal.dashboard.addNoteDesc'),
        variant: 'destructive',
      });
      return;
    }

    const supabase = await getSupabaseClient();
    if (!supabase) return;

    setBusyItemId(itemId);
    try {
      const { error } = await supabase.rpc('respond_to_item', {
        p_item: itemId,
        p_decision: decision,
        p_note: cleanedNote,
      });

      if (error) throw error;

      setRespondedItemIds((prev) => (prev.includes(itemId) ? prev : [...prev, itemId]));
      setItems((prev) =>
        prev.map((it) => (it.id === itemId ? { ...it, status: decision } : it))
      );

      toast({
        title:
          decision === 'approved'
            ? t('portal.dashboard.itemApprovedTitle')
            : t('portal.dashboard.changesReqTitle'),
        description:
          decision === 'approved'
            ? t('portal.dashboard.itemApprovedDesc')
            : t('portal.dashboard.changesReqDesc'),
      });

      setOpenCommentId(null);
      setDraftNotes((prev) => ({ ...prev, [itemId]: '' }));
      await loadLivePortalData();

      if (decision === 'changes_requested' && cleanedNote) {
        setCommentsByItem((prev) => {
          const existing = prev[itemId] ?? [];
          const alreadyPresent = existing.some((c) => c.body.trim() === cleanedNote);
          if (alreadyPresent) return prev;
          return {
            ...prev,
            [itemId]: [
              ...existing,
              {
                id: `local-${Date.now()}`,
                item_id: itemId,
                author_id: session?.user?.id ?? '',
                body: cleanedNote,
                created_at: new Date().toISOString(),
              },
            ],
          };
        });
      }
    } catch (err) {
      const friendlyMessage = mapRespondError(err, t);
      toast({
        title: t('portal.dashboard.actionFailed'),
        description: friendlyMessage,
        variant: 'destructive',
      });
    } finally {
      setBusyItemId(null);
    }
  };

  if (isDemoMode) {
    const currentStageIdx = websiteStageKeys.indexOf(
      demoMonthlyProgress.website.currentStageKey
    );

    return (
      <PortalShell>
        <div className="space-y-6">
          {/* Compact greeting card */}
          <div className="rounded-2xl bg-brand-navy/85 border border-brand-cyan/20 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-wider text-brand-cyan">
                {t('portal.dashboard.thisMonth')}
              </p>
              <h1 className="text-xl sm:text-2xl font-extrabold text-white">
                {t('portal.dashboard.hi', { name: demoPortalProfile.greetingName })}
              </h1>
              <p className="text-xs text-brand-mist mt-0.5">
                {t('portal.dashboard.demoDisclaimer')}
              </p>
            </div>

            <span className="self-start sm:self-center inline-flex items-center px-3.5 py-1.5 rounded-full bg-brand-abyss border border-brand-cyan/35 text-xs sm:text-sm font-medium text-brand-cyan whitespace-nowrap">
              {t('portal.dashboard.demoPlan')}
            </span>
          </div>

          <section aria-label={t('portal.dashboard.progressAria')}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="glass-card rounded-2xl p-4 border border-brand-cyan/20 min-h-[120px] flex flex-col justify-between gap-2">
                <div className="flex items-baseline justify-between gap-2 min-w-0">
                  <h2 className="text-sm font-bold text-white">
                    {t('portal.dashboard.postsTitle')}
                  </h2>
                  <span className="text-base font-bold text-brand-cyan tabular-nums">
                    {t('portal.dashboard.countOf', {
                      done: demoMonthlyProgress.posts.completed,
                      total: demoMonthlyProgress.posts.total,
                    })}
                  </span>
                </div>
                <div
                  className="w-full h-2 rounded-full bg-brand-abyss border border-brand-cyan/20 overflow-hidden"
                  role="progressbar"
                  aria-valuenow={demoMonthlyProgress.posts.completed}
                  aria-valuemin={0}
                  aria-valuemax={demoMonthlyProgress.posts.total}
                  aria-label={t('portal.dashboard.postsAria')}
                >
                  <div
                    className="h-full rounded-full bg-brand-gradient"
                    style={{ width: `${demoMonthlyProgress.posts.percentage}%` }}
                  />
                </div>
                <p className="text-xs text-brand-mist">
                  {t('portal.dashboard.postsDemoCaption')}
                </p>
              </div>

              <div className="glass-card rounded-2xl p-4 border border-brand-cyan/20 min-h-[120px] flex flex-col justify-between gap-2">
                <div className="flex items-baseline justify-between gap-2 min-w-0">
                  <h2 className="text-sm font-bold text-white">
                    {t('portal.dashboard.reelsTitle')}
                  </h2>
                  <span className="text-base font-bold text-brand-cyan tabular-nums">
                    {t('portal.dashboard.countOf', {
                      done: demoMonthlyProgress.reels.completed,
                      total: demoMonthlyProgress.reels.total,
                    })}
                  </span>
                </div>
                <div
                  className="w-full h-2 rounded-full bg-brand-abyss border border-brand-cyan/20 overflow-hidden"
                  role="progressbar"
                  aria-valuenow={demoMonthlyProgress.reels.completed}
                  aria-valuemin={0}
                  aria-valuemax={demoMonthlyProgress.reels.total}
                  aria-label={t('portal.dashboard.reelsAria')}
                >
                  <div
                    className="h-full rounded-full bg-brand-gradient"
                    style={{ width: `${demoMonthlyProgress.reels.percentage}%` }}
                  />
                </div>
                <p className="text-xs text-brand-mist">
                  {t('portal.dashboard.reelsDemoCaption')}
                </p>
              </div>

              <div className="glass-card rounded-2xl p-4 border border-brand-cyan/20 min-h-[120px] flex flex-col justify-between gap-2">
                <div className="flex items-baseline justify-between gap-2 min-w-0">
                  <h2 className="text-sm font-bold text-white">
                    {t('portal.dashboard.websiteTitle')}
                  </h2>
                  <span className="text-xs font-semibold text-brand-cyan">
                    {t('portal.dashboard.stageLabel', {
                      stage: t(`portal.stages.${demoMonthlyProgress.website.currentStageKey}`),
                    })}
                  </span>
                </div>
                <ol
                  className="flex items-center justify-between gap-1"
                  aria-label={t('portal.dashboard.stagesAria')}
                >
                  {websiteStageKeys.map((stageKey, index) => {
                    const isCurrent = stageKey === demoMonthlyProgress.website.currentStageKey;
                    const isCompleted = index < currentStageIdx;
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
                <p className="text-xs text-brand-mist">
                  {t('portal.dashboard.websiteDemoCaption')}
                </p>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="needs-approval-heading"
            className="gradient-border-card rounded-2xl p-5 sm:p-6 shadow-[0_0_28px_rgba(63,214,255,0.12)]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-brand-cyan/15">
              <div className="min-w-0">
                <h2 id="needs-approval-heading" className="text-lg sm:text-xl font-bold text-white">
                  {t('portal.dashboard.demoOkHeading')}
                </h2>
                <p className="text-xs sm:text-sm text-brand-mist mt-0.5">
                  {t('portal.dashboard.demoOkSubtitle')}
                </p>
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border bg-amber-500/15 text-amber-300 border-amber-400/45 self-start sm:self-center shrink-0">
                {t('portal.statuses.awaiting_approval')}
              </span>
            </div>

            <div className="space-y-4">
              {demoApprovalItems.map((item) => {
                const decision = demoDecisions[item.id];
                const isCommenting = openCommentId === item.id;
                const draftText = draftNotes[item.id] || '';
                const safePreview = sanitizeHref(item.previewUrl);

                return (
                  <article
                    key={item.id}
                    className="rounded-xl bg-brand-abyss/80 border border-brand-cyan/20 p-4 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-brand-mist">
                          <span className="font-semibold text-brand-cyan">
                            {t(`portal.kinds.${item.kindKey}`)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {t('portal.dashboard.targetDate', {
                              date: formatDemoShortDate(item.offsetDays, lang),
                            })}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-white break-words">
                          {t(`portal.dashboard.demoItems.${item.id}.title`)}
                        </h3>
                        <p className="text-xs sm:text-sm text-brand-mist break-words">
                          {t(`portal.dashboard.demoItems.${item.id}.summary`)}
                        </p>
                      </div>

                      {safePreview && (
                        <a
                          href={safePreview}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan hover:text-white transition-colors shrink-0 py-1"
                        >
                          <span>{t(`portal.dashboard.demoItems.${item.id}.previewLabel`)}</span>
                          <ExternalLink size={14} className="rtl:-scale-x-100" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    {decision && decision.status !== 'pending' ? (
                      <div className="rounded-xl bg-brand-navy/80 border border-brand-cyan/30 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-2.5 text-sm min-w-0">
                          <CheckCircle2
                            size={18}
                            className="text-emerald-400 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="font-semibold text-white">
                              {decision.status === 'approved'
                                ? t('portal.dashboard.approvedDemo')
                                : t('portal.dashboard.changesDemo')}
                            </p>
                            {decision.note && (
                              <p className="text-brand-mist text-xs mt-1 break-words">
                                {t('portal.dashboard.notePrefix', { note: decision.note })}
                              </p>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDemoReset(item.id)}
                          className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full border border-brand-cyan/35 text-xs font-semibold text-white hover:border-brand-cyan transition-colors shrink-0"
                        >
                          <RotateCcw size={13} className="rtl:-scale-x-100" aria-hidden="true" />
                          <span>{t('portal.dashboard.reset')}</span>
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="grid grid-cols-1 sm:flex sm:flex-row gap-2.5">
                          <button
                            type="button"
                            onClick={() => handleDemoApprove(item.id)}
                            className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-6 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-brand-abyss font-semibold text-sm transition-colors"
                          >
                            <Check size={16} aria-hidden="true" />
                            <span>{t('portal.dashboard.approve')}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setOpenCommentId((prev) => (prev === item.id ? null : item.id))
                            }
                            aria-expanded={isCommenting}
                            className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-6 py-2.5 rounded-full border border-brand-cyan/45 bg-brand-navy/60 hover:bg-brand-navy text-white font-semibold text-sm transition-colors"
                          >
                            <MessageSquare size={16} className="text-brand-cyan" aria-hidden="true" />
                            <span>{t('portal.dashboard.requestChanges')}</span>
                          </button>
                        </div>

                        {isCommenting && (
                          <form
                            onSubmit={(e) => handleDemoSubmitChanges(e, item.id)}
                            className="space-y-3 pt-2 border-t border-brand-cyan/15"
                          >
                            <label
                              htmlFor={`comment-${item.id}`}
                              className="block text-xs sm:text-sm font-medium text-white"
                            >
                              {t('portal.dashboard.adjustPrompt')}
                            </label>
                            <textarea
                              id={`comment-${item.id}`}
                              value={draftText}
                              onChange={(e) =>
                                setDraftNotes((prev) => ({ ...prev, [item.id]: e.target.value }))
                              }
                              placeholder={t('portal.dashboard.noteDemoPlaceholder')}
                              required
                              className="w-full min-h-[88px] rounded-xl bg-brand-navy border border-brand-cyan/30 px-3.5 py-2.5 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan focus:outline-none"
                            />
                            <div className="flex flex-wrap items-center gap-2.5">
                              <button
                                type="submit"
                                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss font-semibold text-sm transition-colors"
                              >
                                {t('portal.dashboard.sendNote')}
                              </button>
                              <button
                                type="button"
                                onClick={() => setOpenCommentId(null)}
                                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full border border-white/15 text-brand-mist hover:text-white text-sm font-medium transition-colors"
                              >
                                {t('portal.dashboard.cancel')}
                              </button>
                            </div>
                          </form>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          <PortalNeedHelpCard
            clientName={demoPortalProfile.greetingName}
            plan={t('portal.dashboard.demoPlan')}
          />
        </div>
      </PortalShell>
    );
  }

  // Live Supabase Mode
  const activeStageKey = websiteProgress?.stage ?? 'brief';
  const activeStageIdx = websiteStageKeys.indexOf(activeStageKey);
  const greetingName = profile?.full_name?.trim() || t('portal.dashboard.fallbackName');

  return (
    <PortalShell>
      <div className="space-y-6">
        {/* Compact greeting card with plan chip */}
        <div className="rounded-2xl bg-brand-navy/85 border border-brand-cyan/20 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium tracking-wider text-brand-cyan">
              {t('portal.dashboard.thisMonth')}
            </p>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">
              {t('portal.dashboard.hi', { name: greetingName })}
            </h1>
          </div>

          {profile?.plan && (
            <span className="self-start sm:self-center inline-flex items-center px-3.5 py-1.5 rounded-full bg-brand-abyss border border-brand-cyan/35 text-xs sm:text-sm font-medium text-brand-cyan whitespace-nowrap">
              {profile.plan}
            </span>
          )}
        </div>

        {dataLoading ? (
          <div className="space-y-5 animate-pulse" aria-busy="true" aria-label={t('portal.shell.loadingAria')}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="h-[120px] rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
              <div className="h-[120px] rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
              <div className="h-[120px] rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
            </div>
            <div className="h-48 rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
          </div>
        ) : (
          <>
            <section aria-label={t('portal.dashboard.progressAria')} className="space-y-3">
              {liveMetrics.thisMonthCount === 0 && !websiteProgress ? (
                <ThisMonthGuide />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Posts card */}
                  <div className="glass-card rounded-2xl p-4 border border-brand-cyan/20 min-h-[120px] flex flex-col justify-between gap-2">
                    <div className="flex items-baseline justify-between gap-2 min-w-0">
                      <h2 className="text-sm font-bold text-white">
                        {t('portal.dashboard.postsTitle')}
                      </h2>
                      <span className="text-base font-bold text-brand-cyan tabular-nums">
                        {t('portal.dashboard.countOf', {
                          done: liveMetrics.posts.done,
                          total: liveMetrics.posts.total,
                        })}
                      </span>
                    </div>
                    <div
                      className="w-full h-2 rounded-full bg-brand-abyss border border-brand-cyan/20 overflow-hidden"
                      role="progressbar"
                      aria-valuenow={liveMetrics.posts.done}
                      aria-valuemin={0}
                      aria-valuemax={Math.max(liveMetrics.posts.total, 1)}
                      aria-label={t('portal.dashboard.postsLiveCaption')}
                    >
                      <div
                        className="h-full rounded-full bg-brand-gradient"
                        style={{ width: `${liveMetrics.posts.percentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-brand-mist">
                      {t('portal.dashboard.postsLiveCaption')}
                    </p>
                  </div>

                  {/* Reels card */}
                  <div className="glass-card rounded-2xl p-4 border border-brand-cyan/20 min-h-[120px] flex flex-col justify-between gap-2">
                    <div className="flex items-baseline justify-between gap-2 min-w-0">
                      <h2 className="text-sm font-bold text-white">
                        {t('portal.dashboard.reelsTitle')}
                      </h2>
                      <span className="text-base font-bold text-brand-cyan tabular-nums">
                        {t('portal.dashboard.countOf', {
                          done: liveMetrics.reels.done,
                          total: liveMetrics.reels.total,
                        })}
                      </span>
                    </div>
                    <div
                      className="w-full h-2 rounded-full bg-brand-abyss border border-brand-cyan/20 overflow-hidden"
                      role="progressbar"
                      aria-valuenow={liveMetrics.reels.done}
                      aria-valuemin={0}
                      aria-valuemax={Math.max(liveMetrics.reels.total, 1)}
                      aria-label={t('portal.dashboard.reelsLiveCaption')}
                    >
                      <div
                        className="h-full rounded-full bg-brand-gradient"
                        style={{ width: `${liveMetrics.reels.percentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-brand-mist">
                      {t('portal.dashboard.reelsLiveCaption')}
                    </p>
                  </div>

                  {/* Website stage card */}
                  <div className="glass-card rounded-2xl p-4 border border-brand-cyan/20 min-h-[120px] flex flex-col justify-between gap-2">
                    <div className="flex items-baseline justify-between gap-2 min-w-0">
                      <h2 className="text-sm font-bold text-white">
                        {t('portal.dashboard.websiteTitle')}
                      </h2>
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
              aria-labelledby="needs-approval-heading"
              className="gradient-border-card rounded-2xl p-5 sm:p-6 shadow-[0_0_28px_rgba(63,214,255,0.12)]"
            >
              <div className="mb-4 pb-3 border-b border-brand-cyan/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="min-w-0">
                  <h2
                    id="needs-approval-heading"
                    className="text-lg sm:text-xl font-bold text-white"
                  >
                    {t('portal.dashboard.liveOkHeading')}
                  </h2>
                  <p className="text-xs sm:text-sm text-brand-mist mt-0.5">
                    {t('portal.dashboard.liveOkSubtitle')}
                  </p>
                </div>
                {liveMetrics.awaiting.length > 0 && (
                  <span className="self-start sm:self-center inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border bg-amber-500/15 text-amber-300 border-amber-400/45 tabular-nums shrink-0">
                    {t('portal.dashboard.waitingCount', { count: liveMetrics.awaiting.length })}
                  </span>
                )}
              </div>

              {visibleReviewItems.length === 0 ? (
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
                  {visibleReviewItems.map((item) => {
                    const safePreview = sanitizeHref(item.preview_url);
                    const scheduledLabel = formatItemDate(item.scheduled_for, lang);
                    const itemComments = commentsByItem[item.id] ?? [];
                    const isCommenting = openCommentId === item.id;
                    const draftText = draftNotes[item.id] || '';
                    const isBusy = busyItemId === item.id;
                    const statusBadge = portalStatusBadgeMeta[item.status];
                    const isAwaiting = item.status === 'awaiting_approval';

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
                            <h3 className="text-base font-bold text-white break-words">{item.title}</h3>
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
                                const isSelf = comment.author_id === session?.user?.id;
                                return (
                                  <li key={comment.id} className="text-xs sm:text-sm">
                                    <div className="flex items-center gap-2 text-xs text-brand-mist mb-0.5">
                                      <span className="font-semibold text-white">
                                        {isSelf ? t('portal.dashboard.you') : t('portal.dashboard.team')}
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

                        {isAwaiting && (
                          <div className="space-y-3">
                            <div className="grid grid-cols-1 sm:flex sm:flex-row gap-2.5">
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleLiveRespond(item.id, 'approved')}
                                className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-6 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-brand-abyss font-semibold text-sm transition-colors"
                              >
                                <Check size={16} aria-hidden="true" />
                                <span>
                                  {isBusy ? t('portal.dashboard.saving') : t('portal.dashboard.approve')}
                                </span>
                              </button>

                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() =>
                                  setOpenCommentId((prev) => (prev === item.id ? null : item.id))
                                }
                                aria-expanded={isCommenting}
                                className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-6 py-2.5 rounded-full border border-brand-cyan/45 bg-brand-navy/60 hover:bg-brand-navy disabled:opacity-60 text-white font-semibold text-sm transition-colors"
                              >
                                <MessageSquare size={16} className="text-brand-cyan" aria-hidden="true" />
                                <span>{t('portal.dashboard.requestChanges')}</span>
                              </button>
                            </div>

                            {isCommenting && (
                              <form
                                onSubmit={(e) => {
                                  e.preventDefault();
                                  void handleLiveRespond(item.id, 'changes_requested', draftText);
                                }}
                                className="space-y-3 pt-2 border-t border-brand-cyan/15"
                              >
                                <label
                                  htmlFor={`live-comment-${item.id}`}
                                  className="block text-xs sm:text-sm font-medium text-white"
                                >
                                  {t('portal.dashboard.adjustPrompt')}
                                </label>
                                <textarea
                                  id={`live-comment-${item.id}`}
                                  value={draftText}
                                  onChange={(e) =>
                                    setDraftNotes((prev) => ({ ...prev, [item.id]: e.target.value }))
                                  }
                                  placeholder={t('portal.dashboard.noteLivePlaceholder')}
                                  required
                                  className="w-full min-h-[88px] rounded-xl bg-brand-navy border border-brand-cyan/30 px-3.5 py-2.5 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan focus:outline-none"
                                />
                                <div className="flex flex-wrap items-center gap-2.5">
                                  <button
                                    type="submit"
                                    disabled={isBusy}
                                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full bg-brand-cyan hover:bg-[#6BE2FF] disabled:opacity-60 text-brand-abyss font-semibold text-sm transition-colors"
                                  >
                                    {isBusy ? t('portal.dashboard.sending') : t('portal.dashboard.sendNote')}
                                  </button>
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => setOpenCommentId(null)}
                                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full border border-white/15 text-brand-mist hover:text-white text-sm font-medium transition-colors"
                                  >
                                    {t('portal.dashboard.cancel')}
                                  </button>
                                </div>
                              </form>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            <PortalNeedHelpCard
              clientName={profile?.full_name}
              plan={profile?.plan}
            />
          </>
        )}
      </div>
    </PortalShell>
  );
};

export default NewDashboard;