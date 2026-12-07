import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Info, Layers, MessageCircle, XCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { getServiceBySlug, services } from '@/data/services';
import { buildWhatsAppQuoteUrl } from '@/data/site';
import NotFound from '@/pages/NotFound';

const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  if (!service) {
    return <NotFound />;
  }

  const otherServices = services.filter((item) => item.slug !== service.slug);

  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <main id="main-content" className="pt-28 pb-20">
        {/* Hero / Intro */}
        <section className="py-12 md:py-16 bg-dark">
          <div className="container mx-auto px-4">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-300">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/" className="hover:text-blue-400 transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a href="/#services" className="hover:text-blue-400 transition-colors">
                    Services
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-blue-400 font-medium" aria-current="page">
                  {service.title}
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8">
                <p className="text-sm uppercase tracking-widest text-blue-400 mb-3">
                  {service.eyebrow}
                </p>
                <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-6">
                  {service.title}
                </h1>
                <p className="text-lg md:text-xl text-gray-200 mb-4 leading-relaxed">
                  {service.summary}
                </p>
                <p className="text-gray-300 mb-8 leading-relaxed">
                  {service.intro}
                </p>

                {service.note && (
                  <div className="glass-card p-4 rounded-lg border border-blue-500/30 flex items-start gap-3 mb-8">
                    <Info size={18} className="text-blue-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <p className="text-sm text-gray-200">{service.note}</p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-blue-700 hover:bg-blue-600 text-white">
                    <a href="/#pricing">
                      See plans
                      <ArrowRight size={18} className="ml-2" aria-hidden="true" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-electric/60 text-white hover:bg-electric/10 gap-2"
                  >
                    <a
                      href={buildWhatsAppQuoteUrl(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={18} aria-hidden="true" />
                      Get a quote
                    </a>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="glass-card p-6 md:p-8 rounded-xl border border-blue-500/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-full bg-blue-500/15 flex items-center justify-center text-blue-400">
                      <Layers size={22} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-blue-400">
                        Service Scope
                      </p>
                      <h2 className="text-lg font-bold text-white">{service.serviceType}</h2>
                    </div>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed mb-4">
                    Available as part of a monthly plan or as a standalone project depending on your scope.
                  </p>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                    Back to Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What's Included, Not Included & Who It's For */}
        <section className="py-16 bg-dark-lighter">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="glass-card p-8 rounded-xl space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">
                    What&apos;s Included
                  </h2>
                  <ul className="space-y-4">
                    {service.included.map((item) => (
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

                {service.notIncluded && service.notIncluded.length > 0 && (
                  <div className="pt-6 border-t border-white/10">
                    <h2 className="text-xl font-bold text-white mb-4">
                      Not Included
                    </h2>
                    <ul className="space-y-3">
                      {service.notIncluded.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-gray-300 text-sm">
                          <XCircle
                            size={18}
                            className="text-gray-400 mt-0.5 flex-shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="glass-card p-8 rounded-xl flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">
                    Who It&apos;s For
                  </h2>
                  <ul className="space-y-4 mb-8">
                    {service.whoItsFor.map((item) => (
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
                    Explore pricing &amp; next steps
                  </h3>
                  <p className="text-sm text-gray-300 mb-4">
                    Compare monthly plans and one-time projects or request a tailored quote on WhatsApp.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild className="bg-blue-700 hover:bg-blue-600 text-white">
                      <a href="/#pricing">See plans</a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="border-white/20 text-white hover:bg-white/10"
                    >
                      <a
                        href={buildWhatsAppQuoteUrl(service.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get a quote
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works (3 steps) */}
        <section className="py-16 bg-dark">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="text-sm uppercase tracking-widest text-blue-400 mb-2">Process</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                How It <span className="text-gradient">Works</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {service.howItWorks.map((step, index) => (
                <div key={step.title} className="glass-card p-6 rounded-xl border border-white/10">
                  <span className="inline-block text-xs font-bold tracking-widest text-blue-400 mb-3">
                    STEP 0{index + 1}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-300 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Internal links to the other 5 services */}
        <section className="py-16 bg-dark-lighter">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
              Explore Other <span className="text-gradient">Services</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  to={other.path}
                  className="glass-card p-6 rounded-lg hover:border-blue-400/50 transition-all group block"
                >
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-300 mb-2">
                    {other.title}
                  </h3>
                  <p className="text-sm text-gray-300 mb-4 line-clamp-2">
                    {other.summary}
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
