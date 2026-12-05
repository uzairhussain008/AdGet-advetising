import React from 'react';
import { Bell, FileText, MessageSquare, Upload } from 'lucide-react';
const DashboardPreview: React.FC = () => {
  return <div className="relative">
      <div className="bg-[#101830] rounded-xl overflow-hidden border border-blue-800/20 shadow-lg shadow-blue-900/30">
        {/* Browser-like header with dots */}
        <div className="bg-[#0c1429] py-2 px-4 flex items-center justify-between gap-2">
          <div className="flex space-x-2">
            <div className="h-3 w-3 bg-red-500 rounded-full"></div>
            <div className="h-3 w-3 bg-yellow-500 rounded-full"></div>
            <div className="h-3 w-3 bg-green-500 rounded-full"></div>
          </div>
          <div className="bg-[#1c2542] rounded px-3 py-1 text-xs text-gray-300">
            Client Portal Preview
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-blue-500/20 border border-blue-400/40 text-blue-300 text-xs font-medium">
            Demo preview
          </span>
        </div>
        
        {/* Dashboard content with blur effect */}
        <div className="p-5 bg-gray-900">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center backdrop-blur-sm">
              <div className="w-10 h-10 bg-blue-600 rounded-md flex items-center justify-center text-white font-bold text-xl mr-3">
                A
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Campaign Dashboard</h3>
                <p className="text-gray-300 text-sm">Sample workspace view</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* These icons are kept sharp (no blur) */}
              <div className="text-blue-500">
                <Bell size={20} />
              </div>
              <div className="w-8 h-8 bg-blue-800 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                DC
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {/* Project Status - with blur */}
            <div className="bg-[#19213b] p-4 rounded-lg backdrop-blur-sm">
              <h4 className="text-white font-medium mb-3">Project Status</h4>
              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></span>
                  <span className="text-gray-300">Instagram</span>
                </div>
                <div className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></span>
                  <span className="text-gray-300">Campaign</span>
                </div>
                <div className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                  <span className="text-gray-300">Facebook Ads</span>
                </div>
              </div>
              <div className="w-full bg-blue-900/30 h-2 rounded-full mt-4">
                <div className="bg-blue-500 h-2 rounded-full w-3/4"></div>
              </div>
            </div>
            
            {/* Recent Files - with blur */}
            <div className="bg-[#19213b] p-4 rounded-lg backdrop-blur-sm">
              <h4 className="text-white font-medium mb-3">Recent Files</h4>
              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <div className="text-blue-500 mr-2">
                    <FileText size={16} />
                  </div>
                  <span className="text-gray-300">Brand Guidelines.pdf</span>
                </div>
                <div className="flex items-center text-sm">
                  <div className="text-blue-500 mr-2">
                    <FileText size={16} />
                  </div>
                  <span className="text-gray-300">Campaign Brief.docx</span>
                </div>
                {/* Upload button is kept sharp (no blur) */}
                <div className="flex items-center text-sm text-blue-500">
                  <div className="text-blue-500 mr-2">
                    <Upload size={16} />
                  </div>
                  <span>Upload New File</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Recent Activity - with blur */}
          <div className="bg-[#19213b] p-4 rounded-lg mt-4 backdrop-blur-sm">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-white font-medium">Recent Activity</h4>
              {/* View All button is kept sharp (no blur) */}
              <span className="text-blue-400 text-sm">View All</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center">
                  <div className="text-blue-400 mr-2">
                    <MessageSquare size={16} aria-hidden="true" />
                  </div>
                  <span className="text-gray-200">New feedback received</span>
                </div>
                <span className="text-gray-300">2h ago</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center">
                  <div className="text-emerald-400 mr-2">
                    <FileText size={16} aria-hidden="true" />
                  </div>
                  <span className="text-gray-200">Project status updated</span>
                </div>
                <span className="text-gray-300">1d ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-800/10 rounded-full filter blur-xl"></div>
      <div className="absolute -top-4 -left-4 w-32 h-32 bg-blue-800/10 rounded-full filter blur-xl"></div>
    </div>;
};
export default DashboardPreview;