import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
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
import ChristmasEffect, { ChristmasGreeting } from '@/components/seasonal/ChristmasEffect';
import { initSpotlight } from '@/lib/spotlight';
import { approvedTestimonials } from '@/data/testimonials';
import { hasQualifiedStats } from '@/data/stats';

const NumbersSection = lazy(() => import('@/components/sections/NumbersSection'));
const TestimonialsSection = lazy(() => import('@/components/sections/TestimonialsSection'));
const hasApprovedTestimonials = approvedTestimonials.length > 0;

const LazyTestimonialsWrapper: React.FC = () => {
  const [shouldMount, setShouldMount] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (shouldMount || typeof window === 'undefined') return;
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldMount(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldMount]);

  return (
    <div
      id={shouldMount ? undefined : 'testimonials'}
      ref={sentinelRef}
      className={shouldMount ? undefined : 'content-vis-testimonials'}
    >
      {shouldMount ? (
        <Suspense fallback={<div className="min-h-[420px]" aria-hidden="true" />}>
          <TestimonialsSection />
        </Suspense>
      ) : (
        <div className="min-h-[420px]" aria-hidden="true" />
      )}
    </div>
  );
};

const Index = () => {
  const mainRef = useRef<HTMLElement>(null);
  const [christmasActive, setChristmasActive] = useState(false);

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

  useEffect(() => initSpotlight(mainRef.current), []);

  return (
    <div className="relative min-h-screen bg-brand-abyss text-white">
      <Navbar />
      <main id="main-content" ref={mainRef}>
        <HeroSection seasonalGreeting={christmasActive ? <ChristmasGreeting /> : null} />
        <CompanyLogoSlider />
        {hasQualifiedStats && (
          <Suspense fallback={null}>
            <NumbersSection />
          </Suspense>
        )}
        <ServicesSection />
        <PortfolioSection />
        {hasApprovedTestimonials && <LazyTestimonialsWrapper />}
        <HowItWorksSection />
        <PackagesSection />
        <PortalSection />
        <FaqSection />
        <BrandPollSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <ChristmasEffect onActiveChange={setChristmasActive} />
    </div>
  );
};

export default Index;
