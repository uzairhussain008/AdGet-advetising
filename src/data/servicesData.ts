export interface ServiceDetail {
  slug: 'social-media' | 'branding' | 'web-design' | 'video' | 'marketing';
  path: string;
  name: string;
  serviceType: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  overview: string;
  startingPrice: string;
  numericPrice: string;
  turnaround: string;
  deliverables: string[];
  idealFor: string[];
  outcomes: { label: string; value: string }[];
}

export const servicesData: ServiceDetail[] = [
  {
    slug: 'social-media',
    path: '/services/social-media',
    name: 'Social Media Design & Management',
    serviceType: 'Social Media Marketing and Design',
    seoTitle: 'Social Media Design & Management | AdGet Advertising',
    seoDescription:
      'Scroll-stopping social media posts, reels, and Instagram & Facebook management for UAE brands. First drafts in 48 hours from 750 AED.',
    eyebrow: 'Social Media Services',
    heroTitle: 'Social Media Design & Account Management for UAE Brands',
    heroSubtitle:
      'Consistent visual feeds, Arabic & English copywriting, and strategic monthly publishing built to grow your reach and enquiries.',
    overview:
      'Your social media presence is often the first impression customers get of your business. Our social media service pairs thumb-stopping graphic design with structured content calendars and Instagram and Facebook management tailored to UAE audiences.',
    startingPrice: '300 AED / 10 posts (or from 750 AED/month)',
    numericPrice: '750',
    turnaround: 'First drafts in 48 hours',
    deliverables: [
      'Custom feed posts, carousels, and Stories templates aligned with your brand kit',
      'Bilingual English & Arabic caption copywriting and localized hashtag planning',
      'Monthly content calendar planning, scheduling, and profile management',
      'Design feedback and progress tracking inside your client portal',
    ],
    idealFor: [
      'Restaurants, cafes, and hospitality venues across the UAE',
      'Salons, clinics, and retail brands launching seasonal offers',
      'Startups and service businesses building consistent brand visibility',
    ],
    outcomes: [
      { label: 'Draft Turnaround', value: '48 Hours' },
      { label: 'Monthly Post Bundles', value: '10–30' },
      { label: 'Languages', value: 'EN & AR' },
    ],
  },
  {
    slug: 'branding',
    path: '/services/branding',
    name: 'Logo Design & Brand Identity',
    serviceType: 'Brand Identity and Logo Design',
    seoTitle: 'Logo Design & Brand Identity | AdGet Advertising',
    seoDescription:
      'Memorable logos, brand guidelines, and stationery design crafted for UAE startups and growing businesses. Custom packages with fast delivery.',
    eyebrow: 'Branding & Identity',
    heroTitle: 'Logo Design & Complete Brand Identity Systems',
    heroSubtitle:
      'Distinctive logos, cohesive color & typography systems, and print-ready stationery that make your business recognizable.',
    overview:
      'Strong branding builds trust before you speak to a prospect. Whether you are launching a new venture in the UAE or refreshing an established company, we craft versatile visual identities across digital and print.',
    startingPrice: '250 AED (Logo) / 350 AED (Full Branding Kit)',
    numericPrice: '250',
    turnaround: 'Initial concepts in 48 hours',
    deliverables: [
      '1 to 3 logo concepts tailored to your brand positioning',
      'Brand style guide covering color palette, typography, and logo usage rules',
      'Print-ready business cards, letterheads, and stationery design assets',
      'Vector and raster source files alongside ready-to-use exports',
    ],
    idealFor: [
      'New UAE startups preparing for launch',
      'Fashion, beauty, and consumer brands upgrading outdated visuals',
      'Corporate and real estate firms standardizing collateral',
    ],
    outcomes: [
      { label: 'Initial Concepts', value: '48 Hours' },
      { label: 'Logo Starting Price', value: '250 AED' },
      { label: 'Branding Kit', value: '350 AED' },
    ],
  },
  {
    slug: 'web-design',
    path: '/services/web-design',
    name: 'Website & Landing Page Design',
    serviceType: 'Website Design and Digital Experience',
    seoTitle: 'Website & Landing Page Design | AdGet Advertising',
    seoDescription:
      'High-converting responsive websites and landing pages designed for UAE businesses. Built for speed, accessibility, and clear customer conversion.',
    eyebrow: 'Web & Digital Design',
    heroTitle: 'Responsive Websites & High-Converting Landing Pages',
    heroSubtitle:
      'Fast-loading, mobile-first websites engineered to turn ad clicks and organic search visitors into inquiries.',
    overview:
      'We design and build responsive websites and campaign landing pages focused on clear messaging, accessibility, fast page loads, and direct lead capture for UAE businesses.',
    startingPrice: '400 AED (Landing Page) / 1,200 AED (Full Website)',
    numericPrice: '1200',
    turnaround: 'First concept in 48 hours',
    deliverables: [
      'Mobile-first responsive UI/UX design tailored for desktop, tablet, and smartphone',
      'SEO-ready structure with semantic headings, metadata, and optimized assets',
      'Lead capture forms and WhatsApp click-to-chat integration',
      'Asset handoff and project tracking inside your client dashboard',
    ],
    idealFor: [
      'Service businesses needing a dedicated landing page for ad campaigns',
      'Growing SMEs replacing slow sites with a modern brand home',
      'E-commerce and tech brands launching new offers',
    ],
    outcomes: [
      { label: 'Landing Page', value: '400 AED' },
      { label: 'Full Website', value: '1,200 AED' },
      { label: 'Optimization', value: 'Mobile + SEO' },
    ],
  },
  {
    slug: 'video',
    path: '/services/video',
    name: 'Video Editing & Short-Form Reels',
    serviceType: 'Commercial Video Editing and Motion Graphics',
    seoTitle: 'Video Editing & Short-Form Reels | AdGet Advertising',
    seoDescription:
      'Engaging Reels, TikToks, and promotional video editing for UAE brands. Fast 48-hour drafts, motion titles, and social-ready exports in every format.',
    eyebrow: 'Video Production',
    heroTitle: 'Video Editing, Motion Graphics & Short-Form Reels',
    heroSubtitle:
      'Turn raw footage and product clips into engaging short-form reels and promotional videos ready for social feeds.',
    overview:
      'Send us your raw clips or product shots and our editors handle pacing, color correction, captions, sound mixing, and motion titles formatted for social platforms.',
    startingPrice: 'From 300 AED (1 promo video + 2 short reels)',
    numericPrice: '300',
    turnaround: 'First cut delivered in 48 hours',
    deliverables: [
      '1 video (up to 2 minutes) and 2 short reels with clean editing',
      'On-screen titles, captions, and visual pacing for social feeds',
      'Color balance and audio cleanup for clear playback',
      'Vertical and widescreen MP4 exports ready to publish',
    ],
    idealFor: [
      'Restaurants, salons, and retail brands showcasing products or offers',
      'Real estate and service businesses presenting walkthroughs',
      'Brands testing video creatives for social campaigns',
    ],
    outcomes: [
      { label: 'First Cut', value: '48 Hours' },
      { label: 'Aspect Ratios', value: '9:16 & 16:9' },
      { label: 'Starter Bundle', value: '300 AED' },
    ],
  },
  {
    slug: 'marketing',
    path: '/services/marketing',
    name: 'Digital Marketing Campaigns',
    serviceType: 'Digital Advertising and Campaign Management',
    seoTitle: 'Digital Marketing Campaigns UAE | AdGet Advertising',
    seoDescription:
      'Full-funnel digital marketing campaigns combining creative ad design, audience targeting, and measurable ROI for growing businesses across the UAE.',
    eyebrow: 'Growth & Campaigns',
    heroTitle: 'Performance-Focused Digital Marketing Campaigns in the UAE',
    heroSubtitle:
      'Pair conversion-focused ad creatives with structured campaign execution to grow customer inquiries.',
    overview:
      'Great creative and structured campaign management belong together. AdGet coordinates ad graphics, video cuts, and landing page alignment in one place so you can launch campaigns faster.',
    startingPrice: 'Custom monthly packages from 1,500 AED',
    numericPrice: '1500',
    turnaround: 'First campaign drafts in 48 hours',
    deliverables: [
      'Multi-format static and video ad creatives built for testing',
      'Campaign structure aligned with your monthly offers and promotions',
      'Landing page alignment and WhatsApp / lead form call-to-action setup',
      'Live campaign tracking inside your client portal',
    ],
    idealFor: [
      'UAE businesses seeking consistent WhatsApp and form inquiries',
      'Retail and hospitality brands promoting seasonal offers',
      'Startups launching new products or services',
    ],
    outcomes: [
      { label: 'First Drafts', value: '48 Hours' },
      { label: 'Ad Formats', value: 'Static + Video' },
      { label: 'Tracking', value: 'Client Portal' },
    ],
  },
];

export const getServiceBySlug = (slug: string | undefined): ServiceDetail | undefined =>
  servicesData.find((service) => service.slug === slug);
