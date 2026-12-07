import React, { useState } from 'react';
import { Image } from 'lucide-react';
import { portfolioCategories, portfolioItems, type PortfolioItem } from '@/data/portfolio';
import { socials } from '@/data/site';

const placeholderPortfolioItems: PortfolioItem[] = [
  { id: 'placeholder-1', title: 'Project - add real work', category: 'Branding', isPlaceholder: true },
  { id: 'placeholder-2', title: 'Project - add real work', category: 'Social Media', isPlaceholder: true },
  { id: 'placeholder-3', title: 'Project - add real work', category: 'Website', isPlaceholder: true },
  { id: 'placeholder-4', title: 'Project - add real work', category: 'Video', isPlaceholder: true },
  { id: 'placeholder-5', title: 'Project - add real work', category: 'Social Media', isPlaceholder: true },
  { id: 'placeholder-6', title: 'Project - add real work', category: 'Branding', isPlaceholder: true },
];

const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const sourceItems = portfolioItems.length > 0 ? portfolioItems : placeholderPortfolioItems;

  const filteredItems =
    activeCategory === 'All'
      ? sourceItems
      : sourceItems.filter((item) => item.category === activeCategory);

  const behanceUrl = socials.behance.trim();

  return (
    <section id="portfolio" className="section-padding bg-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-blue-400 mb-2 animate-on-scroll">
            Our Work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto animate-on-scroll">
            Selected work across social media, branding, video, and web design.
          </p>

          <div
            className="flex flex-wrap justify-center gap-3 mt-8"
            role="group"
            aria-label="Filter portfolio by category"
          >
            {portfolioCategories.map((category) => (
              <button
                type="button"
                key={category}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`px-4 py-2 rounded-full text-sm transition-all duration-300 mx-1 ${
                  activeCategory === category
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'bg-dark-light text-gray-200 hover:bg-blue-900/40'
                }`}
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
              className="group relative overflow-hidden rounded-xl aspect-[4/3] opacity-0 animate-fade-in shadow-sm hover:shadow-md transition-all duration-300 portfolio-item border border-white/10"
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.alt || item.title}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full bg-dark-lighter grid-pattern flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-500/15 flex items-center justify-center text-blue-400 mb-3">
                    <Image size={24} aria-hidden="true" />
                  </div>
                  <span className="text-xs uppercase tracking-widest text-blue-300 mb-1">
                    Placeholder
                  </span>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent opacity-80"></div>

              <div className="absolute inset-0 flex flex-col justify-end p-4 transition-all duration-300">
                <div className="backdrop-blur-sm bg-black/50 p-3 rounded-lg">
                  <h3 className="text-white font-semibold mb-1 text-base">{item.title}</h3>
                  <span className="text-blue-300 text-sm">{item.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {behanceUrl && (
          <div className="text-center mt-10">
            <a
              href={behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-700 hover:bg-blue-600 text-white font-medium transition-colors"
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
                aria-hidden="true"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17L17 7" />
              </svg>
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default PortfolioSection;
