
import React from 'react';
import type { Feature } from '@/data/dashboardFeatures';

interface FeatureItemProps {
  feature: Feature;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ feature }) => {
  const Icon = feature.icon;

  return (
    <div className="flex items-start">
      <div className="mt-1 flex-shrink-0 bg-blue-900/30 rounded-full p-3 mr-4">
        <Icon size={20} className="text-blue-400" aria-hidden="true" />
      </div>
      <div>
        <h3 className="text-xl font-bold mb-2 text-white">{feature.title}</h3>
        {feature.description && <p className="text-gray-300">{feature.description}</p>}
      </div>
    </div>
  );
};

export default FeatureItem;
