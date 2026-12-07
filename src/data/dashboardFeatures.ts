import type React from 'react';
import { Calendar, CheckCircle2, FolderOpen } from 'lucide-react';

export interface Feature {
  title: string;
  description?: string;
  icon: React.ElementType;
}

export const dashboardFeatures: Feature[] = [
  {
    title: 'Share files',
    description: 'Access organized Google Drive folders for monthly deliverables and brand assets.',
    icon: FolderOpen,
  },
  {
    title: 'Review designs',
    description: 'Check drafts waiting for your approval and submit clear revision notes.',
    icon: CheckCircle2,
  },
  {
    title: 'See the content calendar',
    description: 'View upcoming scheduled social media posts and reels week by week.',
    icon: Calendar,
  },
];
