import React from 'react';
import { Building, Briefcase, Utensils, Laptop, Code, Store, Rocket } from 'lucide-react';
import CompanyLogoSlider from './CompanyLogoSlider';

const industries = [
  { name: 'Restaurants', icon: Utensils },
  { name: 'Salons', icon: Store },
  { name: 'Apparel', icon: Briefcase },
  { name: 'Tech', icon: Laptop },
  { name: 'Software', icon: Code },
  { name: 'Real Estate', icon: Building },
  { name: 'Startups', icon: Rocket },
];

const TrustedBySection = () => {
  return (
    <section className="py-16 bg-dark relative overflow-hidden grid-pattern">
      <div className="absolute inset-0 bg-gradient-to-b from-dark to-dark-lighter opacity-90 z-0"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-10">
          <p className="text-sm uppercase tracking-widest text-blue-400 mb-2 animate-on-scroll">
            Industries We Serve
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white animate-on-scroll">
            Trusted by companies across industries
          </h2>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
          {industries.map((industry, index) => {
            const IconComponent = industry.icon;
            return (
              <div
                key={industry.name}
                className="animate-on-scroll glass-card p-4 md:p-6 rounded-md flex flex-col items-center justify-center transition-all duration-300 hover:bg-white/10"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  minWidth: '120px',
                  minHeight: '100px',
                }}
              >
                <IconComponent className="w-8 h-8 mb-2 text-blue-400" aria-hidden="true" />
                <span className="text-sm font-medium text-gray-200">{industry.name}</span>
              </div>
            );
          })}
        </div>

        <CompanyLogoSlider />
      </div>
    </section>
  );
};

export default TrustedBySection;
