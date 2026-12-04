
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ModernSidebar from '@/components/dashboard/ModernSidebar';

const UpgradePage = () => {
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
            <h1 className="text-xl font-bold text-white">Upgrade to Premium</h1>
          </div>
          
          <Link to="/dashboard">
            <Button variant="ghost" className="text-gray-400 hover:text-white">
              <ArrowLeft size={16} className="mr-2" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
        
        <div className="p-4 sm:p-6">
          {/* Upgrade Header */}
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-2">Upgrade Your AdGet Experience</h2>
            <p className="text-gray-400 max-w-xl mx-auto">Choose the plan that works best for your business needs and scale as you grow.</p>
          </div>
          
          {/* Pricing Plans */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Starter Plan */}
            <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-6 hover:border-blue-600/50 transition duration-300">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white">Starter</h3>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-white">AED 199</span>
                  <span className="text-gray-400">/month</span>
                </div>
                <p className="text-gray-400 mt-2">Perfect for beginners</p>
              </div>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">Up to 5 active projects</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">Basic analytics</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">Content calendar</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">Email support</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">5GB storage</span>
                </li>
              </ul>
              
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                <CreditCard size={16} className="mr-2" />
                Subscribe Now
              </Button>
            </div>
            
            {/* Pro Plan */}
            <div className="bg-[#0f0f0f] border border-blue-600/30 rounded-lg p-6 shadow-lg shadow-blue-900/20 relative hover:border-blue-600 transition duration-300 transform hover:-translate-y-1">
              <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs px-3 py-1 rounded-bl-lg">
                Most Popular
              </div>
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white">Pro</h3>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-white">AED 399</span>
                  <span className="text-gray-400">/month</span>
                </div>
                <p className="text-gray-400 mt-2">Best for growing businesses</p>
              </div>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">Everything in Starter</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">Unlimited projects</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">Advanced analytics</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">Priority support</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">20GB storage</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">Video feedback tool</span>
                </li>
              </ul>
              
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                <CreditCard size={16} className="mr-2" />
                Subscribe Now
              </Button>
            </div>
            
            {/* Enterprise Plan */}
            <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-6 hover:border-blue-600/50 transition duration-300">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white">Enterprise</h3>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-white">AED 949</span>
                  <span className="text-gray-400">/month</span>
                </div>
                <p className="text-gray-400 mt-2">For large organizations</p>
              </div>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">Everything in Pro</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">Dedicated account manager</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">Custom branding</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">24/7 phone support</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">100GB storage</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">API access</span>
                </li>
              </ul>
              
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                <CreditCard size={16} className="mr-2" />
                Subscribe Now
              </Button>
            </div>
          </div>
          
          {/* FAQ Section */}
          <div className="mt-16 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h3>
            
            <div className="space-y-6">
              <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-5">
                <h4 className="text-white font-medium mb-2">Can I upgrade or downgrade at any time?</h4>
                <p className="text-gray-400">Yes, you can upgrade your plan at any time. Downgrades will take effect at the end of your current billing cycle.</p>
              </div>
              
              <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-5">
                <h4 className="text-white font-medium mb-2">What payment methods do you accept?</h4>
                <p className="text-gray-400">We accept all major credit cards, including Visa, MasterCard, and American Express. We also accept PayPal.</p>
              </div>
              
              <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-5">
                <h4 className="text-white font-medium mb-2">Is there a free trial available?</h4>
                <p className="text-gray-400">Yes, we offer a 14-day free trial on all our premium plans. No credit card required to start.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpgradePage;
