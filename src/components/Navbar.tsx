import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { MenuIcon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';
import { useMarket } from '@/hooks/use-market';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'packages', label: 'Packages' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { market, marketPath } = useMarket();
  const isMarketHome = location.pathname === '/ae' || location.pathname === '/us';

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
        {isMarketHome ? (
          <a href="#home" className="flex items-center group relative z-50">
            <img
              src="/images/logo-navbar.webp"
              alt="AdGet Advertising"
              width={320}
              height={206}
              className="h-[3.2rem] md:h-[3.8rem] w-auto transition-transform duration-300 group-hover:scale-105"
            />
          </a>
        ) : (
          <Link to={marketPath} className="flex items-center group relative z-50">
            <img
              src="/images/logo-navbar.webp"
              alt="AdGet Advertising"
              width={320}
              height={206}
              className="h-[3.2rem] md:h-[3.8rem] w-auto transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
        )}

        {/* Single responsive navigation (inline on desktop, full-screen drawer on mobile) */}
        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={cn(
            'fixed inset-0 bg-dark/95 backdrop-blur-lg z-40 flex flex-col items-center justify-center transition-all duration-300 ease-in-out',
            'md:static md:inset-auto md:bg-transparent md:backdrop-blur-none md:flex-row md:flex-1 md:justify-center md:opacity-100 md:pointer-events-auto md:z-auto',
            mobileMenuOpen
              ? 'opacity-100 pointer-events-auto'
              : 'opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto'
          )}
        >
          <ul className="flex flex-col md:flex-row items-center gap-6 md:gap-5 lg:gap-7">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={isMarketHome ? `#${item.id}` : `${marketPath}#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-200 hover:text-blue-400 transition-colors duration-200 text-xl md:text-sm md:uppercase tracking-wider relative group py-1"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Market Switcher (AE / US), Dashboard CTA & Mobile menu toggle */}
        <div className="flex items-center gap-2 sm:gap-3 relative z-50">
          <div
            role="group"
            aria-label="Select market"
            className="inline-flex items-center rounded-md border border-white/15 bg-dark-lighter/80 p-0.5 text-xs font-semibold"
          >
            <Link
              to="/ae"
              aria-current={market === 'ae' ? 'page' : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'px-2.5 py-1 rounded transition-colors',
                market === 'ae'
                  ? 'bg-blue-700 text-white'
                  : 'text-gray-300 hover:text-white'
              )}
            >
              AE
            </Link>
            <Link
              to="/us"
              aria-current={market === 'us' ? 'page' : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'px-2.5 py-1 rounded transition-colors',
                market === 'us'
                  ? 'bg-blue-700 text-white'
                  : 'text-gray-300 hover:text-white'
              )}
            >
              US
            </Link>
          </div>

          <Button
            asChild
            variant="outline"
            className="bg-transparent border border-electric hover:bg-electric/10 text-white text-xs sm:text-sm px-3 sm:px-4"
          >
            <Link to="/dashboard">Client Dashboard</Link>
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