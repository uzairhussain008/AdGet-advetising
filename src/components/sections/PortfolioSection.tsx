
import React, { useState } from 'react';
import { Eye } from 'lucide-react';
import { useTheme } from '@/hooks/use-theme';

const categories = ['All', 'Social Media', 'Video', 'Branding', 'Website'];

const portfolioItems = [
  {
    id: 1,
    title: 'Brand Identity for Fashion Label',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1',
  },
  {
    id: 2,
    title: 'Social Media Campaign for Restaurant',
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e',
  },
  {
    id: 3,
    title: 'E-commerce Website Design',
    category: 'Website',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5',
  },
  {
    id: 4,
    title: 'Product Launch Video',
    category: 'Video',
    image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7',
  },
  {
    id: 5,
    title: 'Instagram Stories Template',
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5',
  },
  {
    id: 6,
    title: 'Corporate Branding Package',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1',
  },
];

const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const { resolvedTheme } = useTheme();
  
  const filteredItems = activeCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="section-padding bg-dark-lighter">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-sm uppercase tracking-widest text-blue-500/50 dark:text-blue-400/50 light:text-blue-600/70 mb-2 animate-on-scroll">Our Work</h3>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-adaptive-muted max-w-2xl mx-auto animate-on-scroll">
            Explore our latest work and see how we've helped brands achieve their creative goals.
          </p>
          
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {categories.map((category, index) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs transition-all duration-300 mx-1 ${
                  activeCategory === category
                    ? 'bg-blue-500/40 dark:bg-blue-800/40 light:bg-blue-400/40 text-white dark:text-white light:text-blue-800 shadow-sm'
                    : 'bg-gray-100/10 dark:bg-dark-light light:bg-gray-200/80 text-gray-600 dark:text-gray-300 light:text-gray-700 hover:bg-blue-500/20 dark:hover:bg-blue-900/20 light:hover:bg-blue-300/30'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] opacity-0 animate-fade-in shadow-sm hover:shadow-md transition-all duration-300 portfolio-item"
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              
              <div className={`absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent dark:from-dark/70 light:from-black/50 opacity-60`}></div>
              
              <div className="absolute inset-0 flex flex-col justify-end p-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <div className={`backdrop-blur-sm bg-black/20 dark:bg-black/30 light:bg-black/20 p-2 rounded-lg`}>
                  <h3 className="text-white font-medium mb-1 text-xs">{item.title}</h3>
                  <span className="text-blue-300/80 dark:text-blue-300/80 light:text-blue-400 text-xs">{item.category}</span>
                </div>
              </div>
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="bg-blue-500/60 hover:bg-blue-600/80 dark:bg-blue-500/60 light:bg-blue-600/70 text-white rounded-full w-7 h-7 flex items-center justify-center transition-transform duration-300 transform scale-0 group-hover:scale-100">
                  <Eye size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <a
            href="https://www.behance.net/adgetadvertising"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-500/70 hover:text-blue-600 transition-colors dark:text-blue-400/70 dark:hover:text-blue-300 light:text-blue-600/80 light:hover:text-blue-700"
          >
            <span className="text-sm">View more on Behance</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17L17 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
