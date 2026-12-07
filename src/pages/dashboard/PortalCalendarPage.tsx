import React, { useEffect, useMemo, useState } from 'react';
import PortalShell from '@/components/dashboard/PortalShell';
import {
  PortalGhostSampleCard,
  PortalNeedHelpCard,
} from '@/components/dashboard/PortalNeedHelpCard';
import { demoCalendarWeeks, demoPortalProfile } from '@/data/demoPortal';
import { calendarSamples } from '@/data/portalSamples';
import { usePortalAuth } from '@/hooks/usePortalAuth';
import { useToast } from '@/hooks/use-toast';
import { portalStatusBadgeMeta } from '@/lib/portalHelp';
import { supabase, type PortalItem } from '@/lib/supabase';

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
  const { isDemoMode, session, profile } = usePortalAuth();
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
        <div className="space-y-6">
          <div className="rounded-2xl bg-brand-navy/85 border border-brand-cyan/20 px-5 py-4">
            <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1">
              Content schedule
            </p>
            <h1 className="text-2xl font-extrabold text-white">Calendar</h1>
            <p className="text-xs sm:text-sm text-brand-mist mt-1">
              Week-by-week schedule of social media posts and reels. {demoPortalProfile.disclaimer}
            </p>
          </div>

          <div className="space-y-5">
            {demoCalendarWeeks.map((week) => (
              <section
                key={week.id}
                aria-labelledby={`week-${week.id}`}
                className="glass-card rounded-2xl border border-brand-cyan/20 overflow-hidden"
              >
                <div className="px-5 py-3.5 bg-brand-navy/90 border-b border-brand-cyan/15">
                  <h2 id={`week-${week.id}`} className="text-base font-bold text-white">
                    {week.weekLabel}
                  </h2>
                </div>

                <div className="divide-y divide-brand-cyan/10">
                  {week.items.map((item) => {
                    const badge = portalStatusBadgeMeta[item.status];
                    return (
                      <div
                        key={item.id}
                        className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <div>
                          <p className="font-semibold text-sm text-white">{item.title}</p>
                          <p className="text-xs text-brand-mist mt-0.5">{item.dateLabel}</p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border border-brand-cyan/25 bg-brand-abyss text-brand-cyan">
                            {item.type}
                          </span>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badge.style}`}
                          >
                            {badge.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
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
            Content schedule
          </p>
          <h1 className="text-2xl font-extrabold text-white">Calendar</h1>
          <p className="text-xs sm:text-sm text-brand-mist mt-1">
            Upcoming and completed deliverables ordered by scheduled date.
          </p>
        </div>

        {loading ? (
          <div className="space-y-4 animate-pulse" aria-busy="true" aria-label="Loading calendar">
            <div className="h-40 rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
            <div className="h-40 rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
          </div>
        ) : liveWeeks.length === 0 ? (
          <div className="space-y-3">
            <div className="glass-card rounded-2xl border border-brand-cyan/20 p-6 text-center">
              <p className="text-base font-semibold text-white">No scheduled items yet.</p>
            </div>
            {calendarSamples.map((sample) => (
              <PortalGhostSampleCard key={sample.id} sample={sample} />
            ))}
          </div>
        ) : (
          <div className="space-y-5">
            {liveWeeks.map((week) => (
              <section
                key={week.id}
                aria-labelledby={`week-${week.id}`}
                className="glass-card rounded-2xl border border-brand-cyan/20 overflow-hidden"
              >
                <div className="px-5 py-3.5 bg-brand-navy/90 border-b border-brand-cyan/15">
                  <h2 id={`week-${week.id}`} className="text-base font-bold text-white">
                    {week.weekLabel}
                  </h2>
                </div>

                <div className="divide-y divide-brand-cyan/10">
                  {week.items.map((item) => {
                    const meta = portalStatusBadgeMeta[item.status] ?? {
                      label: item.status,
                      style: 'bg-slate-500/15 text-slate-300 border-slate-400/35',
                    };
                    return (
                      <div
                        key={item.id}
                        className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <div>
                          <p className="font-semibold text-sm text-white">{item.title}</p>
                          <p className="text-xs text-brand-mist mt-0.5">
                            {formatDateShort(item.scheduled_for)}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border border-brand-cyan/25 bg-brand-abyss text-brand-cyan">
                            {item.kind}
                          </span>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${meta.style}`}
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

        <PortalNeedHelpCard clientName={profile?.full_name} plan={profile?.plan} />
      </div>
    </PortalShell>
  );
};

export default PortalCalendarPage;
