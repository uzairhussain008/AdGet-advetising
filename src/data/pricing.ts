export interface MonthlyPlan {
  id: string;
  title: string;
  priceAed: number;
  price: string;
  period: string;
  description: string;
  headline: string;
  badge?: string;
  features: string[];
}

export interface PlanAddOn {
  id: string;
  title: string;
  priceAed: number;
  price: string;
  note?: string;
}

export interface OneTimeProject {
  id: string;
  icon:
    | 'logo'
    | 'brand'
    | 'templates'
    | 'reel'
    | 'seo'
    | 'website'
    | 'tshirt'
    | 'illustration'
    | 'print';
  title: string;
  details: string;
  startingPriceAed: number | null;
  price: string;
}

export const formatAed = (amount: number): string =>
  `AED ${amount.toLocaleString('en-US')}`;

export const monthlyPlans: MonthlyPlan[] = [
  {
    id: 'monthly-basic',
    title: 'Basic',
    priceAed: 2000,
    price: 'AED 2,000',
    period: '/month',
    description: 'For startups and small businesses.',
    headline: '5 posts · 5 reels',
    features: [
      'Facebook and Instagram management',
      'Captions and hashtag research',
      'Monthly content calendar and scheduling',
      'Client portal access',
    ],
  },
  {
    id: 'monthly-standard',
    title: 'Standard',
    priceAed: 4000,
    price: 'AED 4,000',
    period: '/month',
    description: 'For growing brands building presence.',
    headline: '15 posts · 8 reels',
    badge: 'Recommended',
    features: [
      'Facebook and Instagram management',
      'Captions and hashtag research',
      'Monthly content calendar and scheduling',
      'Client portal access',
      'Basic audience engagement',
      'Monthly performance report',
    ],
  },
  {
    id: 'monthly-premium',
    title: 'Premium',
    priceAed: 8000,
    price: 'AED 8,000',
    period: '/month',
    description: 'Complete digital presence for brands.',
    headline: '25 posts · 12 reels',
    features: [
      'Facebook and Instagram management',
      'Captions and hashtag research',
      'Monthly content calendar and scheduling',
      'Audience engagement',
      'Monthly performance report',
      'Priority support & client portal access',
    ],
  },
];

export const metaAdsAddOn: PlanAddOn = {
  id: 'addon-meta-ads',
  title: 'Meta Ads management',
  priceAed: 2000,
  price: '+AED 2,000/mo',
  note: 'ad budget separate',
};

export const extraReelAddOn = {
  id: 'addon-extra-reel',
  title: 'Extra reels',
  unitPriceAed: 200,
  min: 0,
  max: 10,
  unitLabel: 'AED 200 each',
};

export const oneTimeProjects: OneTimeProject[] = [
  {
    id: 'onetime-logo',
    icon: 'logo',
    title: 'Logo design',
    details: 'Custom logo concepts and vector files',
    startingPriceAed: 800,
    price: 'from AED 800',
  },
  {
    id: 'onetime-brand-identity',
    icon: 'brand',
    title: 'Brand identity',
    details: 'Logo, colours, fonts, basic guidelines, stationery',
    startingPriceAed: 2000,
    price: 'from AED 2,000',
  },
  {
    id: 'onetime-social-templates',
    icon: 'templates',
    title: 'Social media template set (10 posts)',
    details: 'Reusable branded post templates',
    startingPriceAed: 700,
    price: 'from AED 700',
  },
  {
    id: 'onetime-reel-editing',
    icon: 'reel',
    title: 'Reel editing',
    details: 'Edited from your provided footage',
    startingPriceAed: 200,
    price: 'from AED 200 per reel',
  },
  {
    id: 'onetime-website-seo',
    icon: 'seo',
    title: 'Website SEO',
    details: 'On-page and technical SEO setup',
    startingPriceAed: 2000,
    price: 'from AED 2,000',
  },
  {
    id: 'onetime-website-design',
    icon: 'website',
    title: 'Website design and development',
    details: 'Custom scope, design, and build',
    startingPriceAed: null,
    price: 'Custom quote',
  },
  {
    id: 'onetime-tshirt-design',
    icon: 'tshirt',
    title: 'Custom T-shirt design',
    details: 'Print-ready artwork for apparel',
    startingPriceAed: null,
    price: 'Custom quote',
  },
  {
    id: 'onetime-digital-illustration',
    icon: 'illustration',
    title: 'Digital illustration',
    details: 'Custom illustrated artwork',
    startingPriceAed: null,
    price: 'Custom quote',
  },
  {
    id: 'onetime-print-media',
    icon: 'print',
    title: 'Print media design',
    details: 'Flyers, brochures, posters and banners',
    startingPriceAed: null,
    price: 'Custom quote',
  },
];

export const pricingNote =
  'Prices in AED, excluding VAT where applicable. Ad budget is paid by you directly to Meta.';

export const pricingTerms: string[] = [
  'Work starts after the 40% advance.',
  'First month: 40% advance to start, the balance on your first delivery. From month 2: the full monthly fee at the start of each month.',
  'Social media management covers Facebook and Instagram.',
  'Reels are based on client-provided footage and professional shooting is not included.',
  'Paid advertising budget is separate.',
  'Website SEO is a one-time project and ongoing SEO is quoted separately.',
  'Websites, domain and hosting are quoted separately.',
  'Website maintenance and major updates are not included.',
  'Revisions: up to 2 rounds per deliverable; extra rounds are quoted separately.',
  'Turnaround: first drafts within 48 working hours after we receive your brief and materials.',
  "Cancellation: monthly plans can be cancelled with 30 days' written notice; the advance is non-refundable once work has started.",
  'Final files are released after full payment.',
];
