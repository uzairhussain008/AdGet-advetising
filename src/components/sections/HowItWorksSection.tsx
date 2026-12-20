import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, ClipboardList, FileCheck2, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/useI18n';

const steps = [
  { step: '01', icon: ClipboardList, portalLink: false },
  { step: '02', icon: FileCheck2, portalLink: false },
  { step: '03', icon: RefreshCw, portalLink: false },
  { step: '04', icon: CheckCircle2, portalLink: true },
];

const cornerGlyphs = [
  { id: 'tl', text: '</>', pos: 'top-6 start-5 sm:start-8', dur: '8.5s', delay: '0s' },
  { id: 'tr', text: '{ }', pos: 'top-6 end-5 sm:end-8', dur: '10.5s', delay: '-2.8s' },
  { id: 'bl', text: '#', pos: 'bottom-6 start-5 sm:start-8', dur: '9.5s', delay: '-5.2s' },
  { id: 'br', text: '01', pos: 'bottom-6 end-5 sm:end-8', dur: '11.8s', delay: '-3.4s' },
] as const;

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
      {/* Minimal tech motif: corner code glyphs slowly drifting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {cornerGlyphs.map((glyph) => (
          <span
            key={glyph.id}
            className={`hiw-glyph ${glyph.pos}`}
            style={
              {
                '--glyph-dur': glyph.dur,
                '--glyph-delay': glyph.delay,
              } as React.CSSProperties
            }
          >
            {glyph.text}
          </span>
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
          {/* Very faint 1px / 24px dot-grid directly behind step cards */}
          <div aria-hidden="true" className="hiw-dot-grid pointer-events-none absolute -inset-x-4 -inset-y-6 z-0" />

          {/* Desktop gradient connector line + travelling 6px cyan data packets */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute top-[20px] inset-x-[12.5%] h-[2px] z-0"
          >
            <div className="w-full h-full rounded-full bg-gradient-to-r from-[#3FD6FF]/20 via-[#1EA4E0]/35 to-[#2BE38B]/25" />
            <div className="hiw-packet-track">
              <span className="hiw-packet hiw-packet--a" />
              <span className="hiw-packet hiw-packet--b" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
            {steps.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={item.step} className="flex flex-col items-center">
                  {/* Numbered circle linked by the gradient line */}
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
