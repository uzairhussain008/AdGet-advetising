import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown, MenuIcon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';
import { BRAND_NAME } from '@/data/site';
import { services } from '@/data/services';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services', hasDropdown: true },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'portfolio', label: 'Portfolio' },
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
      setIsScrolled(window.scrollY > 20);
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
    <header
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300 ease-in-out',
        isScrolled ? 'py-3' : 'py-5'
      )}
    >
      {/* Background bar kept separate so fixed mobile nav is not clipped by backdrop-filter */}
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-0 transition-all duration-300 pointer-events-none',
          isScrolled
            ? 'bg-dark/80 backdrop-blur-lg shadow-sm border-b border-electric/10'
            : 'bg-transparent'
        )}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-md focus:font-medium focus:outline-none focus:ring-2 focus:ring-blue-300"
      >
        Skip to main content
      </a>

      <div className="container mx-auto px-4 flex items-center justify-between relative z-10 gap-3">
        {/* Logo */}
        <a href={isHome ? '#home' : '/'} className="flex items-center group relative z-50">
          <img
            src="/images/logo-navbar.webp"
            alt={BRAND_NAME}
            width={320}
            height={206}
            className="h-[3.2rem] md:h-[3.8rem] w-auto transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        {/* Single responsive navigation (inline on desktop, full-screen drawer on mobile) */}
        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={cn(
            'fixed inset-0 bg-dark/95 backdrop-blur-lg z-40 flex flex-col items-center justify-center transition-all duration-300 ease-in-out overflow-y-auto py-16 md:py-0 md:overflow-visible',
            'md:static md:inset-auto md:bg-transparent md:backdrop-blur-none md:flex-row md:flex-1 md:justify-center md:opacity-100 md:pointer-events-auto md:z-auto',
            mobileMenuOpen
              ? 'opacity-100 pointer-events-auto'
              : 'opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto'
          )}
        >
          <ul className="flex flex-col md:flex-row items-center gap-5 md:gap-5 lg:gap-7">
            {navItems.map((item) =>
              item.hasDropdown ? (
                <li key={item.id} className="relative group text-center md:text-left">
                  <a
                    href={isHome ? `#${item.id}` : `/#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center gap-1 text-gray-200 hover:text-blue-400 transition-colors duration-200 text-xl md:text-sm md:uppercase tracking-wider relative py-1"
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={14} className="hidden md:inline-block" aria-hidden="true" />
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
                  </a>

                  <ul
                    aria-label="Services pages"
                    className={cn(
                      'mt-2 space-y-1.5 text-sm md:space-y-0 md:mt-0',
                      'md:absolute md:left-0 md:top-full md:pt-3 md:w-72',
                      'md:opacity-0 md:pointer-events-none md:group-hover:opacity-100 md:group-hover:pointer-events-auto md:group-focus-within:opacity-100 md:group-focus-within:pointer-events-auto md:transition-opacity md:duration-200'
                    )}
                  >
                    <div className="md:bg-dark-lighter md:border md:border-white/10 md:rounded-lg md:p-2 md:shadow-xl">
                      {services.map((service) => (
                        <li key={service.slug}>
                          <Link
                            to={service.path}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-3 py-1.5 md:py-2 rounded text-gray-300 hover:text-white hover:bg-white/5 transition-colors text-sm"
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
                    className="text-gray-200 hover:text-blue-400 transition-colors duration-200 text-xl md:text-sm md:uppercase tracking-wider relative group py-1"
                  >
                    {item.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>

        {/* Dashboard CTA & Mobile menu toggle */}
        <div className="flex items-center gap-2 sm:gap-3 relative z-50">
          <Button
            asChild
            variant="outline"
            className="bg-transparent border border-electric hover:bg-electric/10 text-white text-xs sm:text-sm px-3 sm:px-4"
          >
            <Link to="/dashboard/">Client Dashboard</Link>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="md:hidden text-white hover:text-blue-400 hover:bg-transparent"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="primary-navigation"
          >
            {mobileMenuOpen ? <X size={24} aria-hidden="true" /> : <MenuIcon size={24} aria-hidden="true" />}
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;