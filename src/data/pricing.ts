export type CurrencyCode = 'AED' | 'USD';

export const USD_PRICE_PLACEHOLDER = 'USD price - set';

export interface PricingFeature {
  name: string;
  included: boolean;
  aedPrice: number;
  usdPrice: number | null;
  discount?: string;
  isFree?: boolean;
}

export interface PricingPackage {
  id: string;
  title: string;
  billing: 'monthly' | 'one-time';
  description: string;
  features: PricingFeature[];
}

export const initialMonthlyPackages: PricingPackage[] = [
  {
    id: 'monthly-basic',
    title: 'Basic',
    billing: 'monthly',
    description: 'Essential monthly social content for startups and small businesses.',
    features: [
      { name: '10 Social Media Posts', included: true, aedPrice: 300, usdPrice: null },
      { name: 'Social Media Management', included: false, aedPrice: 250, usdPrice: null },
      {
        name: 'Basic Video Editing — 1 video (up to 2 minutes) & 2 short reels',
        included: false,
        aedPrice: 300,
        usdPrice: null,
      },
      { name: 'Client Portal Access', included: true, aedPrice: 0, usdPrice: 0, isFree: true },
    ],
  },
  {
    id: 'monthly-standard',
    title: 'Standard',
    billing: 'monthly',
    description: 'Consistent monthly posting and account management for growing brands.',
    features: [
      {
        name: '20 Social Media Posts',
        included: true,
        aedPrice: 500,
        usdPrice: null,
        discount: '17% OFF',
      },
      { name: 'Social Media Management', included: true, aedPrice: 250, usdPrice: null },
      {
        name: 'Basic Video Editing — 1 video (up to 2 minutes) & 2 short reels',
        included: false,
        aedPrice: 300,
        usdPrice: null,
      },
      { name: 'Client Portal Access', included: true, aedPrice: 0, usdPrice: 0, isFree: true },
    ],
  },
  {
    id: 'monthly-premium',
    title: 'Premium',
    billing: 'monthly',
    description: 'Full monthly social media content, management, and video editing.',
    features: [
      {
        name: '30 Social Media Posts',
        included: true,
        aedPrice: 650,
        usdPrice: null,
        discount: '28% OFF',
      },
      { name: 'Social Media Management', included: true, aedPrice: 350, usdPrice: null },
      {
        name: 'Basic Video Editing — 1 video (up to 2 minutes) & 2 short reels',
        included: true,
        aedPrice: 300,
        usdPrice: null,
      },
      { name: 'Client Portal Access', included: true, aedPrice: 0, usdPrice: 0, isFree: true },
    ],
  },
];

export const initialOneTimePackages: PricingPackage[] = [
  {
    id: 'onetime-brand',
    title: 'Brand Identity',
    billing: 'one-time',
    description: 'Logo, brand guidelines, and print-ready stationery delivered once.',
    features: [
      { name: 'Logo Design (1 concept)', included: true, aedPrice: 250, usdPrice: null },
      { name: 'Branding Kit', included: true, aedPrice: 350, usdPrice: null },
      { name: 'Stationery Design', included: true, aedPrice: 200, usdPrice: null },
      { name: 'Landing Page', included: false, aedPrice: 400, usdPrice: null },
      { name: 'Full Website', included: false, aedPrice: 1200, usdPrice: null },
    ],
  },
  {
    id: 'onetime-launch',
    title: 'Brand & Landing Page',
    billing: 'one-time',
    description: 'Multi-concept logo, brand kit, and a conversion-ready landing page.',
    features: [
      {
        name: 'Logo Design (2 concepts)',
        included: true,
        aedPrice: 450,
        usdPrice: null,
        discount: '10% OFF',
      },
      { name: 'Branding Kit', included: true, aedPrice: 350, usdPrice: null },
      { name: 'Stationery Design', included: false, aedPrice: 200, usdPrice: null },
      { name: 'Landing Page', included: true, aedPrice: 400, usdPrice: null },
      { name: 'Full Website', included: false, aedPrice: 1200, usdPrice: null },
    ],
  },
  {
    id: 'onetime-complete',
    title: 'Complete Brand & Website',
    billing: 'one-time',
    description: 'Full brand identity system paired with a custom responsive website.',
    features: [
      {
        name: 'Logo Design (3 concepts)',
        included: true,
        aedPrice: 600,
        usdPrice: null,
        discount: '20% OFF',
      },
      { name: 'Branding Kit', included: true, aedPrice: 350, usdPrice: null },
      { name: 'Stationery Design', included: true, aedPrice: 200, usdPrice: null },
      { name: 'Full Website', included: true, aedPrice: 1200, usdPrice: null },
      { name: 'Landing Page', included: false, aedPrice: 400, usdPrice: null },
    ],
  },
];

export const getFeatureNumericPrice = (
  feature: PricingFeature,
  currency: CurrencyCode
): number | null => {
  if (feature.isFree) return 0;
  return currency === 'AED' ? feature.aedPrice : feature.usdPrice;
};

export const formatFeaturePrice = (
  feature: PricingFeature,
  currency: CurrencyCode
): string => {
  if (feature.isFree) return 'Free';
  const amount = getFeatureNumericPrice(feature, currency);
  if (amount === null) return USD_PRICE_PLACEHOLDER;
  return `${amount} ${currency}`;
};

export const calculatePackageTotal = (
  features: PricingFeature[],
  currency: CurrencyCode
): number | null => {
  let sum = 0;
  for (const feature of features) {
    if (!feature.included) continue;
    const price = getFeatureNumericPrice(feature, currency);
    if (price === null) return null;
    sum += price;
  }
  return sum;
};
