import React from 'react';
import { Check, Clock, Award, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: 'Fast Delivery',
    description: 'Get your designs within 24-48 hours, without compromising on quality.'
  },
  {
    icon: Award,
    title: 'Creative Excellence',
    description: 'Innovative designs that grab attention and reinforce your brand identity.'
  },
  {
    icon: Check,
    title: 'Affordable Packages',
    description: 'Quality creative services tailored to fit different budget needs.'
  },
  {
    icon: TrendingUp,
    title: 'Proven Brand Growth',
    description: 'Track record of helping businesses expand their reach and market presence.'
  }
];

const FeatureCard = ({ feature }: { feature: typeof features[0] }) => {
  const Icon = feature.icon;
  
  return (
    <div className="glass-card p-6 rounded-[24px] hover-scale">
      <div className="mb-4 w-12 h-12 rounded-full bg-brand-cyan/10 border border-white/[0.08] flex items-center justify-center text-brand-cyan">
        <Icon size={24} />
      </div>
      <h3 className="text-[20px] font-bold mb-3 text-white">{feature.title}</h3>
      <p className="text-[var(--text-muted)]">{feature.description}</p>
    </div>
  );
};

const WhyChooseUsSection = () => {
  return (
    <section id="why-choose-us" className="section-padding bg-dark-lighter">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-bold mb-4">Why <span className="text-gradient">Choose Us</span></h2>
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto">
            We combine creativity, efficiency, and strategy to deliver results that elevate your brand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={feature.title} 
              className="opacity-0 animate-fade-in" 
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
            >
              <FeatureCard feature={feature} />
            </div>
          ))}
        </div>

        {/* Testimonial section can be added here later */}
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
