
import React, { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from '@/components/ui/dialog';
import { X, Upload, FileText, Image, Film } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FileUpload from '@/components/dashboard/FileUpload';
import { useToast } from '@/hooks/use-toast';

interface FileUploadOverlayProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const FileUploadOverlay: React.FC<FileUploadOverlayProps> = ({ open, onOpenChange }) => {
  const { toast } = useToast();
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#0f0f0f] border border-[#1a1a1a] text-white p-0 max-w-4xl w-[95vw] max-h-[90vh] overflow-auto">
        <DialogHeader className="sticky top-0 z-10 bg-[#0a0a0a] border-b border-[#1a1a1a] p-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600/10 rounded-md">
              <Upload size={20} className="text-blue-500" />
            </div>
            <div>
              <DialogTitle className="text-xl font-medium text-white">File Upload Center</DialogTitle>
              <DialogDescription className="text-gray-400">
                Upload project materials and brand assets for your campaigns
              </DialogDescription>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => onOpenChange(false)}
            className="absolute right-4 top-4 rounded-full hover:bg-[#1a1a1a]"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>
        
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <FileUpload onFileUploadComplete={(files) => {
              toast({
                title: "Files uploaded successfully",
                description: `${files.length} files have been uploaded.`,
              });
              // Close the dialog after successful upload
              setTimeout(() => onOpenChange(false), 1500);
            }} />
          </div>
          
          <div>
            <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg shadow-lg p-4">
              <h3 className="font-medium text-white text-lg mb-4 flex items-center gap-2">
                <FileText size={18} className="text-blue-500" />
                Instructions
              </h3>
              
              <div className="space-y-4 text-sm">
                <div>
                  <h4 className="font-medium text-white mb-2">Accepted File Types</h4>
                  <ul className="space-y-1.5 text-gray-400">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                      Images: JPG, PNG, GIF, SVG, PSD
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                      Documents: PDF, DOCX, XLSX, PPTX
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                      Videos: MP4, MOV, AVI (up to 100MB)
                    </li>
                  </ul>
                </div>
                
                <div className="border-t border-[#1a1a1a] pt-4">
                  <h4 className="font-medium text-white mb-2">File Requirements</h4>
                  <ul className="space-y-1.5 text-gray-400">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                      Maximum file size: 100MB per file
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                      Use descriptive file names
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FileUploadOverlay;
