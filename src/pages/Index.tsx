
import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection';
import ContactSection from '@/components/sections/ContactSection';
import TrustedBySection from '@/components/sections/TrustedBySection';
import PackagesSection from '@/components/sections/PackagesSection';
import DashboardPreviewSection from '@/components/sections/DashboardPreviewSection';

const Index = () => {
  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
          // Don't unobserve to allow re-animation when scrolling back up
          // This creates a smoother experience
        }
      });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.animate-on-scroll');
    hiddenElements.forEach((el) => {
      observer.observe(el);
      // Add initial styling
      el.classList.add('opacity-0', 'transform', 'translate-y-8');
    });

    return () => {
      hiddenElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  // Update title and meta tags for SEO
  useEffect(() => {
    document.title = 'AdGet Advertising | Creative Design Agency';
    
    // Update meta description for SEO
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Fast Delivery. Creative Quality. Affordable Growth. AdGet Advertising is a creative design agency specializing in social media, branding, website design, and marketing campaigns.');
    }
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <TrustedBySection />
        <AboutSection />
        <ServicesSection />
        <DashboardPreviewSection /> {/* Added dashboard preview section after services */}
        <PortfolioSection />
        <PackagesSection />
        <WhyChooseUsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
