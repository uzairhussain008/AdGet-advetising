import React from 'react';
import { Building2 } from 'lucide-react';
import { clients } from '@/data/clients';
import { SHOW_CLIENT_PLACEHOLDERS } from '@/data/site';

const placeholderClients = Array.from({ length: 6 }, (_, index) => ({
  id: `placeholder-client-${index + 1}`,
  name: 'Client Logo Placeholder',
}));

const CompanyLogoSlider = () => {
  const displayClients =
    clients.length > 0
      ? clients
      : SHOW_CLIENT_PLACEHOLDERS
        ? placeholderClients
        : [];

  if (displayClients.length === 0) {
    return null;
  }

  return (
    <div className="py-12 relative z-10 w-full">
      <div className="text-center mb-8">
        <p className="text-sm uppercase tracking-widest text-blue-400 mb-2 animate-on-scroll">
          Our Clients
        </p>
        <p className="text-xl md:text-2xl font-light text-gray-200 animate-on-scroll">
          Client showcase
        </p>
      </div>

      <div className="max-w-full bg-dark-lighter border border-white/10 rounded-xl p-6 md:p-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {displayClients.map((client) => (
            <div
              key={client.id}
              className="flex flex-col items-center justify-center p-4 rounded-lg border border-white/10 bg-dark/50 text-center min-h-[104px]"
            >
              {'logoUrl' in client && client.logoUrl ? (
                <img
                  src={client.logoUrl}
                  alt={client.name}
                  width={160}
                  height={64}
                  loading="lazy"
                  className="max-h-12 w-auto object-contain mb-2"
                />
              ) : (
                <Building2 className="w-8 h-8 text-blue-400 mb-2" aria-hidden="true" />
              )}
              <p className="text-xs font-medium text-gray-300">{client.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompanyLogoSlider;
