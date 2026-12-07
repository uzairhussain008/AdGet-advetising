import React from 'react';
import PortalShell from '@/components/dashboard/PortalShell';
import {
  demoCalendarWeeks,
  demoPortalProfile,
  type CalendarItemStatus,
} from '@/data/demoPortal';

const statusBadgeStyle: Record<CalendarItemStatus, string> = {
  planned: 'bg-brand-abyss text-brand-mist border-white/20',
  'in progress': 'bg-brand-cobalt/40 text-white border-brand-azure/50',
  'waiting for you': 'bg-brand-cyan/15 text-brand-cyan border-brand-cyan/50',
  approved: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40',
  published: 'bg-brand-navy text-white border-brand-cyan/30',
};

const PortalCalendarPage: React.FC = () => {
  return (
    <PortalShell>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-brand-cyan/15">
          <div>
            <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1">
              Content schedule
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Calendar
            </h1>
            <p className="text-sm text-brand-mist mt-1">
              Sample week-by-week schedule of social media posts and reels. {demoPortalProfile.disclaimer}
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
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${statusBadgeStyle[item.status]}`}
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
};

export default PortalCalendarPage;
