
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Dashboard from "./pages/dashboard/Dashboard";
import NewDashboard from "./pages/dashboard/NewDashboard";
import FileUploadPage from "./pages/dashboard/FileUploadPage";
import { ThemeProvider } from "@/hooks/use-theme";
import { TooltipProvider } from "@/components/ui/tooltip";
import UpgradePage from "./pages/dashboard/UpgradePage";
import ProjectDetailsPage from "./pages/dashboard/ProjectDetailsPage";
import FeedbackDetailsPage from "./pages/dashboard/FeedbackDetailsPage";
import CalendarEventPage from "./pages/dashboard/CalendarEventPage";

// Create the client as a constant outside the component
const queryClient = new QueryClient();

const App = () => {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="adget-ui-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <BrowserRouter>
            {/* Toasters for notifications */}
            <Toaster />
            <Sonner />
            
            <Routes>
              <Route path="/" element={<Index />} />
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
              
              {/* New detailed routes */}
              <Route path="/dashboard/projects/:projectId" element={<ProjectDetailsPage />} />
              <Route path="/dashboard/feedback/:feedbackId" element={<FeedbackDetailsPage />} />
              <Route path="/dashboard/calendar/:eventId" element={<CalendarEventPage />} />
              <Route path="/dashboard/upgrade" element={<UpgradePage />} />
              <Route path="/dashboard/settings" element={<NewDashboard />} />
              
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
};

export default App;
