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
        <div className="text-center mb-10">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
            What we do
          </p>
          <h2 className="font-bold mb-3 text-white">
            Our <span className="text-gradient">services</span>
          </h2>
          <p className="text-brand-mist max-w-2xl mx-auto text-base">
            Social media management, reels and video, branding, websites, Website SEO, and Meta Ads management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[940px] mx-auto">
          {services.map((service) => (
            <article
              key={service.slug}
              className="glass-card p-5 rounded-2xl card-highlight group flex flex-col h-full transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-cyan/50 hover:shadow-[0_0_32px_rgba(63,214,255,0.22)]"
            >
              <div className="mb-4">
                <ServiceMiniGraphic slug={service.slug} />
              </div>

              <h3 className="text-lg font-bold mb-2 text-white">
                <Link
                  to={service.path}
                  className="hover:text-brand-cyan transition-colors duration-200 inline-flex items-center gap-1.5"
                >
                  <span>{service.title}</span>
                  <ArrowRight
                    size={15}
                    className="text-brand-cyan opacity-80 transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              </h3>

              <p className="text-brand-mist text-sm leading-relaxed flex-grow mb-4">
                {service.summary}
              </p>

              <div className="pt-3.5 border-t border-brand-cyan/15 flex items-center justify-between gap-2.5">
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center rounded-full border border-brand-cyan/35 hover:border-brand-cyan text-white hover:text-brand-cyan font-semibold text-xs px-3.5 py-2 transition-colors whitespace-nowrap"
                >
                  See plans
                </a>
                <a
                  href={buildWhatsAppQuoteUrl(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-xs px-4 py-2 transition-colors whitespace-nowrap"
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
