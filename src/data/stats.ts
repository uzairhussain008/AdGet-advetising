export interface StatItem {
  id:
    | 'experience'
    | 'clients'
    | 'yearsExperience'
    | 'clientsServed'
    | 'projectsDelivered'
    | 'portfolioDesigns'
    | 'portfolioBrands';
  value: number | null;
  suffix: string;
  label: string;
}

// Owner-provided figures are shown below. All other entries stay `null` and remain hidden.
// The Numbers section renders when at least 2 cards have a value.
export const stats: StatItem[] = [
  {
    id: 'experience',
    value: 10,
    suffix: ' years',
    label: 'Experience',
  },
  {
    id: 'clients',
    value: 3500,
    suffix: '+',
    label: 'Clients satisfied',
  },
  {
    id: 'yearsExperience',
    value: null,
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
    value: null,
    suffix: '+',
    label: 'Designs in our portfolio',
  },
  {
    id: 'portfolioBrands',
    value: null,
    suffix: '+',
    label: 'Brands in our portfolio',
  },
];

export const qualifiedStats: Array<StatItem & { value: number }> = stats.filter(
  (item): item is StatItem & { value: number } =>
    typeof item.value === 'number' && Number.isFinite(item.value) && item.value > 0
);

export const hasQualifiedStats = qualifiedStats.length >= 2;
