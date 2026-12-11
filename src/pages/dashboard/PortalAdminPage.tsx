import React, { useCallback, useEffect, useState } from 'react';
import { ExternalLink, Eye, MessageSquare, Plus, Save, SlidersHorizontal, Users } from 'lucide-react';
import PortalShell from '@/components/dashboard/PortalShell';
import { AdminClientPreview } from '@/components/portal/AdminClientPreview';
import NotFound from '@/pages/NotFound';
import { usePortalAuth } from '@/hooks/usePortalAuth';
import { useToast } from '@/hooks/use-toast';
import { useI18n } from '@/i18n/useI18n';
import { sanitizeHref } from '@/lib/sanitizeHref';
import {
  getSupabaseClient,
  type ItemComment,
  type ItemKind,
  type ItemStatus,
  type PortalItem,
  type PortalLink,
  type Profile,
  type WebsiteProgress,
  type WebsiteStage,
} from '@/lib/supabase';

const itemKinds: ItemKind[] = ['post', 'reel', 'page', 'report', 'other'];
const itemStatuses: ItemStatus[] = [
  'planned',
  'in_progress',
  'awaiting_approval',
  'changes_requested',
  'approved',
  'published',
];
const webStages: WebsiteStage[] = ['brief', 'design', 'build', 'review', 'live'];

