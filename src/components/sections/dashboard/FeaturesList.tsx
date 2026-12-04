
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
        <div className="flex space-x-4 mt-8">
          <Link to="/dashboard" className="px-6 py-3 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition-colors">
            Login to Dashboard
          </Link>
          <Link to="/dashboard" className="px-6 py-3 border border-blue-600/30 text-white font-medium rounded hover:bg-blue-900/20 transition-colors">
            Explore Dashboard Features
          </Link>
        </div>
      )}
    </div>
  );
};

export default FeaturesList;
