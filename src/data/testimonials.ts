export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  avatar?: string;
  approved: boolean;
}

// IMPORTANT: Every entry requires the client's written permission and must set `approved: true`.
// Never add sample or invented testimonials. The Testimonials section, nav link, and Review JSON-LD stay hidden when no approved entries exist.
export const testimonials: Testimonial[] = [];

export const approvedTestimonials: Testimonial[] = testimonials.filter(
  (item) => item.approved === true
);
