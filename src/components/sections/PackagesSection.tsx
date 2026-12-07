import React from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import {
  monthlyPackages,
  oneTimePackages,
  type PricingPackage,
} from '@/data/pricing';

const PackagesSection = () => {
  const { toast } = useToast();
  const hasPackages = monthlyPackages.length > 0 || oneTimePackages.length > 0;

  const handleRequestQuote = (title: string) => {
    toast({
      title: `${title} inquiry`,
      description: 'Share your scope in the contact form below or message us on WhatsApp.',
    });
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderPackageCard = (pkg: PricingPackage) => {
    const isMonthly = pkg.billing === 'monthly';

    return (
      <div
        key={pkg.id}
        className="relative rounded-2xl overflow-hidden transition-all duration-300 border border-border shadow-lg hover:shadow-xl hover:border-blue-500/40"
      >
        <div className="p-8 h-full flex flex-col bg-card">
          <div className="mb-6">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h4 className="text-xl md:text-2xl font-bold text-white">{pkg.title}</h4>
              <span className="text-xs px-2.5 py-1 rounded bg-blue-500/15 border border-blue-400/30 text-blue-300 font-medium">
                {isMonthly ? 'Monthly plan' : 'One-time project'}
              </span>
            </div>
            <p className="text-sm text-gray-300">{pkg.description}</p>
          </div>

          <div className="flex-grow mb-6">
            <p className="text-xs uppercase tracking-wider text-blue-400 font-semibold mb-3">
              What&apos;s included
            </p>
            <ul className="space-y-2.5">
              {pkg.features.map((feature) => (
                <li
                  key={feature.name}
                  className="flex items-center justify-between gap-2 p-3 rounded-lg border border-primary/25 bg-primary/5"
                >
                  <div className="flex items-center gap-3">
                    <Check size={16} className="text-blue-400 flex-shrink-0" aria-hidden="true" />
                    <span className="text-sm font-medium text-foreground">{feature.name}</span>
                  </div>
                  {feature.priceLabel && (
                    <span className="text-sm font-medium text-blue-400 flex-shrink-0">
                      {feature.priceLabel}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-white/10 mb-6">
            <p className="text-xs uppercase tracking-wider text-gray-300 mb-1">
              {isMonthly ? 'Monthly plan' : 'One-time project'}
            </p>
            <p className="text-2xl font-bold text-white">{pkg.priceLabel}</p>
          </div>

          <Button
            onClick={() => handleRequestQuote(pkg.title)}
            className="mt-auto w-full group flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-600 text-white transition-all duration-200"
          >
            Get Started
            <ChevronRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    );
  };

  return (
    <section id="packages" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-blue-400 mb-2">
            Packages &amp; Scope
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Flexible <span className="text-gradient">Packages</span>
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
            Choose between ongoing monthly support or one-time branding and website deliverables tailored to your scope.
          </p>
        </div>

        {hasPackages ? (
          <div className="space-y-16">
            {monthlyPackages.length > 0 && (
              <div>
                <div className="mb-8 border-b border-white/10 pb-4">
                  <h3 className="text-2xl font-bold text-white">Monthly plans</h3>
                  <p className="text-sm text-gray-300 mt-1">
                    Ongoing social media management, creative design, and campaign production.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {monthlyPackages.map((pkg) => renderPackageCard(pkg))}
                </div>
              </div>
            )}

            {oneTimePackages.length > 0 && (
              <div>
                <div className="mb-8 border-b border-white/10 pb-4">
                  <h3 className="text-2xl font-bold text-white">One-time projects</h3>
                  <p className="text-sm text-gray-300 mt-1">
                    Logo identity systems, brand guidelines, landing pages, and custom websites.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {oneTimePackages.map((pkg) => renderPackageCard(pkg))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="rounded-2xl border border-border bg-card p-8 flex flex-col justify-between">
              <div>
                <span className="inline-block text-xs px-2.5 py-1 rounded bg-blue-500/15 border border-blue-400/30 text-blue-300 font-medium mb-4">
                  Monthly plans
                </span>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Social Media &amp; Full Account Management
                </h3>
                <p className="text-sm text-gray-300 mb-6">
                  Social media design, video editing, performance campaigns, and ongoing account management scoped to your channels.
                </p>
                <p className="text-base font-semibold text-blue-300 mb-6">
                  [Pricing placeholder — add packages in src/data/pricing.ts]
                </p>
              </div>
              <Button
                onClick={() => handleRequestQuote('Monthly Plan')}
                className="w-full bg-blue-700 hover:bg-blue-600 text-white"
              >
                Request a Custom Quote
                <ChevronRight size={16} className="ml-2" aria-hidden="true" />
              </Button>
            </div>

            <div className="rounded-2xl border border-border bg-card p-8 flex flex-col justify-between">
              <div>
                <span className="inline-block text-xs px-2.5 py-1 rounded bg-blue-500/15 border border-blue-400/30 text-blue-300 font-medium mb-4">
                  One-time projects
                </span>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Branding &amp; Website Builds
                </h3>
                <p className="text-sm text-gray-300 mb-6">
                  Brand identity, logo design, visual guidelines, landing pages, and full website builds scoped to your requirements.
                </p>
                <p className="text-base font-semibold text-blue-300 mb-6">
                  [Pricing placeholder — add packages in src/data/pricing.ts]
                </p>
              </div>
              <Button
                onClick={() => handleRequestQuote('One-Time Project')}
                variant="outline"
                className="w-full border-electric/50 text-white hover:bg-electric/10"
              >
                Request a Project Quote
                <ChevronRight size={16} className="ml-2" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}

        <div className="text-center mt-12">
          <p className="text-sm text-gray-300">
            Have specific deliverables in mind?{' '}
            <a href="#contact" className="text-blue-400 hover:underline transition-all font-medium">
              Contact us
            </a>{' '}
            to discuss your project scope.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;
