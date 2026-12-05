import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Layers, Tag } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { getServiceBySlug, servicesData } from '@/data/servicesData';
import { WHATSAPP_URL } from '@/data/socialLinks';
import NotFound from '@/pages/NotFound';
import { useMarket } from '@/hooks/use-market';

const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { marketPath } = useMarket();
  const service = getServiceBySlug(slug);

  if (!service) {
    return <NotFound />;
  }

  const otherServices = servicesData.filter((item) => item.slug !== service.slug);

  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <main id="main-content" className="pt-28 pb-20">
        {/* Hero / Overview */}
        <section className="py-12 md:py-16 bg-dark">
          <div className="container mx-auto px-4">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-300">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to={marketPath} className="hover:text-blue-400 transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a href={`${marketPath}#services`} className="hover:text-blue-400 transition-colors">
                    Services
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-blue-400 font-medium" aria-current="page">
                  {service.name}
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <p className="text-sm uppercase tracking-widest text-blue-400 mb-3">
                  {service.eyebrow}
                </p>
                <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-6">
                  {service.heroTitle}
                </h1>
                <p className="text-lg md:text-xl text-gray-200 mb-6 leading-relaxed">
                  {service.heroSubtitle}
                </p>
                <p className="text-gray-300 mb-8 leading-relaxed">
                  {service.overview}
                </p>

                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="glass-card px-4 py-3 rounded-lg flex items-center gap-2">
                    <Tag size={18} className="text-blue-400" aria-hidden="true" />
                    <span className="text-sm text-gray-200">{service.startingPrice}</span>
                  </div>
                  <div className="glass-card px-4 py-3 rounded-lg flex items-center gap-2">
                    <Clock size={18} className="text-blue-400" aria-hidden="true" />
                    <span className="text-sm text-gray-200">{service.turnaround}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-blue-700 hover:bg-blue-600 text-white">
                    <a href={`${marketPath}#packages`}>
                      Customize in Packages
                      <ArrowRight size={18} className="ml-2" aria-hidden="true" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-electric/60 text-white hover:bg-electric/10"
                  >
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                      Discuss on WhatsApp
                    </a>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="glass-card p-6 md:p-8 rounded-xl border border-blue-500/20">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-11 h-11 rounded-full bg-blue-500/15 flex items-center justify-center text-blue-400">
                      <Layers size={22} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-blue-400">
                        Service Highlights
                      </p>
                      <h2 className="text-lg font-bold text-white">{service.name}</h2>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {service.outcomes.map((outcome) => (
                      <div key={outcome.label} className="bg-dark/70 border border-white/10 p-4 rounded-lg text-center">
                        <p className="text-base md:text-lg font-bold text-blue-400">{outcome.value}</p>
                        <p className="text-xs text-gray-300 mt-1">{outcome.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Deliverables & Ideal For */}
        <section className="py-16 bg-dark-lighter">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="glass-card p-8 rounded-xl">
                <h2 className="text-2xl font-bold text-white mb-6">
                  What&apos;s Included
                </h2>
                <ul className="space-y-4">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-gray-200">
                      <CheckCircle2
                        size={20}
                        className="text-blue-400 mt-0.5 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-card p-8 rounded-xl flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">
                    Who This Is Built For
                  </h2>
                  <ul className="space-y-4 mb-8">
                    {service.idealFor.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-gray-200">
                        <CheckCircle2
                          size={20}
                          className="text-blue-400 mt-0.5 flex-shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-lg bg-dark border border-blue-500/20">
                  <h3 className="text-lg font-bold text-white mb-2">
                    Ready to build your custom package?
                  </h3>
                  <p className="text-sm text-gray-300 mb-4">
                    Add or remove deliverables on our Packages page.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild className="bg-blue-700 hover:bg-blue-600 text-white">
                      <a href={`${marketPath}#packages`}>View Packages</a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="border-white/20 text-white hover:bg-white/10"
                    >
                      <Link to={marketPath}>
                        <ArrowLeft size={16} className="mr-2" aria-hidden="true" />
                        Back to Home
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Services */}
        <section className="py-16 bg-dark">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
              Explore More <span className="text-gradient">Services</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  to={other.path}
                  className="glass-card p-6 rounded-lg hover:border-blue-400/50 transition-all group block"
                >
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-300 mb-2">
                    {other.name}
                  </h3>
                  <p className="text-sm text-gray-300 mb-4 line-clamp-2">
                    {other.heroSubtitle}
                  </p>
                  <span className="inline-flex items-center text-sm font-medium text-blue-400 group-hover:text-blue-300">
                    Explore service
                    <ArrowRight size={14} className="ml-1" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ServiceDetailPage;
