import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from '@/hooks/use-theme';
import { PortalAuthProvider } from '@/hooks/usePortalAuth';
import { useToast } from '@/hooks/use-toast';
import { I18nProvider } from '@/i18n/useI18n';
import SeoHead from '@/components/SeoHead';
import RippleCursor from '@/components/RippleCursor';
import Index from './pages/Index';

const Toaster = lazy(() =>
  import('@/components/ui/toaster').then((mod) => ({ default: mod.Toaster }))
);
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const NotFound = lazy(() => import('./pages/NotFound'));
const NewDashboard = lazy(() => import('./pages/dashboard/NewDashboard'));
const PortalLoginPage = lazy(() => import('./pages/dashboard/PortalLoginPage'));
const PortalCalendarPage = lazy(() => import('./pages/dashboard/PortalCalendarPage'));
const FileUploadPage = lazy(() => import('./pages/dashboard/FileUploadPage'));
const PortalAccountPage = lazy(() => import('./pages/dashboard/PortalAccountPage'));
const PortalAdminPage = lazy(() => import('./pages/dashboard/PortalAdminPage'));
const DesignButtonsPage = lazy(() => import('./pages/DesignButtonsPage'));

const LazyToaster: React.FC = () => {
  const { toasts } = useToast();
  if (toasts.length === 0) return null;
  return (
    <Suspense fallback={null}>
      <Toaster />
    </Suspense>
  );
};

const RouteFallback = () => (
  <div className="min-h-screen bg-brand-abyss flex items-center justify-center text-brand-mist">
    <span className="text-sm tracking-wide">Loading...</span>
  </div>
);

export const AppShell: React.FC = () => {
  const location = useLocation();

  return (
    <>
      <SeoHead pathname={location.pathname} />
      <RippleCursor />
      <LazyToaster />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/dashboard" element={<NewDashboard />} />
          <Route path="/dashboard/login" element={<PortalLoginPage />} />
          <Route path="/dashboard/calendar" element={<PortalCalendarPage />} />
          <Route path="/dashboard/files" element={<FileUploadPage />} />
          <Route path="/dashboard/account" element={<PortalAccountPage />} />
          <Route path="/dashboard/admin" element={<PortalAdminPage />} />
          <Route path="/design/buttons" element={<DesignButtonsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
};

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThemeProvider defaultTheme="dark" storageKey="adget-ui-theme">
    <I18nProvider>
      <PortalAuthProvider>{children}</PortalAuthProvider>
    </I18nProvider>
  </ThemeProvider>
);

const App = () => (
  <AppProviders>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppShell />
    </BrowserRouter>
  </AppProviders>
);

export default App;
