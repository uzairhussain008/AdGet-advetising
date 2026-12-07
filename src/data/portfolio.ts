export type PortfolioCategory =
  | 'Social media'
  | 'Reels & video'
  | 'Branding'
  | 'Websites'
  | 'Ad creatives'
  | 'SEO';

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  client?: string;
  cover: string;
  gallery?: string[];
  video?: string;
  description?: string;
  tags?: string[];
  link?: string;
  year?: string;
}

export const portfolioCategories: PortfolioCategory[] = [
  'Social media',
  'Reels & video',
  'Branding',
  'Websites',
  'Ad creatives',
  'SEO',
];

/**
 * How to add a portfolio item:
 * 1. Place images inside public/images/portfolio/<id>/01.webp, 02.webp, and so on (4:5 aspect ratio, e.g. 1080x1350).
 * 2. Add an entry to `portfolioItems` below:
 *    {
 *      id: 'project-slug',
 *      title: 'Project title',
 *      category: 'Social media',
 *      client: 'Client name', // optional
 *      cover: '/images/portfolio/project-slug/01.webp',
 *      gallery: [
 *        '/images/portfolio/project-slug/01.webp',
 *        '/images/portfolio/project-slug/02.webp',
 *      ], // optional
 *      video: '/images/portfolio/project-slug/reel.mp4', // optional mp4 or embed URL
 *      description: 'Short factual overview of the project.', // optional
 *      tags: ['Instagram', 'Carousel'], // optional
 *      link: 'https://www.behance.net/gallery/...', // optional
 *      year: '2026', // optional
 *    }
 */
export const portfolioItems: PortfolioItem[] = [];
