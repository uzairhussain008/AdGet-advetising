
import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  
  return (
    <footer className="bg-dark-lighter py-12 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              {/* Increased logo size in footer */}
              <img 
                src="/lovable-uploads/fca6d227-0f99-427c-af47-662cd3a6ece5.png" 
                alt="AdGet Advertising" 
                className="h-20 w-auto" 
              />
            </div>
            <p className="text-gray-400 mb-4">
              Helping brands grow through creative impact. Fast delivery. Creative quality. Affordable growth.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              {['Social Media Design', 'Social Media Management', 'Video Editing', 'Logo & Branding', 'Website Design', 'Marketing Campaigns'].map(service => (
                <li key={service}>
                  <a href="#services" className="text-gray-400 hover:text-blue-800 transition-colors duration-200">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Connect</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://wa.me/971545391457" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-800 transition-colors duration-200">
                  WhatsApp: +971 54 539 1457
                </a>
              </li>
              <li>
                <a href="mailto:adget.advertising@gmail.com" className="text-gray-400 hover:text-blue-800 transition-colors duration-200">
                  Email: adget.advertising@gmail.com
                </a>
              </li>
              <li>
                <a href="https://www.behance.net/adgetadvertising" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-800 transition-colors duration-200">
                  Behance Portfolio
                </a>
              </li>
            </ul>
          </div>
          
          <div className="relative">
            <button onClick={scrollToTop} aria-label="Back to top" className="absolute right-0 top-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200 bg-blue-800 hover:bg-blue-700">
              <ArrowUp size={18} className="text-white" />
            </button>
            <h4 className="text-lg font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-800 transition-colors duration-200">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-800 transition-colors duration-200">
                  Terms of Service
                </a>
              </li>
            </ul>
            <p className="text-gray-400 mt-8">
              © {new Date().getFullYear()} AdGet Advertising. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
