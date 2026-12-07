import React from 'react';
import { ArrowLeft, Calendar, FolderOpen, LayoutGrid } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { BRAND_NAME } from '@/data/site';

interface PortalShellProps {
  children: React.ReactNode;
}

const portalTabs = [
  { to: '/dashboard/', label: 'This month', icon: LayoutGrid, end: true },
  { to: '/dashboard/calendar/', label: 'Calendar', icon: Calendar, end: false },
  { to: '/dashboard/files/', label: 'Files', icon: FolderOpen, end: false },
];

const PortalShell: React.FC<PortalShellProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-brand-abyss text-white flex flex-col">
      <header className="sticky top-0 z-40 bg-brand-navy/90 backdrop-blur-lg border-b border-brand-cyan/20">
        <div className="container mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 shrink-0">
            <Link to="/" aria-label={`${BRAND_NAME} home`} className="shrink-0">
              <picture>
                <source srcSet="/images/logo-full.webp" type="image/webp" />
                <img
                  src="/images/logo-full.png"
                  alt={BRAND_NAME}
                  width={813}
                  height={329}
                  className="h-8 w-auto"
                />
              </picture>
            </Link>

            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-brand-cyan/15 border border-brand-cyan/40 text-brand-cyan text-xs font-semibold whitespace-nowrap">
              Demo preview
            </span>
          </div>

          <nav
            aria-label="Client portal navigation"
            className="flex items-center gap-1.5 order-3 w-full md:order-2 md:w-auto overflow-x-auto pb-1 md:pb-0"
          >
            {portalTabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <NavLink
                  key={tab.to}
                  to={tab.to}
                  end={tab.end}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'bg-brand-cyan text-brand-abyss font-semibold shadow-[0_0_16px_rgba(63,214,255,0.28)]'
                        : 'text-brand-mist hover:text-white hover:bg-brand-abyss/60 border border-transparent hover:border-brand-cyan/20'
                    }`
                  }
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{tab.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <Link
            to="/"
            className="order-2 md:order-3 inline-flex items-center gap-1.5 text-sm font-medium text-brand-mist hover:text-brand-cyan transition-colors whitespace-nowrap shrink-0 py-1.5"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to site</span>
          </Link>
        </div>
      </header>

      <main id="main-content" className="flex-1 container mx-auto px-4 py-8 md:py-10 max-w-5xl">
        {children}
      </main>
    </div>
  );
};

export default PortalShell;
