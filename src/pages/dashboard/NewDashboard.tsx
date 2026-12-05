import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Calendar, ArrowRight, Clock, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import ModernSidebar from '@/components/dashboard/ModernSidebar';
import UploadedFilesCard from '@/components/dashboard/UploadedFilesCard';
import { useMarket } from '@/hooks/use-market';

const NewDashboard = () => {
  const navigate = useNavigate();
  const { marketPath } = useMarket();
  const [activeTab, setActiveTab] = useState('overview');

  // Neutral demo project items
  const projects = [
    {
      id: 1,
      name: 'Instagram Campaign (Sample)',
      status: 'In Progress',
      dueDate: 'Sample milestone: Week 2',
    },
    {
      id: 2,
      name: 'Facebook Ads Design (Sample)',
      status: 'Done',
      dueDate: 'Sample milestone: Week 1',
    },
    {
      id: 3,
      name: 'Website Redesign (Sample)',
      status: 'To Do',
      dueDate: 'Sample milestone: Week 4',
    },
    {
      id: 4,
      name: 'Logo Update (Sample)',
      status: 'In Progress',
      dueDate: 'Sample milestone: Week 3',
    },
  ];

  // Neutral demo calendar events
  const calendarEvents = [
    {
      id: 1,
      title: 'Instagram Story (Sample)',
      description: 'Product showcase',
      month: 'DAY',
      day: '01',
    },
    {
      id: 2,
      title: 'Facebook Post (Sample)',
      description: 'Seasonal promotion',
      month: 'DAY',
      day: '05',
    },
    {
      id: 3,
      title: 'Reel Cut (Sample)',
      description: 'Short-form edit',
      month: 'DAY',
      day: '10',
    },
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

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Done':
        return 'bg-green-500/20 text-green-300';
      case 'In Progress':
        return 'bg-yellow-500/20 text-yellow-300';
      case 'To Do':
        return 'bg-blue-500/20 text-blue-300';
      default:
        return 'bg-gray-500/20 text-gray-300';
    }
  };

  const tabs = [
    { id: 'overview', name: 'Overview' },
    { id: 'projects', name: 'Projects' },
    { id: 'feedback', name: 'Feedback' },
    { id: 'calendar', name: 'Calendar' },
    { id: 'settings', name: 'Settings' },
  ];

  return (
    <div className="flex h-screen bg-[#000000]">
      <ModernSidebar />

      <div className="flex-1 overflow-auto">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 bg-[#0a0a0a] border-b border-[#1a1a1a] p-4 flex items-center justify-between gap-4 pl-16 md:pl-6">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-white">Dashboard</h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-blue-500/20 border border-blue-400/40 text-blue-300 text-xs font-medium">
              Demo preview
            </span>
          </div>
          <Button variant="dark" className="flex items-center gap-2" onClick={() => navigate(marketPath)}>
            <ExternalLink size={16} />
            Back to Website
          </Button>
        </div>

        {/* Tab Navigation */}
        <div className="w-full overflow-x-auto sticky top-[57px] z-10 bg-[#0a0a0a] border-b border-[#1a1a1a]">
          <div className="flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`px-6 py-4 whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'text-white border-b-2 border-blue-600 font-medium'
                    : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Project Status Card */}
            <Card className="border-[#1a1a1a] bg-[#0f0f0f] shadow-lg overflow-hidden hover:border-blue-900/30">
              <CardHeader className="pb-3 border-b border-[#1a1a1a] flex flex-row items-center gap-3">
                <div className="p-2 bg-blue-600/10 rounded-md">
                  <FileText size={20} className="text-blue-500" />
                </div>
                <div>
                  <CardTitle className="text-lg font-medium text-white">Project Status</CardTitle>
                  <CardDescription className="text-gray-400">
                    Sample ongoing deliverables
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="p-0">
                <div className="divide-y divide-[#1a1a1a]">
                  {projects.map((project) => (
                    <div
                      key={project.id}
                      className="p-4 hover:bg-[#1a1a1a] transition-colors cursor-pointer group"
                      onClick={() => navigate(`/dashboard/projects/${project.id}`)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white group-hover:text-blue-400 transition-colors">
                            {project.name}
                          </p>
                          <p className="text-sm text-gray-400">{project.dueDate}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(project.status)}
                          <span className={`text-xs px-2.5 py-1 rounded ${getStatusBadgeClass(project.status)}`}>
                            {project.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t border-[#1a1a1a]">
                  <Button
                    variant="blue-outline"
                    className="w-full flex items-center justify-center gap-1"
                    onClick={() => navigate('/dashboard/projects')}
                  >
                    View All Projects <ArrowRight size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Uploaded Files Card */}
            <UploadedFilesCard />

            {/* Content Calendar Card */}
            <Card className="border-[#1a1a1a] bg-[#0f0f0f] shadow-lg overflow-hidden hover:border-blue-900/30">
              <CardHeader className="pb-3 border-b border-[#1a1a1a] flex flex-row items-center gap-3">
                <div className="p-2 bg-blue-600/10 rounded-md">
                  <Calendar size={20} className="text-blue-500" />
                </div>
                <div>
                  <CardTitle className="text-lg font-medium text-white">Content Calendar</CardTitle>
                  <CardDescription className="text-gray-400">
                    Sample content schedule
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="p-4">
                <div className="space-y-4">
                  {calendarEvents.map((event) => (
                    <div
                      key={event.id}
                      className="flex items-center gap-4 hover:bg-[#1a1a1a] p-3 rounded-md cursor-pointer transition-all group"
                      onClick={() => navigate(`/dashboard/calendar/${event.id}`)}
                    >
                      <div className="min-w-16 h-16 rounded-md bg-blue-600/20 flex flex-col items-center justify-center group-hover:bg-blue-600/30 transition-colors">
                        <span className="text-xs text-blue-400 font-bold">{event.month}</span>
                        <span className="text-xl text-white font-bold">{event.day}</span>
                      </div>
                      <div>
                        <p className="text-base text-white font-medium group-hover:text-blue-400 transition-colors">
                          {event.title}
                        </p>
                        <p className="text-sm text-gray-400">{event.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <Button
                    variant="blue-outline"
                    className="w-full flex items-center justify-center gap-1"
                    onClick={() => navigate('/dashboard/calendar')}
                  >
                    View Full Calendar <ArrowRight size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Portal Overview Section (no invented Starter/Pro tiers) */}
          <div className="mt-10">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              Client Portal Overview
              <span className="text-xs text-blue-300 bg-blue-500/15 border border-blue-400/30 px-2.5 py-1 rounded">
                Demo preview
              </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="border-[#1a1a1a] bg-[#0f0f0f] shadow-lg overflow-hidden">
                <CardHeader className="border-b border-[#1a1a1a]">
                  <CardTitle className="text-xl text-white">Portal Capabilities</CardTitle>
                  <CardDescription>Included for active project clients</CardDescription>
                </CardHeader>
                <CardContent className="pt-5">
                  <ul className="space-y-3">
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle size={16} className="text-green-500 mr-3 flex-shrink-0" />
                      Track project milestones and draft approvals
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle size={16} className="text-green-500 mr-3 flex-shrink-0" />
                      Upload brand guidelines and campaign briefs
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle size={16} className="text-green-500 mr-3 flex-shrink-0" />
                      Review design concepts and submit feedback
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle size={16} className="text-green-500 mr-3 flex-shrink-0" />
                      View scheduled content calendar items
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-blue-900/30 bg-[#0f0f0f] shadow-lg overflow-hidden">
                <CardHeader className="border-b border-[#1a1a1a]">
                  <CardTitle className="text-xl text-white">Customize Your Service Scope</CardTitle>
                  <CardDescription>
                    Explore monthly plans and one-time projects on the main site
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-5 flex flex-col justify-between gap-4">
                  <p className="text-sm text-gray-300 leading-relaxed">
                    This workspace is a non-live demo preview showing how AdGet Advertising organizes client deliverables, asset uploads, and approvals.
                  </p>
                  <Button
                    variant="blue"
                    size="lg"
                    className="w-full font-medium"
                    onClick={() => navigate(`${marketPath}#packages`)}
                  >
                    View Service Packages
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewDashboard;