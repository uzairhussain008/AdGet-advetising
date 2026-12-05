import React, { useState } from 'react';
import { Eye } from 'lucide-react';

const categories = ['All', 'Social Media', 'Video', 'Branding', 'Website'];

const portfolioItems = [
  {
    id: 1,
    title: 'Brand Identity for Fashion Label',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 2,
    title: 'Social Media Campaign for Restaurant',
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 3,
    title: 'E-commerce Website Design',
    category: 'Website',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 4,
    title: 'Product Launch Video',
    category: 'Video',
    image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 5,
    title: 'Instagram Stories Template',
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 6,
    title: 'Corporate Branding Package',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=800&h=600&q=80',
  },
];

const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems =
    activeCategory === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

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
            Explore our latest work and see how we've helped brands achieve their creative goals.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mt-8" role="group" aria-label="Filter portfolio by category">
            {categories.map((category) => (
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
              className="group relative overflow-hidden rounded-xl aspect-[4/3] opacity-0 animate-fade-in shadow-sm hover:shadow-md transition-all duration-300 portfolio-item"
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
            >
              <img
                src={item.image}
                alt={item.title}
                width={800}
                height={600}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent opacity-80"></div>

              <div className="absolute inset-0 flex flex-col justify-end p-4 transition-all duration-300">
                <div className="backdrop-blur-sm bg-black/50 p-3 rounded-lg">
                  <h3 className="text-white font-semibold mb-1 text-base">{item.title}</h3>
                  <span className="text-blue-300 text-sm">{item.category}</span>
                </div>
              </div>

              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
                <a
                  href="https://www.behance.net/adgetadvertising"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${item.title} on Behance`}
                  className="bg-blue-600 hover:bg-blue-500 text-white rounded-full w-9 h-9 flex items-center justify-center transition-transform duration-300 transform scale-90 group-hover:scale-100"
                >
                  <Eye size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://www.behance.net/adgetadvertising"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <span className="text-sm font-medium">View more on Behance</span>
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
      </div>
    </section>
  );
};

export default PortfolioSection;
