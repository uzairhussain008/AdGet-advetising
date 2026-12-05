
import React from 'react';
import { CheckCircle } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-dark-lighter">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About <span className="text-gradient">AdGet</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Helping brands grow through creative impact since 2016.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="rounded-lg overflow-hidden glass-card p-2 animate-pulse-glow">
            <div className="relative h-96 rounded-lg overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-dark to-transparent z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=800&h=600&q=80" 
                alt="Creative workspace with digital design elements" 
                width={800}
                height={600}
                loading="lazy"
                className="w-full h-full object-cover object-center" 
              />
            </div>
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              Transforming Brands with <span className="text-gradient">Creative Excellence</span>
            </h3>
            
            <p className="text-gray-300 mb-8">
              At AdGet, we're passionate about helping businesses thrive in the digital landscape through innovative design and strategic marketing solutions. With over 8 years of experience and 600+ successful projects, we've established ourselves as a trusted partner for brands looking to make an impact.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-electric mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-bold text-white">8+ Years</h4>
                  <p className="text-gray-400 text-sm">Of creative experience</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-electric mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-bold text-white">600+ Projects</h4>
                  <p className="text-gray-400 text-sm">Completed successfully</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-electric mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-bold text-white">Global Reach</h4>
                  <p className="text-gray-400 text-sm">Working with clients worldwide</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-electric mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-bold text-white">24/7 Support</h4>
                  <p className="text-gray-400 text-sm">Always available for clients</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="glass-card p-5 border-l-2 border-electric">
                <p className="italic text-gray-300">
                  "Helping brands grow through creative impact is at the core of everything we do. We believe in delivering work that not only looks stunning but drives real business results."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
