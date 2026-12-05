
import React, { useEffect, useRef } from 'react';
import { 
  Building, Briefcase, Utensils, Laptop, Code, Store, 
  Rocket, Coffee, ShoppingBag, Camera, Home, Brush 
} from 'lucide-react';

const CompanyLogoSlider = () => {
  const sliderRef = useRef<HTMLDivElement>(null);

  // Array of company logos with their names and icon components
  const companyLogos = [
    { name: 'TechVision', icon: Laptop },
    { name: 'CodeCraft', icon: Code },
    { name: 'StyleShop', icon: Store },
    { name: 'RocketLaunch', icon: Rocket },
    { name: 'BrewMaster', icon: Coffee },
    { name: 'FashionHub', icon: ShoppingBag },
    { name: 'SnapStudio', icon: Camera },
    { name: 'HomeDecor', icon: Home },
    { name: 'ArtisanBrush', icon: Brush },
    { name: 'FoodieGo', icon: Utensils },
    { name: 'CorporateInc', icon: Building },
    { name: 'BusinessPro', icon: Briefcase },
  ];

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let animationId: number;
    let position = 0;
    const speed = 0.5; // Pixels per frame

    const animate = () => {
      if (!slider) return;
      
      position += speed;
      
      // Reset position when we've scrolled a logo width to create seamless loop
      if (position >= slider.children[0].clientWidth) {
        position = 0;
      }
      
      slider.style.transform = `translateX(${-position}px)`;
      animationId = requestAnimationFrame(animate);
    };

    // Start animation
    animationId = requestAnimationFrame(animate);

    // Pause on hover
    const handleMouseEnter = () => cancelAnimationFrame(animationId);
    const handleMouseLeave = () => { animationId = requestAnimationFrame(animate); };

    slider.parentElement?.addEventListener('mouseenter', handleMouseEnter);
    slider.parentElement?.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      slider.parentElement?.removeEventListener('mouseenter', handleMouseEnter);
      slider.parentElement?.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="py-16 relative z-10 w-full overflow-hidden">
      <div className="text-center mb-8">
        <p className="text-sm uppercase tracking-widest text-blue-400 mb-2 animate-on-scroll">Our Clients</p>
        <p className="text-xl md:text-2xl font-light text-gray-200 animate-on-scroll">
          Trusted by innovative brands
        </p>
      </div>

      <div className="max-w-full bg-dark-lighter border border-white/5 rounded-xl p-4 md:p-8 overflow-hidden">
        {/* Container with overflow hidden */}
        <div className="relative overflow-hidden w-full">
          {/* Gradient overlays for fade effect */}
          <div className="absolute top-0 left-0 h-full w-16 bg-gradient-to-r from-dark-lighter to-transparent z-10"></div>
          <div className="absolute top-0 right-0 h-full w-16 bg-gradient-to-l from-dark-lighter to-transparent z-10"></div>
          
          {/* This outer div contains the duplicated content for infinite scroll */}
          <div className="flex">
            {/* First set of logos */}
            <div 
              ref={sliderRef}
              className="flex gap-16 py-4"
            >
              {companyLogos.map((company, index) => {
                const IconComponent = company.icon;
                return (
                  <div 
                    key={index} 
                    className="flex-shrink-0 group transition-all duration-300"
                  >
                    <div className="w-32 flex flex-col items-center justify-center">
                      <IconComponent className="w-12 h-12 text-gray-300 group-hover:text-white transition-all duration-300" aria-hidden="true" />
                      <p className="mt-3 text-xs font-medium text-gray-300 group-hover:text-white transition-colors duration-300">
                        {company.name}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Duplicated set of logos to create seamless infinite scroll */}
            <div className="flex gap-16 py-4" aria-hidden="true">
              {companyLogos.map((company, index) => {
                const IconComponent = company.icon;
                return (
                  <div 
                    key={`dup-${index}`} 
                    className="flex-shrink-0 group transition-all duration-300"
                  >
                    <div className="w-32 flex flex-col items-center justify-center">
                      <IconComponent className="w-12 h-12 text-gray-300 group-hover:text-white transition-all duration-300" />
                      <p className="mt-3 text-xs font-medium text-gray-300 group-hover:text-white transition-colors duration-300">
                        {company.name}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyLogoSlider;
