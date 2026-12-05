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
  image: string;
  imageAlt: string;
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
      'Your social media presence is often the first impression customers get of your business. Our social media team pairs thumb-stopping graphic design with structured content calendars, hashtag research, and hands-off Instagram and Facebook management tailored to UAE audiences.',
    startingPrice: '300 AED / 10 posts (or from 750 AED/month)',
    numericPrice: '750',
    turnaround: 'First drafts in 48 hours',
    deliverables: [
      'Custom feed posts, carousels, and Instagram Stories templates aligned with your brand kit',
      'Bilingual English & Arabic caption copywriting and localized hashtag strategy',
      'Monthly content calendar planning, scheduling, and community inbox moderation',
      'Monthly reach, engagement, and follower growth reporting inside your client portal',
    ],
    idealFor: [
      'Restaurants, cafes, and hospitality venues across Dubai and Abu Dhabi',
      'Salons, clinics, and lifestyle retail brands launching seasonal offers',
      'B2B startups building consistent authority on Instagram and LinkedIn',
    ],
    outcomes: [
      { label: 'Draft Turnaround', value: '48 Hours' },
      { label: 'Monthly Post Bundles', value: '10–30+' },
      { label: 'Languages', value: 'EN & AR' },
    ],
    image: '/images/portfolio-restaurant.webp',
    imageAlt: 'Social media campaign graphics designed for a UAE restaurant brand',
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
      'Distinctive logos, cohesive color & typography systems, and print-ready stationery that make your business instantly recognizable.',
    overview:
      'Strong branding builds trust before you ever speak to a prospect. Whether you are launching a new venture in the UAE or refreshing an established company, we craft versatile visual identities that work seamlessly from a mobile favicon to storefront signage.',
    startingPrice: '250 AED (Logo) / 350 AED (Full Branding Kit)',
    numericPrice: '250',
    turnaround: 'Initial concepts in 48 hours',
    deliverables: [
      '1 to 3 original logo concepts with unlimited refinements on the chosen direction',
      'Complete brand style guide covering color palette, typography, and logo usage rules',
      'Print-ready business cards, letterheads, and packaging or menu stationery assets',
      'Full vector and raster source files (AI, EPS, SVG, PDF, PNG) with full ownership',
    ],
    idealFor: [
      'New UAE startups preparing for launch and investor pitches',
      'Fashion, beauty, and consumer brands upgrading outdated visuals',
      'Corporate and real estate firms standardizing multi-channel collateral',
    ],
    outcomes: [
      { label: 'Initial Concepts', value: '48 Hours' },
      { label: 'File Formats', value: 'AI / SVG / PDF' },
      { label: 'Revisions', value: 'Unlimited' },
    ],
    image: '/images/portfolio-fashion.webp',
    imageAlt: 'Logo and corporate brand identity system showcase',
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
      'Fast-loading, mobile-first websites engineered to turn ad clicks and organic search visitors into WhatsApp leads and paying customers.',
    overview:
      'A great ad campaign falls flat if your website is slow or confusing on mobile. We design and build modern, responsive websites and campaign landing pages focused on clear messaging, accessibility, fast page loads, and direct lead capture.',
    startingPrice: '400 AED (Landing Page) / 1,200 AED (Full Website)',
    numericPrice: '1200',
    turnaround: 'Wireframe & first concept in 48–72 hours',
    deliverables: [
      'Mobile-first responsive UI/UX design tailored for desktop, tablet, and smartphone',
      'SEO-ready structure with semantic headings, metadata, and fast WebP assets',
      'Lead capture forms, WhatsApp click-to-chat integration, and analytics tracking',
      'Post-launch walkthrough and asset handoff inside your client dashboard',
    ],
    idealFor: [
      'Service businesses needing a dedicated landing page for Google or Meta ads',
      'Growing SMEs replacing slow template sites with a modern brand home',
      'E-commerce and SaaS brands launching new product lines',
    ],
    outcomes: [
      { label: 'Landing Page', value: 'From 400 AED' },
      { label: 'Full Website', value: 'From 1,200 AED' },
      { label: 'Optimization', value: 'Mobile + SEO' },
    ],
    image: '/images/portfolio-ecommerce.webp',
    imageAlt: 'Responsive e-commerce and business website interface design',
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
      'Turn raw footage and product clips into high-retention Instagram Reels, TikToks, and brand promos built for modern feeds.',
    overview:
      'Short-form video drives the highest organic reach and lowest ad costs across Instagram, TikTok, and YouTube Shorts. Send us your raw clips or product shots and our editors handle pacing, color grading, bilingual captions, sound design, and motion titles.',
    startingPrice: 'From 300 AED (1 promo video + 2 short reels)',
    numericPrice: '300',
    turnaround: 'First cut delivered in 48 hours',
    deliverables: [
      '1 horizontal or vertical promotional video (up to 2 minutes) plus 2 short-form Reels',
      'Dynamic hook pacing, animated lower-thirds, and on-screen kinetic captions',
      'Color correction, licensed background audio, and clean sound mixing',
      'Platform-ready 9:16 vertical, 1:1 square, and 16:9 widescreen MP4 exports',
    ],
    idealFor: [
      'Restaurants, gyms, and clinics showcasing behind-the-scenes clips',
      'Real estate agents and automotive dealers presenting property or inventory tours',
      'E-commerce brands testing multiple video hooks for paid social ads',
    ],
    outcomes: [
      { label: 'First Cut', value: '48 Hours' },
      { label: 'Aspect Ratios', value: '9:16 & 16:9' },
      { label: 'Starter Bundle', value: '300 AED' },
    ],
    image: '/images/portfolio-video.webp',
    imageAlt: 'Video editing timeline and product launch motion graphics preview',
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
      'Pair conversion-tested ad creatives with structured Meta, Google, and TikTok campaign execution to grow leads predictably.',
    overview:
      'Great creative and smart media buying belong together. Instead of juggling separate freelancers for ad graphics, video hooks, and campaign setup, AdGet gives you one coordinated team that tests creatives rapidly and tracks real business inquiries.',
    startingPrice: 'Custom monthly retainers from 1,500 AED',
    numericPrice: '1500',
    turnaround: 'Campaign launch kit in 48–72 hours',
    deliverables: [
      'Multi-format static, carousel, and video ad creatives built for A/B testing',
      'Audience segmentation, retargeting funnels, and seasonal offer positioning',
      'Landing page alignment and WhatsApp / lead form conversion tracking',
      'Transparent weekly check-ins and live campaign status in the client portal',
    ],
    idealFor: [
      'Local UAE businesses looking for consistent WhatsApp and form leads',
      'E-commerce stores scaling seasonal promotions and product drops',
      'Startups validating new offers with fast creative iteration',
    ],
    outcomes: [
      { label: 'Launch Kit', value: '48–72 Hours' },
      { label: 'Ad Formats', value: 'Static + Video' },
      { label: 'Reporting', value: 'Live Portal' },
    ],
    image: '/images/portfolio-restaurant.webp',
    imageAlt: 'Digital marketing campaign creatives and performance analytics',
  },
];

export const getServiceBySlug = (slug: string | undefined): ServiceDetail | undefined =>
  servicesData.find((service) => service.slug === slug);
