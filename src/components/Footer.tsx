import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { socialLinks } from '@/data/socialLinks';
import {
  WHATSAPP_URL,
  WHATSAPP_DISPLAY,
  CONTACT_EMAIL,
  SUPPORT_HOURS,
  DELIVERY_TIME_NOTE,
} from '@/data/site';
import { servicesData } from '@/data/servicesData';
import SocialIcon from '@/components/SocialIcon';
import { useMarket } from '@/hooks/use-market';

const Footer = () => {
  const { marketPath } = useMarket();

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
                alt="AdGet Advertising"
                width={240}
                height={240}
                loading="lazy"
                className="h-20 w-auto"
              />
            </div>
            <p className="text-gray-300 mb-4">
              Helping brands grow through creative impact. Fast delivery. Creative quality. Affordable growth.
            </p>
            <p className="text-xs text-gray-300 mb-4">
              {DELIVERY_TIME_NOTE}.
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
            <h3 className="text-lg font-bold text-white mb-4">Services</h3>
            <ul className="space-y-2">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={service.path}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {service.name}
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
              <li className="pt-2 text-xs text-gray-300">
                <span className="text-white font-medium">{SUPPORT_HOURS.ae.label}:</span>{' '}
                {SUPPORT_HOURS.ae.timeZone} — {SUPPORT_HOURS.ae.hours}
              </li>
              <li className="text-xs text-gray-300">
                <span className="text-white font-medium">{SUPPORT_HOURS.us.label}:</span>{' '}
                {SUPPORT_HOURS.us.timeZone} — {SUPPORT_HOURS.us.hours}
              </li>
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
                <Link to="/ae" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  UAE Market (/ae)
                </Link>
              </li>
              <li>
                <Link to="/us" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  US Market (/us)
                </Link>
              </li>
              <li>
                <a href={`${marketPath}#how-it-works`} className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  How It Works
                </a>
              </li>
              <li>
                <a href={`${marketPath}#packages`} className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Packages
                </a>
              </li>
              <li>
                <a href={`${marketPath}#faq`} className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  FAQ
                </a>
              </li>
              <li>
                <a href={`${marketPath}#contact`} className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Contact Us
                </a>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Terms of Service
                </Link>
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
