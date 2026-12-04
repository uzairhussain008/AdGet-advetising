
import React, { useState } from 'react';
import { Check, ChevronRight, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface PackageFeature {
  name: string;
  included: boolean;
  price: number;
  discount?: string;
}

interface PricingPackage {
  id: string;
  title: string;
  basePrice: number;
  price: number;
  currency: string;
  period: string;
  description: string;
  features: PackageFeature[];
  isPopular?: boolean;
}

interface PriceChange {
  amount: number;
  type: 'add' | 'remove';
  visible: boolean;
}

const initialPackages: PricingPackage[] = [
  {
    id: 'basic',
    title: 'Basic',
    basePrice: 0,
    price: 750,
    currency: 'AED',
    period: 'month',
    description: 'Perfect for startups and small businesses looking to establish a social presence',
    features: [
      { name: '1 Logo Design', included: true, price: 250 },
      { name: 'Branding Kit', included: false, price: 350 },
      { name: 'Stationery Design', included: true, price: 200 },
      { name: '10 Social Media Posts', included: true, price: 300 },
      { name: 'Basic Video Editing - 1 video (up to 2 minutes) & 2 short reels with basic editing', included: false, price: 300 },
      { name: 'Full Website', included: false, price: 1200 },
      { name: 'Client Portal - Free Access', included: true, price: 0 },
    ],
  },
  {
    id: 'standard',
    title: 'Standard',
    basePrice: 0,
    price: 1500,
    currency: 'AED',
    period: 'month',
    description: 'Ideal for growing businesses needing more content and branding',
    features: [
      { name: '2 Logo Designs', included: true, price: 450, discount: '10% OFF' },
      { name: 'Branding Kit', included: true, price: 350 },
      { name: 'Stationery Design', included: true, price: 200 },
      { name: '20 Social Media Posts', included: true, price: 500, discount: '17% OFF' },
      { name: 'Basic Video Editing - 1 video (up to 2 minutes) & 2 short reels with basic editing', included: false, price: 300 },
      { name: 'Full Website', included: false, price: 1200 },
      { name: 'Client Portal - Free Access', included: true, price: 0 },
      { name: 'Landing Page', included: false, price: 400 },
    ],
    isPopular: true,
  },
  {
    id: 'premium',
    title: 'Premium',
    basePrice: 0,
    price: 2900,
    currency: 'AED',
    period: 'month',
    description: 'All-in-one solution for established brands looking for full-service marketing',
    features: [
      { name: '3 Logo Designs', included: true, price: 600, discount: '20% OFF' },
      { name: 'Branding Kit', included: true, price: 350 },
      { name: 'Stationery Design', included: true, price: 200 },
      { name: '30 Social Media Posts', included: true, price: 650, discount: '28% OFF' },
      { name: 'Basic Video Editing - 1 video (up to 2 minutes) & 2 short reels with basic editing', included: false, price: 300 },
      { name: 'Full Website', included: true, price: 1200 },
      { name: 'Client Portal - Free Access', included: true, price: 0 },
      { name: 'Landing Page', included: false, price: 400 },
    ],
  },
];

const PackagesSection = () => {
  const navigate = useNavigate();
  const [packages, setPackages] = useState<PricingPackage[]>(initialPackages);
  const [priceChanges, setPriceChanges] = useState<{[key: string]: PriceChange}>({});
  
  // Calculate price based on selected features - TRANSPARENT LOGIC
  const calculatePackagePrice = (features: PackageFeature[]): number => {
    return features.reduce((total, feature) => {
      if (feature.included) {
        return total + feature.price;
      }
      return total;
    }, 0);
  };
  
  // Show price change animation
  const showPriceChange = (packageId: string, amount: number, type: 'add' | 'remove') => {
    const key = `${packageId}-${Date.now()}`;
    setPriceChanges(prev => ({
      ...prev,
      [key]: { amount, type, visible: true }
    }));
    
    // Hide animation after 2 seconds
    setTimeout(() => {
      setPriceChanges(prev => ({
        ...prev,
        [key]: { ...prev[key], visible: false }
      }));
      
      // Remove from state after fade out
      setTimeout(() => {
        setPriceChanges(prev => {
          const { [key]: removed, ...rest } = prev;
          return rest;
        });
      }, 300);
    }, 2000);
  };
  
  // Toggle a feature and recalculate price - ALL items are now deselectable
  const toggleFeature = (packageId: string, featureName: string) => {
    setPackages(prevPackages => 
      prevPackages.map(pkg => {
        if (pkg.id === packageId) {
          const updatedFeatures = pkg.features.map(feature => {
            if (feature.name === featureName) {
              const wasIncluded = feature.included;
              const newIncluded = !feature.included;
              
              // Show price change animation
              if (newIncluded && !wasIncluded) {
                showPriceChange(packageId, feature.price, 'add');
              } else if (!newIncluded && wasIncluded) {
                showPriceChange(packageId, feature.price, 'remove');
              }
              
              return { ...feature, included: newIncluded };
            }
            return feature;
          });
          
          const newPrice = calculatePackagePrice(updatedFeatures);
          
          return {
            ...pkg,
            features: updatedFeatures,
            price: newPrice
          };
        }
        return pkg;
      })
    );
  };
  
  const handleGetStarted = (packageId: string) => {
    // Navigate to checkout with the selected package
    const selectedPkg = packages.find(p => p.id === packageId);
    if (selectedPkg) {
      navigate(`/dashboard/upgrade?plan=${packageId}&price=${selectedPkg.price}`);
    }
  };

  return (
    <section id="packages" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h3 className="text-sm uppercase tracking-widest text-primary mb-2">Customize Packages</h3>
          <h2 className="text-3xl md:text-4xl font-bold">Choose Your <span className="text-primary">Perfect Plan</span></h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Start with a base package and add only what you need. Watch your total update in real-time as you customize.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={pkg.id}
              className={`relative rounded-2xl overflow-hidden transition-all duration-300 group hover:scale-105 ${
                pkg.isPopular 
                  ? 'ring-2 ring-primary shadow-xl shadow-primary/20' 
                  : 'border border-border shadow-lg hover:shadow-xl'
              }`}
            >
              {/* Popular tag */}
              {pkg.isPopular && (
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full font-medium z-10">
                  Most Popular
                </div>
              )}
              
              <div className="p-8 h-full flex flex-col bg-card">
                {/* Package title and description */}
                <div className="mb-6">
                  <h3 className="text-xl md:text-2xl font-bold mb-2">{pkg.title}</h3>
                  <p className="text-sm text-muted-foreground">{pkg.description}</p>
                </div>
                
                {/* Price */}
                <div className="mb-6 relative">
                  <div className="flex items-baseline">
                    <span className="text-muted-foreground text-lg">{pkg.currency}</span>
                    <span className="text-3xl md:text-4xl font-bold ml-1 transition-all duration-300">{pkg.price}</span>
                    <span className="text-muted-foreground ml-1">/{pkg.period}</span>
                  </div>
                  
                  
                  {/* Price change animations */}
                  <div className="absolute -right-4 top-0">
                    {Object.entries(priceChanges)
                      .filter(([key]) => key.startsWith(pkg.id))
                      .map(([key, change]) => (
                        <div
                          key={key}
                          className={`absolute transition-all duration-300 transform ${
                            change.visible 
                              ? 'opacity-100 translate-y-0' 
                              : 'opacity-0 -translate-y-2'
                          }`}
                        >
                          <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                            change.type === 'add' 
                              ? 'text-emerald-400 bg-emerald-400/10' 
                              : 'text-red-400 bg-red-400/10'
                          }`}>
                            {change.type === 'add' ? '+' : '-'}{change.amount} {pkg.currency}
                          </span>
                        </div>
                      ))
                    }
                  </div>
                </div>
                
                {/* Features list */}
                <div className="flex-grow mb-6">
                  <div className="space-y-2">
                    {pkg.features.map((feature, i) => (
                      <div 
                        key={i} 
                        className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-200 ${
                          feature.included 
                            ? 'border-primary/20 bg-primary/5 shadow-sm' 
                            : 'border-border bg-background hover:border-primary/30'
                        }`}
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <button
                            onClick={() => toggleFeature(pkg.id, feature.name)}
                            className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
                              feature.included
                                ? 'border-primary bg-primary text-primary-foreground hover:bg-primary/90'
                                : 'border-border hover:border-primary/50 hover:bg-primary/5'
                            }`}
                          >
                            {feature.included ? <Check size={12} /> : <div className="w-3 h-3 border border-muted-foreground/30 rounded" />}
                          </button>
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`text-sm font-medium ${
                                feature.included ? 'text-foreground' : 'text-muted-foreground'
                              }`}>
                                {feature.name}
                              </span>
                              {feature.included && (
                                <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full font-medium">
                                  Required
                                </span>
                              )}
                              {feature.discount && (
                                <span className="text-xs px-2 py-0.5 bg-emerald-500/10 text-emerald-600 rounded-full font-medium">
                                  {feature.discount}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <div className="text-right">
                            <span className="text-sm font-medium text-primary">
                              {feature.price} {pkg.currency}
                            </span>
                            {feature.name.includes('Client Portal') && (
                              <div className="text-xs text-primary/70">/monthly</div>
                            )}
                          </div>
                          
                          <button
                            onClick={() => toggleFeature(pkg.id, feature.name)}
                            className={`w-6 h-6 rounded-full transition-all duration-200 flex items-center justify-center ${
                              feature.included
                                ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20'
                                : 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20'
                            }`}
                          >
                            {feature.included ? <Minus size={12} /> : <Plus size={12} />}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* CTA button */}
                <Button 
                  onClick={() => handleGetStarted(pkg.id)}
                  className={`mt-auto w-full group flex items-center justify-center gap-2 transition-all duration-200
                    ${pkg.isPopular 
                      ? 'bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg' 
                      : 'border-2 border-primary bg-background hover:bg-primary hover:text-primary-foreground'}`}
                >
                  Get Started
                  <ChevronRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Additional info */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-muted rounded-full">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-muted-foreground">
              Prices update instantly when you add or remove features
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            Need a custom solution? <button onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})} className="text-primary hover:underline transition-all font-medium">Contact us</button> for personalized plans.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;
