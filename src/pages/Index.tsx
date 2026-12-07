import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import CompanyLogoSlider from '@/components/sections/CompanyLogoSlider';
import ServicesSection from '@/components/sections/ServicesSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import HowItWorksSection from '@/components/sections/HowItWorksSection';
import PackagesSection from '@/components/sections/PackagesSection';
import PortalSection from '@/components/sections/PortalSection';
import FaqSection from '@/components/sections/FaqSection';
import BrandPollSection from '@/components/sections/BrandPollSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const Index = () => {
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
    <div className="min-h-screen bg-brand-abyss text-white">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <CompanyLogoSlider />
        <ServicesSection />
        <PortfolioSection />
        <HowItWorksSection />
        <PackagesSection />
        <PortalSection />
        <FaqSection />
        <BrandPollSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
