import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { FileText, Upload, MessageSquare, Calendar, Bell, Mail, Users, Settings, LogOut, Menu, X } from 'lucide-react';
import FileUploadOverlay from './FileUploadOverlay';
const ModernSidebar = () => {
  const [notifications, setNotifications] = useState(2);
  const [isBlurred, setIsBlurred] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [fileUploadOpen, setFileUploadOpen] = useState(false);
  const location = useLocation();
  const {
    toast
  } = useToast();

  // Handle unblurring on hover or click
  const handleUnblur = () => {
    setIsBlurred(false);
  };
  useEffect(() => {
    // Add click event listener to document to unblur sidebar
    const handleDocumentClick = () => {
      setIsBlurred(false);
    };
    document.addEventListener('click', handleDocumentClick);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
    };
  }, []);

  // Close mobile sidebar when route changes
  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);
  const handleNotificationClick = () => {
    toast({
      title: "Notifications",
      description: `You have ${notifications} unread notifications.`
    });
    setNotifications(0);
  };
  const handleLogout = () => {
    toast({
      title: "Logged out",
      description: "You have been logged out successfully."
    });
  };
  const handleFileUploadClick = e => {
    e.preventDefault();
    setFileUploadOpen(true);
  };
  const menuItems = [{
    name: 'Project Status',
    icon: <FileText size={20} />,
    path: '/dashboard',
    subItems: [{
      name: 'Instagram Campaign',
      status: 'inProgress'
    }, {
      name: 'Facebook Ads',
      status: 'done'
    }]
  }, {
    name: 'File Upload',
    icon: <Upload size={20} />,
    path: '#',
    onClick: handleFileUploadClick,
    subItems: [{
      name: 'Project Assets',
      status: 'inProgress'
    }, {
      name: 'Campaign Materials',
      status: 'todo'
    }]
  }, {
    name: 'Feedback',
    icon: <MessageSquare size={20} />,
    path: '/dashboard/feedback'
  }, {
    name: 'Content Calendar',
    icon: <Calendar size={20} />,
    path: '/dashboard/calendar'
  }, {
    name: 'Notifications',
    icon: <Bell size={20} />,
    path: '/dashboard/notifications',
    badge: notifications,
    onClick: handleNotificationClick
  }, {
    name: 'Contact',
    icon: <Mail size={20} />,
    path: '/dashboard/contact'
  }, {
    name: 'Team Members',
    icon: <Users size={20} />,
    path: '/dashboard/team'
  }, {
    name: 'Help Center',
    icon: <FileText size={20} />,
    path: '/dashboard/help'
  }];

  // Premium features
  const premiumItems = [{
    name: 'Live Chat',
    icon: <MessageSquare size={20} />,
    path: '/dashboard/chat',
    premium: true
  }, {
    name: 'Analytics',
    icon: <FileText size={20} />,
    path: '/dashboard/analytics',
    premium: true
  }, {
    name: 'Video Feedback',
    icon: <FileText size={20} />,
    path: '/dashboard/video',
    premium: true
  }, {
    name: 'Brand Assets',
    icon: <FileText size={20} />,
    path: '/dashboard/assets',
    premium: true
  }];
  const blurClass = isBlurred ? 'blur-sm transition-all duration-300' : 'blur-0 transition-all duration-300';

  // Status indicator colors
  const getStatusColor = status => {
    switch (status) {
      case 'inProgress':
        return 'bg-yellow-400';
      case 'done':
        return 'bg-green-400';
      case 'todo':
        return 'bg-blue-400';
      default:
        return 'bg-gray-400';
    }
  };
  const toggleMobileSidebar = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  // Mobile sidebar toggle button
  const MobileMenuToggle = () => <button className="md:hidden fixed top-4 left-4 z-50 p-2 bg-[#1a1a1a] rounded-md text-white" onClick={toggleMobileSidebar} aria-label={isMobileOpen ? "Close sidebar" : "Open sidebar"}>
      {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
    </button>;
  return <>
      <MobileMenuToggle />
      
      <div className={`h-screen ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} 
          w-72 fixed md:relative bg-[#0a0a0a] border-r border-[#1a1a1a] flex flex-col
          transition-transform duration-300 ease-in-out z-40`} onMouseEnter={handleUnblur} onClick={handleUnblur}>
        {/* Sidebar Header */}
        <div className="p-6 flex items-center justify-between border-b border-[#1a1a1a]">
          <Link to="/" className="flex items-center">
            <img alt="AdGet" className="h-8 object-fill" src="/lovable-uploads/1c3d70e2-f9f5-401c-aede-ac1638784f6b.png" />
          </Link>
        </div>
        
        {/* Navigation Menu */}
        <div className="flex-1 overflow-y-auto py-4 px-3">
          <nav className="space-y-1 px-3">
            {menuItems.map(item => {
            const isActive = location.pathname === item.path;
            return <div key={item.path || item.name} className="mb-3">
                  {item.onClick ? <a href={item.path} onClick={item.onClick} className={`flex items-center px-4 py-3 rounded-md transition-all group
                        ${isActive ? 'bg-blue-600/20 text-white relative before:absolute before:top-0 before:left-0 before:h-full before:w-1 before:bg-blue-600 before:rounded-l' : 'text-gray-400 hover:bg-[#1a1a1a] hover:text-white'}`} title={item.name}>
                      <span className={`mr-3 transition-transform group-hover:scale-110 ${isActive ? 'text-blue-500' : ''}`}>
                        {item.icon}
                      </span>
                      <span className={blurClass}>{item.name}</span>
                      {item.badge && <span className="ml-auto bg-red-500 text-white text-xs min-w-6 h-6 flex items-center justify-center rounded-full animate-pulse">
                          {item.badge}
                        </span>}
                    </a> : <Link to={item.path} className={`flex items-center px-4 py-3 rounded-md transition-all group
                        ${isActive ? 'bg-blue-600/20 text-white relative before:absolute before:top-0 before:left-0 before:h-full before:w-1 before:bg-blue-600 before:rounded-l' : 'text-gray-400 hover:bg-[#1a1a1a] hover:text-white'}`} title={item.name}>
                      <span className={`mr-3 transition-transform group-hover:scale-110 ${isActive ? 'text-blue-500' : ''}`}>
                        {item.icon}
                      </span>
                      <span className={blurClass}>{item.name}</span>
                      {item.badge && <span className="ml-auto bg-red-500 text-white text-xs min-w-6 h-6 flex items-center justify-center rounded-full animate-pulse">
                          {item.badge}
                        </span>}
                    </Link>}
                  
                  {/* Sub Items */}
                  {item.subItems && item.subItems.length > 0 && <div className="pl-12 mt-2 space-y-2">
                      {item.subItems.map((subItem, index) => <div key={index} className="flex items-center py-2 text-sm text-gray-400 group hover:text-white">
                          <span className={`w-2 h-2 rounded-full ${getStatusColor(subItem.status)} mr-2 group-hover:scale-125 transition-transform`}></span>
                          <span className={blurClass}>{subItem.name}</span>
                        </div>)}
                    </div>}
                </div>;
          })}
          </nav>
          
          {/* Premium Features */}
          <div className="mt-6 px-3">
            <h3 className={`px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 ${blurClass}`}>
              Premium Features
            </h3>
            <nav className="space-y-1">
              {premiumItems.map(item => <Link key={item.path} to={item.path} className="flex items-center px-4 py-3 text-sm text-gray-400 rounded-md hover:bg-[#1a1a1a] hover:text-white group transition-colors" title={`${item.name} (Premium Feature)`}>
                  <span className="mr-3 transition-transform group-hover:scale-110">{item.icon}</span>
                  <span className={blurClass}>{item.name}</span>
                  <span className="ml-auto bg-blue-600/80 text-xs px-1.5 py-0.5 rounded text-white group-hover:bg-blue-500 transition-colors">
                    PRO
                  </span>
                </Link>)}
            </nav>
          </div>
        </div>
        
        {/* Sidebar Footer */}
        <div className="p-5 border-t border-[#1a1a1a]">
          <div className="bg-[#1a1a1a] rounded-md p-4 mb-4">
            <p className={`text-white text-sm font-medium ${blurClass}`}>Unlock Premium</p>
            <Link to="/dashboard/upgrade">
              <button className="mt-2 w-full py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-all hover:shadow-md hover:shadow-blue-900/30" onClick={() => {
              toast({
                title: "Premium",
                description: "Upgrade to premium to unlock all features."
              });
            }}>
                Upgrade Now
              </button>
            </Link>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center text-white">
                U
              </div>
              <div className="ml-3">
                <p className={`text-white text-sm font-medium ${blurClass}`}>User Name</p>
                <p className="text-gray-500 text-xs">user@example.com</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Link to="/dashboard/settings">
                <button className="p-2 text-gray-400 hover:text-white rounded-md hover:bg-[#1a1a1a] transition-colors" onClick={() => {
                toast({
                  title: "Settings",
                  description: "Settings button clicked."
                });
              }} title="Settings">
                  <Settings size={18} />
                </button>
              </Link>
              <button className="p-2 text-gray-400 hover:text-white rounded-md hover:bg-[#1a1a1a] transition-colors" onClick={handleLogout} title="Logout">
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* File Upload Overlay */}
      <FileUploadOverlay open={fileUploadOpen} onOpenChange={setFileUploadOpen} />
      
      {/* Overlay for mobile sidebar */}
      {isMobileOpen && <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm z-30 md:hidden" onClick={toggleMobileSidebar} />}
    </>;
};
export default ModernSidebar;