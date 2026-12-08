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
        <div className="text-center mb-8">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-1.5">
            What we do
          </p>
          <h2 className="font-bold mb-2 text-white">
            Our <span className="text-gradient">services</span>
          </h2>
          <p className="text-brand-mist max-w-2xl mx-auto text-sm sm:text-base">
            Social media management, reels and video, branding, websites, Website SEO, and Meta Ads management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-[960px] mx-auto">
          {services.map((service) => (
            <article
              key={service.slug}
              className="glass-card p-[18px] rounded-2xl card-highlight group flex flex-col max-h-[260px] transition-all duration-300 hover:-translate-y-1 hover:border-brand-cyan/50 hover:shadow-[0_0_28px_rgba(63,214,255,0.2)]"
            >
              <div className="mb-2.5 shrink-0">
                <ServiceMiniGraphic slug={service.slug} />
              </div>

              <h3 className="text-[17px] leading-snug font-bold mb-1.5 text-white shrink-0">
                <Link
                  to={service.path}
                  className="hover:text-brand-cyan transition-colors duration-200 inline-flex items-center gap-1.5 max-w-full"
                >
                  <span className="truncate">{service.title}</span>
                  <ArrowRight
                    size={14}
                    className="text-brand-cyan opacity-80 transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              </h3>

              <p className="text-brand-mist text-[13px] leading-[1.4] line-clamp-2 flex-grow mb-3">
                {service.summary}
              </p>

              <div className="pt-2.5 border-t border-brand-cyan/15 flex items-center justify-between gap-2 shrink-0">
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center rounded-full border border-brand-cyan/35 hover:border-brand-cyan text-white hover:text-brand-cyan font-semibold text-xs px-3 py-1.5 transition-colors whitespace-nowrap"
                >
                  See plans
                </a>
                <a
                  href={buildWhatsAppQuoteUrl(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-xs px-3.5 py-1.5 transition-colors whitespace-nowrap"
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
