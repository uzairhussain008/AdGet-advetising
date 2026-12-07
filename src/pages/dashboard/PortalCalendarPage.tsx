import React, { useEffect, useMemo, useState } from 'react';
import PortalShell from '@/components/dashboard/PortalShell';
import {
  demoCalendarWeeks,
  demoPortalProfile,
  type CalendarItemStatus,
} from '@/data/demoPortal';
import { usePortalAuth } from '@/hooks/usePortalAuth';
import { useToast } from '@/hooks/use-toast';
import { supabase, type ItemStatus, type PortalItem } from '@/lib/supabase';

const demoStatusStyle: Record<CalendarItemStatus, string> = {
  planned: 'bg-brand-abyss text-brand-mist border-white/20',
  'in progress': 'bg-brand-cobalt/40 text-white border-brand-azure/50',
  'waiting for you': 'bg-brand-cyan/15 text-brand-cyan border-brand-cyan/50',
  approved: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40',
  published: 'bg-brand-navy text-white border-brand-cyan/30',
};

const liveStatusMeta: Record<ItemStatus, { label: string; style: string }> = {
  planned: {
    label: 'planned',
    style: 'bg-brand-abyss text-brand-mist border-white/20',
  },
  in_progress: {
    label: 'in progress',
    style: 'bg-brand-cobalt/40 text-white border-brand-azure/50',
  },
  awaiting_approval: {
    label: 'waiting for you',
    style: 'bg-brand-cyan/15 text-brand-cyan border-brand-cyan/50',
  },
  changes_requested: {
    label: 'changes requested',
    style: 'bg-amber-500/15 text-amber-200 border-amber-400/40',
  },
  approved: {
    label: 'approved',
    style: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40',
  },
  published: {
    label: 'published',
    style: 'bg-brand-navy text-white border-brand-cyan/30',
  },
};

const getWeekStartKey = (dateStr: string): { key: string; label: string } => {
  const date = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T12:00:00`);
  if (Number.isNaN(date.getTime())) {
    return { key: 'unscheduled', label: 'Unscheduled' };
  }
  const day = date.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(date);
  monday.setDate(date.getDate() + diffToMonday);
  const key = monday.toISOString().slice(0, 10);
  const formatted = monday.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return { key, label: `Week of ${formatted}` };
};

const formatDateShort = (dateStr: string | null): string => {
  if (!dateStr) return 'Date to be confirmed';
  const parsed = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

const PortalCalendarPage: React.FC = () => {
  const { isDemoMode, session } = usePortalAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<PortalItem[]>([]);

  useEffect(() => {
    if (isDemoMode || !supabase || !session) return;
    let active = true;

    const load = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('items')
          .select('id, client_id, kind, title, month, status, preview_url, scheduled_for')
          .order('scheduled_for', { ascending: true, nullsFirst: false });

        if (error) throw error;
        if (active) {
          setItems((data as PortalItem[] | null) ?? []);
        }
      } catch (err) {
        if (active) {
          toast({
            title: 'Could not load calendar',
            description: err instanceof Error ? err.message : 'Unable to fetch scheduled items.',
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

  const liveWeeks = useMemo(() => {
    const groups = new Map<string, { id: string; weekLabel: string; items: PortalItem[] }>();
    for (const item of items) {
      const { key, label } = item.scheduled_for
        ? getWeekStartKey(item.scheduled_for)
        : { key: 'unscheduled', label: 'Unscheduled' };
      const existing = groups.get(key);
      if (existing) {
        existing.items.push(item);
      } else {
        groups.set(key, { id: key, weekLabel: label, items: [item] });
      }
    }
    return Array.from(groups.values());
  }, [items]);

  if (isDemoMode) {
    return (
      <PortalShell>
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-brand-cyan/15">
            <div>
              <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1">
                Content schedule
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Calendar</h1>
              <p className="text-sm text-brand-mist mt-1">
                Sample week-by-week schedule of social media posts and reels.{' '}
                {demoPortalProfile.disclaimer}
              </p>
            </div>
          </div>

          <div className="space-y-8">
            {demoCalendarWeeks.map((week) => (
              <section
                key={week.id}
                aria-labelledby={`week-${week.id}`}
                className="glass-card rounded-2xl border border-brand-cyan/20 overflow-hidden"
              >
                <div className="px-6 py-4 bg-brand-navy/90 border-b border-brand-cyan/15">
                  <h2 id={`week-${week.id}`} className="text-lg font-bold text-white">
                    {week.weekLabel}
                  </h2>
                </div>

                <div className="divide-y divide-brand-cyan/10">
                  {week.items.map((item) => (
                    <div
                      key={item.id}
                      className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-semibold text-white">{item.title}</p>
                        <p className="text-xs text-brand-mist mt-1">{item.dateLabel}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border border-brand-cyan/25 bg-brand-abyss text-brand-cyan">
                          {item.type}
                        </span>
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${demoStatusStyle[item.status]}`}
                        >
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </PortalShell>
    );
  }

  return (
    <PortalShell>
      <div className="space-y-8">
        <div className="pb-6 border-b border-brand-cyan/15">
          <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1">
            Content schedule
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Calendar</h1>
          <p className="text-sm text-brand-mist mt-1">
            Upcoming and completed deliverables ordered by scheduled date.
          </p>
        </div>

        {loading ? (
          <div className="space-y-5 animate-pulse" aria-busy="true" aria-label="Loading calendar">
            <div className="h-44 rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
            <div className="h-44 rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
          </div>
        ) : liveWeeks.length === 0 ? (
          <div className="glass-card rounded-2xl border border-brand-cyan/20 p-8 text-center">
            <p className="text-base font-semibold text-white">No scheduled items yet.</p>
            <p className="text-sm text-brand-mist mt-1">
              As soon as your content calendar is populated, items will appear here week by week.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {liveWeeks.map((week) => (
              <section
                key={week.id}
                aria-labelledby={`week-${week.id}`}
                className="glass-card rounded-2xl border border-brand-cyan/20 overflow-hidden"
              >
                <div className="px-6 py-4 bg-brand-navy/90 border-b border-brand-cyan/15">
                  <h2 id={`week-${week.id}`} className="text-lg font-bold text-white">
                    {week.weekLabel}
                  </h2>
                </div>

                <div className="divide-y divide-brand-cyan/10">
                  {week.items.map((item) => {
                    const meta = liveStatusMeta[item.status] ?? {
                      label: item.status,
                      style: 'bg-brand-abyss text-brand-mist border-white/20',
                    };
                    return (
                      <div
                        key={item.id}
                        className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <p className="font-semibold text-white">{item.title}</p>
                          <p className="text-xs text-brand-mist mt-1">
                            {formatDateShort(item.scheduled_for)}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border border-brand-cyan/25 bg-brand-abyss text-brand-cyan">
                            {item.kind}
                          </span>
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${meta.style}`}
                          >
                            {meta.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </PortalShell>
  );
};

export default PortalCalendarPage;
