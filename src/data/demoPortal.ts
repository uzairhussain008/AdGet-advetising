export type CalendarItemType = 'post' | 'reel';
export type CalendarItemStatus =
  | 'planned'
  | 'in progress'
  | 'waiting for you'
  | 'approved'
  | 'published';

export type WebsiteStage = 'Brief' | 'Design' | 'Build' | 'Review' | 'Live';

export interface ApprovalItem {
  id: string;
  title: string;
  category: 'Post' | 'Reel';
  dueDateLabel: string;
  summary: string;
  previewUrl: string;
  previewLabel: string;
}

export interface CalendarWeekItem {
  id: string;
  title: string;
  dateLabel: string;
  type: CalendarItemType;
  status: CalendarItemStatus;
}

export interface CalendarWeekGroup {
  id: string;
  weekLabel: string;
  items: CalendarWeekItem[];
}

export interface DemoDriveFile {
  id: string;
  title: string;
  kind: string;
  updatedLabel: string;
  url: string;
}

export interface DemoFileMonthGroup {
  id: string;
  monthLabel: string;
  files: DemoDriveFile[];
}

const getRelativeDate = (offsetDays: number): Date => {
  const base = new Date();
  base.setHours(12, 0, 0, 0);
  base.setDate(base.getDate() + offsetDays);
  return base;
};

const formatShortDate = (offsetDays: number): string => {
  const date = getRelativeDate(offsetDays);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

const formatMonthLabel = (offsetMonths: number): string => {
  const date = new Date();
  date.setDate(1);
  date.setMonth(date.getMonth() + offsetMonths);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
};

export const demoPortalProfile = {
  greetingName: 'Samira',
  planLabel: 'Standard plan, month 3',
  disclaimer: 'Demo only: nothing is saved.',
};

export const demoMonthlyProgress = {
  posts: {
    title: 'Posts',
    completed: 9,
    total: 15,
    caption: '9 of 15',
    percentage: Math.round((9 / 15) * 100),
  },
  reels: {
    title: 'Reels',
    completed: 5,
    total: 8,
    caption: '5 of 8',
    percentage: Math.round((5 / 8) * 100),
  },
  website: {
    title: 'Website',
    stages: ['Brief', 'Design', 'Build', 'Review', 'Live'] as readonly WebsiteStage[],
    currentStage: 'Build' as WebsiteStage,
  },
};

export const demoApprovalItems: ApprovalItem[] = [
  {
    id: 'ok-carousel-1',
    title: 'Instagram carousel: Service spotlight (5 slides)',
    category: 'Post',
    dueDateLabel: `Target date: ${formatShortDate(2)}`,
    summary: 'Draft visual frames and caption copy ready for your sign-off before scheduling.',
    previewUrl: '/images/portfolio/adget-rebrand-stand-out.webp',
    previewLabel: 'Open sample visual preview',
  },
  {
    id: 'ok-reel-2',
    title: 'Short-form reel cut: Product walkthrough (24s)',
    category: 'Reel',
    dueDateLabel: `Target date: ${formatShortDate(4)}`,
    summary: 'Edited vertical cut from your supplied clips with on-screen titles and captions.',
    previewUrl: '/images/portfolio/adget-rebrand-getting-noticed.webp',
    previewLabel: 'Open sample frame preview',
  },
];

export const demoCalendarWeeks: CalendarWeekGroup[] = [
  {
    id: 'week-1',
    weekLabel: 'This week',
    items: [
      {
        id: 'cal-1',
        title: 'Brand introduction carousel',
        dateLabel: formatShortDate(-2),
        type: 'post',
        status: 'published',
      },
      {
        id: 'cal-2',
        title: 'Behind-the-scenes studio reel',
        dateLabel: formatShortDate(-1),
        type: 'reel',
        status: 'approved',
      },
      {
        id: 'cal-3',
        title: 'Service spotlight (5 slides)',
        dateLabel: formatShortDate(2),
        type: 'post',
        status: 'waiting for you',
      },
    ],
  },
  {
    id: 'week-2',
    weekLabel: 'Next week',
    items: [
      {
        id: 'cal-4',
        title: 'Product walkthrough (24s)',
        dateLabel: formatShortDate(4),
        type: 'reel',
        status: 'waiting for you',
      },
      {
        id: 'cal-5',
        title: 'Customer FAQ graphic card',
        dateLabel: formatShortDate(7),
        type: 'post',
        status: 'in progress',
      },
      {
        id: 'cal-6',
        title: 'Offer highlight reel edit',
        dateLabel: formatShortDate(9),
        type: 'reel',
        status: 'planned',
      },
    ],
  },
  {
    id: 'week-3',
    weekLabel: 'Later this month',
    items: [
      {
        id: 'cal-7',
        title: 'Monthly tips single-frame post',
        dateLabel: formatShortDate(13),
        type: 'post',
        status: 'planned',
      },
      {
        id: 'cal-8',
        title: 'Quick feature recap reel',
        dateLabel: formatShortDate(16),
        type: 'reel',
        status: 'in progress',
      },
    ],
  },
];

export const demoMonthlyReportRow = {
  title: 'Monthly report',
  subtitle: `${formatMonthLabel(0)} summary & deliverable overview (demo Google Drive link)`,
  url: 'https://drive.google.com/',
};

export const demoFileMonths: DemoFileMonthGroup[] = [
  {
    id: 'month-current',
    monthLabel: formatMonthLabel(0),
    files: [
      {
        id: 'file-1',
        title: 'Scheduled social posts — final exports',
        kind: 'Google Drive folder',
        updatedLabel: `Updated ${formatShortDate(-1)}`,
        url: 'https://drive.google.com/',
      },
      {
        id: 'file-2',
        title: 'Reels & vertical video edits (MP4)',
        kind: 'Google Drive folder',
        updatedLabel: `Updated ${formatShortDate(-3)}`,
        url: 'https://drive.google.com/',
      },
    ],
  },
  {
    id: 'month-prev-1',
    monthLabel: formatMonthLabel(-1),
    files: [
      {
        id: 'file-3',
        title: 'Approved caption sheet & hashtag notes',
        kind: 'Google Drive document',
        updatedLabel: `Archived ${formatMonthLabel(-1)}`,
        url: 'https://drive.google.com/',
      },
      {
        id: 'file-4',
        title: 'Campaign creative graphics pack',
        kind: 'Google Drive folder',
        updatedLabel: `Archived ${formatMonthLabel(-1)}`,
        url: 'https://drive.google.com/',
      },
    ],
  },
  {
    id: 'month-prev-2',
    monthLabel: formatMonthLabel(-2),
    files: [
      {
        id: 'file-5',
        title: 'Onboarding brand kit & visual references',
        kind: 'Google Drive folder',
        updatedLabel: `Archived ${formatMonthLabel(-2)}`,
        url: 'https://drive.google.com/',
      },
    ],
  },
];
