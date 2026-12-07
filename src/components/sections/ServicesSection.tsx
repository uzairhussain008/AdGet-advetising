import React from 'react';
import { Image, Video, PenTool, Layout, Search, Megaphone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services, type ServiceSlug } from '@/data/services';

const iconBySlug: Record<ServiceSlug, React.ElementType> = {
  'social-media': Image,
  video: Video,
  branding: PenTool,
  'web-design': Layout,
  seo: Search,
  'meta-ads': Megaphone,
};

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-blue-400 mb-2">What We Do</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Social media management, reels and video, branding, websites, Website SEO, and Meta Ads management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = iconBySlug[service.slug];
            return (
              <div
                key={service.slug}
                className="opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
              >
                <Link
                  to={service.path}
                  className="glass-card p-6 rounded-lg hover-scale card-highlight group flex flex-col h-full"
                >
                  <div className="mb-4 w-12 h-12 rounded-full bg-blue-500/15 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <IconComponent size={24} aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-300 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 flex-grow mb-4">{service.summary}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-blue-400 group-hover:text-blue-300">
                    Explore service
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
