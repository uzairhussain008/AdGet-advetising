import React from 'react';
import { CheckCircle } from 'lucide-react';
import { siteConfig } from '@/data/site';

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-dark-lighter">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-gradient">AdGet</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Helping brands grow through creative impact
            {siteConfig.foundingYear !== null ? ` since ${siteConfig.foundingYear}` : ''}.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold mb-6">
            Transforming Brands with <span className="text-gradient">Creative Excellence</span>
          </h3>

          <p className="text-gray-300 mb-8">
            At AdGet, we focus on helping businesses thrive in the digital landscape through design and strategic marketing solutions.
          </p>

          {(siteConfig.foundingYear !== null || siteConfig.projectCount !== null) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {siteConfig.foundingYear !== null && (
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-blue-400 mt-1 flex-shrink-0" size={20} aria-hidden="true" />
                  <div>
                    <h4 className="font-bold text-white">Since {siteConfig.foundingYear}</h4>
                    <p className="text-gray-300 text-sm">Creative studio</p>
                  </div>
                </div>
              )}

              {siteConfig.projectCount !== null && (
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-blue-400 mt-1 flex-shrink-0" size={20} aria-hidden="true" />
                  <div>
                    <h4 className="font-bold text-white">{siteConfig.projectCount}+ Projects</h4>
                    <p className="text-gray-300 text-sm">Completed</p>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="glass-card p-5 border-l-2 border-blue-500">
            <p className="italic text-gray-300">
              &ldquo;Fast Delivery. Creative Quality. Affordable Growth.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
