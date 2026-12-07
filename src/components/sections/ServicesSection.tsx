import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '@/data/services';
import { buildWhatsAppQuoteUrl } from '@/data/site';
import ServiceMiniGraphic from '@/components/ServiceMiniGraphic';

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-brand-abyss relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
            What we do
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Our <span className="text-gradient">services</span>
          </h2>
          <p className="text-brand-mist max-w-2xl mx-auto">
            Social media management, reels and video, branding, websites, Website SEO, and Meta Ads management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <article
              key={service.slug}
              className="glass-card p-6 rounded-2xl card-highlight group flex flex-col h-full transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-cyan/50 hover:shadow-[0_0_32px_rgba(63,214,255,0.22)]"
            >
              <div className="mb-5">
                <ServiceMiniGraphic slug={service.slug} />
              </div>

              <h3 className="text-xl font-bold mb-2.5 text-white">
                <Link
                  to={service.path}
                  className="hover:text-brand-cyan transition-colors duration-200 inline-flex items-center gap-1.5"
                >
                  <span>{service.title}</span>
                  <ArrowRight
                    size={16}
                    className="text-brand-cyan opacity-80 transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              </h3>

              <p className="text-brand-mist text-sm leading-relaxed flex-grow mb-5">
                {service.summary}
              </p>

              <div className="pt-4 border-t border-brand-cyan/15 flex items-center justify-between gap-4 text-sm font-medium">
                <a
                  href="#pricing"
                  className="text-brand-azure hover:text-brand-cyan transition-colors whitespace-nowrap"
                >
                  See plans
                </a>
                <a
                  href={buildWhatsAppQuoteUrl(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-cyan hover:text-white transition-colors whitespace-nowrap"
                >
                  Get a quote
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
