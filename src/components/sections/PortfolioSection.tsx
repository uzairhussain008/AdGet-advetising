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
    <section id="portfolio" className="section-padding bg-brand-abyss">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
            Our work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Selected <span className="text-gradient">portfolio</span>
          </h2>
          <p className="text-brand-mist max-w-2xl mx-auto">
            Brand and social media work created by AdGet Advertising.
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
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    activeCategory === category
                      ? 'bg-brand-cyan text-brand-abyss shadow-[0_0_16px_rgba(63,214,255,0.3)]'
                      : 'bg-brand-navy text-white border border-brand-cyan/20 hover:border-brand-cyan/50'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] shadow-lg transition-all duration-300 portfolio-item border border-brand-cyan/15 hover:border-brand-cyan/45 hover:shadow-[0_0_28px_rgba(63,214,255,0.2)]"
            >
              <img
                src={item.image}
                alt={item.alt}
                width={1080}
                height={1350}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-brand-abyss/95 via-brand-abyss/25 to-transparent opacity-90 pointer-events-none" />

              <div className="absolute inset-0 flex flex-col justify-end p-4">
                <div className="backdrop-blur-md bg-brand-navy/80 p-4 rounded-xl border border-brand-cyan/20">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-brand-cyan text-xs font-semibold tracking-wider">
                      {item.category}
                    </span>
                    {item.year && (
                      <span className="text-brand-mist text-xs tabular-nums">{item.year}</span>
                    )}
                  </div>
                  <h3 className="text-white font-semibold text-base">{item.title}</h3>
                  <p className="text-brand-mist text-xs mt-1">{item.client}</p>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-brand-cyan hover:text-white mt-2 transition-colors"
                    >
                      View project <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {behanceUrl && (
          <div className="text-center mt-10">
            <a
              href={behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-cobalt hover:bg-brand-azure text-white font-semibold text-sm transition-colors shadow-[0_0_20px_rgba(7,90,161,0.35)]"
            >
              <span>More work on Behance</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default PortfolioSection;
