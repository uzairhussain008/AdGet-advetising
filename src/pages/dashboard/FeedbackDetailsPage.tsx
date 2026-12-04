
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, User, Clock, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ModernSidebar from '@/components/dashboard/ModernSidebar';

const FeedbackDetailsPage = () => {
  const { feedbackId } = useParams();
  
  // Mock feedback data
  const feedback = {
    id: feedbackId,
    text: feedbackId === "1" 
      ? "The new Instagram post design looks great! Ready for posting." 
      : "Please provide feedback on the Facebook cover image options.",
    daysAgo: feedbackId === "1" ? 2 : 5,
    author: "Sarah Miller",
    position: "Art Director",
    status: feedbackId === "1" ? "Approved" : "Awaiting Feedback",
    responses: [
      {
        id: 1,
        text: "Thanks for the feedback. I've made the requested adjustments to the color palette.",
        author: "John Davis",
        position: "Graphic Designer",
        daysAgo: 1
      }
    ],
    project: feedbackId === "1" ? "Instagram Campaign" : "Facebook Ads Design"
  };
  
  return (
    <div className="flex flex-col md:flex-row h-screen bg-[#000000]">
      {/* Sidebar */}
      <ModernSidebar />
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto ml-0 md:ml-64">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 bg-[#0a0a0a] border-b border-[#1a1a1a] p-4 flex items-center justify-between pl-16 md:pl-4">
          <div className="flex items-center">
            <img 
              src="/lovable-uploads/756c5a6b-b54b-491e-9d84-8635b4b6785e.png" 
              alt="AdGet" 
              className="h-6 mr-2"
            />
            <h1 className="text-xl font-bold text-white">Feedback Details</h1>
          </div>
          
          <Link to="/dashboard">
            <Button variant="ghost" className="text-gray-400 hover:text-white">
              <ArrowLeft size={16} className="mr-2" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
        
        <div className="p-4 sm:p-6">
          {/* Feedback Header */}
          <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-5 mb-6">
            <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
              <div>
                <div className="flex items-center mb-2">
                  <div className="h-10 w-10 rounded-full bg-blue-600/20 flex items-center justify-center text-white mr-3">
                    <User size={20} />
                  </div>
                  <div>
                    <h3 className="text-white font-medium">{feedback.author}</h3>
                    <p className="text-xs text-gray-400">{feedback.position}</p>
                  </div>
                </div>
                <div className="flex items-center text-xs text-gray-400">
                  <Clock size={12} className="mr-1" />
                  <span>{feedback.daysAgo} days ago</span>
                  <span className="mx-2">•</span>
                  <span>Project: {feedback.project}</span>
                </div>
              </div>
              
              <div>
                <span className={`inline-block px-3 py-1 rounded-full text-xs ${
                  feedback.status === "Approved" 
                    ? "bg-green-500/20 text-green-300" 
                    : "bg-yellow-500/20 text-yellow-300"
                }`}>
                  {feedback.status}
                </span>
              </div>
            </div>
            
            <div className="bg-[#1a1a1a] p-4 rounded-md mb-4">
              <p className="text-white">{feedback.text}</p>
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" className="border-[#1a1a1a] text-gray-300 hover:bg-[#1a1a1a]">
                <ThumbsUp size={14} className="mr-1" />
                Approve
              </Button>
              <Button variant="outline" className="border-[#1a1a1a] text-gray-300 hover:bg-[#1a1a1a]">
                <ThumbsDown size={14} className="mr-1" />
                Request Changes
              </Button>
            </div>
          </div>
          
          {/* Responses */}
          <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-5 mb-6">
            <h3 className="text-lg font-medium text-white mb-4">Responses</h3>
            
            {feedback.responses.map((response) => (
              <div key={response.id} className="mb-4">
                <div className="flex items-center mb-2">
                  <div className="h-8 w-8 rounded-full bg-green-600/20 flex items-center justify-center text-white mr-3">
                    <User size={16} />
                  </div>
                  <div>
                    <h4 className="text-white text-sm font-medium">{response.author}</h4>
                    <p className="text-xs text-gray-400">{response.position}</p>
                  </div>
                  <div className="ml-auto text-xs text-gray-400">
                    <Clock size={12} className="inline mr-1" />
                    {response.daysAgo} day ago
                  </div>
                </div>
                <div className="ml-11 bg-[#1a1a1a] p-3 rounded-md">
                  <p className="text-gray-300 text-sm">{response.text}</p>
                </div>
              </div>
            ))}
            
            <div className="mt-6">
              <h4 className="text-white font-medium mb-3">Add Response</h4>
              <textarea 
                className="w-full bg-[#1a1a1a] rounded-md p-3 text-white resize-none focus:outline-none focus:ring-1 focus:ring-blue-600" 
                rows={4}
                placeholder="Type your response here..."
              />
              <div className="mt-3 flex justify-end">
                <Button className="bg-blue-600 hover:bg-blue-700">Send Response</Button>
              </div>
            </div>
          </div>
          
          {/* Attachments */}
          <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-5">
            <h3 className="text-lg font-medium text-white mb-4">Attachments</h3>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="bg-[#1a1a1a] p-4 rounded-md flex items-center justify-center border border-[#2a2a2a] hover:border-blue-600 transition-colors cursor-pointer">
                <p className="text-center text-gray-400">+ Upload Attachment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackDetailsPage;
