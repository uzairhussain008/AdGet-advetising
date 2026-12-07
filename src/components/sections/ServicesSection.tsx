import React from 'react';
import { Image, Users, Video, PenTool, Layout, BarChart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services as customServices } from '@/data/services';

const defaultServices = [
  {
    title: 'Social Media Post Design',
    description: 'Eye-catching visuals that engage your audience and strengthen your brand presence across platforms.',
    icon: Image,
    href: '/services/social-media/',
  },
  {
    title: 'Social Media Management',
    description: 'Full management of your social profiles with structured content calendars and consistent publishing.',
    icon: Users,
    href: '/services/social-media-management/',
  },
  {
    title: 'Video Editing',
    description: 'Promotional video editing and short-form reels crafted to present your brand story clearly.',
    icon: Video,
    href: '/services/video/',
  },
  {
    title: 'Logo & Branding',
    description: 'Distinctive brand identity design that captures your essence and makes your business recognizable.',
    icon: PenTool,
    href: '/services/branding/',
  },
  {
    title: 'Website & Digital Design',
    description: 'Responsive, user-focused websites and landing pages designed for clarity and customer conversion.',
    icon: Layout,
    href: '/services/web-design/',
  },
  {
    title: 'Performance & Marketing Campaigns',
    description: 'Strategic creative and performance campaigns aligned with your active offers and growth goals.',
    icon: BarChart,
    href: '/services/marketing/',
  },
];

const iconBySlug: Record<string, React.ElementType> = {
  'social-media': Image,
  'social-media-management': Users,
  video: Video,
  branding: PenTool,
  'web-design': Layout,
  marketing: BarChart,
};

const ServicesSection = () => {
  const displayServices =
    customServices.length > 0
      ? customServices.map((item) => ({
          title: item.title,
          description: item.description,
          href: item.href,
          icon: iconBySlug[item.slug] || Layout,
        }))
      : defaultServices;

  return (
    <section id="services" className="section-padding bg-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-blue-400 mb-2">What We Do</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Creative, branding, web design, and marketing services built to help your brand stand out.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayServices.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.href}
                className="opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
              >
                <Link
                  to={service.href}
                  className="glass-card p-6 rounded-lg hover-scale card-highlight group flex flex-col h-full"
                >
                  <div className="mb-4 w-12 h-12 rounded-full bg-blue-500/15 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <IconComponent size={24} aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-300 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 flex-grow mb-4">{service.description}</p>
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
