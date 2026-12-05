import React, { Suspense, lazy } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@/hooks/use-theme';
import { TooltipProvider } from '@/components/ui/tooltip';
import { MarketProvider } from '@/hooks/use-market';
import SeoHead from '@/components/SeoHead';

const Index = lazy(() => import('./pages/Index'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Dashboard = lazy(() => import('./pages/dashboard/Dashboard'));
const NewDashboard = lazy(() => import('./pages/dashboard/NewDashboard'));
const FileUploadPage = lazy(() => import('./pages/dashboard/FileUploadPage'));
const UpgradePage = lazy(() => import('./pages/dashboard/UpgradePage'));
const ProjectDetailsPage = lazy(() => import('./pages/dashboard/ProjectDetailsPage'));
const FeedbackDetailsPage = lazy(() => import('./pages/dashboard/FeedbackDetailsPage'));
const CalendarEventPage = lazy(() => import('./pages/dashboard/CalendarEventPage'));

const queryClient = new QueryClient();

const RouteFallback = () => (
  <div className="min-h-screen bg-dark flex items-center justify-center text-gray-300">
    <span className="text-sm tracking-wide">Loading...</span>
  </div>
);

export const AppShell: React.FC = () => {
  const location = useLocation();

  return (
    <MarketProvider>
      <SeoHead pathname={location.pathname} />
      <Toaster />
      <Sonner />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Navigate to="/ae" replace />} />
          <Route path="/ae" element={<Index />} />
          <Route path="/us" element={<Index />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/dashboard" element={<NewDashboard />} />
          <Route path="/dashboard/classic" element={<Dashboard />} />
          <Route path="/dashboard/files" element={<FileUploadPage />} />
          <Route path="/dashboard/feedback" element={<NewDashboard />} />
          <Route path="/dashboard/calendar" element={<NewDashboard />} />
          <Route path="/dashboard/notifications" element={<NewDashboard />} />
          <Route path="/dashboard/contact" element={<NewDashboard />} />
          <Route path="/dashboard/team" element={<NewDashboard />} />
          <Route path="/dashboard/help" element={<NewDashboard />} />
          <Route path="/dashboard/chat" element={<NewDashboard />} />
          <Route path="/dashboard/analytics" element={<NewDashboard />} />
          <Route path="/dashboard/video" element={<NewDashboard />} />
          <Route path="/dashboard/assets" element={<NewDashboard />} />
          <Route path="/dashboard/projects" element={<NewDashboard />} />
          <Route path="/dashboard/projects/:projectId" element={<ProjectDetailsPage />} />
          <Route path="/dashboard/feedback/:feedbackId" element={<FeedbackDetailsPage />} />
          <Route path="/dashboard/calendar/:eventId" element={<CalendarEventPage />} />
          <Route path="/dashboard/upgrade" element={<UpgradePage />} />
          <Route path="/dashboard/settings" element={<NewDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </MarketProvider>
  );
};

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThemeProvider defaultTheme="dark" storageKey="adget-ui-theme">
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>{children}</TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

const App = () => (
  <AppProviders>
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  </AppProviders>
);

export default App;
