export interface PortalGhostSample {
  id: string;
  title: string;
  explanation: string;
  meta?: string;
}

export const thisMonthSamples: PortalGhostSample[] = [
  {
    id: 'sample-this-month-progress',
    title: 'Monthly deliverables overview',
    meta: 'Posts · Reels · Website milestone',
    explanation: 'Your monthly post counts, reel progress, and website milestone stages will appear here once deliverables are scheduled.',
  },
];

export const needsOkSamples: PortalGhostSample[] = [
  {
    id: 'sample-needs-ok-item',
    title: 'Draft deliverable awaiting sign-off',
    meta: 'Preview link · Approve or request changes',
    explanation: 'New post designs, reel cuts, and pages ready for your review and feedback comments will appear here.',
  },
];

export const calendarSamples: PortalGhostSample[] = [
  {
    id: 'sample-calendar-week',
    title: 'Scheduled post or reel',
    meta: 'Grouped by week · Status chip',
    explanation: 'Your upcoming and completed social posts and reels will appear here ordered week by week.',
  },
];

export const filesSamples: PortalGhostSample[] = [
  {
    id: 'sample-files-link',
    title: 'Monthly folder & report link',
    meta: 'Grouped by month',
    explanation: 'Your shared Google Drive folders, exports, and monthly performance report links will appear here.',
  },
];
