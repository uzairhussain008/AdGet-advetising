import React from 'react';
import { CheckCircle } from 'lucide-react';
import { siteConfig } from '@/data/site';

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-dark-lighter">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-bold mb-4">
            About <span className="text-gradient">AdGet</span>
          </h2>
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto">
            Helping brands grow through creative impact
            {siteConfig.foundingYear !== null ? ` since ${siteConfig.foundingYear}` : ''}.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <h3 className="text-[22px] font-bold mb-6">
            Transforming Brands with <span className="text-gradient">Creative Excellence</span>
          </h3>

          <p className="text-[var(--text-muted)] mb-8">
            At AdGet, we focus on helping businesses thrive in the digital landscape through design and strategic marketing solutions.
          </p>

          {(siteConfig.foundingYear !== null || siteConfig.projectCount !== null) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {siteConfig.foundingYear !== null && (
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-brand-cyan mt-1 flex-shrink-0" size={20} aria-hidden="true" />
                  <div>
                    <h4 className="font-bold text-white">Since {siteConfig.foundingYear}</h4>
                    <p className="text-[var(--text-muted)] text-sm">Creative studio</p>
                  </div>
                </div>
              )}

              {siteConfig.projectCount !== null && (
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-brand-cyan mt-1 flex-shrink-0" size={20} aria-hidden="true" />
                  <div>
                    <h4 className="font-bold text-white">{siteConfig.projectCount}+ Projects</h4>
                    <p className="text-[var(--text-muted)] text-sm">Completed</p>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="glass-card p-5 border-s-2 border-brand-cyan">
            <p className="italic text-[var(--text-muted)]">
              &ldquo;Fast Delivery. Creative Quality. Affordable Growth.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
