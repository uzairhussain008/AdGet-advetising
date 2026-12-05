import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  MessageSquare,
  FileText,
  Calendar,
  ArrowRight,
  CheckCircle,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { useMarket } from '@/hooks/use-market';

const Dashboard = () => {
  const navigate = useNavigate();
  const { marketPath } = useMarket();

  // Neutral demo project status data
  const projects = [
    { id: 1, name: 'Instagram Campaign (Sample)', status: 'In Progress', deadline: 'Sample milestone: Week 2' },
    { id: 2, name: 'Facebook Ads Design (Sample)', status: 'Done', deadline: 'Sample milestone: Week 1' },
    { id: 3, name: 'Website Redesign (Sample)', status: 'To Do', deadline: 'Sample milestone: Week 4' },
    { id: 4, name: 'Logo Update (Sample)', status: 'In Progress', deadline: 'Sample milestone: Week 3' },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Done':
        return <CheckCircle size={18} className="text-green-500" />;
      case 'In Progress':
        return <Clock size={18} className="text-yellow-500" />;
      case 'To Do':
        return <AlertCircle size={18} className="text-blue-500" />;
      default:
        return null;
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6 flex items-center gap-3">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-blue-500/20 border border-blue-400/40 text-blue-300 text-xs font-medium">
          Demo preview
        </span>
        <span className="text-sm text-gray-300">Sample portal layout with placeholder items</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {/* Project Status Card */}
        <Card className="dashboard-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-white flex items-center gap-2">
              <FileText size={18} className="text-electric" />
              Project Status
            </CardTitle>
            <CardDescription>Sample ongoing projects</CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <ul className="space-y-2">
              {projects.map((project) => (
                <li
                  key={project.id}
                  className="p-2 rounded bg-dark hover:bg-dark-lighter transition-colors flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm text-white">{project.name}</p>
                    <p className="text-xs text-gray-400">{project.deadline}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(project.status)}
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${
                        project.status === 'Done'
                          ? 'bg-green-500/20 text-green-300'
                          : project.status === 'In Progress'
                          ? 'bg-yellow-500/20 text-yellow-300'
                          : 'bg-blue-500/20 text-blue-300'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <Button
              variant="ghost"
              className="w-full mt-4 text-electric hover:bg-dark-lighter"
              onClick={() => navigate('/dashboard/projects/1')}
            >
              View Sample Project <ArrowRight size={16} className="ml-2" />
            </Button>
          </CardContent>
        </Card>

        {/* Recent Messages Card */}
        <Card className="dashboard-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-white flex items-center gap-2">
              <MessageSquare size={18} className="text-electric" />
              Recent Feedback
            </CardTitle>
            <CardDescription>Sample team comments</CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="space-y-3">
              <div className="p-3 rounded bg-dark">
                <p className="text-xs text-gray-400">Sample note 1</p>
                <p className="text-sm text-white">
                  Sample post draft uploaded for review.
                </p>
              </div>
              <div className="p-3 rounded bg-dark">
                <p className="text-xs text-gray-400">Sample note 2</p>
                <p className="text-sm text-white">
                  Please review the updated banner layout options.
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              className="w-full mt-4 text-electric hover:bg-dark-lighter"
              onClick={() => navigate('/dashboard/feedback/1')}
            >
              View Sample Feedback <ArrowRight size={16} className="ml-2" />
            </Button>
          </CardContent>
        </Card>

        {/* Upcoming Calendar Card */}
        <Card className="dashboard-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-white flex items-center gap-2">
              <Calendar size={18} className="text-electric" />
              Content Calendar
            </CardTitle>
            <CardDescription>Sample content schedule</CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="space-y-3">
              <div className="p-2 rounded bg-dark flex items-center gap-3">
                <div className="min-w-10 h-10 rounded bg-electric/20 flex flex-col items-center justify-center">
                  <span className="text-[10px] text-electric font-bold">DAY</span>
                  <span className="text-sm text-white font-bold">01</span>
                </div>
                <div>
                  <p className="text-sm text-white">Instagram Story (Sample)</p>
                  <p className="text-xs text-gray-400">Product showcase</p>
                </div>
              </div>
              <div className="p-2 rounded bg-dark flex items-center gap-3">
                <div className="min-w-10 h-10 rounded bg-electric/20 flex flex-col items-center justify-center">
                  <span className="text-[10px] text-electric font-bold">DAY</span>
                  <span className="text-sm text-white font-bold">05</span>
                </div>
                <div>
                  <p className="text-sm text-white">Facebook Post (Sample)</p>
                  <p className="text-xs text-gray-400">Seasonal promotion</p>
                </div>
              </div>
              <div className="p-2 rounded bg-dark flex items-center gap-3">
                <div className="min-w-10 h-10 rounded bg-electric/20 flex flex-col items-center justify-center">
                  <span className="text-[10px] text-electric font-bold">DAY</span>
                  <span className="text-sm text-white font-bold">10</span>
                </div>
                <div>
                  <p className="text-sm text-white">Reel Cut (Sample)</p>
                  <p className="text-xs text-gray-400">Short-form edit</p>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              className="w-full mt-4 text-electric hover:bg-dark-lighter"
              onClick={() => navigate('/dashboard/calendar/1')}
            >
              View Sample Calendar <ArrowRight size={16} className="ml-2" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Portal Features Overview */}
      <h2 className="text-xl font-bold text-white mb-4">Portal Features (Demo Preview)</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle className="text-white">Included Portal Access</CardTitle>
            <CardDescription>Provided for active client projects</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li className="feature-item">
                <CheckCircle size={16} className="text-green-500 min-w-4" /> View project status
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-green-500 min-w-4" /> Upload project brief files
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-green-500 min-w-4" /> Leave design feedback
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-green-500 min-w-4" /> Review content calendar schedule
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle className="text-white">Service Packages</CardTitle>
            <CardDescription>Explore monthly plans and one-time projects</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-300">
              Compare AdGet Advertising&apos;s monthly plans and one-time deliverables directly on the main packages page.
            </p>
            <Button
              className="w-full bg-electric hover:bg-electric-dark"
              onClick={() => navigate(`${marketPath}#packages`)}
            >
              View Packages
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
