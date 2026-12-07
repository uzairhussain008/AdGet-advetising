import React from 'react';
import { clients } from '@/data/clients';
import { SHOW_CLIENT_PLACEHOLDERS } from '@/data/site';

const placeholderSlots = Array.from({ length: 6 }, (_, index) => ({
  id: `placeholder-slot-${index + 1}`,
  name: 'Your logo here',
}));

const CompanyLogoSlider = () => {
  const hasRealClients = clients.length > 0;

  if (!hasRealClients && !SHOW_CLIENT_PLACEHOLDERS) {
    return null;
  }

  const items = hasRealClients ? clients : placeholderSlots;

  const renderSlot = (item: (typeof items)[number], keyPrefix: string) => (
    <div
      key={`${keyPrefix}-${item.id}`}
      className="flex-shrink-0 w-44 h-20 rounded-lg border border-dashed border-white/25 bg-dark/40 flex items-center justify-center px-4 mx-3"
    >
      {'logoUrl' in item && item.logoUrl ? (
        <img
          src={item.logoUrl}
          alt={item.name}
          width={140}
          height={48}
          loading="lazy"
          className="max-h-10 w-auto object-contain"
        />
      ) : (
        <span className="text-xs font-medium tracking-wide text-gray-400">
          {item.name}
        </span>
      )}
    </div>
  );

  return (
    <div className="py-12 relative z-10 w-full">
      <div className="text-center mb-8">
        <p className="text-sm uppercase tracking-widest text-blue-400 mb-2 animate-on-scroll">
          Our Clients
        </p>
        <p className="text-xl md:text-2xl font-light text-gray-200 animate-on-scroll">
          Brands we collaborate with
        </p>
      </div>

      <div className="max-w-full bg-dark-lighter border border-white/10 rounded-xl py-6 px-2">
        <div className="marquee-wrapper">
          <div className="marquee-track">
            <div className="flex items-center">
              {items.map((item) => renderSlot(item, 'primary'))}
            </div>
            <div className="flex items-center" aria-hidden="true">
              {items.map((item) => renderSlot(item, 'duplicate'))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyLogoSlider;
