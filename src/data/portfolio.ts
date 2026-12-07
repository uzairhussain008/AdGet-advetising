export type PortfolioCategory =
  | 'Social Media'
  | 'Reels & Video'
  | 'Branding'
  | 'Website'
  | 'SEO'
  | 'Meta Ads';

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  client: string;
  image: string;
  alt: string;
  link?: string;
  year?: string;
}

export const portfolioCategories: PortfolioCategory[] = [
  'Social Media',
  'Reels & Video',
  'Branding',
  'Website',
  'SEO',
  'Meta Ads',
];

/**
 * How to add a portfolio item:
 * 1. Place the 4:5 WebP image (e.g., 1080x1350) inside /public/images/portfolio/.
 * 2. Append an object below matching PortfolioItem:
 *    {
 *      id: 'unique-slug',
 *      title: 'Project title',
 *      category: 'Social Media' | 'Reels & Video' | 'Branding' | 'Website' | 'SEO' | 'Meta Ads',
 *      client: 'Client or brand name',
 *      image: '/images/portfolio/your-file.webp',
 *      alt: 'Descriptive alt text describing the visual',
 *      link: 'https://www.behance.net/...' // optional
 *      year: '2026' // optional
 *    }
 */
export const portfolioItems: PortfolioItem[] = [
  {
    id: 'adget-stand-out',
    title: 'Stand out from the scroll',
    category: 'Social Media',
    client: 'AdGet Advertising (self-initiated)',
    image: '/images/portfolio/adget-rebrand-stand-out.webp',
    alt: 'AdGet Advertising social media campaign graphic reading Stand out from the scroll in bold typography on a dark blue layout',
    year: '2026',
  },
  {
    id: 'adget-getting-noticed',
    title: 'Is your brand getting noticed?',
    category: 'Social Media',
    client: 'AdGet Advertising (self-initiated)',
    image: '/images/portfolio/adget-rebrand-getting-noticed.webp',
    alt: 'AdGet Advertising social media visual asking Is your brand getting noticed? with high-contrast agency typography',
    year: '2026',
  },
];
