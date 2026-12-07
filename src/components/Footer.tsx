import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { allSocialLinks } from '@/data/socialLinks';
import {
  BRAND_NAME,
  WHATSAPP_URL,
  WHATSAPP_DISPLAY,
  CONTACT_EMAIL,
  FOOTER_SERVING_LINE,
} from '@/data/site';
import { services } from '@/data/services';
import SocialIcon from '@/components/SocialIcon';
import { Tooltip } from '@/components/ui/tooltip';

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
                src="/images/logo-footer.webp"
                alt={BRAND_NAME}
                width={240}
                height={240}
                loading="lazy"
                className="h-20 w-auto"
              />
            </div>
            <p className="text-gray-300 mb-3">
              Helping brands grow through creative impact.
            </p>
            <p className="text-sm text-blue-300 font-medium mb-4">
              {FOOTER_SERVING_LINE}
            </p>
            <div className="flex items-center gap-3 mt-4">
              {allSocialLinks.map((social) =>
                social.href ? (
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
                ) : (
                  <Tooltip key={social.name} text="Link coming soon">
                    <span
                      tabIndex={0}
                      role="img"
                      aria-label={`${social.name}: Link coming soon`}
                      className="w-9 h-9 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center text-gray-500 cursor-not-allowed"
                    >
                      <SocialIcon name={social.name} size={16} />
                    </span>
                  </Tooltip>
                )
              )}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={service.path}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4">Connect</h3>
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
              {allSocialLinks.map((social) => (
                <li key={social.name}>
                  {social.href ? (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                    >
                      {social.name}: {social.handle}
                    </a>
                  ) : (
                    <Tooltip text="Link coming soon">
                      <span
                        tabIndex={0}
                        className="text-gray-500 cursor-not-allowed inline-block"
                      >
                        {social.name}: Link coming soon
                      </span>
                    </Tooltip>
                  )}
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
            <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <a href="/#how-it-works" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  How It Works
                </a>
              </li>
              <li>
                <a href="/#portfolio" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="/#pricing" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Pricing
                </a>
              </li>
              <li>
                <a href="/#faq" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/#contact" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Contact Us
                </a>
              </li>
              <li>
                <Link to="/privacy/" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms/" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Terms of Service
                </Link>
              </li>
            </ul>
            <p className="text-gray-300 mt-8 text-sm">
              © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
