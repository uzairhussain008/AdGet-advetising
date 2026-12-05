import React from 'react';
import { ArrowUp } from 'lucide-react';
import { socialLinks, WHATSAPP_URL, WHATSAPP_DISPLAY, CONTACT_EMAIL } from '@/data/socialLinks';
import SocialIcon from '@/components/SocialIcon';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-dark-lighter py-12 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <img
                src="/lovable-uploads/fca6d227-0f99-427c-af47-662cd3a6ece5.png"
                alt="AdGet Advertising"
                width={1920}
                height={1920}
                loading="lazy"
                className="h-20 w-auto"
              />
            </div>
            <p className="text-gray-300 mb-4">
              Helping brands grow through creative impact. Fast delivery. Creative quality. Affordable growth.
            </p>
            <div className="flex items-center gap-3 mt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-blue-400 hover:bg-blue-600/20 transition-colors duration-200"
                >
                  <SocialIcon name={social.name} size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-4">Services</h2>
            <ul className="space-y-2">
              {[
                'Social Media Design',
                'Social Media Management',
                'Video Editing',
                'Logo & Branding',
                'Website Design',
                'Marketing Campaigns',
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-4">Connect</h2>
            <ul className="space-y-2">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                >
                  Email: {CONTACT_EMAIL}
                </a>
              </li>
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {social.name}: {social.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="absolute right-0 top-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200 bg-blue-700 hover:bg-blue-600"
            >
              <ArrowUp size={18} className="text-white" aria-hidden="true" />
            </button>
            <h2 className="text-lg font-bold text-white mb-4">Quick Links</h2>
            <ul className="space-y-2">
              <li>
                <a href="#how-it-works" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#packages" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Packages
                </a>
              </li>
              <li>
                <a href="#faq" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Contact Us
                </a>
              </li>
            </ul>
            <p className="text-gray-300 mt-8 text-sm">
              © {new Date().getFullYear()} AdGet Advertising. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
