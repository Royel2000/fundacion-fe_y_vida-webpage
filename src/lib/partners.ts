import { sanityQuery, type SanityImage } from './sanityClient';

export interface Partner {
  _id: string;
  name: string;
  url?: string;
  logo?: SanityImage | null;
}

export async function fetchPartners(): Promise<Partner[]> {
  const items = await sanityQuery<Partner[]>(
    `*[_type == "partner"] | order(order asc, name asc){
      _id,
      name,
      url,
      logo
    }`,
    {},
  );

  return items ?? [];
}
