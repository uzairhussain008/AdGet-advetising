
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface File {
  id: number;
  name: string;
  type: string;
  icon: React.ElementType;
}

interface RecentFilesProps {
  files: File[];
}

const RecentFilesCard = ({ files }: RecentFilesProps) => {
  const navigate = useNavigate();
  
  const handleUpload = () => {
    navigate('/dashboard/files');
  };
  
  return (
    <Card className="bg-[#1e293b]/80 backdrop-blur-sm border-[#2d3748] shadow-lg overflow-hidden">
      <CardHeader className="pb-3 border-b border-[#2d3748]/70">
        <CardTitle className="text-lg font-semibold text-white">
          Recent Files
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-[#2d3748]/50">
          {files.map((file) => (
            <div 
              key={file.id} 
              className="flex items-center p-4 hover:bg-[#172033]/50 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 mr-3">
                <file.icon size={16} />
              </div>
              <span className="text-white text-sm">{file.name}</span>
            </div>
          ))}
          
          <div className="p-4">
            <Button 
              variant="ghost" 
              className="w-full border border-dashed border-blue-500/50 text-blue-400 hover:text-blue-300 hover:border-blue-400 hover:bg-blue-500/10 flex items-center justify-center py-2"
              onClick={handleUpload}
            >
              <Upload size={16} className="mr-2" /> Upload New File
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentFilesCard;
