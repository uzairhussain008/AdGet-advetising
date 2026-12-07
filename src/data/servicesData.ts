export type ServiceSlug =
  | 'social-media'
  | 'social-media-management'
  | 'video'
  | 'branding'
  | 'web-design'
  | 'marketing';

export interface ServiceDetail {
  slug: ServiceSlug;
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
  turnaround: string;
  deliverables: string[];
  idealFor: string[];
}

export const servicesData: ServiceDetail[] = [
  {
    slug: 'social-media',
    path: '/services/social-media/',
    name: 'Social Media Post Design',
    serviceType: 'Social Media Creative Design',
    seoTitle: 'Social Media Post Design | AdGet Advertising',
    seoDescription:
      'Custom social media posts, carousels, and story visuals designed by AdGet Advertising for brands that want to be remembered.',
    eyebrow: 'Social Media Design',
    heroTitle: 'Scroll-Stopping Social Media Post Design',
    heroSubtitle:
      'Consistent visual feeds, campaign carousels, and story graphics tailored to your brand guidelines.',
    overview:
      'Your social feed is often the first impression prospective customers get of your brand. We design static posts, multi-slide carousels, and story assets aligned with your visual identity.',
    startingPrice: 'Pricing confirmed per scope',
    turnaround: '[Turnaround confirmed per brief]',
    deliverables: [
      'Custom feed posts, carousels, and story graphics matched to your brand kit',
      'Clean typography and visual hierarchy built for mobile feeds',
      'Organized exports ready for publishing across social channels',
      'Structured draft review and feedback workflow',
    ],
    idealFor: [
      'Brands looking for cohesive weekly or monthly social creatives',
      'Businesses launching new products, menus, or seasonal offers',
      'Teams upgrading their visual presence across Instagram, Facebook, and LinkedIn',
    ],
  },
  {
    slug: 'social-media-management',
    path: '/services/social-media-management/',
    name: 'Social Media & Full Account Management',
    serviceType: 'Social Media Management',
    seoTitle: 'Social Media Account Management | AdGet Advertising',
    seoDescription:
      'Full social media account management, content calendars, copywriting, and scheduling by AdGet Advertising.',
    eyebrow: 'Account Management',
    heroTitle: 'Full Social Media Account Management',
    heroSubtitle:
      'Content calendars, caption copywriting, profile optimization, and scheduled publishing handled end to end.',
    overview:
      'Consistent execution keeps your brand top of mind without pulling your internal team away from core operations. We coordinate planning, creative assets, captions, and publishing schedules in one place.',
    startingPrice: 'Pricing confirmed per scope',
    turnaround: '[Schedule confirmed per brief]',
    deliverables: [
      'Monthly content calendar planning and campaign scheduling',
      'Caption copywriting aligned with your brand voice',
      'Profile visual alignment across highlights, bios, and covers',
      'Coordinated design and video asset workflows',
    ],
    idealFor: [
      'Growing companies seeking consistent social publishing without an in-house team',
      'Multi-channel brands coordinating seasonal campaigns and announcements',
      'Founders who want reliable creative and publishing support',
    ],
  },
  {
    slug: 'video',
    path: '/services/video/',
    name: 'Video Editing',
    serviceType: 'Commercial Video Editing and Motion Graphics',
    seoTitle: 'Video Editing & Short-Form Reels | AdGet Advertising',
    seoDescription:
      'Promotional video editing, Reels, and short-form motion graphics crafted by AdGet Advertising for social feeds and ad campaigns.',
    eyebrow: 'Video Production',
    heroTitle: 'Video Editing & Short-Form Reels',
    heroSubtitle:
      'Turn raw footage and product clips into engaging short-form reels and promotional videos ready for social feeds.',
    overview:
      'Send us your raw clips or product shots and our editors handle pacing, color balance, captions, sound cleanup, and motion titles formatted for social and campaign placements.',
    startingPrice: 'Pricing confirmed per scope',
    turnaround: '[Turnaround confirmed per brief]',
    deliverables: [
      'Short-form reels and promotional video edits',
      'On-screen titles, captions, and pacing suited for social feeds',
      'Color balance and audio cleanup for clear playback',
      'Vertical and widescreen MP4 exports ready to publish',
    ],
    idealFor: [
      'Brands showcasing products, spaces, or customer stories on video',
      'Businesses testing video creatives across social channels and paid ads',
      'Teams turning existing footage into ready-to-publish edits',
    ],
  },
  {
    slug: 'branding',
    path: '/services/branding/',
    name: 'Logo & Branding',
    serviceType: 'Brand Identity and Logo Design',
    seoTitle: 'Logo Design & Brand Identity | AdGet Advertising',
    seoDescription:
      'Distinctive logos, brand guidelines, and visual identity systems crafted by AdGet Advertising for growing businesses.',
    eyebrow: 'Branding & Identity',
    heroTitle: 'Logo Design & Brand Identity Systems',
    heroSubtitle:
      'Distinctive logos, cohesive color and typography systems, and brand collateral that make your business recognizable.',
    overview:
      'Strong branding builds credibility before you ever speak to a prospect. Whether launching a new venture or refreshing an established company, we craft versatile visual identities across digital and print.',
    startingPrice: 'Pricing confirmed per scope',
    turnaround: '[Turnaround confirmed per brief]',
    deliverables: [
      'Custom logo concepts tailored to your brand positioning',
      'Brand guidelines covering color palette, typography, and logo usage rules',
      'Business cards, letterheads, and stationery design assets',
      'Vector source files alongside ready-to-use digital and print exports',
    ],
    idealFor: [
      'New ventures preparing a cohesive visual identity for launch',
      'Established businesses refreshing outdated visuals',
      'Teams standardizing digital and print brand collateral',
    ],
  },
  {
    slug: 'web-design',
    path: '/services/web-design/',
    name: 'Website & Digital Design',
    serviceType: 'Website Design and Digital Experience',
    seoTitle: 'Website & Landing Page Design | AdGet Advertising',
    seoDescription:
      'Responsive websites and conversion-focused landing pages designed by AdGet Advertising for speed, clarity, and accessibility.',
    eyebrow: 'Web & Digital Design',
    heroTitle: 'Responsive Websites & Landing Pages',
    heroSubtitle:
      'Fast-loading, mobile-first websites structured around clear messaging, accessibility, and direct customer inquiries.',
    overview:
      'We design and build responsive websites and campaign landing pages focused on clean visual hierarchy, accessible navigation, and straightforward contact paths across desktop and mobile.',
    startingPrice: 'Pricing confirmed per scope',
    turnaround: '[Turnaround confirmed per brief]',
    deliverables: [
      'Responsive UI/UX design across desktop, tablet, and mobile viewports',
      'SEO-ready page structure with semantic headings and clean metadata',
      'Direct contact forms and WhatsApp click-to-chat integration',
      'Organized asset handoff and post-launch documentation',
    ],
    idealFor: [
      'Service businesses needing a dedicated campaign landing page',
      'Growing companies replacing slow pages with a modern brand website',
      'Teams launching new offers or service lines',
    ],
  },
  {
    slug: 'marketing',
    path: '/services/marketing/',
    name: 'Performance & Marketing Campaigns',
    serviceType: 'Performance Marketing and Campaign Management',
    seoTitle: 'Performance & Marketing Campaigns | AdGet Advertising',
    seoDescription:
      'Performance marketing and creative ad campaigns aligned across design, messaging, and landing pages by AdGet Advertising.',
    eyebrow: 'Performance & Growth',
    heroTitle: 'Performance Marketing & Creative Campaigns',
    heroSubtitle:
      'Pair conversion-focused ad creatives with structured campaign execution to support measurable growth.',
    overview:
      'Effective campaigns depend on creative clarity and landing page alignment working together. We coordinate static ad graphics, short-form video variations, and offer messaging for paid and organic campaigns.',
    startingPrice: 'Pricing confirmed per scope',
    turnaround: '[Turnaround confirmed per brief]',
    deliverables: [
      'Multi-format static and video ad creative variations',
      'Campaign messaging aligned with your active offers and promotions',
      'Landing page and call-to-action alignment for lead capture',
      'Structured creative review and iteration workflow',
    ],
    idealFor: [
      'Brands running paid social or search acquisition campaigns',
      'Businesses promoting seasonal offers or product launches',
      'Teams pairing fresh creative testing with campaign management',
    ],
  },
];

export const getServiceBySlug = (slug: string | undefined): ServiceDetail | undefined =>
  servicesData.find((service) => service.slug === slug);
