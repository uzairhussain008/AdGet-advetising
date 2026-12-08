import React, { Suspense, lazy } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from '@/hooks/use-theme';
import { PortalAuthProvider } from '@/hooks/usePortalAuth';
import { TooltipProvider } from '@/components/ui/tooltip';
import { I18nProvider } from '@/i18n/useI18n';
import SeoHead from '@/components/SeoHead';
import Index from './pages/Index';
import ServiceDetailPage from './pages/ServiceDetailPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import NotFound from './pages/NotFound';

const NewDashboard = lazy(() => import('./pages/dashboard/NewDashboard'));
const PortalLoginPage = lazy(() => import('./pages/dashboard/PortalLoginPage'));
const PortalCalendarPage = lazy(() => import('./pages/dashboard/PortalCalendarPage'));
const FileUploadPage = lazy(() => import('./pages/dashboard/FileUploadPage'));
const PortalAccountPage = lazy(() => import('./pages/dashboard/PortalAccountPage'));
const PortalAdminPage = lazy(() => import('./pages/dashboard/PortalAdminPage'));

const queryClient = new QueryClient();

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
      <Toaster />
      <Sonner />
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
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
};

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThemeProvider defaultTheme="dark" storageKey="adget-ui-theme">
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <PortalAuthProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </PortalAuthProvider>
      </I18nProvider>
    </QueryClientProvider>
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
