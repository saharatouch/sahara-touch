export type ExperienceCategory =
  | "tour"
  | "adventure"
  | "water"
  | "culture"
  | "nature";

export interface Experience {
  id: string;

  title: string;

  slug: string;

  category: ExperienceCategory;

  city: string;

  duration: string;

  price: number;

  image: string;

  gallery: string[];

  description: string;

  includes: string[];

  rating: number;

  reviews: number;

  featured: boolean;

  recommended: boolean;

  popular: boolean;

  isNew: boolean;

  discount: number;
}