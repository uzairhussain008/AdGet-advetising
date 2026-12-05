
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Clock, CalendarIcon, Users, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ModernSidebar from '@/components/dashboard/ModernSidebar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const ProjectDetailsPage = () => {
  const { projectId } = useParams();
  
  // Neutral demo data for project details
  const project = {
    id: projectId,
    name: projectId === "1" ? "Instagram Campaign (Sample)" : 
          projectId === "2" ? "Facebook Ads Design (Sample)" : 
          projectId === "3" ? "Website Redesign (Sample)" : "Logo Update (Sample)",
    status: projectId === "2" ? "Done" : projectId === "3" ? "To Do" : "In Progress",
    dueDate: projectId === "1" ? "Sample milestone: Week 2" : 
             projectId === "2" ? "Sample milestone: Week 1" : 
             projectId === "3" ? "Sample milestone: Week 4" : "Sample milestone: Week 3",
    description: "Sample project entry illustrating how deliverables, tasks, and file uploads are organized in the portal preview.",
    assignedTo: ["Creative Team (Demo)", "Account Lead (Demo)"],
    progress: projectId === "2" ? 100 : projectId === "3" ? 0 : 65,
    tasks: [
      { id: 1, name: "Brief & research", status: "Done" },
      { id: 2, name: "Concept creation", status: projectId === "2" ? "Done" : "In Progress" },
      { id: 3, name: "Client review", status: projectId === "2" ? "Done" : "To Do" },
      { id: 4, name: "Final delivery", status: projectId === "2" ? "Done" : "To Do" }
    ]
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case "Done":
        return <CheckCircle size={18} className="text-green-500" />;
      case "In Progress":
        return <Clock size={18} className="text-yellow-500" />;
      case "To Do":
        return <Clock size={18} className="text-blue-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case "Done":
        return "bg-green-500/20 text-green-300";
      case "In Progress":
        return "bg-yellow-500/20 text-yellow-300";
      case "To Do":
        return "bg-blue-500/20 text-blue-300";
      default:
        return "bg-gray-500/20 text-gray-300";
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-[#000000]">
      {/* Sidebar */}
      <ModernSidebar />
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto ml-0 md:ml-64">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 bg-[#0a0a0a] border-b border-[#1a1a1a] p-4 flex items-center justify-between gap-4 pl-16 md:pl-4">
          <div className="flex items-center gap-3">
            <img 
              src="/images/logo-navbar.webp" 
              alt="AdGet Advertising" 
              width={100}
              height={64}
              className="h-6 w-auto"
            />
            <h1 className="text-xl font-bold text-white">Project Details</h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-blue-500/20 border border-blue-400/40 text-blue-300 text-xs font-medium">
              Demo preview
            </span>
          </div>
          
          <Link to="/dashboard">
            <Button variant="ghost" className="text-gray-300 hover:text-white">
              <ArrowLeft size={16} className="mr-2" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
        
        <div className="p-4 sm:p-6">
          {/* Project Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">{project.name}</h2>
              <div className="flex items-center">
                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-sm ${getStatusColor(project.status)}`}>
                  {getStatusIcon(project.status)}
                  {project.status}
                </span>
                <span className="mx-2 text-gray-500">•</span>
                <span className="text-gray-400 text-sm">Due: {project.dueDate}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="border-[#1a1a1a] text-gray-300 hover:bg-[#1a1a1a]">
                Edit Project
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Add Task
              </Button>
            </div>
          </div>
          
          {/* Project Content */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="bg-[#1a1a1a] mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="tasks">Tasks</TabsTrigger>
              <TabsTrigger value="files">Files</TabsTrigger>
              <TabsTrigger value="discussion">Discussion</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-5 mb-6">
                    <h3 className="text-lg font-medium text-white mb-3">Description</h3>
                    <p className="text-gray-300">{project.description}</p>
                  </div>
                  
                  <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-5">
                    <h3 className="text-lg font-medium text-white mb-4">Tasks Progress</h3>
                    <div className="space-y-4">
                      {project.tasks.map(task => (
                        <div key={task.id} className="bg-[#1a1a1a] p-3 rounded-md">
                          <div className="flex items-center justify-between mb-2">
                            <div className="font-medium text-white">{task.name}</div>
                            <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${getStatusColor(task.status)}`}>
                              {task.status}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div>
                  <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-5 mb-6">
                    <h3 className="text-lg font-medium text-white mb-4">Project Details</h3>
                    <div className="space-y-4">
                      <div className="flex items-center">
                        <CalendarIcon size={16} className="text-gray-400 mr-3" />
                        <div>
                          <p className="text-xs text-gray-500">DUE DATE</p>
                          <p className="text-sm text-white">{project.dueDate}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <Users size={16} className="text-gray-400 mr-3" />
                        <div>
                          <p className="text-xs text-gray-500">ASSIGNED TO</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {project.assignedTo.map((person, index) => (
                              <span key={index} className="bg-[#1a1a1a] text-white text-xs px-2 py-1 rounded">
                                {person}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <FileText size={16} className="text-gray-400 mr-3" />
                        <div>
                          <p className="text-xs text-gray-500">COMPLETION</p>
                          <p className="text-sm text-white">{project.progress}%</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-5">
                    <h3 className="text-lg font-medium text-white mb-4">Activity</h3>
                    <div className="space-y-3 text-sm text-gray-300">
                      <p>Task "Content Creation" marked as In Progress</p>
                      <p className="text-xs text-gray-500">2 days ago</p>
                      <p>File "design-concepts.pdf" uploaded</p>
                      <p className="text-xs text-gray-500">3 days ago</p>
                      <p>Project created</p>
                      <p className="text-xs text-gray-500">1 week ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="tasks">
              <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-5">
                <h3 className="text-lg font-medium text-white mb-4">Project Tasks</h3>
                <div className="space-y-4">
                  {project.tasks.map(task => (
                    <div key={task.id} className="bg-[#1a1a1a] p-4 rounded-md">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium text-white">{task.name}</div>
                        <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${getStatusColor(task.status)}`}>
                          {task.status}
                        </div>
                      </div>
                      <div className="flex justify-end mt-3">
                        <Button variant="outline" size="sm" className="text-xs border-[#2a2a2a]">View Details</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="files">
              <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-5">
                <h3 className="text-lg font-medium text-white mb-4">Project Files</h3>
                <p className="text-gray-400 mb-4">Manage files associated with this project</p>
                <Button className="bg-blue-600 hover:bg-blue-700">Upload File</Button>
              </div>
            </TabsContent>
            
            <TabsContent value="discussion">
              <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-5">
                <h3 className="text-lg font-medium text-white mb-4">Team Discussion</h3>
                <p className="text-gray-400 mb-4">Collaborate with your team members</p>
                <div className="bg-[#1a1a1a] rounded-md p-4 mb-4">
                  <textarea 
                    className="w-full bg-[#2a2a2a] rounded-md p-3 text-white resize-none focus:outline-none focus:ring-1 focus:ring-blue-600" 
                    rows={4}
                    placeholder="Type your message here..."
                  />
                  <div className="mt-3 flex justify-end">
                    <Button className="bg-blue-600 hover:bg-blue-700">Send Message</Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsPage;
