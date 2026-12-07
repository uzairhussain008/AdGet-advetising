import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  portfolioCategories,
  portfolioItems,
  type PortfolioCategory,
} from '@/data/portfolio';
import { socials } from '@/data/site';

const PortfolioSection = () => {
  const populatedCategories = portfolioCategories.filter((cat) =>
    portfolioItems.some((item) => item.category === cat)
  );
  const filterOptions: Array<'All' | PortfolioCategory> =
    populatedCategories.length > 1
      ? ['All', ...populatedCategories]
      : populatedCategories;

  const [activeCategory, setActiveCategory] = useState<'All' | PortfolioCategory>(
    populatedCategories.length > 1 ? 'All' : (populatedCategories[0] ?? 'All')
  );

  const filteredItems =
    activeCategory === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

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
            Selected brand and social media work created by AdGet Advertising.
          </p>

          {filterOptions.length > 0 && (
            <div
              className="flex flex-wrap justify-center gap-3 mt-8"
              role="group"
              aria-label="Filter portfolio by category"
            >
              {filterOptions.map((category) => (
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
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-xl aspect-[4/5] opacity-0 animate-fade-in shadow-sm hover:shadow-md transition-all duration-300 portfolio-item border border-white/10"
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
            >
              <img
                src={item.image}
                alt={item.alt}
                width={1080}
                height={1350}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/25 to-transparent opacity-90"></div>

              <div className="absolute inset-0 flex flex-col justify-end p-4 transition-all duration-300">
                <div className="backdrop-blur-sm bg-black/60 p-3.5 rounded-lg border border-white/10">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-blue-300 text-xs font-medium uppercase tracking-wider">
                      {item.category}
                    </span>
                    {item.year && (
                      <span className="text-gray-300 text-xs">{item.year}</span>
                    )}
                  </div>
                  <h3 className="text-white font-semibold text-base">{item.title}</h3>
                  <p className="text-gray-300 text-xs mt-1">{item.client}</p>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-blue-300 hover:text-blue-200 mt-2"
                    >
                      View project <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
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
              <span className="text-sm">More work on Behance</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default PortfolioSection;
