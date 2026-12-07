import React from 'react';
import { ArrowLeft, Calendar, FolderOpen, LayoutGrid, LogOut, ShieldCheck } from 'lucide-react';
import { Link, Navigate, NavLink, useNavigate } from 'react-router-dom';
import { BRAND_NAME } from '@/data/site';
import { usePortalAuth } from '@/hooks/usePortalAuth';
import { useToast } from '@/hooks/use-toast';

interface PortalShellProps {
  children: React.ReactNode;
}

const basePortalTabs = [
  { to: '/dashboard/', label: 'This month', icon: LayoutGrid, end: true },
  { to: '/dashboard/calendar/', label: 'Calendar', icon: Calendar, end: false },
  { to: '/dashboard/files/', label: 'Files', icon: FolderOpen, end: false },
];

const PortalShellSkeleton: React.FC = () => (
  <div className="space-y-6 animate-pulse" aria-busy="true" aria-label="Loading portal">
    <div className="h-16 rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <div className="h-32 rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
      <div className="h-32 rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
      <div className="h-32 rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
    </div>
    <div className="h-56 rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
  </div>
);

const PortalShell: React.FC<PortalShellProps> = ({ children }) => {
  const { isDemoMode, loading, session, profile, signOut } = usePortalAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  if (!isDemoMode && !loading && !session) {
    return <Navigate to="/dashboard/login/" replace />;
  }

  const tabs =
    !isDemoMode && profile?.role === 'admin'
      ? [...basePortalTabs, { to: '/dashboard/admin/', label: 'Admin', icon: ShieldCheck, end: false }]
      : basePortalTabs;

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: 'Signed out',
      description: 'You have been signed out of the client portal.',
    });
    navigate('/dashboard/login/', { replace: true });
  };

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

            {isDemoMode && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-brand-cyan/15 border border-brand-cyan/40 text-brand-cyan text-xs font-semibold whitespace-nowrap">
                Demo preview
              </span>
            )}
          </div>

          <nav
            aria-label="Client portal navigation"
            className="flex items-center gap-1.5 order-3 w-full md:order-2 md:w-auto overflow-x-auto pb-1 md:pb-0"
          >
            {tabs.map((tab) => {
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

          <div className="order-2 md:order-3 flex items-center gap-3 shrink-0">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-mist hover:text-brand-cyan transition-colors whitespace-nowrap py-1.5"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to site</span>
            </Link>

            {!isDemoMode && session && (
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-brand-cyan/30 text-xs font-semibold text-white hover:border-brand-cyan hover:text-brand-cyan transition-colors whitespace-nowrap"
              >
                <LogOut size={13} aria-hidden="true" />
                <span>Sign out</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1 container mx-auto px-4 py-8 md:py-10 max-w-5xl">
        {!isDemoMode && loading ? <PortalShellSkeleton /> : children}
      </main>
    </div>
  );
};

export default PortalShell;
