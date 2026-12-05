import React from 'react';
import { Instagram, Facebook, Linkedin } from 'lucide-react';
import type { SocialLink } from '@/data/socialLinks';

interface SocialIconProps {
  name: SocialLink['name'];
  size?: number;
  className?: string;
}

const SocialIcon: React.FC<SocialIconProps> = ({ name, size = 18, className }) => {
  switch (name) {
    case 'Instagram':
      return <Instagram size={size} className={className} aria-hidden="true" />;
    case 'Facebook':
      return <Facebook size={size} className={className} aria-hidden="true" />;
    case 'LinkedIn':
      return <Linkedin size={size} className={className} aria-hidden="true" />;
    case 'Behance':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M3 7h5a3 3 0 0 1 0 6H3V7z" />
          <path d="M3 13h5.5a3 3 0 0 1 0 6H3v-6z" />
          <path d="M14 14h7a3.5 3.5 0 1 0-1.2 2.6" />
          <path d="M15 9h5" />
        </svg>
      );
  }
};

export default SocialIcon;
