export interface ClientLogo {
  id: string;
  name: string;
  logoUrl?: string;
  isPlaceholder?: boolean;
}

// Add verified client logos here. When empty, SHOW_CLIENT_PLACEHOLDERS in src/data/site.ts controls placeholder visibility.
export const clients: ClientLogo[] = [];
