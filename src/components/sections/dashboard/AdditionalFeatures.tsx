
import React from 'react';
import FeatureItem from './FeatureItem';
import type { Feature } from '@/data/dashboardFeatures';
import { Card, CardContent } from '@/components/ui/card';

interface AdditionalFeaturesProps {
  features: Feature[];
  layout?: 'vertical' | 'horizontal';
}

const AdditionalFeatures: React.FC<AdditionalFeaturesProps> = ({ 
  features,
  layout = 'vertical'
}) => {
  return (
    <div className={`grid grid-cols-1 ${layout === 'horizontal' ? 'md:grid-cols-3' : ''} gap-6`}>
      {features.map((feature, index) => (
        <Card 
          key={index} 
          className="border-electric/20 bg-dark-lighter hover:border-electric/40 transition-all"
        >
          <CardContent className="p-5">
            <FeatureItem feature={feature} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default AdditionalFeatures;
