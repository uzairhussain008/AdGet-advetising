
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Activity {
  id: number;
  text: string;
  time: string;
  icon: React.ElementType;
}

interface RecentActivityProps {
  activities: Activity[];
}

const RecentActivityCard = ({ activities }: RecentActivityProps) => {
  const { toast } = useToast();
  
  const handleViewAll = () => {
    toast({
      title: "View All Activities",
      description: "Navigating to all activities page",
    });
  };

  return (
    <Card className="bg-[#1e293b]/80 backdrop-blur-sm border-[#2d3748] shadow-lg overflow-hidden">
      <CardHeader className="pb-3 border-b border-[#2d3748]/70 flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold text-white">
          Recent Activity
        </CardTitle>
        <Button 
          variant="ghost" 
          size="sm" 
          className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/10"
          onClick={handleViewAll}
        >
          View All <ChevronRight size={16} className="ml-1" />
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-[#2d3748]/50">
          {activities.map((activity) => (
            <div 
              key={activity.id} 
              className="flex items-center justify-between p-4 hover:bg-[#172033]/50 transition-colors"
            >
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 mr-3">
                  <activity.icon size={16} />
                </div>
                <span className="text-white text-sm">{activity.text}</span>
              </div>
              <span className="text-gray-400 text-xs">{activity.time}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentActivityCard;
