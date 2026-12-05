export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
}

// Add verified client testimonials here. Section stays hidden while empty.
export const testimonials: Testimonial[] = [];
