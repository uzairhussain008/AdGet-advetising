import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import FileUpload from '@/components/dashboard/FileUpload';
import { Upload, FileText, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';

const FileUploadPage = () => {
  const { toast } = useToast();
  
  // Added recent uploads for consistency with project status page
  const recentUploads = [
    { name: 'Brand Logo Assets.zip', type: 'ZIP', size: '15.2 MB', progress: 100 },
    { name: 'Campaign_Brief.pdf', type: 'PDF', size: '2.8 MB', progress: 100 },
    { name: 'Social Media Images.zip', type: 'ZIP', size: '24.6 MB', progress: 70 },
  ];
  
  return (
    <div className="flex flex-col min-h-screen">
      {/* Use the shared ModernSidebar component for consistent UI */}
      <div className="flex flex-col md:ml-72 flex-1 bg-[#000000]">
        {/* Top Bar - Keep consistent with other pages */}
        <div className="sticky top-0 z-10 bg-[#0a0a0a] border-b border-[#1a1a1a] p-4 flex items-center justify-between gap-4 pl-16 md:pl-6">
          <div className="flex items-center gap-3">
            <img 
              src="/images/logo-navbar.webp" 
              alt="AdGet Advertising" 
              width={100}
              height={64}
              className="h-6 w-auto" 
            />
            <h1 className="text-xl font-bold text-white">File Upload Center</h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-blue-500/20 border border-blue-400/40 text-blue-300 text-xs font-medium">
              Demo preview
            </span>
          </div>
          <Button 
            variant="dark" 
            className="flex items-center gap-2"
            onClick={() => window.history.back()}
          >
            Go Back
          </Button>
        </div>
        
        <div className="p-6 sm:p-8 px-[23px] py-[26px]">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Upload size={22} className="text-blue-500" /> File Upload Center
            </h2>
            <p className="text-gray-400">
              Upload project materials and brand assets for your campaigns
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card className="border-[#1a1a1a] bg-[#0f0f0f] shadow-lg overflow-hidden hover:border-blue-900/30">
                <CardHeader className="pb-3 border-b border-[#1a1a1a] flex flex-row items-center gap-3">
                  <div className="p-2 bg-blue-600/10 rounded-md">
                    <Upload size={20} className="text-blue-500" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-medium text-white">Upload Files</CardTitle>
                    <CardDescription className="text-gray-400">
                      Drag and drop or browse to upload project files
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <FileUpload onFileUploadComplete={(files) => {
                    toast({
                      title: "Files uploaded successfully",
                      description: `${files.length} files have been uploaded.`,
                    });
                  }} />
                </CardContent>
              </Card>
              
              {/* Recent Uploads Section - Added to match Project Status style */}
              <Card className="mt-6 border-[#1a1a1a] bg-[#0f0f0f] shadow-lg overflow-hidden hover:border-blue-900/30">
                <CardHeader className="pb-3 border-b border-[#1a1a1a] flex flex-row items-center gap-3">
                  <div className="p-2 bg-blue-600/10 rounded-md">
                    <FileText size={20} className="text-blue-500" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-medium text-white">Recent Uploads</CardTitle>
                    <CardDescription className="text-gray-400">
                      Track your uploaded files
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
            </div>
            
            <div>
              <Card className="border-[#1a1a1a] bg-[#0f0f0f] shadow-lg overflow-hidden hover:border-blue-900/30">
                <CardHeader className="pb-3 border-b border-[#1a1a1a] flex flex-row items-center gap-3">
                  <div className="p-2 bg-blue-600/10 rounded-md">
                    <FileText size={20} className="text-blue-500" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-medium text-white">Instructions</CardTitle>
                    <CardDescription className="text-gray-400">Tips for successful uploads</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 text-sm p-4">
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
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                        Other: ZIP, RAR (for multiple files)
                      </li>
                    </ul>
                  </div>
                  
                  <Separator className="bg-[#1a1a1a] my-4" />
                  
                  <div>
                    <h4 className="font-medium text-white mb-2">File Requirements</h4>
                    <ul className="space-y-1.5 text-gray-400">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                        Maximum file size: 100MB per file
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                        High resolution images preferred (300 DPI+)
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                        Use descriptive file names
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                        Include brand guidelines when possible
                      </li>
                    </ul>
                  </div>
                  
                  <Separator className="bg-[#1a1a1a] my-4" />
                  
                  <div>
                    <h4 className="font-medium text-white mb-2">Need Help?</h4>
                    <p className="text-gray-400">
                      Contact your account manager or use the chat widget for assistance with uploads.
                    </p>
                    <Button 
                      variant="ghost" 
                      className="mt-4 w-full text-blue-400 border border-blue-600/20 hover:bg-blue-600/10"
                      onClick={() => {
                        toast({
                          title: "Contact Support",
                          description: "Opening support chat..."
                        });
                      }}
                    >
                      Contact Support
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileUploadPage;
