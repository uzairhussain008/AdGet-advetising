import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, ClipboardList, FileCheck2, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/useI18n';

const steps = [
  {
    step: '01',
    icon: ClipboardList,
    portalLink: false,
  },
  {
    step: '02',
    icon: FileCheck2,
    portalLink: false,
  },
  {
    step: '03',
    icon: RefreshCw,
    portalLink: false,
  },
  {
    step: '04',
    icon: CheckCircle2,
    portalLink: true,
  },
];

interface SparkleSpec {
  id: string;
  top: string;
  left: string;
  size: number;
  color: '#3FD6FF' | '#FFFFFF';
  dur: string;
  delay: string;
  showOnMobile: boolean;
}

// 14 subtle four-point stars around the heading edges and behind step cards (5 visible < 768px)
const sparkles: readonly SparkleSpec[] = [
  { id: 'sp-1', top: '7%', left: '14%', size: 6, color: '#3FD6FF', dur: '3.6s', delay: '0.2s', showOnMobile: true },
  { id: 'sp-2', top: '12%', left: '84%', size: 7, color: '#FFFFFF', dur: '4.4s', delay: '1.1s', showOnMobile: true },
  { id: 'sp-3', top: '19%', left: '7%', size: 5, color: '#FFFFFF', dur: '5.2s', delay: '2.3s', showOnMobile: false },
  { id: 'sp-4', top: '21%', left: '92%', size: 6, color: '#3FD6FF', dur: '3.9s', delay: '0.7s', showOnMobile: false },
  { id: 'sp-5', top: '9%', left: '26%', size: 4, color: '#3FD6FF', dur: '5.6s', delay: '3.1s', showOnMobile: false },
  { id: 'sp-6', top: '10%', left: '73%', size: 5, color: '#FFFFFF', dur: '4.8s', delay: '1.8s', showOnMobile: false },
  { id: 'sp-7', top: '34%', left: '4%', size: 7, color: '#3FD6FF', dur: '4.1s', delay: '2.7s', showOnMobile: true },
  { id: 'sp-8', top: '38%', left: '95%', size: 5, color: '#FFFFFF', dur: '5.4s', delay: '0.4s', showOnMobile: false },
  { id: 'sp-9', top: '54%', left: '24%', size: 6, color: '#3FD6FF', dur: '3.4s', delay: '1.5s', showOnMobile: false },
  { id: 'sp-10', top: '48%', left: '50%', size: 8, color: '#FFFFFF', dur: '5.8s', delay: '2.9s', showOnMobile: true },
  { id: 'sp-11', top: '56%', left: '75%', size: 5, color: '#3FD6FF', dur: '4.2s', delay: '0.9s', showOnMobile: false },
  { id: 'sp-12', top: '86%', left: '12%', size: 6, color: '#FFFFFF', dur: '5.1s', delay: '3.6s', showOnMobile: false },
  { id: 'sp-13', top: '90%', left: '48%', size: 4, color: '#3FD6FF', dur: '3.8s', delay: '2.1s', showOnMobile: false },
  { id: 'sp-14', top: '87%', left: '87%', size: 7, color: '#3FD6FF', dur: '4.7s', delay: '1.4s', showOnMobile: true },
];

const HowItWorksSection = () => {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className={`section-padding bg-brand-navy/60 border-y border-brand-cyan/10 relative overflow-hidden ${
        isInView ? '' : 'is-paused'
      }`}
    >
      {/* Subtle twinkling four-point CSS sparkles behind content */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {sparkles.map((star) => (
          <span
            key={star.id}
            className={`hiw-sparkle ${star.showOnMobile ? 'block' : 'hidden md:block'}`}
            style={
              {
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                backgroundColor: star.color,
                '--sp-dur': star.dur,
                '--sp-delay': star.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-10 relative z-10">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
            {t('howItWorks.eyebrow')}
          </p>
          <h2 className="font-bold mb-3 text-white">
            {t('howItWorks.titleStart')}{' '}
            <span className="text-gradient">{t('howItWorks.titleAccent')}</span>
          </h2>
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto text-base">
            {t('howItWorks.subtitle')}
          </p>
        </div>

        <div className="relative">
          {/* Desktop travelling-gradient SVG line linking the 4 numbered step circles */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 20"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute top-[18px] inset-x-0 w-full h-[20px] z-0"
          >
            <defs>
              <linearGradient id="hiw-travel-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3FD6FF" />
                <stop offset="100%" stopColor="#2BE38B" />
              </linearGradient>
            </defs>
            <path
              d="M 125 10 L 875 10"
              fill="none"
              stroke="rgba(63, 214, 255, 0.16)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M 125 10 L 875 10"
              fill="none"
              stroke="url(#hiw-travel-grad)"
              strokeWidth="2"
              strokeLinecap="round"
              className="travel-path-6s"
            />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
            {steps.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={item.step} className="flex flex-col items-center">
                  {/* Numbered circle linked by the travelling gradient path */}
                  <div className="mb-3.5 relative z-10 w-10 h-10 rounded-full bg-[var(--surface-1)] border border-[var(--edge-strong)] shadow-[0_6px_18px_rgba(2,9,17,0.75)] flex items-center justify-center">
                    <span className="text-xs font-bold tracking-wider text-brand-cyan tabular-nums">
                      {item.step}
                    </span>
                  </div>

                  <div className="glass-card w-full flex-1 p-5 rounded-2xl card-highlight group flex flex-col">
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="w-9 h-9 rounded-lg bg-brand-cyan/15 border border-brand-cyan/25 flex items-center justify-center text-brand-cyan group-hover:bg-brand-cyan group-hover:text-brand-abyss transition-colors duration-200">
                        <IconComponent size={17} aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold mb-1.5 text-white">
                      {t(`howItWorks.steps.${index}.title`)}
                    </h3>

                    <p className="text-[var(--text-muted)] text-sm leading-relaxed flex-grow">
                      {t(`howItWorks.steps.${index}.description`)}
                    </p>

                    {item.portalLink && (
                      <div className="mt-3.5 pt-3 border-t border-brand-cyan/15">
                        <Link
                          to="/dashboard/login/"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-cyan hover:text-white transition-colors"
                        >
                          <span>{t('howItWorks.openPortal')}</span>
                          <ArrowRight size={14} className="rtl:rotate-180" aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
