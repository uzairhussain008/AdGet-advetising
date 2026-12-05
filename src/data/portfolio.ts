export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Social Media' | 'Video' | 'Branding' | 'Website';
  image?: string;
  alt?: string;
  isPlaceholder?: boolean;
}

export const portfolioCategories = ['All', 'Social Media', 'Video', 'Branding', 'Website'] as const;

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'placeholder-1',
    title: 'Project - add real work',
    category: 'Branding',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-2',
    title: 'Project - add real work',
    category: 'Social Media',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-3',
    title: 'Project - add real work',
    category: 'Website',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-4',
    title: 'Project - add real work',
    category: 'Video',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-5',
    title: 'Project - add real work',
    category: 'Social Media',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-6',
    title: 'Project - add real work',
    category: 'Branding',
    isPlaceholder: true,
  },
];
