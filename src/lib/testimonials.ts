import type { Locale } from '../data/content/types';
import { sanityQuery, type SanityImage } from './sanityClient';

export interface Testimonial {
  _id: string;
  quote: string;
  author: string;
  role?: string;
  image?: SanityImage | null;
}

export async function fetchTestimonials(locale: Locale): Promise<Testimonial[]> {
  const items = await sanityQuery<Testimonial[]>(
    `*[_type == "testimonial" && locale == $locale] | order(order asc, _createdAt desc){
      _id,
      quote,
      author,
      role,
      image
    }`,
    { locale },
  );

  return items ?? [];
}
