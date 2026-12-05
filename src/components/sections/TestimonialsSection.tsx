import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Tariq Al Mansoori',
    role: 'Founder, Saffron & Ember Kitchen',
    quote:
      'AdGet transformed our Instagram feed and Ramadan campaign creatives in under 48 hours. Our table bookings grew noticeably within the first two weeks.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Nadia Benali',
    role: 'Marketing Lead, Vela Apparel',
    quote:
      'Having one team handle our brand identity, reels editing, and monthly social posts saved us hours every week. Revisions are always fast and painless.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Daniel Brooks',
    role: 'Co-Founder, LaunchStack Tech',
    quote:
      'The customizable package pricing made it easy to start lean and scale up as our product launched. Clear communication and sharp visual polish throughout.',
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="section-padding bg-dark-lighter">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-blue-400 mb-2">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Feedback from founders and marketing teams who rely on AdGet for consistent, high-converting creative work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="glass-card p-6 rounded-lg card-highlight flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="flex items-center gap-1 text-amber-400"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" aria-hidden="true" />
                    ))}
                  </div>
                  <Quote size={20} className="text-blue-400" aria-hidden="true" />
                </div>
                <p className="text-gray-200 leading-relaxed mb-6">
                  "{item.quote}"
                </p>
              </div>
              <div className="pt-4 border-t border-white/10">
                <h3 className="text-base font-bold text-white">{item.name}</h3>
                <p className="text-sm text-gray-300">{item.role}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Short Founder / Team Block */}
        <div className="glass-card p-6 md:p-8 rounded-xl border border-blue-500/20 max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&h=400&q=80"
              alt="Uzair Hussain, Founder and Creative Director at AdGet Advertising"
              width={400}
              height={400}
              loading="lazy"
              className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-2 border-blue-400 flex-shrink-0"
            />
            <div className="text-center sm:text-left">
              <p className="text-xs uppercase tracking-widest text-blue-400 mb-1">
                Leadership &amp; Creative Team
              </p>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                Uzair Hussain — Founder &amp; Creative Director
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Since 2016, Uzair and our multidisciplinary team of brand designers, video editors, and campaign strategists have delivered 600+ projects for businesses across the UAE and worldwide. Every project gets senior creative oversight with agency-grade speed and transparent pricing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
