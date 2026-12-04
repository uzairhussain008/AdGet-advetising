import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, MessageSquare, Calendar, ArrowRight, Clock, CheckCircle, AlertCircle, Settings, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tooltip } from '@/components/ui/tooltip';
import { useToast } from '@/hooks/use-toast';
import ModernSidebar from '@/components/dashboard/ModernSidebar';
import UploadedFilesCard from '@/components/dashboard/UploadedFilesCard';
const NewDashboard = () => {
  const navigate = useNavigate();
  const {
    toast
  } = useToast();
  const [notifications, setNotifications] = useState(2);
  const [activeTab, setActiveTab] = useState('overview');

  // Mock projects data
  const projects = [{
    id: 1,
    name: "Instagram Campaign",
    status: "In Progress",
    dueDate: "May 10, 2025"
  }, {
    id: 2,
    name: "Facebook Ads Design",
    status: "Done",
    dueDate: "May 1, 2025"
  }, {
    id: 3,
    name: "Website Redesign",
    status: "To Do",
    dueDate: "May 20, 2025"
  }, {
    id: 4,
    name: "Logo Update",
    status: "In Progress",
    dueDate: "May 15, 2025"
  }];

  // Mock recent feedback
  const feedbacks = [{
    id: 1,
    text: "The new Instagram post design looks great! Ready for posting.",
    daysAgo: 2
  }, {
    id: 2,
    text: "Please provide feedback on the Facebook cover image options.",
    daysAgo: 5
  }];

  // Mock calendar events
  const calendarEvents = [{
    id: 1,
    title: "Instagram Story",
    description: "Product showcase",
    month: "MAY",
    day: 5
  }, {
    id: 2,
    title: "Facebook Post",
    description: "Special promotion",
    month: "MAY",
    day: 8
  }, {
    id: 3,
    title: "Blog Post",
    description: "Industry insights",
    month: "MAY",
    day: 12
  }];
  const getStatusIcon = status => {
    switch (status) {
      case "Done":
        return <CheckCircle size={18} className="text-green-500" />;
      case "In Progress":
        return <Clock size={18} className="text-yellow-500" />;
      case "To Do":
        return <AlertCircle size={18} className="text-blue-500" />;
      default:
        return null;
    }
  };
  const getStatusColor = status => {
    switch (status) {
      case "Done":
        return "green";
      case "In Progress":
        return "yellow";
      case "To Do":
        return "blue";
      default:
        return "gray";
    }
  };
  const tabs = [{
    id: 'overview',
    name: 'Overview'
  }, {
    id: 'projects',
    name: 'Projects'
  }, {
    id: 'feedback',
    name: 'Feedback'
  }, {
    id: 'calendar',
    name: 'Calendar'
  }, {
    id: 'settings',
    name: 'Settings'
  }];

  // Handle navigation to upgrade page
  const handleUpgradeClick = () => {
    navigate('/dashboard/upgrade');
    toast({
      title: "Subscription",
      description: "Redirecting to upgrade page."
    });
  };
  return <div className="flex h-screen bg-[#000000]">
      {/* Sidebar */}
      <ModernSidebar />
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 bg-[#0a0a0a] border-b border-[#1a1a1a] p-4 flex items-center justify-between pl-16 md:pl-6">
          <h1 className="text-xl font-bold text-white">
            
            Dashboard
          </h1>
          <Button variant="dark" className="flex items-center gap-2" onClick={() => navigate('/')}>
            <ExternalLink size={16} />
            Back to Website
          </Button>
        </div>
        
        {/* Tab Navigation */}
        <div className="w-full overflow-x-auto sticky top-[57px] z-10 bg-[#0a0a0a] border-b border-[#1a1a1a]">
          <div className="flex">
            {tabs.map(tab => <button key={tab.id} className={`px-6 py-4 whitespace-nowrap transition-all ${activeTab === tab.id ? 'text-white border-b-2 border-blue-600 font-medium' : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'}`} onClick={() => setActiveTab(tab.id)}>
                {tab.name}
              </button>)}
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
                  <CardDescription className="text-gray-400">Track your ongoing projects</CardDescription>
                </div>
              </CardHeader>
              
              <CardContent className="p-0">
                <div className="divide-y divide-[#1a1a1a]">
                  {projects.map(project => <div key={project.id} className="p-4 hover:bg-[#1a1a1a] transition-colors cursor-pointer group" onClick={() => navigate(`/dashboard/projects/${project.id}`)}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white group-hover:text-blue-400 transition-colors">{project.name}</p>
                          <p className="text-sm text-gray-400">Due: {project.dueDate}</p>
                        </div>
                        <div className={`flex items-center gap-2`}>
                          {getStatusIcon(project.status)}
                          <span className={`text-xs px-2.5 py-1 rounded-full bg-${getStatusColor(project.status)}-500/20 text-${getStatusColor(project.status)}-300`}>
                            {project.status}
                          </span>
                        </div>
                      </div>
                    </div>)}
                </div>
                <div className="p-4 border-t border-[#1a1a1a]">
                  <Button variant="blue-outline" className="w-full flex items-center justify-center gap-1" onClick={() => navigate('/dashboard/projects')}>
                    View All Projects <ArrowRight size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            {/* Add Uploaded Files Card */}
            <UploadedFilesCard />
            
            {/* Content Calendar Card */}
            <Card className="border-[#1a1a1a] bg-[#0f0f0f] shadow-lg overflow-hidden hover:border-blue-900/30">
              <CardHeader className="pb-3 border-b border-[#1a1a1a] flex flex-row items-center gap-3">
                <div className="p-2 bg-blue-600/10 rounded-md">
                  <Calendar size={20} className="text-blue-500" />
                </div>
                <div>
                  <CardTitle className="text-lg font-medium text-white">Content Calendar</CardTitle>
                  <CardDescription className="text-gray-400">Upcoming content schedule</CardDescription>
                </div>
              </CardHeader>
              
              <CardContent className="p-4">
                <div className="space-y-4">
                  {calendarEvents.map(event => <div key={event.id} className="flex items-center gap-4 hover:bg-[#1a1a1a] p-3 rounded-md cursor-pointer transition-all group" onClick={() => navigate(`/dashboard/calendar/${event.id}`)}>
                      <div className="min-w-16 h-16 rounded-md bg-blue-600/20 flex flex-col items-center justify-center group-hover:bg-blue-600/30 transition-colors">
                        <span className="text-sm text-blue-500 font-bold">{event.month}</span>
                        <span className="text-xl text-white font-bold">{event.day}</span>
                      </div>
                      <div>
                        <p className="text-base text-white font-medium group-hover:text-blue-400 transition-colors">{event.title}</p>
                        <p className="text-sm text-gray-400">{event.description}</p>
                      </div>
                    </div>)}
                </div>
                <div className="mt-4">
                  <Button variant="blue-outline" className="w-full flex items-center justify-center gap-1" onClick={() => navigate('/dashboard/calendar')}>
                    View Full Calendar <ArrowRight size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Premium Features Section */}
          <div className="mt-10">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              Premium Features
              <span className="text-sm text-blue-400 bg-blue-400/10 px-2 py-1 rounded-full">Upgrade to Access</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Starter Plan */}
              <Card className="border-blue-900/30 bg-gradient-to-b from-[#0f0f0f] to-[#080808] shadow-lg overflow-hidden hover:shadow-blue-900/10 transition-all">
                <CardHeader className="border-b border-[#1a1a1a]">
                  <div className="flex justify-between items-center mb-2">
                    <CardTitle className="text-xl text-white">Starter Plan</CardTitle>
                    <span className="px-2 py-0.5 bg-blue-600/20 text-blue-400 rounded-full text-xs">Popular</span>
                  </div>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-white">AED 149</span>
                    <span className="text-gray-400 text-sm">/month</span>
                  </div>
                </CardHeader>
                <CardContent className="pt-5">
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle size={16} className="text-blue-500 mr-3 flex-shrink-0" />
                      Real-time collaboration
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle size={16} className="text-blue-500 mr-3 flex-shrink-0" />
                      Unlimited social media previews
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle size={16} className="text-blue-500 mr-3 flex-shrink-0" />
                      Editable content calendar
                    </li>
                  </ul>
                  <Button variant="blue" size="lg" className="w-full font-medium" onClick={handleUpgradeClick}>
                    Upgrade Now
                  </Button>
                </CardContent>
              </Card>
              
              {/* Pro Plan */}
              <Card className="border-blue-900/30 bg-gradient-to-b from-[#0f0f0f] to-[#080808] shadow-lg overflow-hidden hover:shadow-blue-900/10 transition-all">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-blue-400"></div>
                <CardHeader className="border-b border-[#1a1a1a]">
                  <div className="flex justify-between items-center mb-2">
                    <CardTitle className="text-xl text-white">Pro Plan</CardTitle>
                    <span className="px-2 py-0.5 bg-blue-600/20 text-blue-400 rounded-full text-xs">Best Value</span>
                  </div>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-white">AED 349</span>
                    <span className="text-gray-400 text-sm">/month</span>
                  </div>
                </CardHeader>
                <CardContent className="pt-5">
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle size={16} className="text-blue-500 mr-3 flex-shrink-0" />
                      Everything in Starter
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle size={16} className="text-blue-500 mr-3 flex-shrink-0" />
                      Advanced analytics
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle size={16} className="text-blue-500 mr-3 flex-shrink-0" />
                      Video feedback tool
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle size={16} className="text-blue-500 mr-3 flex-shrink-0" />
                      Unlimited team members
                    </li>
                  </ul>
                  <Button variant="blue" size="lg" className="w-full font-medium" onClick={handleUpgradeClick}>
                    Upgrade Now
                  </Button>
                </CardContent>
              </Card>
              
              {/* Current Features */}
              <Card className="border-[#1a1a1a] bg-[#0f0f0f] shadow-lg overflow-hidden">
                <CardHeader className="border-b border-[#1a1a1a]">
                  <CardTitle className="text-xl text-white">Current Features</CardTitle>
                  <CardDescription>Free access included</CardDescription>
                </CardHeader>
                <CardContent className="pt-5">
                  <ul className="space-y-3">
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle size={16} className="text-green-500 mr-3 flex-shrink-0" />
                      View basic project status
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle size={16} className="text-green-500 mr-3 flex-shrink-0" />
                      Upload project brief files
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle size={16} className="text-green-500 mr-3 flex-shrink-0" />
                      Leave basic feedback
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle size={16} className="text-green-500 mr-3 flex-shrink-0" />
                      Content calendar (view-only)
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default NewDashboard;