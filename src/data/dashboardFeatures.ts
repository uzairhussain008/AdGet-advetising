
import { 
  MessageSquare, 
  Calendar, 
  BarChart, 
  Users, 
  LayoutDashboard, 
  TrendingUp 
} from 'lucide-react';

export interface Feature {
  title: string;
  description?: string;
  icon: React.ElementType;
}

export const dashboardFeatures: Feature[] = [{
  title: "Real-time Feedback",
  description: "Comment directly on designs and get immediate responses from our team.",
  icon: MessageSquare
}, {
  title: "Smart Scheduling",
  description: "Plan your content calendar with drag-and-drop simplicity and automation.",
  icon: Calendar
}, {
  title: "Visual Campaign Tracker",
  description: "Monitor performance and project progress with intuitive visual analytics.",
  icon: BarChart
}, {
  title: "Real-time collaboration",
  icon: Users
}, {
  title: "Live dashboard",
  icon: LayoutDashboard
}, {
  title: "Efficiency, transparency, and collaboration",
  icon: TrendingUp
}];
