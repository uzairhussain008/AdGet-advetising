
import React from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  MessageSquare, 
  FileText, 
  Calendar, 
  Lock, 
  ArrowRight,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';

const Dashboard = () => {
  // Mock project status data
  const projects = [
    { id: 1, name: "Instagram Campaign", status: "In Progress", deadline: "May 10, 2025" },
    { id: 2, name: "Facebook Ads Design", status: "Done", deadline: "May 1, 2025" },
    { id: 3, name: "Website Redesign", status: "To Do", deadline: "May 20, 2025" },
    { id: 4, name: "Logo Update", status: "In Progress", deadline: "May 15, 2025" },
  ];

  const getStatusIcon = (status: string) => {
    switch(status) {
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

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {/* Project Status Card */}
        <Card className="dashboard-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-white flex items-center gap-2">
              <FileText size={18} className="text-electric" />
              Project Status
            </CardTitle>
            <CardDescription>Track your ongoing projects</CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <ul className="space-y-2">
              {projects.map(project => (
                <li key={project.id} className="p-2 rounded bg-dark hover:bg-dark-lighter transition-colors flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white">{project.name}</p>
                    <p className="text-xs text-gray-400">Due: {project.deadline}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(project.status)}
                    <span className={`text-xs px-2 py-0.5 rounded-full 
                      ${project.status === "Done" ? "bg-green-500/20 text-green-300" : 
                        project.status === "In Progress" ? "bg-yellow-500/20 text-yellow-300" :
                        "bg-blue-500/20 text-blue-300"}`
                      }
                    >
                      {project.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <Button variant="ghost" className="w-full mt-4 text-electric hover:bg-dark-lighter">
              View All Projects <ArrowRight size={16} className="ml-2" />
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
            <CardDescription>Latest comments from the team</CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="space-y-3">
              <div className="p-3 rounded bg-dark">
                <p className="text-xs text-gray-400">2 days ago</p>
                <p className="text-sm text-white">The new Instagram post design looks great! Ready for posting.</p>
              </div>
              <div className="p-3 rounded bg-dark">
                <p className="text-xs text-gray-400">5 days ago</p>
                <p className="text-sm text-white">Please provide feedback on the Facebook cover image options.</p>
              </div>
            </div>
            <Button variant="ghost" className="w-full mt-4 text-electric hover:bg-dark-lighter">
              View All Feedback <ArrowRight size={16} className="ml-2" />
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
            <CardDescription>Upcoming content schedule</CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="space-y-3">
              <div className="p-2 rounded bg-dark flex items-center gap-3">
                <div className="min-w-10 h-10 rounded bg-electric/20 flex flex-col items-center justify-center">
                  <span className="text-xs text-electric font-bold">MAY</span>
                  <span className="text-sm text-white font-bold">5</span>
                </div>
                <div>
                  <p className="text-sm text-white">Instagram Story</p>
                  <p className="text-xs text-gray-400">Product showcase</p>
                </div>
              </div>
              <div className="p-2 rounded bg-dark flex items-center gap-3">
                <div className="min-w-10 h-10 rounded bg-electric/20 flex flex-col items-center justify-center">
                  <span className="text-xs text-electric font-bold">MAY</span>
                  <span className="text-sm text-white font-bold">8</span>
                </div>
                <div>
                  <p className="text-sm text-white">Facebook Post</p>
                  <p className="text-xs text-gray-400">Special promotion</p>
                </div>
              </div>
              <div className="p-2 rounded bg-dark flex items-center gap-3">
                <div className="min-w-10 h-10 rounded bg-electric/20 flex flex-col items-center justify-center">
                  <span className="text-xs text-electric font-bold">MAY</span>
                  <span className="text-sm text-white font-bold">12</span>
                </div>
                <div>
                  <p className="text-sm text-white">Blog Post</p>
                  <p className="text-xs text-gray-400">Industry insights</p>
                </div>
              </div>
            </div>
            <Button variant="ghost" className="w-full mt-4 text-electric hover:bg-dark-lighter">
              View Full Calendar <ArrowRight size={16} className="ml-2" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Premium Features Section */}
      <h2 className="text-xl font-bold text-white mb-4">Premium Features</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="dashboard-card bg-gradient-to-br from-dark-lighter to-dark border border-electric/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Lock size={16} className="text-electric" /> 
              Starter Plan
            </CardTitle>
            <div className="mt-2">
              <span className="text-2xl font-bold text-white">AED 149</span>
              <span className="text-gray-400 text-sm">/month</span>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 mb-6">
              <li className="feature-item">
                <CheckCircle size={16} className="text-electric min-w-4" /> Real-time collaboration
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-electric min-w-4" /> Unlimited social media previews
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-electric min-w-4" /> Editable content calendar
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-electric min-w-4" /> File upload/download center
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-electric min-w-4" /> Priority support
              </li>
            </ul>
            <Button className="w-full bg-electric hover:bg-electric-dark">
              Upgrade Now
            </Button>
          </CardContent>
        </Card>

        <Card className="dashboard-card bg-gradient-to-br from-dark-lighter to-dark border border-electric/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Lock size={16} className="text-electric" /> 
              Pro Plan
            </CardTitle>
            <div className="mt-2">
              <span className="text-2xl font-bold text-white">AED 349</span>
              <span className="text-gray-400 text-sm">/month</span>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 mb-6">
              <li className="feature-item">
                <CheckCircle size={16} className="text-electric min-w-4" /> Everything in Starter
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-electric min-w-4" /> Advanced analytics
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-electric min-w-4" /> Video feedback tool
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-electric min-w-4" /> Unlimited team members
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-electric min-w-4" /> Branding asset library
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-electric min-w-4" /> AI-powered campaign suggestions
              </li>
            </ul>
            <Button className="w-full bg-electric hover:bg-electric-dark">
              Upgrade Now
            </Button>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle className="text-white">Current Features</CardTitle>
            <CardDescription>Free access included</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li className="feature-item">
                <CheckCircle size={16} className="text-green-500 min-w-4" /> View basic project status
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-green-500 min-w-4" /> Upload project brief files
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-green-500 min-w-4" /> Leave basic feedback
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-green-500 min-w-4" /> Preview up to 5 designs/month
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-green-500 min-w-4" /> Content calendar (view-only)
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-green-500 min-w-4" /> Basic notifications
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-green-500 min-w-4" /> Add up to 2 team members
              </li>
              <li className="feature-item">
                <CheckCircle size={16} className="text-green-500 min-w-4" /> Help center access
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
