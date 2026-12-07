export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Social Media' | 'Video' | 'Branding' | 'Website';
  image?: string;
  alt?: string;
  isPlaceholder?: boolean;
}

export const portfolioCategories = ['All', 'Social Media', 'Video', 'Branding', 'Website'] as const;

// Add verified client portfolio projects here.
export const portfolioItems: PortfolioItem[] = [];
