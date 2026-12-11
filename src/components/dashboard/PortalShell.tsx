import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  FolderOpen,
  HelpCircle,
  LayoutGrid,
  LogOut,
  Mail,
  MessageCircle,
  ShieldCheck,
  User,
} from 'lucide-react';
import { Link, Navigate, NavLink, useNavigate } from 'react-router-dom';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { demoPortalProfile } from '@/data/demoPortal';
import { BRAND_NAME } from '@/data/site';
import { usePortalAuth } from '@/hooks/usePortalAuth';
import { useToast } from '@/hooks/use-toast';
import { useI18n } from '@/i18n/useI18n';
import { buildPortalHelpLinks } from '@/lib/portalHelp';

interface PortalShellProps {
  children: React.ReactNode;
}

const basePortalTabs = [
  { to: '/dashboard/', labelKey: 'portal.shell.tabs.thisMonth', icon: LayoutGrid, end: true },
  { to: '/dashboard/calendar/', labelKey: 'portal.shell.tabs.calendar', icon: Calendar, end: false },
  { to: '/dashboard/files/', labelKey: 'portal.shell.tabs.files', icon: FolderOpen, end: false },
  { to: '/dashboard/account/', labelKey: 'portal.shell.tabs.account', icon: User, end: false },
];

const PortalShellSkeleton: React.FC<{ loadingAria: string }> = ({ loadingAria }) => (
  <div className="space-y-5 animate-pulse" aria-busy="true" aria-label={loadingAria}>
    <div className="h-16 rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="h-[120px] rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
      <div className="h-[120px] rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
      <div className="h-[120px] rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
    </div>
    <div className="h-48 rounded-2xl bg-brand-navy/60 border border-brand-cyan/10" />
  </div>
);

const PortalShell: React.FC<PortalShellProps> = ({ children }) => {
  const { isDemoMode, initialized, loading, session, profile, signOut, ensureInitialized } =
    usePortalAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useI18n();

  const [helpOpen, setHelpOpen] = useState(false);
  const helpMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isDemoMode) {
      void ensureInitialized();
    }
  }, [isDemoMode, ensureInitialized]);

  useEffect(() => {
    if (!helpOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setHelpOpen(false);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (helpMenuRef.current && !helpMenuRef.current.contains(e.target as Node)) {
        setHelpOpen(false);
      }
    };

    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [helpOpen]);

  if (!isDemoMode && initialized && !loading && !session) {
    return <Navigate to="/dashboard/login/" replace />;
  }

  const tabs =
    !isDemoMode && profile?.role === 'admin'
      ? [
          ...basePortalTabs,
          { to: '/dashboard/admin/', labelKey: 'portal.shell.tabs.admin', icon: ShieldCheck, end: false },
        ]
      : basePortalTabs;

  const clientName = isDemoMode ? demoPortalProfile.greetingName : profile?.full_name;
  const clientPlan = isDemoMode ? demoPortalProfile.planLabel : profile?.plan;
  const { whatsAppHref, emailHref } = buildPortalHelpLinks(clientName, clientPlan, t);

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: t('portal.shell.signedOutTitle'),
      description: t('portal.shell.signedOutDesc'),
    });
    navigate('/dashboard/login/', { replace: true });
  };

  return (
    <div className="min-h-screen bg-brand-abyss text-white flex flex-col">
      <header className="sticky top-0 z-40 bg-brand-navy/90 backdrop-blur-lg border-b border-brand-cyan/20">
        <div className="container mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-3 shrink-0">
            <Link to="/" aria-label={`${BRAND_NAME} ${t('nav.home')}`} className="shrink-0">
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
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-brand-cyan/15 border border-brand-cyan/40 text-brand-cyan text-xs font-semibold whitespace-nowrap">
                {t('portal.shell.demoPreview')}
              </span>
            )}
          </div>

          <nav
            aria-label={t('portal.shell.navAria')}
            className="flex items-center gap-1 order-3 w-full lg:order-2 lg:w-auto overflow-x-auto pb-1 lg:pb-0"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <NavLink
                  key={tab.to}
                  to={tab.to}
                  end={tab.end}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'bg-brand-cyan text-brand-abyss font-semibold shadow-[0_0_16px_rgba(63,214,255,0.28)]'
                        : 'text-brand-mist hover:text-white hover:bg-brand-abyss/60 border border-transparent hover:border-brand-cyan/20'
                    }`
                  }
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{t(tab.labelKey)}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="order-2 lg:order-3 flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
            <LanguageSwitcher />

            {/* Top bar Help menu with WhatsApp & Email buttons */}
            <div ref={helpMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setHelpOpen((prev) => !prev)}
                aria-expanded={helpOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-brand-cyan/25 text-xs font-semibold text-white hover:border-brand-cyan hover:text-brand-cyan transition-colors whitespace-nowrap"
              >
                <HelpCircle size={14} className="text-brand-cyan" aria-hidden="true" />
                <span>{t('portal.shell.help')}</span>
                <ChevronDown
                  size={12}
                  className={`transition-transform ${helpOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {helpOpen && (
                <div
                  role="menu"
                  aria-label={t('portal.shell.helpMenuAria')}
                  className="absolute end-0 mt-2 w-52 rounded-xl bg-brand-navy border border-brand-cyan/30 shadow-2xl p-2 space-y-1.5 z-50"
                >
                  <a
                    role="menuitem"
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setHelpOpen(false)}
                    className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-brand-abyss text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    <span>{t('portal.shell.whatsapp')}</span>
                  </a>
                  <a
                    role="menuitem"
                    href={emailHref}
                    onClick={() => setHelpOpen(false)}
                    className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-brand-cyan/25 bg-brand-abyss/80 hover:border-brand-cyan text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                  >
                    <Mail size={14} className="text-brand-cyan" aria-hidden="true" />
                    <span>{t('portal.shell.email')}</span>
                  </a>
                </div>
              )}
            </div>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-brand-mist hover:text-brand-cyan transition-colors whitespace-nowrap py-1.5"
            >
              <ArrowLeft size={14} className="rtl:rotate-180" aria-hidden="true" />
              <span className="hidden sm:inline">{t('portal.shell.backToSite')}</span>
            </Link>

            {!isDemoMode && session && (
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-brand-cyan/30 text-xs font-semibold text-white hover:border-brand-cyan hover:text-brand-cyan transition-colors whitespace-nowrap"
              >
                <LogOut size={13} className="rtl:rotate-180" aria-hidden="true" />
                <span>{t('portal.shell.signOut')}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1 container mx-auto px-4 py-6 md:py-8 max-w-5xl">
        {!isDemoMode && (!initialized || loading) ? (
          <PortalShellSkeleton loadingAria={t('portal.shell.loadingAria')} />
        ) : (
          children
        )}
      </main>
    </div>
  );
};

export default PortalShell;
