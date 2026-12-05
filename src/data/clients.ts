export interface ClientLogo {
  id: string;
  name: string;
  logoUrl?: string;
  isPlaceholder?: boolean;
}

// Replace placeholders with verified client names/logos, or set to [] to hide the section.
export const clients: ClientLogo[] = [
  { id: 'client-1', name: 'Client Logo Placeholder', isPlaceholder: true },
  { id: 'client-2', name: 'Client Logo Placeholder', isPlaceholder: true },
  { id: 'client-3', name: 'Client Logo Placeholder', isPlaceholder: true },
  { id: 'client-4', name: 'Client Logo Placeholder', isPlaceholder: true },
  { id: 'client-5', name: 'Client Logo Placeholder', isPlaceholder: true },
  { id: 'client-6', name: 'Client Logo Placeholder', isPlaceholder: true },
];
