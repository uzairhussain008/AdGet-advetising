
import React from 'react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { FileText, CheckCircle, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Mock data for uploaded files - in a real app, this would come from a database or state
const recentUploads = [
  { name: 'Brand Logo Assets.zip', type: 'ZIP', size: '15.2 MB', progress: 100 },
  { name: 'Campaign_Brief.pdf', type: 'PDF', size: '2.8 MB', progress: 100 },
  { name: 'Social Media Images.zip', type: 'ZIP', size: '24.6 MB', progress: 70 },
];

const UploadedFilesCard = () => {
  const { toast } = useToast();

  return (
    <Card className="border-[#1a1a1a] bg-[#0f0f0f] shadow-lg overflow-hidden hover:border-blue-900/30">
      <CardHeader className="pb-3 border-b border-[#1a1a1a] flex flex-row items-center gap-3">
        <div className="p-2 bg-blue-600/10 rounded-md">
          <Upload size={20} className="text-blue-500" />
        </div>
        <div>
          <CardTitle className="text-lg font-medium text-white">Recent Uploads</CardTitle>
          <CardDescription className="text-gray-400">
            Latest uploaded files
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-[#1a1a1a]">
          {recentUploads.map((file, index) => (
            <div key={index} className="p-4 hover:bg-[#1a1a1a] transition-colors cursor-pointer group">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="p-1 bg-blue-600/10 rounded-md">
                    <FileText size={16} className="text-blue-500" />
                  </div>
                  <div>
                    <p className="font-medium text-white group-hover:text-blue-400 transition-colors">{file.name}</p>
                    <p className="text-sm text-gray-400">{file.type} · {file.size}</p>
                  </div>
                </div>
                {file.progress === 100 && (
                  <CheckCircle size={18} className="text-green-500" />
                )}
              </div>
              
              {file.progress < 100 && (
                <>
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                    <span>Uploading</span>
                    <span>{file.progress}%</span>
                  </div>
                  <Progress value={file.progress} className="h-1.5 bg-[#1a1a1a] [&>div]:bg-blue-500" />
                </>
              )}
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-[#1a1a1a]">
          <Button 
            variant="blue-outline" 
            className="w-full flex items-center justify-center gap-1" 
            onClick={() => {
              toast({
                title: "View All Files",
                description: "Redirecting to file library..."
              });
            }}
          >
            View All Files
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default UploadedFilesCard;
