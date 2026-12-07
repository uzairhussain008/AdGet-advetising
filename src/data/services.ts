export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  href: string;
}

// Add custom service entries here when overriding default service cards.
export const services: ServiceItem[] = [];
