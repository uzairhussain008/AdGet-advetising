export interface MonthlyPlan {
  id: string;
  title: string;
  price: string;
  period: string;
  description: string;
  badge?: string;
  features: string[];
}

export interface PlanAddOn {
  id: string;
  title: string;
  price: string;
  note?: string;
}

export interface OneTimeProject {
  id: string;
  title: string;
  details?: string;
  price: string;
}

export const monthlyPlans: MonthlyPlan[] = [
  {
    id: 'monthly-basic',
    title: 'Basic',
    price: 'AED 2,000',
    period: '/month',
    description: 'Perfect for startups and small businesses.',
    features: [
      '5 social media posts',
      '5 Instagram reels',
      'Facebook page management',
      'Instagram account management',
      'Captions and hashtag research',
      'Monthly content calendar',
      'Post and reel scheduling',
      'Client portal access (launching soon)',
    ],
  },
  {
    id: 'monthly-standard',
    title: 'Standard',
    price: 'AED 4,000',
    period: '/month',
    description: 'Ideal for growing businesses looking to build a strong online presence.',
    badge: 'Recommended',
    features: [
      '15 posts',
      '8 reels',
      'Facebook page management',
      'Instagram account management',
      'Captions and hashtag research',
      'Monthly content calendar',
      'Post and reel scheduling',
      'Basic audience engagement',
      'Monthly performance report',
      'Client portal access (launching soon)',
    ],
  },
  {
    id: 'monthly-premium',
    title: 'Premium',
    price: 'AED 8,000',
    period: '/month',
    description: 'Complete digital presence for established and ambitious brands.',
    features: [
      '25 posts',
      '12 reels',
      'Facebook page management',
      'Instagram account management',
      'Captions and hashtag research',
      'Monthly content calendar',
      'Post and reel scheduling',
      'Audience engagement',
      'Monthly performance report',
      'Priority support',
      'Client portal access (launching soon)',
    ],
  },
];

export const planAddOns: PlanAddOn[] = [
  {
    id: 'addon-meta-ads',
    title: 'Meta Ads management',
    price: 'AED 2,000 /month',
    note: 'Ad budget separate',
  },
  {
    id: 'addon-extra-reel',
    title: 'Extra reel',
    price: 'AED 200 each',
  },
];

export const oneTimeProjects: OneTimeProject[] = [
  {
    id: 'onetime-logo',
    title: 'Logo design',
    price: 'from AED 800',
  },
  {
    id: 'onetime-brand-identity',
    title: 'Brand identity',
    details: 'logo, colours, fonts, basic guidelines, stationery',
    price: 'from AED 2,000',
  },
  {
    id: 'onetime-social-templates',
    title: 'Social media template set',
    details: '8 posts',
    price: 'from AED 700',
  },
  {
    id: 'onetime-reel-editing',
    title: 'Reel editing',
    price: 'from AED 200 per reel',
  },
  {
    id: 'onetime-website-seo',
    title: 'Website SEO',
    price: 'from AED 2,000',
  },
  {
    id: 'onetime-website-design',
    title: 'Website design and development',
    price: 'Custom quote',
  },
];

export const pricingNote =
  'Prices in AED, excluding VAT where applicable. Ad budget is paid by you directly to Meta.';

export const draftPricingTerms: string[] = [
  'Plans are billed monthly in advance.',
  'Social media management covers Facebook and Instagram.',
  'Reels are based on client-provided footage and professional shooting is not included.',
  'Paid advertising budget is separate.',
  'Website SEO is a one-time project and ongoing SEO is quoted separately.',
  'Websites, domain and hosting are quoted separately.',
  'Website maintenance and major updates are not included.',
];

export const draftTermsPlaceholder =
  'Cancellation notice, revisions per item and turnaround: to be confirmed.';
