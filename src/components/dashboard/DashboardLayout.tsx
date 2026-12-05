
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Tooltip } from '@/components/ui/tooltip';
import { useToast } from '@/hooks/use-toast';
import { useMarket } from '@/hooks/use-market';
import { 
  FileText, 
  Upload, 
  MessageSquare, 
  Calendar, 
  Bell, 
  Mail, 
  Users, 
  CreditCard, 
  FileVideo, 
  Database, 
  Archive,
  ChevronLeft,
  Menu,
  Settings,
  LogOut,
} from 'lucide-react';

type DashboardLayoutProps = {
  children: React.ReactNode;
};

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [newNotifications] = useState(2);
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { marketPath } = useMarket();
  const isPremium = false;
  
  // This effect will run once on mount to handle responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    
    // Set initial sidebar state based on screen size
    handleResize();
    
    // Add resize listener
    window.addEventListener('resize', handleResize);
    
    // Clean up
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleLogout = () => {
    toast({
      title: "Logged out",
      description: "You have been logged out successfully.",
    });
    navigate(marketPath);
  };
  
  const navItems = [
    { 
      name: 'Project Status', 
      icon: FileText, 
      path: '/dashboard', 
      premium: false,
      tooltip: 'View project progress' 
    },
    { 
      name: 'File Upload', 
      icon: Upload, 
      path: '/dashboard/files', 
      premium: false,
      tooltip: 'Upload project files' 
    },
    { 
      name: 'Feedback', 
      icon: MessageSquare, 
      path: '/dashboard/feedback', 
      premium: false,
      tooltip: 'View and leave feedback' 
    },
    { 
      name: 'Content Calendar', 
      icon: Calendar, 
      path: '/dashboard/calendar', 
      premium: false,
      tooltip: 'Manage content schedule' 
    },
    { 
      name: 'Notifications', 
      icon: Bell, 
      path: '/dashboard/notifications', 
      premium: false,
      tooltip: 'View notifications',
      badge: newNotifications 
    },
    { 
      name: 'Contact', 
      icon: Mail, 
      path: '/dashboard/contact', 
      premium: false,
      tooltip: 'Contact your team' 
    },
    { 
      name: 'Team Members', 
      icon: Users, 
      path: '/dashboard/team', 
      premium: false,
      tooltip: 'Manage team access' 
    },
    { 
      name: 'Help Center', 
      icon: FileText, 
      path: '/dashboard/help', 
      premium: false,
      tooltip: 'Get support' 
    },
    // Premium features
    { 
      name: 'Live Chat', 
      icon: MessageSquare, 
      path: '/dashboard/chat', 
      premium: true,
      tooltip: 'Chat with your team in real-time' 
    },
    { 
      name: 'Analytics', 
      icon: Database, 
      path: '/dashboard/analytics', 
      premium: true,
      tooltip: 'View detailed analytics' 
    },
    { 
      name: 'Video Feedback', 
      icon: FileVideo, 
      path: '/dashboard/video', 
      premium: true,
      tooltip: 'Leave video feedback' 
    },
    { 
      name: 'Brand Assets', 
      icon: Archive, 
      path: '/dashboard/assets', 
      premium: true,
      tooltip: 'Access brand assets' 
    },
  ];
  
  const handleNavigation = (path: string) => {
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
    navigate(path);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-dark">
      {/* Sidebar */}
      <div 
        className={`${sidebarOpen ? 'translate-x-0 w-64' : 'translate-x-[-100%] w-0'} 
          fixed md:relative z-40 h-screen bg-dark-lighter border-r border-electric/10
          transition-all duration-300 ease-in-out overflow-hidden`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="p-4">
            <Link to={marketPath} className="flex items-center mb-6">
              <img 
                src="/lovable-uploads/fca6d227-0f99-427c-af47-662cd3a6ece5.png" 
                alt="AdGet Advertising" 
                className="h-10 w-auto" 
              />
            </Link>
            <Button 
              onClick={toggleSidebar} 
              variant="ghost" 
              size="icon" 
              className="md:hidden absolute right-4 top-4 text-white hover:text-electric"
            >
              <ChevronLeft size={20} />
            </Button>
          </div>
          
          {/* Sidebar Navigation */}
          <div className="flex-1 overflow-y-auto py-4 px-3">
            <div className="space-y-1">
              {navItems
                .filter(item => !item.premium || isPremium)
                .map((item) => (
                <Tooltip key={item.path} text={item.tooltip} side="right">
                  <button
                    onClick={() => handleNavigation(item.path)}
                    className={`flex w-full items-center gap-3 px-4 py-2.5 text-sm rounded-md mb-1 transition-colors
                      ${location.pathname === item.path 
                        ? 'bg-electric/20 text-white' 
                        : 'text-gray-400 hover:bg-dark-light hover:text-white'
                      }
                      ${item.premium ? 'relative' : ''}`
                    }
                  >
                    <item.icon size={18} />
                    <span>{item.name}</span>
                    {item.badge && (
                      <span className="ml-auto bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </button>
                </Tooltip>
              ))}
            </div>
            
            <Separator className="my-6 bg-electric/10" />
            
            {/* Portal Info */}
            <div className="px-4">
              <div className="space-y-3">
                <p className="text-white text-sm">Client Portal Demo</p>
                <Button 
                  variant="outline"
                  className="w-full text-xs border-electric/30 text-gray-300 hover:bg-electric/10"
                  onClick={() => navigate(`${marketPath}#packages`)}
                >
                  <CreditCard size={15} className="mr-2" />
                  View Packages
                </Button>
              </div>
            </div>
          </div>
          
          {/* Sidebar Footer */}
          <div className="p-4 border-t border-electric/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-electric/20 flex items-center justify-center text-white text-xs font-semibold">
                  DC
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Demo Client</p>
                  <p className="text-gray-400 text-xs">demo@example.com</p>
                </div>
              </div>
              <div className="flex gap-1">
                <Tooltip text="Settings">
                  <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                    <Settings size={16} />
                  </Button>
                </Tooltip>
                <Tooltip text="Logout">
                  <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white" onClick={handleLogout}>
                    <LogOut size={16} />
                  </Button>
                </Tooltip>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-x-hidden overflow-y-auto bg-dark">
        {/* Top Bar */}
        <div className="sticky top-0 z-30 flex items-center justify-between p-4 bg-dark-lighter border-b border-electric/10">
          <div className="flex items-center gap-3">
            <Button
              onClick={toggleSidebar}
              variant="ghost"
              size="icon"
              className="mr-1 text-white hover:text-electric hover:bg-transparent"
            >
              <Menu size={20} />
            </Button>
            <h1 className="text-xl font-bold text-white">Client Dashboard</h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-blue-500/20 border border-blue-400/40 text-blue-300 text-xs font-medium">
              Demo preview
            </span>
          </div>
          <div>
            <Link to={marketPath}>
              <Button 
                variant="ghost" 
                className="text-gray-400 hover:text-white hover:bg-dark-light"
              >
                Back to Website
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Page Content */}
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
