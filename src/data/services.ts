export type ServiceSlug =
  | 'social-media'
  | 'video'
  | 'branding'
  | 'web-design'
  | 'seo'
  | 'meta-ads';

export interface ServiceStep {
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: ServiceSlug;
  path: string;
  title: string;
  serviceType: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  summary: string;
  intro: string;
  included: string[];
  notIncluded?: string[];
  whoItsFor: string[];
  howItWorks: [ServiceStep, ServiceStep, ServiceStep];
  relatedSlugs: [ServiceSlug, ServiceSlug, ServiceSlug];
  note?: string;
}

export const services: ServiceItem[] = [
  {
    slug: 'social-media',
    path: '/services/social-media/',
    title: 'Social Media Marketing & Management',
    serviceType: 'Social Media Marketing and Account Management',
    seoTitle: 'Social Media Marketing & Management | AdGet',
    seoDescription:
      'Consistent social media posts, reels, captions, content calendars, and Facebook and Instagram account management by AdGet Advertising.',
    eyebrow: 'Social Media',
    summary:
      'Ongoing social media posts, reels, captions, scheduling, and Facebook and Instagram management.',
    intro:
      'We handle the creative production, copywriting, scheduling, and day-to-day management of your Facebook and Instagram channels so your brand stays visible and consistent.',
    included: [
      'Custom social media posts and Instagram reels aligned with your visual identity',
      'Facebook page management and Instagram account management',
      'Caption writing and hashtag research suited to your brand voice',
      'Monthly content calendar planning and approval workflow',
      'Scheduled posting for posts and reels across Facebook and Instagram',
      'Audience engagement and monthly performance reporting (plan dependent)',
    ],
    whoItsFor: [
      'Startups and small businesses building a consistent presence on Facebook and Instagram',
      'Growing companies looking to hand over content planning and publishing',
      'Established brands needing structured monthly creative output across channels',
    ],
    howItWorks: [
      {
        title: 'Onboarding & Content Brief',
        description:
          'We review your brand assets, offers, tone of voice, and monthly priorities before drafting your content calendar.',
      },
      {
        title: 'Design, Copy & Approval',
        description:
          'Our team produces your posts, reel edits, and captions for your review and feedback.',
      },
      {
        title: 'Scheduling & Reporting',
        description:
          'Approved content is scheduled across Facebook and Instagram alongside regular plan reporting.',
      },
    ],
    relatedSlugs: ['video', 'meta-ads', 'branding'],
  },
  {
    slug: 'video',
    path: '/services/video/',
    title: 'Reels & Video',
    serviceType: 'Commercial Video Editing and Short-Form Reels',
    seoTitle: 'Reels & Video Editing | AdGet Advertising',
    seoDescription:
      'Short-form Instagram reels and social video editing from client-provided footage, paced and formatted by AdGet Advertising.',
    eyebrow: 'Video Editing',
    summary:
      'Short-form Instagram reels and social video edits shaped from your raw footage for feeds and campaigns.',
    intro:
      'Share your raw clips, product footage, or vertical recordings and we edit them into clean, paced short-form reels and videos ready for social publishing.',
    included: [
      'Editing for Instagram reels and short-form social video clips',
      'Clean cuts, visual pacing, color balance, and audio cleanup',
      'On-screen titles, subtitles, and motion text aligned with your brand',
      'Ready-to-publish vertical and social aspect ratio exports',
    ],
    notIncluded: [
      'On-site filming or professional video shooting (edits use client-provided footage)',
    ],
    whoItsFor: [
      'Brands capturing product, storefront, or behind-the-scenes clips in-house',
      'Businesses adding more short-form video without hiring a dedicated editor',
      'Social teams needing consistent reel edits for organic feeds or ad variations',
    ],
    howItWorks: [
      {
        title: 'Send Raw Footage',
        description:
          'Upload your video clips along with your goal, reference style, and any on-screen text notes.',
      },
      {
        title: 'Edit & Title Cut',
        description:
          'We assemble the edit, add captions and pacing, and share a draft cut for your review.',
      },
      {
        title: 'Final Export',
        description:
          'After your feedback, we deliver clean, upload-ready video files.',
      },
    ],
    relatedSlugs: ['social-media', 'meta-ads', 'branding'],
    note: 'Reels are based on client-provided footage; professional shooting is not included.',
  },
  {
    slug: 'branding',
    path: '/services/branding/',
    title: 'Logo & Branding',
    serviceType: 'Logo & Branding, Print Media Designs, Custom T-Shirt Designs & Digital illustrations',
    seoTitle: 'Logo & Branding, Print Media, T-Shirt & Illustrations | AdGet',
    seoDescription:
      'Logo & Branding, Print Media Designs, Custom T-Shirt Designs, and Digital illustrations created by AdGet Advertising.',
    eyebrow: 'Logo & Branding',
    summary:
      'Logo & Branding, Print Media Designs, Custom T-Shirt Designs, and Digital illustrations.',
    intro:
      'We build clear, cohesive visual identities across Logo & Branding, stationery, Print Media Designs, Custom T-Shirt Designs, and Digital illustrations for digital platforms, packaging, and merchandise.',
    included: [
      'Custom logo design tailored to your business positioning',
      'Curated brand color palette and font hierarchy pairing',
      'Basic brand guidelines covering logo usage, colors, and typography',
      'Stationery design assets such as business cards and letterheads (Brand Identity package)',
      'Vector and raster logo exports prepared for print and digital use',
      'Print Media Designs such as flyers, brochures, posters and banners',
      'Custom T-Shirt Designs with print-ready artwork',
      'Digital illustrations for brands, social media and merchandise',
    ],
    whoItsFor: [
      'New businesses launching with a cohesive visual identity from day one',
      'Growing brands replacing inconsistent or outdated visuals',
      'Founders preparing collateral for websites, social feeds, and print',
      'Brands that need merchandise or print materials',
    ],
    howItWorks: [
      {
        title: 'Brand Discovery',
        description:
          'You share your business overview, audience, preferences, and visual references.',
      },
      {
        title: 'Logo & Identity Exploration',
        description:
          'We develop logo concepts alongside matching colors and typography for your feedback.',
      },
      {
        title: 'Guidelines & Handover',
        description:
          'Once approved, we assemble your guidelines, stationery layouts, and complete file package.',
      },
    ],
    relatedSlugs: ['web-design', 'social-media', 'seo'],
  },
  {
    slug: 'web-design',
    path: '/services/web-design/',
    title: 'Website Design & Development',
    serviceType: 'Website Design and Development',
    seoTitle: 'Website Design & Development | AdGet',
    seoDescription:
      'Custom responsive websites and landing pages designed and built for clarity, accessibility, and lead capture by AdGet Advertising.',
    eyebrow: 'Web Design & Dev',
    summary:
      'Custom websites and landing pages structured around clear messaging, mobile responsiveness, and lead capture.',
    intro:
      'We design and build custom websites tailored to your brand and business goals as a dedicated one-time project.',
    included: [
      'Custom responsive UI/UX design for desktop, tablet, and mobile screens',
      'Front-end and website build structured around clear navigation and accessibility',
      'Semantic page structure, metadata, and clean on-page heading hierarchy',
      'Contact forms and WhatsApp inquiry integration',
    ],
    notIncluded: [
      'Monthly social media plans do not include website design or development',
      'Domain registration, hosting fees, and ongoing maintenance or major updates are quoted separately',
    ],
    whoItsFor: [
      'Businesses needing a modern company website or campaign landing page',
      'Brands refreshing a slow or outdated online presence',
      'Service providers turning ad or search visitors into direct inquiries',
    ],
    howItWorks: [
      {
        title: 'Scope & Structure',
        description:
          'We confirm your required pages, content structure, and inquiry paths for a custom quote.',
      },
      {
        title: 'Design & Build',
        description:
          'We design the visual interface and build responsive, clean pages for your review.',
      },
      {
        title: 'Launch & Handoff',
        description:
          'After final feedback and checks, the website is prepared for deployment on your domain and hosting.',
      },
    ],
    relatedSlugs: ['seo', 'branding', 'meta-ads'],
    note: 'Websites are quoted as custom one-time projects. Domain, hosting, and ongoing maintenance are quoted separately.',
  },
  {
    slug: 'seo',
    path: '/services/seo/',
    title: 'Website SEO',
    serviceType: 'Search Engine Optimization',
    seoTitle: 'Website SEO Audit & Optimization | AdGet',
    seoDescription:
      'One-time Website SEO project covering audit, keyword research, on-page fixes for up to 10 pages, technical fixes, sitemap, and Search Console.',
    eyebrow: 'Search Engine Optimization',
    summary:
      'A one-time Website SEO project covering audit, keyword research, on-page fixes, technical cleanup, sitemap, and Search Console setup.',
    intro:
      'A one-time SEO foundation project built for your own website so search engines can crawl, understand, and index your key pages accurately.',
    included: [
      'SEO audit of your existing website structure and indexing setup',
      'Keyword research mapped to your core services and target pages',
      'On-page fixes (titles, meta descriptions, headings, image alt text, and internal links) for up to 10 pages',
      'Technical fixes for crawlability, canonical tags, and metadata hygiene',
      'XML sitemap setup and cleanup',
      'Google Search Console setup and sitemap submission',
    ],
    notIncluded: [
      'Ongoing monthly SEO campaigns (available separately via custom quote)',
    ],
    whoItsFor: [
      'Businesses with an existing website that needs clean technical and on-page SEO fundamentals',
      'Teams preparing a site for organic search indexing and Search Console tracking',
      'Brands wanting a transparent one-time SEO foundation without long lock-in contracts',
    ],
    howItWorks: [
      {
        title: 'Audit & Keyword Mapping',
        description:
          'We review your website, crawl issues, and priority keywords across your key pages.',
      },
      {
        title: 'On-Page & Technical Implementation',
        description:
          'We implement title, meta description, heading, alt text, internal link, and technical fixes for up to 10 pages.',
      },
      {
        title: 'Sitemap & Search Console Setup',
        description:
          'We verify your XML sitemap and configure Google Search Console so your site can be monitored.',
      },
    ],
    relatedSlugs: ['web-design', 'social-media', 'meta-ads'],
    note: 'Results depend on competition and market; we do not promise rankings. Ongoing SEO: custom quote.',
  },
  {
    slug: 'meta-ads',
    path: '/services/meta-ads/',
    title: 'Meta Ads, performance marketing',
    serviceType: 'Meta Ads Management for Facebook and Instagram',
    seoTitle: 'Meta Ads Management | AdGet Advertising',
    seoDescription:
      'Meta Ads management for Facebook and Instagram including audience targeting, ad creatives, Pixel tracking, A/B testing, and monthly reporting.',
    eyebrow: 'Performance Marketing',
    summary:
      'Meta Ads management for Facebook and Instagram covering campaign setup, creatives, Pixel tracking, and weekly optimization.',
    intro:
      'Meta Ads management for Facebook and Instagram.',
    included: [
      'Goal and offer setup aligned with your campaign objectives',
      'Audience research and targeting (interests, lookalike audiences, retargeting)',
      'Campaign structure in Meta Ads Manager',
      'Ad creatives (image, carousel, reel ads) and ad copy',
      'Tracking setup (Meta Pixel, events, WhatsApp click-to-message tracking)',
      'A/B testing and budget optimisation',
      'Weekly optimisation',
      'Monthly report (spend, clicks, cost per lead)',
    ],
    notIncluded: [
      'The ad budget (paid by the client directly to Meta)',
      'Landing pages or websites',
      'Google, TikTok, YouTube or LinkedIn ads',
    ],
    whoItsFor: [
      'Businesses advertising offers or services across Facebook and Instagram',
      'Brands needing structured Meta Ads Manager setup, creative testing, and Pixel tracking',
      'Teams wanting dedicated campaign management while keeping full ownership of their ad account',
    ],
    howItWorks: [
      {
        title: 'Offer, Pixel & Account Setup',
        description:
          'We align your offer, connect to your client-owned ad account, and configure Meta Pixel and WhatsApp tracking.',
      },
      {
        title: 'Campaigns, Audiences & Creatives',
        description:
          'We build structured campaigns with interest, lookalike, and retargeting audiences alongside image, carousel, and reel ads.',
      },
      {
        title: 'Weekly Optimisation & Reporting',
        description:
          'We run A/B creative tests, optimize budgets weekly, and share a monthly report covering spend, clicks, and cost per lead.',
      },
    ],
    relatedSlugs: ['social-media', 'video', 'web-design'],
    note: "The ad account stays in the client's name. Results depend on budget, offer and market.",
  },
];

export const getServiceBySlug = (slug: string | undefined): ServiceItem | undefined =>
  services.find((service) => service.slug === slug);
