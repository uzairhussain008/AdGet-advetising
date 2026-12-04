
import React from 'react';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Clock, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProjectStatusProps {
  projects: {
    id: number;
    name: string;
    status: string;
    progress: number;
    dueDate?: string;
  }[];
}

const ProjectStatusCard = ({ projects }: ProjectStatusProps) => {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
      case 'done':
        return 'green';
      case 'active':
      case 'in progress':
        return 'yellow';
      case 'pending':
      case 'to do':
        return 'blue';
      case 'delayed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const getStatusIcon = (status: string) => {
    const statusLower = status.toLowerCase();
    if (statusLower === 'completed' || statusLower === 'done') {
      return <Check size={14} className="text-green-500" />;
    }
    if (statusLower === 'to do' || statusLower === 'pending') {
      return <AlertCircle size={14} className="text-blue-500" />;
    }
    return <Clock size={14} className="text-yellow-500" />;
  };

  return (
    <Card className="bg-[#0f0f0f] border-[#1a1a1a] shadow-lg overflow-hidden">
      <CardHeader className="pb-3 border-b border-[#1a1a1a]">
        <CardTitle className="text-lg font-semibold text-white flex items-center justify-between">
          Project Status
          <span className="text-xs font-normal text-gray-400">
            {projects.length} Projects
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-[#1a1a1a]">
          {projects.map((project) => (
            <div key={project.id} className="p-4 hover:bg-[#1a1a1a]/50 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <div className="font-medium text-white">{project.name}</div>
                <div className={`flex items-center gap-1.5 text-xs font-medium text-${getStatusColor(project.status)}-500`}>
                  {getStatusIcon(project.status)}
                  <span>{project.status}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-xs text-gray-400 mb-1.5">
                <span>Progress</span>
                <span>{project.progress}%</span>
              </div>
              
              <Progress 
                value={project.progress} 
                className={cn(
                  "h-1.5",
                  project.status.toLowerCase() === 'completed' || project.status.toLowerCase() === 'done' 
                    ? "bg-[#1a1a1a] [&>div]:bg-green-500" :
                  project.status.toLowerCase() === 'active' || project.status.toLowerCase() === 'in progress' 
                    ? "bg-[#1a1a1a] [&>div]:bg-yellow-500" :
                  project.status.toLowerCase() === 'pending' || project.status.toLowerCase() === 'to do' 
                    ? "bg-[#1a1a1a] [&>div]:bg-blue-500" :
                  project.status.toLowerCase() === 'delayed' 
                    ? "bg-[#1a1a1a] [&>div]:bg-red-500" : 
                  "bg-[#1a1a1a] [&>div]:bg-blue-500"
                )}
              />
              
              {project.dueDate && (
                <div className="flex items-center mt-2 text-xs text-gray-400">
                  <Clock size={12} className="mr-1" />
                  Due: {project.dueDate}
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectStatusCard;
