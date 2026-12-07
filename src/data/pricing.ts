export interface PricingFeature {
  name: string;
  included: boolean;
  priceLabel?: string;
}

export interface PricingPackage {
  id: string;
  title: string;
  billing: 'monthly' | 'one-time';
  description: string;
  priceLabel: string;
  features: PricingFeature[];
}

// Add verified package plans here. Packages section displays placeholder state when empty.
export const monthlyPackages: PricingPackage[] = [];

// Add verified one-time projects here.
export const oneTimePackages: PricingPackage[] = [];
