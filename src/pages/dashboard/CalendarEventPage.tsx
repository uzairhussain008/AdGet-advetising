
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Map, Users, Edit, Trash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ModernSidebar from '@/components/dashboard/ModernSidebar';

const CalendarEventPage = () => {
  const { eventId } = useParams();
  
  // Neutral demo event data
  const event = {
    id: eventId,
    title: eventId === "1" ? "Instagram Story (Sample)" : 
           eventId === "2" ? "Facebook Post (Sample)" : "Reel Cut (Sample)",
    description: eventId === "1" ? "Product showcase" : 
                 eventId === "2" ? "Seasonal promotion" : "Short-form edit",
    month: "DAY",
    day: eventId === "1" ? "01" : 
         eventId === "2" ? "05" : "10",
    year: "Sample schedule",
    time: "Sample time slot",
    location: "Client Portal",
    attendees: ["Demo Client", "Creative Team (Demo)"],
    notes: "Sample schedule entry showing how upcoming deliverables are tracked in the portal."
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
            <h1 className="text-xl font-bold text-white">Calendar Event</h1>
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
          {/* Event Header */}
          <div className="flex flex-col sm:flex-row gap-6 mb-6">
            <div className="sm:min-w-28 h-24 px-3 bg-blue-600/20 rounded-md flex flex-col items-center justify-center">
              <span className="text-blue-400 text-xs font-bold">{event.month}</span>
              <span className="text-2xl text-white font-bold">{event.day}</span>
              <span className="text-[11px] text-gray-300">{event.year}</span>
            </div>
            
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-2xl font-bold text-white">{event.title}</h2>
                <div className="flex gap-2">
                  <Button variant="outline" className="border-[#1a1a1a] text-gray-300 hover:bg-[#1a1a1a]">
                    <Edit size={14} className="mr-1" />
                    Edit
                  </Button>
                  <Button variant="outline" className="border-red-900/30 text-red-400 hover:bg-red-900/20">
                    <Trash size={14} className="mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
              <p className="text-gray-400 mt-1">{event.description}</p>
            </div>
          </div>
          
          {/* Event Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="md:col-span-2">
              <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-5 mb-6">
                <h3 className="text-lg font-medium text-white mb-4">Event Details</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start">
                    <Calendar size={18} className="text-gray-400 mr-4 mt-1" />
                    <div>
                      <p className="text-xs text-gray-500 mb-1">DATE & TIME</p>
                      <p className="text-white">{event.month} {event.day}, {event.year}</p>
                      <p className="text-gray-300 text-sm">{event.time}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Map size={18} className="text-gray-400 mr-4 mt-1" />
                    <div>
                      <p className="text-xs text-gray-500 mb-1">LOCATION</p>
                      <p className="text-white">{event.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Users size={18} className="text-gray-400 mr-4 mt-1" />
                    <div>
                      <p className="text-xs text-gray-500 mb-1">ATTENDEES</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {event.attendees.map((person, index) => (
                          <span key={index} className="bg-[#1a1a1a] text-white text-xs px-2 py-1 rounded">
                            {person}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-5">
                <h3 className="text-lg font-medium text-white mb-4">Notes</h3>
                <p className="text-gray-300">{event.notes}</p>
                <div className="mt-4">
                  <Button variant="outline" className="border-[#1a1a1a] text-gray-300 hover:bg-[#1a1a1a]">
                    Edit Notes
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Right Column */}
            <div>
              <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-5">
                <h3 className="text-lg font-medium text-white mb-4">Actions</h3>
                <div className="space-y-3">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Add to Calendar
                  </Button>
                  <Button variant="outline" className="w-full border-[#1a1a1a] text-gray-300 hover:bg-[#1a1a1a]">
                    Share Event
                  </Button>
                  <Button variant="outline" className="w-full border-[#1a1a1a] text-gray-300 hover:bg-[#1a1a1a]">
                    Set Reminder
                  </Button>
                </div>
                
                <div className="mt-6">
                  <h4 className="text-white font-medium mb-3">Related Content</h4>
                  <div className="bg-[#1a1a1a] p-3 rounded-md hover:bg-[#222] cursor-pointer">
                    <p className="text-white text-sm">Social Media Assets</p>
                    <p className="text-gray-400 text-xs mt-1">View design files</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarEventPage;
