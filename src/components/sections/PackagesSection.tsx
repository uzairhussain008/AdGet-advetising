import React, { useState } from 'react';
import { Check, ChevronRight, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface PackageFeature {
  name: string;
  included: boolean;
  price: number;
  discount?: string;
  isFree?: boolean;
}

interface PricingPackage {
  id: string;
  title: string;
  billing: 'monthly' | 'one-time';
  currency: string;
  description: string;
  features: PackageFeature[];
}

interface PriceChange {
  amount: number;
  type: 'add' | 'remove';
  visible: boolean;
}

const initialMonthlyPackages: PricingPackage[] = [
  {
    id: 'monthly-basic',
    title: 'Basic',
    billing: 'monthly',
    currency: 'AED',
    description: 'Essential monthly social content for startups and small businesses.',
    features: [
      { name: '10 Social Media Posts', included: true, price: 300 },
      { name: 'Social Media Management', included: false, price: 250 },
      {
        name: 'Basic Video Editing — 1 video (up to 2 minutes) & 2 short reels',
        included: false,
        price: 300,
      },
      { name: 'Client Portal Access', included: true, price: 0, isFree: true },
    ],
  },
  {
    id: 'monthly-standard',
    title: 'Standard',
    billing: 'monthly',
    currency: 'AED',
    description: 'Consistent monthly posting and account management for growing brands.',
    features: [
      { name: '20 Social Media Posts', included: true, price: 500, discount: '17% OFF' },
      { name: 'Social Media Management', included: true, price: 250 },
      {
        name: 'Basic Video Editing — 1 video (up to 2 minutes) & 2 short reels',
        included: false,
        price: 300,
      },
      { name: 'Client Portal Access', included: true, price: 0, isFree: true },
    ],
  },
  {
    id: 'monthly-premium',
    title: 'Premium',
    billing: 'monthly',
    currency: 'AED',
    description: 'Full monthly social media content, management, and video editing.',
    features: [
      { name: '30 Social Media Posts', included: true, price: 650, discount: '28% OFF' },
      { name: 'Social Media Management', included: true, price: 350 },
      {
        name: 'Basic Video Editing — 1 video (up to 2 minutes) & 2 short reels',
        included: true,
        price: 300,
      },
      { name: 'Client Portal Access', included: true, price: 0, isFree: true },
    ],
  },
];

const initialOneTimePackages: PricingPackage[] = [
  {
    id: 'onetime-brand',
    title: 'Brand Identity',
    billing: 'one-time',
    currency: 'AED',
    description: 'Logo, brand guidelines, and print-ready stationery delivered once.',
    features: [
      { name: 'Logo Design (1 concept)', included: true, price: 250 },
      { name: 'Branding Kit', included: true, price: 350 },
      { name: 'Stationery Design', included: true, price: 200 },
      { name: 'Landing Page', included: false, price: 400 },
      { name: 'Full Website', included: false, price: 1200 },
    ],
  },
  {
    id: 'onetime-launch',
    title: 'Brand & Landing Page',
    billing: 'one-time',
    currency: 'AED',
    description: 'Multi-concept logo, brand kit, and a conversion-ready landing page.',
    features: [
      { name: 'Logo Design (2 concepts)', included: true, price: 450, discount: '10% OFF' },
      { name: 'Branding Kit', included: true, price: 350 },
      { name: 'Stationery Design', included: false, price: 200 },
      { name: 'Landing Page', included: true, price: 400 },
      { name: 'Full Website', included: false, price: 1200 },
    ],
  },
  {
    id: 'onetime-complete',
    title: 'Complete Brand & Website',
    billing: 'one-time',
    currency: 'AED',
    description: 'Full brand identity system paired with a custom responsive website.',
    features: [
      { name: 'Logo Design (3 concepts)', included: true, price: 600, discount: '20% OFF' },
      { name: 'Branding Kit', included: true, price: 350 },
      { name: 'Stationery Design', included: true, price: 200 },
      { name: 'Full Website', included: true, price: 1200 },
      { name: 'Landing Page', included: false, price: 400 },
    ],
  },
];

const calculatePackagePrice = (features: PackageFeature[]): number =>
  features.reduce((total, feature) => (feature.included ? total + feature.price : total), 0);

const PackagesSection = () => {
  const { toast } = useToast();
  const [monthlyPackages, setMonthlyPackages] = useState<PricingPackage[]>(initialMonthlyPackages);
  const [oneTimePackages, setOneTimePackages] = useState<PricingPackage[]>(initialOneTimePackages);
  const [priceChanges, setPriceChanges] = useState<Record<string, PriceChange>>({});

  const showPriceChange = (packageId: string, amount: number, type: 'add' | 'remove') => {
    if (amount === 0) return;
    const key = `${packageId}-${Date.now()}`;
    setPriceChanges((prev) => ({
      ...prev,
      [key]: { amount, type, visible: true },
    }));

    setTimeout(() => {
      setPriceChanges((prev) => {
        if (!prev[key]) return prev;
        return {
          ...prev,
          [key]: { ...prev[key], visible: false },
        };
      });

      setTimeout(() => {
        setPriceChanges((prev) => {
          const next = { ...prev };
          delete next[key];
          return next;
        });
      }, 300);
    }, 1800);
  };

  const toggleFeature = (
    billing: 'monthly' | 'one-time',
    packageId: string,
    featureName: string
  ) => {
    const updater = (prev: PricingPackage[]) =>
      prev.map((pkg) => {
        if (pkg.id !== packageId) return pkg;
        const updatedFeatures = pkg.features.map((feature) => {
          if (feature.name !== featureName) return feature;
          const newIncluded = !feature.included;
          showPriceChange(packageId, feature.price, newIncluded ? 'add' : 'remove');
          return { ...feature, included: newIncluded };
        });
        return { ...pkg, features: updatedFeatures };
      });

    if (billing === 'monthly') {
      setMonthlyPackages(updater);
    } else {
      setOneTimePackages(updater);
    }
  };

  const handleGetStarted = (pkg: PricingPackage) => {
    const total = calculatePackagePrice(pkg.features);
    const billingLabel = pkg.billing === 'monthly' ? 'per month' : 'one-time project';
    toast({
      title: `${pkg.title} selected`,
      description: `Estimated total: ${pkg.currency} ${total} (${billingLabel}). Send us a message below to get started.`,
    });
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderPackageCard = (pkg: PricingPackage) => {
    const total = calculatePackagePrice(pkg.features);
    const isMonthly = pkg.billing === 'monthly';

    return (
      <div
        key={pkg.id}
        className="relative rounded-2xl overflow-hidden transition-all duration-300 border border-border shadow-lg hover:shadow-xl hover:border-blue-500/40"
      >
        <div className="p-8 h-full flex flex-col bg-card">
          {/* Package title and description */}
          <div className="mb-6">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h4 className="text-xl md:text-2xl font-bold text-white">{pkg.title}</h4>
              <span className="text-xs px-2.5 py-1 rounded bg-blue-500/15 border border-blue-400/30 text-blue-300 font-medium">
                {isMonthly ? 'Monthly plan' : 'One-time project'}
              </span>
            </div>
            <p className="text-sm text-gray-300">{pkg.description}</p>
          </div>

          {/* What is included FIRST */}
          <div className="flex-grow mb-6">
            <p className="text-xs uppercase tracking-wider text-blue-400 font-semibold mb-3">
              What&apos;s included
            </p>
            <div className="space-y-2">
              {pkg.features.map((feature, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between gap-2 p-3 rounded-lg border transition-all duration-200 ${
                    feature.included
                      ? 'border-primary/25 bg-primary/5 shadow-sm'
                      : 'border-border bg-background hover:border-primary/30'
                  }`}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <button
                      type="button"
                      onClick={() => toggleFeature(pkg.billing, pkg.id, feature.name)}
                      aria-label={`${feature.included ? 'Remove' : 'Add'} ${feature.name} in ${pkg.title}`}
                      aria-pressed={feature.included}
                      className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center flex-shrink-0 ${
                        feature.included
                          ? 'border-blue-500 bg-blue-600 text-white hover:bg-blue-500'
                          : 'border-border hover:border-blue-400 hover:bg-blue-500/10'
                      }`}
                    >
                      {feature.included ? (
                        <Check size={12} aria-hidden="true" />
                      ) : (
                        <span className="w-3 h-3 border border-gray-400 rounded" />
                      )}
                    </button>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`text-sm font-medium ${
                            feature.included ? 'text-foreground' : 'text-gray-300'
                          }`}
                        >
                          {feature.name}
                        </span>
                        {feature.included && (
                          <span className="text-xs px-2 py-0.5 bg-blue-500/20 text-blue-300 rounded font-medium">
                            Included
                          </span>
                        )}
                        {feature.discount && (
                          <span className="text-xs px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded font-medium">
                            {feature.discount}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <div className="text-right">
                      <span className="text-sm font-medium text-blue-400">
                        {feature.isFree ? 'Free' : `${feature.price} ${pkg.currency}`}
                      </span>
                      {!feature.isFree && (
                        <div className="text-[11px] text-gray-300">
                          {isMonthly ? '/month' : 'one-time'}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleFeature(pkg.billing, pkg.id, feature.name)}
                      aria-label={`${feature.included ? 'Remove' : 'Add'} ${feature.name}`}
                      className={`w-6 h-6 rounded-full transition-all duration-200 flex items-center justify-center ${
                        feature.included
                          ? 'bg-red-500/15 text-red-400 hover:bg-red-500/25'
                          : 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25'
                      }`}
                    >
                      {feature.included ? (
                        <Minus size={12} aria-hidden="true" />
                      ) : (
                        <Plus size={12} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Price SECOND (exact sum of included items) */}
          <div className="pt-4 border-t border-white/10 mb-6 relative">
            <p className="text-xs uppercase tracking-wider text-gray-300 mb-1">
              {isMonthly ? 'Monthly total' : 'One-time project total'}
            </p>
            <div className="flex items-baseline">
              <span className="text-gray-300 text-lg">{pkg.currency}</span>
              <span className="text-3xl md:text-4xl font-bold ml-1.5 text-white transition-all duration-300">
                {total}
              </span>
              <span className="text-gray-300 ml-1.5 text-sm">
                {isMonthly ? '/month' : 'one-time'}
              </span>
            </div>

            <div className="absolute right-0 top-4">
              {Object.entries(priceChanges)
                .filter(([key]) => key.startsWith(`${pkg.id}-`))
                .map(([key, change]) => (
                  <div
                    key={key}
                    className={`transition-all duration-300 transform ${
                      change.visible
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 -translate-y-2'
                    }`}
                  >
                    <span
                      className={`text-sm font-medium px-2 py-1 rounded ${
                        change.type === 'add'
                          ? 'text-emerald-300 bg-emerald-500/15'
                          : 'text-red-300 bg-red-500/15'
                      }`}
                    >
                      {change.type === 'add' ? '+' : '-'}
                      {change.amount} {pkg.currency}
                    </span>
                  </div>
                ))}
            </div>
          </div>

          {/* CTA button */}
          <Button
            onClick={() => handleGetStarted(pkg)}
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
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-blue-400 mb-2">
            Customize Packages
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Choose Your <span className="text-gradient">Perfect Plan</span>
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
            Select a monthly content plan or a one-time branding and web project. Toggle items on or off to see your exact total update in real time.
          </p>
        </div>

        {/* Monthly plans */}
        <div className="mb-16">
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <h3 className="text-2xl font-bold text-white">Monthly plans</h3>
              <p className="text-sm text-gray-300 mt-1">
                Social media posts, account management, and video editing billed monthly.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {monthlyPackages.map((pkg) => renderPackageCard(pkg))}
          </div>
        </div>

        {/* One-time projects */}
        <div>
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <h3 className="text-2xl font-bold text-white">One-time projects</h3>
              <p className="text-sm text-gray-300 mt-1">
                Logo design, branding kits, stationery, landing pages, and full websites billed once per project.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {oneTimePackages.map((pkg) => renderPackageCard(pkg))}
          </div>
        </div>

        {/* Additional info */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-muted rounded">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-200">
              Totals equal the exact sum of your selected deliverables
            </span>
          </div>
          <p className="text-sm text-gray-300 mt-4">
            Need a custom scope?{' '}
            <a href="#contact" className="text-blue-400 hover:underline transition-all font-medium">
              Contact us
            </a>{' '}
            for a tailored quote.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;
