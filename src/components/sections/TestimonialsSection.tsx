import React from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/data/testimonials';
import { teamMembers } from '@/data/team';
import { siteConfig } from '@/data/site';

const TestimonialsSection = () => {
  const hasTestimonials = testimonials.length > 0;
  const hasTeam = teamMembers.length > 0;
  const hasFoundingYear = siteConfig.foundingYear !== null;
  const hasProjectCount = siteConfig.projectCount !== null;

  if (!hasTestimonials && !hasTeam && !hasFoundingYear && !hasProjectCount) {
    return null;
  }

  return (
    <section id="testimonials" className="section-padding bg-dark-lighter">
      <div className="container mx-auto px-4">
        {hasTestimonials && (
          <>
            <div className="text-center mb-16">
              <p className="text-sm uppercase tracking-widest text-blue-400 mb-2">
                Testimonials
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                What Our <span className="text-gradient">Clients Say</span>
              </h2>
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
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-4 border-t border-white/10">
                    <h3 className="text-base font-bold text-white">{item.name}</h3>
                    <p className="text-sm text-gray-300">{item.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {(hasTeam || hasFoundingYear || hasProjectCount) && (
          <div className="space-y-6 max-w-4xl mx-auto">
            {(hasFoundingYear || hasProjectCount) && (
              <div className="flex flex-wrap justify-center gap-4">
                {hasFoundingYear && (
                  <div className="glass-card px-5 py-3 rounded-lg text-center">
                    <span className="text-sm text-gray-300">Established {siteConfig.foundingYear}</span>
                  </div>
                )}
                {hasProjectCount && (
                  <div className="glass-card px-5 py-3 rounded-lg text-center">
                    <span className="text-sm text-gray-300">{siteConfig.projectCount}+ Projects</span>
                  </div>
                )}
              </div>
            )}

            {hasTeam &&
              teamMembers.map((member) => (
                <div
                  key={member.id}
                  className="glass-card p-6 md:p-8 rounded-xl border border-blue-500/20"
                >
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    {member.photoUrl && (
                      <img
                        src={member.photoUrl}
                        alt={member.photoAlt || member.name}
                        width={400}
                        height={400}
                        loading="lazy"
                        className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-2 border-blue-400 flex-shrink-0"
                      />
                    )}
                    <div className="text-center sm:text-left">
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                        {member.name} — {member.role}
                      </h3>
                      <p className="text-gray-300 leading-relaxed">{member.bio}</p>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsSection;
