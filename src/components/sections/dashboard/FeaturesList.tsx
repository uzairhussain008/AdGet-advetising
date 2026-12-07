import React from 'react';
import { Link } from 'react-router-dom';
import FeatureItem from './FeatureItem';
import type { Feature } from '@/data/dashboardFeatures';

interface FeaturesListProps {
  features: Feature[];
  showButtons?: boolean;
}

const FeaturesList: React.FC<FeaturesListProps> = ({ features, showButtons = true }) => {
  return (
    <div className="space-y-8">
      {features.map((feature, index) => (
        <FeatureItem key={index} feature={feature} />
      ))}

      {showButtons && (
        <div className="flex flex-wrap gap-4 mt-8">
          <Link
            to="/dashboard/"
            className="px-6 py-3 rounded-full bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss font-semibold transition-colors"
          >
            Open Client portal (preview)
          </Link>
        </div>
      )}
    </div>
  );
};

export default FeaturesList;
