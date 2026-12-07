import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown, MenuIcon, MessageCircle, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { BRAND_NAME, WHATSAPP_URL } from '@/data/site';
import { services } from '@/data/services';

const navItems = [
  { id: 'services', label: 'Services', hasDropdown: true },
  { id: 'portfolio', label: 'Work' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 h-[72px] w-full z-50">
      {/* Separate backdrop bar so fixed mobile drawer is never clipped by backdrop-filter */}
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-0 transition-all duration-300 pointer-events-none border-b',
          isScrolled
            ? 'bg-brand-abyss/90 backdrop-blur-lg border-brand-cyan/20 shadow-[0_8px_30px_rgba(2,9,17,0.75)]'
            : 'bg-brand-abyss/75 backdrop-blur-md border-brand-cyan/10'
        )}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-brand-cyan focus:text-brand-abyss focus:rounded-md focus:font-semibold"
      >
        Skip to main content
      </a>

      <div className="container mx-auto px-4 h-full flex items-center justify-between gap-4 md:gap-8 relative z-10">
        {/* Brand Logo */}
        <a
          href={isHome ? '#home' : '/'}
          className="flex items-center group relative z-50 shrink-0"
          aria-label={`${BRAND_NAME} home`}
        >
          <picture>
            <source srcSet="/images/logo-full.webp" type="image/webp" />
            <img
              src="/images/logo-full.png"
              alt={BRAND_NAME}
              width={813}
              height={329}
              className="h-9 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </picture>
        </a>

        {/* Primary Navigation */}
        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={cn(
            'fixed inset-0 bg-brand-abyss/98 backdrop-blur-xl z-40 flex flex-col items-center justify-center transition-all duration-300 ease-in-out overflow-y-auto py-20 md:py-0 md:overflow-visible',
            'md:static md:inset-auto md:bg-transparent md:backdrop-blur-none md:flex-row md:flex-1 md:justify-center md:opacity-100 md:pointer-events-auto md:z-auto',
            mobileMenuOpen
              ? 'opacity-100 pointer-events-auto'
              : 'opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto'
          )}
        >
          <ul className="flex flex-col md:flex-row items-center gap-6 md:gap-6 lg:gap-8">
            {navItems.map((item) =>
              item.hasDropdown ? (
                <li key={item.id} className="relative group text-center md:text-left">
                  <a
                    href={isHome ? `#${item.id}` : `/#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center gap-1 text-white hover:text-brand-cyan transition-colors duration-200 text-xl md:text-sm font-medium whitespace-nowrap shrink-0 relative py-1"
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={14} className="hidden md:inline-block text-brand-mist group-hover:text-brand-cyan" aria-hidden="true" />
                    <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-brand-cyan transition-all duration-300 group-hover:w-full" />
                  </a>

                  <ul
                    aria-label="Services pages"
                    className={cn(
                      'mt-2 space-y-1.5 text-sm md:space-y-0 md:mt-0',
                      'md:absolute md:left-0 md:top-full md:pt-3 md:w-72',
                      'md:opacity-0 md:pointer-events-none md:group-hover:opacity-100 md:group-hover:pointer-events-auto md:group-focus-within:opacity-100 md:group-focus-within:pointer-events-auto md:transition-opacity md:duration-200'
                    )}
                  >
                    <div className="md:bg-brand-navy md:border md:border-brand-cyan/20 md:rounded-xl md:p-2 md:shadow-2xl">
                      {services.map((service) => (
                        <li key={service.slug}>
                          <Link
                            to={service.path}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-3 py-2 rounded-lg text-brand-mist hover:text-white hover:bg-brand-cyan/10 transition-colors text-sm"
                          >
                            {service.title}
                          </Link>
                        </li>
                      ))}
                    </div>
                  </ul>
                </li>
              ) : (
                <li key={item.id}>
                  <a
                    href={isHome ? `#${item.id}` : `/#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-white hover:text-brand-cyan transition-colors duration-200 text-xl md:text-sm font-medium whitespace-nowrap shrink-0 relative group py-1"
                  >
                    {item.label}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-brand-cyan transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              )
            )}
            <li className="md:hidden pt-2">
              <Link
                to="/dashboard/login/"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center rounded-full border border-brand-cyan/35 hover:border-brand-cyan text-white hover:text-brand-cyan transition-colors duration-200 text-base font-medium px-6 py-2.5 whitespace-nowrap"
              >
                Client login
              </Link>
            </li>
          </ul>
        </nav>

        {/* Right slot: empty language switcher container + Client login ghost link + primary pill + mobile menu button */}
        <div className="flex items-center gap-2.5 sm:gap-3 relative z-50 shrink-0">
          <div id="language-switcher-slot" className="hidden sm:flex items-center min-w-[1px]" aria-hidden="true" />

          <Link
            to="/dashboard/login/"
            className="hidden md:inline-flex items-center justify-center rounded-full border border-brand-cyan/30 hover:border-brand-cyan text-white hover:text-brand-cyan font-medium text-xs sm:text-sm px-4 py-2 transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Client login
          </Link>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 transition-all duration-200 whitespace-nowrap shrink-0 shadow-[0_0_18px_rgba(63,214,255,0.28)] hover:shadow-[0_0_24px_rgba(63,214,255,0.45)]"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>Let&apos;s talk</span>
          </a>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-white hover:text-brand-cyan hover:bg-brand-navy/60 transition-colors"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="primary-navigation"
          >
            {mobileMenuOpen ? <X size={22} aria-hidden="true" /> : <MenuIcon size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;