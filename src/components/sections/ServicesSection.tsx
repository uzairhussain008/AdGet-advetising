import React from 'react';
import { Image, Users, Video, PenTool, Layout, BarChart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Social Media Post Design',
    description: 'Eye-catching visuals that engage your audience and strengthen your brand presence across all platforms.',
    icon: Image,
    href: '/services/social-media',
  },
  {
    title: 'Social Media Management',
    description: 'Complete management of your Facebook & Instagram profiles with strategic posting and community engagement.',
    icon: Users,
    href: '/services/social-media',
  },
  {
    title: 'Video Editing',
    description: 'Professional video production and editing to create compelling content that tells your story.',
    icon: Video,
    href: '/services/video',
  },
  {
    title: 'Logo & Branding',
    description: 'Distinctive brand identity design that captures your essence and makes you memorable in the market.',
    icon: PenTool,
    href: '/services/branding',
  },
  {
    title: 'Website & Digital Design',
    description: 'Responsive, user-focused website and digital asset creation that converts visitors into customers.',
    icon: Layout,
    href: '/services/web-design',
  },
  {
    title: 'Marketing Campaigns',
    description: 'Strategic campaigns that combine creativity and analytics to drive measurable business growth.',
    icon: BarChart,
    href: '/services/marketing',
  },
];

const ServiceCard = ({ service }: { service: typeof services[0] }) => {
  const IconComponent = service.icon;

  return (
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
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-blue-400 mb-2">What We Do</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our <span className="text-gradient">Services</span></h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            We offer a comprehensive range of creative services to elevate your brand and drive growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="opacity-0 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
            >
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