const PortalAdminPage: React.FC = () => {
  const { isDemoMode, loading: authLoading, session, profile } = usePortalAuth();
  const { toast } = useToast();
  const { t } = useI18n();

  const [clientsLoading, setClientsLoading] = useState(false);
  const [clients, setClients] = useState<Profile[]>([]);
  const [selectedClientId, setSelectedClientId] = useState<string>('');

  const [detailLoading, setDetailLoading] = useState(false);
  const [items, setItems] = useState<PortalItem[]>([]);
  const [links, setLinks] = useState<PortalLink[]>([]);
  const [commentsByItem, setCommentsByItem] = useState<Record<string, ItemComment[]>>({});
  const [websiteProgress, setWebsiteProgress] = useState<WebsiteProgress | null>(null);
  const [activeTab, setActiveTab] = useState<'manage' | 'clientView'>('manage');

  // Add item form
  const [newItemKind, setNewItemKind] = useState<ItemKind>('post');
  const [newItemTitle, setNewItemTitle] = useState('');
  const [newItemMonth, setNewItemMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
  });
  const [newItemScheduledFor, setNewItemScheduledFor] = useState('');
  const [newItemPreviewUrl, setNewItemPreviewUrl] = useState('');
  const [newItemStatus, setNewItemStatus] = useState<ItemStatus>('awaiting_approval');
  const [addingItem, setAddingItem] = useState(false);

  // Add link form
  const [newLinkLabel, setNewLinkLabel] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [newLinkMonth, setNewLinkMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
  });
  const [addingLink, setAddingLink] = useState(false);

  // Website stage form
  const [webStage, setWebStage] = useState<WebsiteStage>('brief');
  const [webNote, setWebNote] = useState('');
  const [savingWeb, setSavingWeb] = useState(false);

  // Comments
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [postingCommentItemId, setPostingCommentItemId] = useState<string | null>(null);
  const [updatingStatusItemId, setUpdatingStatusItemId] = useState<string | null>(null);

  const isAdmin = !isDemoMode && Boolean(session) && profile?.role === 'admin';

  const loadClients = useCallback(async () => {
    if (!isAdmin) return;
    setClientsLoading(true);
    try {
      const supabase = await getSupabaseClient();
      if (!supabase) return;
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, role, plan')
        .eq('role', 'client')
        .order('full_name', { ascending: true });

      if (error) throw error;
      const list = (data as Profile[] | null) ?? [];
      setClients(list);
      setSelectedClientId((prev) => prev || list[0]?.id || '');
    } catch (err) {
      toast({
        title: t('portal.admin.toastClientsErr'),
        description:
          err instanceof Error ? err.message : t('portal.admin.toastClientsErrDesc'),
        variant: 'destructive',
      });
    } finally {
      setClientsLoading(false);
    }
  }, [isAdmin, toast, t]);

  const loadClientDetails = useCallback(
    async (clientId: string) => {
      if (!isAdmin || !clientId) return;
      setDetailLoading(true);
      try {
        const supabase = await getSupabaseClient();
        if (!supabase) return;
        const [itemsRes, linksRes, webRes] = await Promise.all([
          supabase
            .from('items')
            .select('id, client_id, kind, title, month, status, preview_url, scheduled_for')
            .eq('client_id', clientId)
            .order('scheduled_for', { ascending: true, nullsFirst: false }),
          supabase
            .from('links')
            .select('id, client_id, label, url, month')
            .eq('client_id', clientId)
            .order('month', { ascending: false, nullsFirst: false }),
          supabase
            .from('website_progress')
            .select('client_id, stage, note')
            .eq('client_id', clientId)
            .maybeSingle(),
        ]);

        if (itemsRes.error) throw itemsRes.error;
        if (linksRes.error) throw linksRes.error;
        if (webRes.error) throw webRes.error;

        const fetchedItems = (itemsRes.data as PortalItem[] | null) ?? [];
        setItems(fetchedItems);
        setLinks((linksRes.data as PortalLink[] | null) ?? []);

        const wp = (webRes.data as WebsiteProgress | null) ?? null;
        setWebsiteProgress(wp);
        setWebStage(wp?.stage ?? 'brief');
        setWebNote(wp?.note ?? '');

        if (fetchedItems.length > 0) {
          const itemIds = fetchedItems.map((it) => it.id);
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
        toast({
          title: t('portal.admin.toastWorkspaceErr'),
          description:
            err instanceof Error ? err.message : t('portal.admin.toastWorkspaceErrDesc'),
          variant: 'destructive',
        });
      } finally {
        setDetailLoading(false);
      }
    },
    [isAdmin, toast, t]
  );

  useEffect(() => {
    if (isAdmin) {
      void loadClients();
    }
  }, [isAdmin, loadClients]);

  useEffect(() => {
    if (isAdmin && selectedClientId) {
      void loadClientDetails(selectedClientId);
    }
  }, [isAdmin, selectedClientId, loadClientDetails]);

  if (!authLoading && (isDemoMode || (session && profile?.role !== 'admin'))) {
    return <NotFound />;
  }

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClientId) return;
    const title = newItemTitle.trim();
    if (!title) return;

    const previewTrimmed = newItemPreviewUrl.trim();
    if (previewTrimmed && !sanitizeHref(previewTrimmed)) {
      toast({
        title: t('portal.admin.toastInvalidPreview'),
        description: t('portal.admin.toastInvalidPreviewDesc'),
        variant: 'destructive',
      });
      return;
    }

    const supabase = await getSupabaseClient();
    if (!supabase) return;

    setAddingItem(true);
    try {
      const { error } = await supabase.from('items').insert({
        client_id: selectedClientId,
        kind: newItemKind,
        title,
        month: newItemMonth || null,
        scheduled_for: newItemScheduledFor || null,
        preview_url: previewTrimmed || null,
        status: newItemStatus,
      });

      if (error) throw error;
      toast({
        title: t('portal.admin.toastItemAdded'),
        description: t('portal.admin.toastItemAddedDesc', { title }),
      });
      setNewItemTitle('');
      setNewItemPreviewUrl('');
      setNewItemScheduledFor('');
      await loadClientDetails(selectedClientId);
    } catch (err) {
      toast({
        title: t('portal.admin.toastItemAddErr'),
        description: err instanceof Error ? err.message : t('portal.dashboard.actionFailedDesc'),
        variant: 'destructive',
      });
    } finally {
      setAddingItem(false);
    }
  };

  const handleStatusChange = async (itemId: string, status: ItemStatus) => {
    if (!selectedClientId) return;
    const supabase = await getSupabaseClient();
    if (!supabase) return;
    setUpdatingStatusItemId(itemId);
    try {
      const { error } = await supabase.from('items').update({ status }).eq('id', itemId);
      if (error) throw error;
      setItems((prev) => prev.map((it) => (it.id === itemId ? { ...it, status } : it)));
      toast({
        title: t('portal.admin.toastStatusUpdated'),
        description: t('portal.admin.toastStatusUpdatedDesc', {
          status: t(`portal.statuses.${status}`),
        }),
      });
    } catch (err) {
      toast({
        title: t('portal.admin.toastStatusErr'),
        description: err instanceof Error ? err.message : t('portal.dashboard.actionFailedDesc'),
        variant: 'destructive',
      });
    } finally {
      setUpdatingStatusItemId(null);
    }
  };

  const handleAddLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClientId) return;
    const label = newLinkLabel.trim();
    const url = newLinkUrl.trim();
    if (!label || !sanitizeHref(url)) {
      toast({
        title: t('portal.admin.toastCheckLink'),
        description: t('portal.admin.toastCheckLinkDesc'),
        variant: 'destructive',
      });
      return;
    }

    const supabase = await getSupabaseClient();
    if (!supabase) return;

    setAddingLink(true);
    try {
      const { error } = await supabase.from('links').insert({
        client_id: selectedClientId,
        label,
        url,
        month: newLinkMonth || null,
      });

      if (error) throw error;
      toast({
        title: t('portal.admin.toastLinkAdded'),
        description: t('portal.admin.toastLinkAddedDesc', { label }),
      });
      setNewLinkLabel('');
      setNewLinkUrl('');
      await loadClientDetails(selectedClientId);
    } catch (err) {
      toast({
        title: t('portal.admin.toastLinkAddErr'),
        description: err instanceof Error ? err.message : t('portal.dashboard.actionFailedDesc'),
        variant: 'destructive',
      });
    } finally {
      setAddingLink(false);
    }
  };

  const handleSaveWebsiteProgress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClientId) return;
    const supabase = await getSupabaseClient();
    if (!supabase) return;
    setSavingWeb(true);
    try {
      const { error } = await supabase.from('website_progress').upsert(
        {
          client_id: selectedClientId,
          stage: webStage,
          note: webNote.trim() || null,
        },
        { onConflict: 'client_id' }
      );

      if (error) throw error;
      setWebsiteProgress({
        client_id: selectedClientId,
        stage: webStage,
        note: webNote.trim() || null,
      });
      toast({
        title: t('portal.admin.toastWebSaved'),
        description: t('portal.admin.toastWebSavedDesc', {
          stage: t(`portal.stages.${webStage}`),
        }),
      });
    } catch (err) {
      toast({
        title: t('portal.admin.toastWebErr'),
        description: err instanceof Error ? err.message : t('portal.dashboard.actionFailedDesc'),
        variant: 'destructive',
      });
    } finally {
      setSavingWeb(false);
    }
  };

  const handlePostComment = async (e: React.FormEvent, itemId: string) => {
    e.preventDefault();
    if (!session?.user?.id) return;
    const body = (commentDrafts[itemId] || '').trim();
    if (!body) return;

    const supabase = await getSupabaseClient();
    if (!supabase) return;

    setPostingCommentItemId(itemId);
    try {
      const { error } = await supabase.from('comments').insert({
        item_id: itemId,
        author_id: session.user.id,
        body,
      });

      if (error) throw error;
      setCommentDrafts((prev) => ({ ...prev, [itemId]: '' }));
      toast({ title: t('portal.admin.toastCommentPosted') });
      await loadClientDetails(selectedClientId);
    } catch (err) {
      toast({
        title: t('portal.admin.toastCommentErr'),
        description: err instanceof Error ? err.message : t('portal.dashboard.actionFailedDesc'),
        variant: 'destructive',
      });
    } finally {
      setPostingCommentItemId(null);
    }
  };

  const selectedClient = clients.find((c) => c.id === selectedClientId) ?? null;

  return (
    <PortalShell>
      <div className="space-y-8">
        <div className="pb-6 border-b border-brand-cyan/15">
          <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1">
            {t('portal.admin.eyebrow')}
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {t('portal.admin.title')}
          </h1>
          <p className="text-sm text-brand-mist mt-1">{t('portal.admin.subtitle')}</p>
        </div>

        {/* Client selector */}
        <section
          aria-label={t('portal.admin.clientsTitle')}
          className="glass-card rounded-2xl border border-brand-cyan/20 p-5"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-white mb-4">
            <Users size={16} className="text-brand-cyan" aria-hidden="true" />
            <span>{t('portal.admin.clientsTitle')}</span>
          </div>

          {clientsLoading ? (
            <div className="h-14 rounded-xl bg-brand-abyss/60 animate-pulse" />
          ) : clients.length === 0 ? (
            <p className="text-sm text-brand-mist">{t('portal.admin.noClients')}</p>
          ) : (
            <div className="flex flex-wrap gap-2.5">
              {clients.map((client) => {
                const active = client.id === selectedClientId;
                return (
                  <button
                    key={client.id}
                    type="button"
                    onClick={() => setSelectedClientId(client.id)}
                    aria-pressed={active}
                    className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                      active
                        ? 'bg-brand-cyan text-brand-abyss border-brand-cyan'
                        : 'bg-brand-abyss/70 text-white border-brand-cyan/25 hover:border-brand-cyan/60'
                    }`}
                  >
                    <span>{client.full_name || t('portal.admin.unnamedClient')}</span>
                    {client.plan && (
                      <span
                        className={`ms-2 text-xs ${active ? 'text-brand-abyss/80' : 'text-brand-mist'}`}
                      >
                        ({client.plan})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {selectedClient && (
          <>
            {/* Mode switcher: Manage vs read-only Client view */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('manage')}
                aria-pressed={activeTab === 'manage'}
                className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                  activeTab === 'manage'
                    ? 'bg-brand-cyan text-brand-abyss border-brand-cyan'
                    : 'bg-brand-navy/80 text-white border-brand-cyan/25 hover:border-brand-cyan/60'
                }`}
              >
                <SlidersHorizontal size={15} aria-hidden="true" />
                <span>{t('portal.admin.manageTab')}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('clientView')}
                aria-pressed={activeTab === 'clientView'}
                className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                  activeTab === 'clientView'
                    ? 'bg-brand-cyan text-brand-abyss border-brand-cyan'
                    : 'bg-brand-navy/80 text-white border-brand-cyan/25 hover:border-brand-cyan/60'
                }`}
              >
                <Eye size={15} aria-hidden="true" />
                <span>{t('portal.admin.clientViewTab')}</span>
              </button>
            </div>

            {detailLoading ? (
              <div className="space-y-4 animate-pulse">
                <div className="h-44 rounded-2xl bg-brand-navy/60" />
                <div className="h-44 rounded-2xl bg-brand-navy/60" />
              </div>
            ) : activeTab === 'clientView' ? (
              <AdminClientPreview
                client={selectedClient}
                items={items}
                links={links}
                commentsByItem={commentsByItem}
                websiteProgress={websiteProgress}
              />
            ) : (
              <div className="space-y-8">
                {/* Website Progress + Add Link + Add Item */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Website Stage Form */}
                  <form
                    onSubmit={(e) => void handleSaveWebsiteProgress(e)}
                    className="glass-card rounded-2xl border border-brand-cyan/20 p-6 space-y-4"
                  >
                    <h2 className="text-lg font-bold text-white">
                      {t('portal.admin.websiteProgress')}
                    </h2>

                    <div>
                      <label htmlFor="admin-web-stage" className="block text-xs font-medium text-brand-mist mb-1.5">
                        {t('portal.admin.stageLabel')}
                      </label>
                      <select
                        id="admin-web-stage"
                        value={webStage}
                        onChange={(e) => setWebStage(e.target.value as WebsiteStage)}
                        className="w-full min-h-[42px] rounded-xl bg-brand-abyss border border-brand-cyan/25 px-3 text-sm text-white focus:border-brand-cyan focus:outline-none"
                      >
                        {webStages.map((s) => (
                          <option key={s} value={s}>
                            {t(`portal.stages.${s}`)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="admin-web-note" className="block text-xs font-medium text-brand-mist mb-1.5">
                        {t('portal.admin.noteLabel')}
                      </label>
                      <textarea
                        id="admin-web-note"
                        value={webNote}
                        onChange={(e) => setWebNote(e.target.value)}
                        placeholder={t('portal.admin.notePlaceholder')}
                        className="w-full min-h-[76px] rounded-xl bg-brand-abyss border border-brand-cyan/25 px-3 py-2 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={savingWeb}
                      className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-brand-cyan hover:bg-[#6BE2FF] disabled:opacity-60 text-brand-abyss font-semibold text-sm transition-colors"
                    >
                      <Save size={15} aria-hidden="true" />
                      <span>
                        {savingWeb ? t('portal.admin.savingWeb') : t('portal.admin.saveWeb')}
                      </span>
                    </button>
                  </form>

                  {/* Add Shared Link Form */}
                  <form
                    onSubmit={(e) => void handleAddLink(e)}
                    className="glass-card rounded-2xl border border-brand-cyan/20 p-6 space-y-4"
                  >
                    <h2 className="text-lg font-bold text-white">
                      {t('portal.admin.addLinkTitle')}
                    </h2>

                    <div>
                      <label htmlFor="admin-link-label" className="block text-xs font-medium text-brand-mist mb-1.5">
                        {t('portal.admin.linkLabel')}
                      </label>
                      <input
                        id="admin-link-label"
                        type="text"
                        required
                        value={newLinkLabel}
                        onChange={(e) => setNewLinkLabel(e.target.value)}
                        placeholder={t('portal.admin.linkLabelPlaceholder')}
                        className="w-full min-h-[42px] rounded-xl bg-brand-abyss border border-brand-cyan/25 px-3 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="admin-link-url" className="block text-xs font-medium text-brand-mist mb-1.5">
                        {t('portal.admin.urlLabel')}
                      </label>
                      <input
                        id="admin-link-url"
                        type="url"
                        dir="ltr"
                        required
                        value={newLinkUrl}
                        onChange={(e) => setNewLinkUrl(e.target.value)}
                        placeholder="https://drive.google.com/..."
                        className="w-full min-h-[42px] rounded-xl bg-brand-abyss border border-brand-cyan/25 px-3 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="admin-link-month" className="block text-xs font-medium text-brand-mist mb-1.5">
                        {t('portal.admin.monthLabel')}
                      </label>
                      <input
                        id="admin-link-month"
                        type="date"
                        value={newLinkMonth}
                        onChange={(e) => setNewLinkMonth(e.target.value)}
                        className="w-full min-h-[42px] rounded-xl bg-brand-abyss border border-brand-cyan/25 px-3 text-sm text-white focus:border-brand-cyan focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={addingLink}
                      className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-brand-cyan hover:bg-[#6BE2FF] disabled:opacity-60 text-brand-abyss font-semibold text-sm transition-colors"
                    >
                      <Plus size={15} aria-hidden="true" />
                      <span>
                        {addingLink ? t('portal.admin.addingLink') : t('portal.admin.addLinkBtn')}
                      </span>
                    </button>
                  </form>
                </div>

                {/* Add Item Form */}
                <form
                  onSubmit={(e) => void handleAddItem(e)}
                  className="glass-card rounded-2xl border border-brand-cyan/20 p-6 space-y-4"
                >
                  <h2 className="text-lg font-bold text-white">
                    {t('portal.admin.addItemTitle', {
                      name: selectedClient.full_name || t('portal.admin.clientFallback'),
                    })}
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="admin-item-kind" className="block text-xs font-medium text-brand-mist mb-1.5">
                        {t('portal.admin.kindLabel')}
                      </label>
                      <select
                        id="admin-item-kind"
                        value={newItemKind}
                        onChange={(e) => setNewItemKind(e.target.value as ItemKind)}
                        className="w-full min-h-[42px] rounded-xl bg-brand-abyss border border-brand-cyan/25 px-3 text-sm text-white focus:border-brand-cyan focus:outline-none"
                      >
                        {itemKinds.map((k) => (
                          <option key={k} value={k}>
                            {t(`portal.kinds.${k}`)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="admin-item-title" className="block text-xs font-medium text-brand-mist mb-1.5">
                        {t('portal.admin.titleLabel')}
                      </label>
                      <input
                        id="admin-item-title"
                        type="text"
                        required
                        value={newItemTitle}
                        onChange={(e) => setNewItemTitle(e.target.value)}
                        placeholder={t('portal.admin.titlePlaceholder')}
                        className="w-full min-h-[42px] rounded-xl bg-brand-abyss border border-brand-cyan/25 px-3 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="admin-item-month" className="block text-xs font-medium text-brand-mist mb-1.5">
                        {t('portal.admin.monthLabel')}
                      </label>
                      <input
                        id="admin-item-month"
                        type="date"
                        value={newItemMonth}
                        onChange={(e) => setNewItemMonth(e.target.value)}
                        className="w-full min-h-[42px] rounded-xl bg-brand-abyss border border-brand-cyan/25 px-3 text-sm text-white focus:border-brand-cyan focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="admin-item-scheduled" className="block text-xs font-medium text-brand-mist mb-1.5">
                        {t('portal.admin.scheduledForLabel')}
                      </label>
                      <input
                        id="admin-item-scheduled"
                        type="date"
                        value={newItemScheduledFor}
                        onChange={(e) => setNewItemScheduledFor(e.target.value)}
                        className="w-full min-h-[42px] rounded-xl bg-brand-abyss border border-brand-cyan/25 px-3 text-sm text-white focus:border-brand-cyan focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="admin-item-status" className="block text-xs font-medium text-brand-mist mb-1.5">
                        {t('portal.admin.statusLabel')}
                      </label>
                      <select
                        id="admin-item-status"
                        value={newItemStatus}
                        onChange={(e) => setNewItemStatus(e.target.value as ItemStatus)}
                        className="w-full min-h-[42px] rounded-xl bg-brand-abyss border border-brand-cyan/25 px-3 text-sm text-white focus:border-brand-cyan focus:outline-none"
                      >
                        {itemStatuses.map((s) => (
                          <option key={s} value={s}>
                            {t(`portal.statuses.${s}`)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2 lg:col-span-3">
                      <label htmlFor="admin-item-preview" className="block text-xs font-medium text-brand-mist mb-1.5">
                        {t('portal.admin.previewUrlLabel')}
                      </label>
                      <input
                        id="admin-item-preview"
                        type="url"
                        dir="ltr"
                        value={newItemPreviewUrl}
                        onChange={(e) => setNewItemPreviewUrl(e.target.value)}
                        placeholder="https://drive.google.com/..."
                        className="w-full min-h-[42px] rounded-xl bg-brand-abyss border border-brand-cyan/25 px-3 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={addingItem}
                    className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-brand-cyan hover:bg-[#6BE2FF] disabled:opacity-60 text-brand-abyss font-semibold text-sm transition-colors"
                  >
                    <Plus size={15} aria-hidden="true" />
                    <span>
                      {addingItem ? t('portal.admin.addingItem') : t('portal.admin.addItemBtn')}
                    </span>
                  </button>
                </form>

                {/* Client Items & Comments */}
                <section aria-label={t('portal.admin.deliverablesHeading')} className="space-y-4">
                  <h2 className="text-xl font-bold text-white">
                    {t('portal.admin.deliverablesHeading')}
                  </h2>
                  {items.length === 0 ? (
                    <div className="glass-card rounded-2xl border border-brand-cyan/20 p-6 text-sm text-brand-mist">
                      {t('portal.admin.noItems')}
                    </div>
                  ) : (
                    items.map((item) => {
                      const safePreview = sanitizeHref(item.preview_url);
                      const thread = commentsByItem[item.id] ?? [];
                      const draftComment = commentDrafts[item.id] || '';
                      return (
                        <article
                          key={item.id}
                          className="glass-card rounded-2xl border border-brand-cyan/20 p-5 space-y-4"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2 text-xs text-brand-mist mb-1">
                                <span className="font-semibold text-brand-cyan">
                                  {t(`portal.kinds.${item.kind}`)}
                                </span>
                                {item.scheduled_for && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span>
                                      {t('portal.dashboard.scheduledDate', {
                                        date: item.scheduled_for,
                                      })}
                                    </span>
                                  </>
                                )}
                              </div>
                              <h3 className="text-base font-bold text-white break-words">
                                {item.title}
                              </h3>
                              {safePreview && (
                                <a
                                  href={safePreview}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-medium text-brand-cyan hover:underline mt-1"
                                >
                                  <span>{t('portal.admin.previewUrlLink')}</span>
                                  <ExternalLink size={12} className="rtl:-scale-x-100" aria-hidden="true" />
                                </a>
                              )}
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <label htmlFor={`status-${item.id}`} className="sr-only">
                                {t('portal.admin.statusForAria', { title: item.title })}
                              </label>
                              <select
                                id={`status-${item.id}`}
                                disabled={updatingStatusItemId === item.id}
                                value={item.status}
                                onChange={(e) =>
                                  void handleStatusChange(item.id, e.target.value as ItemStatus)
                                }
                                className="min-h-[40px] rounded-xl bg-brand-abyss border border-brand-cyan/30 px-3 text-xs font-semibold text-white focus:border-brand-cyan focus:outline-none"
                              >
                                {itemStatuses.map((s) => (
                                  <option key={s} value={s}>
                                    {t(`portal.statuses.${s}`)}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div className="pt-3 border-t border-brand-cyan/15 space-y-3">
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-cyan">
                              <MessageSquare size={13} aria-hidden="true" />
                              <span>
                                {t('portal.admin.commentsCount', { count: thread.length })}
                              </span>
                            </div>

                            {thread.length > 0 && (
                              <ul className="space-y-2 bg-brand-abyss/60 rounded-xl p-3 border border-brand-cyan/10">
                                {thread.map((c) => (
                                  <li key={c.id} className="text-xs sm:text-sm break-words">
                                    <span className="font-semibold text-white">
                                      {c.author_id === session?.user?.id
                                        ? t('portal.admin.youAdmin')
                                        : t('portal.admin.clientAuthor')}
                                      :{' '}
                                    </span>
                                    <span className="text-brand-mist">{c.body}</span>
                                  </li>
                                ))}
                              </ul>
                            )}

                            <form
                              onSubmit={(e) => void handlePostComment(e, item.id)}
                              className="flex flex-col sm:flex-row gap-2"
                            >
                              <input
                                type="text"
                                value={draftComment}
                                onChange={(e) =>
                                  setCommentDrafts((prev) => ({
                                    ...prev,
                                    [item.id]: e.target.value,
                                  }))
                                }
                                placeholder={t('portal.admin.commentPlaceholder')}
                                className="flex-1 min-w-0 min-h-[40px] rounded-xl bg-brand-abyss border border-brand-cyan/25 px-3 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan focus:outline-none"
                              />
                              <button
                                type="submit"
                                disabled={postingCommentItemId === item.id}
                                className="min-h-[40px] px-4 py-2 rounded-full bg-brand-cobalt hover:bg-brand-azure text-white text-xs font-semibold transition-colors shrink-0"
                              >
                                {postingCommentItemId === item.id
                                  ? t('portal.admin.postingComment')
                                  : t('portal.admin.postCommentBtn')}
                              </button>
                            </form>
                          </div>
                        </article>
                      );
                    })
                  )}
                </section>

                {/* Existing Links */}
                <section aria-label={t('portal.admin.sharedLinksHeading')} className="space-y-3">
                  <h2 className="text-xl font-bold text-white">
                    {t('portal.admin.sharedLinksHeading')}
                  </h2>
                  {links.length === 0 ? (
                    <div className="glass-card rounded-2xl border border-brand-cyan/20 p-6 text-sm text-brand-mist">
                      {t('portal.admin.noLinks')}
                    </div>
                  ) : (
                    <div className="glass-card rounded-2xl border border-brand-cyan/20 divide-y divide-brand-cyan/10 overflow-hidden">
                      {links.map((linkRow) => {
                        const safeUrl = sanitizeHref(linkRow.url);
                        return (
                          <div
                            key={linkRow.id}
                            className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-white break-words">
                                {linkRow.label}
                              </p>
                              {linkRow.month && (
                                <p className="text-xs text-brand-mist">
                                  {t('portal.admin.monthPrefix', { month: linkRow.month })}
                                </p>
                              )}
                            </div>
                            {safeUrl && (
                              <a
                                href={safeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-cyan hover:underline shrink-0"
                              >
                                <span>{t('portal.admin.openBtn')}</span>
                                <ExternalLink size={12} className="rtl:-scale-x-100" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              </div>
            )}
          </>
        )}
      </div>
    </PortalShell>
  );
};

export default PortalAdminPage;
