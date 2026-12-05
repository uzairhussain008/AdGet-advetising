import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import HeroSection from '@/components/sections/HeroSection';
import TrustedBySection from '@/components/sections/TrustedBySection';
import ServicesSection from '@/components/sections/ServicesSection';
import HowItWorksSection from '@/components/sections/HowItWorksSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import PackagesSection from '@/components/sections/PackagesSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FaqSection from '@/components/sections/FaqSection';
import DashboardPreviewSection from '@/components/sections/DashboardPreviewSection';
import ContactSection from '@/components/sections/ContactSection';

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

  // Update title and meta tags for SEO
  useEffect(() => {
    document.title = 'AdGet Advertising | Creative Design Agency';

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'Fast Delivery. Creative Quality. Affordable Growth. AdGet Advertising is a creative design agency specializing in social media, branding, website design, and marketing campaigns.'
      );
    }
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <TrustedBySection />
        <ServicesSection />
        <HowItWorksSection />
        <PortfolioSection />
        <PackagesSection />
        <TestimonialsSection />
        <FaqSection />
        <DashboardPreviewSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
