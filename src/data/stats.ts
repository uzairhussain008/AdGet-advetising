import { FOUNDING_YEAR } from '@/data/site';
import rawGeneratedPortfolio from '@/data/portfolio.generated.json';
import type { GeneratedPortfolioData } from '@/data/portfolio';

export interface StatItem {
  id:
    | 'yearsExperience'
    | 'clientsServed'
    | 'projectsDelivered'
    | 'portfolioDesigns'
    | 'portfolioBrands';
  value: number | null;
  suffix: string;
  label: string;
}

const generatedPortfolio = rawGeneratedPortfolio as GeneratedPortfolioData;
const generatedCategories = Array.isArray(generatedPortfolio?.categories)
  ? generatedPortfolio.categories
  : [];

const deriveYearsExperience = (): number | null => {
  if (typeof FOUNDING_YEAR !== 'number' || !Number.isFinite(FOUNDING_YEAR) || FOUNDING_YEAR <= 1900) {
    return null;
  }
  const years = new Date().getFullYear() - FOUNDING_YEAR;
  return years > 0 ? years : null;
};

const totalPortfolioImages = generatedCategories.reduce(
  (sum, category) => sum + (typeof category.imageCount === 'number' ? category.imageCount : 0),
  0
);

const socialMediaCategory = generatedCategories.find(
  (category) => category.slug === 'social-media'
);
const socialMediaBrandsCount =
  socialMediaCategory && typeof socialMediaCategory.projectCount === 'number'
    ? socialMediaCategory.projectCount
    : 0;

// IMPORTANT: Keep manual defaults as `null` until verified figures are provided.
// Never invent numbers. The Numbers section hides automatically when fewer than 3 cards qualify.
export const stats: StatItem[] = [
  {
    id: 'yearsExperience',
    value: deriveYearsExperience(),
    suffix: '+',
    label: 'Years of experience',
  },
  {
    id: 'clientsServed',
    value: null,
    suffix: '+',
    label: 'Clients served',
  },
  {
    id: 'projectsDelivered',
    value: null,
    suffix: '+',
    label: 'Projects delivered',
  },
  {
    id: 'portfolioDesigns',
    value: totalPortfolioImages > 0 ? totalPortfolioImages : null,
    suffix: '+',
    label: 'Designs in our portfolio',
  },
  {
    id: 'portfolioBrands',
    value: socialMediaBrandsCount > 0 ? socialMediaBrandsCount : null,
    suffix: '+',
    label: 'Brands in our portfolio',
  },
];

export const qualifiedStats: Array<StatItem & { value: number }> = stats.filter(
  (item): item is StatItem & { value: number } =>
    typeof item.value === 'number' && Number.isFinite(item.value) && item.value > 0
);

export const hasQualifiedStats = qualifiedStats.length >= 3;
