
import React from 'react';
import type { Feature } from '@/data/dashboardFeatures';

interface FeatureItemProps {
  feature: Feature;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ feature }) => {
  const Icon = feature.icon;

  return (
    <div className="flex items-start">
      <div className="mt-1 flex-shrink-0 bg-brand-cyan/10 border border-white/[0.08] rounded-full p-3 mr-4">
        <Icon size={20} className="text-brand-cyan" aria-hidden="true" />
      </div>
      <div>
        <h3 className="text-[20px] font-bold mb-2 text-white">{feature.title}</h3>
        {feature.description && <p className="text-[var(--text-muted)]">{feature.description}</p>}
      </div>
    </div>
  );
};

export default FeatureItem;
