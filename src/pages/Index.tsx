import React, { Suspense, lazy, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/sections/HeroSection';

const TrustedBySection = lazy(() => import('@/components/sections/TrustedBySection'));
const ServicesSection = lazy(() => import('@/components/sections/ServicesSection'));
const HowItWorksSection = lazy(() => import('@/components/sections/HowItWorksSection'));
const PortfolioSection = lazy(() => import('@/components/sections/PortfolioSection'));
const PackagesSection = lazy(() => import('@/components/sections/PackagesSection'));
const TestimonialsSection = lazy(() => import('@/components/sections/TestimonialsSection'));
const FaqSection = lazy(() => import('@/components/sections/FaqSection'));
const DashboardPreviewSection = lazy(() => import('@/components/sections/DashboardPreviewSection'));
const ContactSection = lazy(() => import('@/components/sections/ContactSection'));
const Footer = lazy(() => import('@/components/Footer'));
const WhatsAppButton = lazy(() => import('@/components/WhatsAppButton'));

const Index = () => {
  // Intersection Observer for scroll animations
  useEffect(() => {
    const hiddenElements = document.querySelectorAll('.animate-on-scroll');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      hiddenElements.forEach((el) => {
        el.classList.add('animate-fade-in');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
          }
        });
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.15,
      }
    );

    hiddenElements.forEach((el) => {
      observer.observe(el);
    });

    return () => {
      hiddenElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <Suspense fallback={<div className="min-h-[40vh] bg-dark" aria-hidden="true" />}>
          <TrustedBySection />
          <ServicesSection />
          <HowItWorksSection />
          <PortfolioSection />
          <PackagesSection />
          <TestimonialsSection />
          <FaqSection />
          <DashboardPreviewSection />
          <ContactSection />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
        <WhatsAppButton />
      </Suspense>
    </div>
  );
};

export default Index;
