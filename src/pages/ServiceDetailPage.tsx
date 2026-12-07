import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Info, MessageCircle, XCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ServiceMiniGraphic from '@/components/ServiceMiniGraphic';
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
    <div className="min-h-screen bg-brand-abyss text-white">
      <Navbar />
      <main id="main-content" className="pt-10 pb-20">
        {/* Hero / Intro */}
        <section className="py-10 md:py-14 bg-brand-abyss">
          <div className="container mx-auto px-4">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-brand-mist">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/" className="hover:text-brand-cyan transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a href="/#services" className="hover:text-brand-cyan transition-colors">
                    Services
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-brand-cyan font-medium" aria-current="page">
                  {service.title}
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8">
                <p className="text-sm font-medium tracking-wider text-brand-cyan mb-3">
                  {service.eyebrow}
                </p>
                <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-tight mb-5 text-white">
                  {service.title}
                </h1>
                <p className="text-lg md:text-xl text-white/90 mb-4 leading-relaxed">
                  {service.summary}
                </p>
                <p className="text-brand-mist mb-8 leading-relaxed">
                  {service.intro}
                </p>

                {service.note && (
                  <div className="glass-card p-4 rounded-xl border border-brand-cyan/30 flex items-start gap-3 mb-8">
                    <Info size={18} className="text-brand-cyan mt-0.5 shrink-0" aria-hidden="true" />
                    <p className="text-sm text-white/90">{service.note}</p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3.5">
                  <a
                    href={buildWhatsAppQuoteUrl(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold px-7 py-3 transition-colors"
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    <span>Get a quote</span>
                  </a>
                  <a
                    href="/#pricing"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-cyan/45 bg-brand-navy/60 hover:bg-brand-navy hover:border-brand-cyan text-white font-semibold px-7 py-3 transition-colors"
                  >
                    <span>See plans</span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="glass-card p-6 md:p-7 rounded-2xl border border-brand-cyan/20">
                  <div className="mb-5">
                    <ServiceMiniGraphic slug={service.slug} />
                  </div>
                  <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1">
                    Service scope
                  </p>
                  <h2 className="text-lg font-bold text-white mb-2">{service.serviceType}</h2>
                  <p className="text-sm text-brand-mist leading-relaxed mb-4">
                    Available as part of a monthly plan or as a standalone project depending on your scope.
                  </p>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-cyan hover:text-white transition-colors"
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                    <span>Back to home</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What's Included, Not Included & Who It's For */}
        <section className="py-16 bg-brand-navy/60 border-y border-brand-cyan/10">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card p-6 rounded-2xl space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-5">
                    What&apos;s included
                  </h2>
                  <ul className="space-y-3.5">
                    {service.included.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-white/90 text-[15px]">
                        <CheckCircle2
                          size={18}
                          className="text-[#2BE38B] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {service.notIncluded && service.notIncluded.length > 0 && (
                  <div className="pt-5 border-t border-brand-cyan/15">
                    <h2 className="text-xl font-bold text-white mb-3.5">
                      Not included
                    </h2>
                    <ul className="space-y-2.5">
                      {service.notIncluded.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-brand-mist text-sm">
                          <XCircle
                            size={17}
                            className="text-brand-mist/80 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="glass-card p-6 rounded-2xl flex flex-col justify-between gap-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-5">
                    Who it&apos;s for
                  </h2>
                  <ul className="space-y-3.5 mb-6">
                    {service.whoItsFor.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-white/90 text-[15px]">
                        <CheckCircle2
                          size={18}
                          className="text-[#2BE38B] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-brand-abyss/80 border border-brand-cyan/20">
                  <h3 className="text-lg font-bold text-white mb-2">
                    Explore pricing &amp; next steps
                  </h3>
                  <p className="text-sm text-brand-mist mb-4">
                    Compare monthly plans and one-time projects or request a tailored quote on WhatsApp.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppQuoteUrl(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-sm px-5 py-2.5 transition-colors"
                    >
                      Get a quote
                    </a>
                    <a
                      href="/#pricing"
                      className="inline-flex items-center justify-center rounded-full border border-brand-cyan/40 text-white hover:bg-brand-navy hover:border-brand-cyan font-semibold text-sm px-5 py-2.5 transition-colors"
                    >
                      See plans
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works (3 steps) */}
        <section className="py-16 bg-brand-abyss">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">Process</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                How it <span className="text-gradient">works</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {service.howItWorks.map((step, index) => (
                <div key={step.title} className="glass-card p-6 rounded-2xl">
                  <span className="inline-block text-xs font-bold tracking-wider text-brand-cyan mb-3 tabular-nums">
                    Step 0{index + 1}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-brand-mist leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Internal links to the other 5 services */}
        <section className="py-16 bg-brand-navy/60 border-t border-brand-cyan/10">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
              Explore other <span className="text-gradient">services</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  to={other.path}
                  className="glass-card p-6 rounded-2xl group block"
                >
                  <h3 className="text-lg font-bold text-white group-hover:text-brand-cyan mb-2 transition-colors">
                    {other.title}
                  </h3>
                  <p className="text-sm text-brand-mist mb-4 line-clamp-2">
                    {other.summary}
                  </p>
                  <span className="inline-flex items-center text-sm font-medium text-brand-cyan group-hover:text-white transition-colors">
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
