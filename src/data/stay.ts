export type StayType = "apartment" | "hotel" | "camp";

export interface Stay {
  id: string;

  type: StayType;

  title: string;

  slug: string;

  city: string;

  address: string;

  description: string;

  price: number;

  rating: number;

  reviews: number;

  guests: number;

  bedrooms: number;

  bathrooms: number;

  image: string;

  gallery: string[];

  amenities: string[];

  featured: boolean;

  recommended: boolean;

  popular: boolean;

  isNew: boolean;

  discount: number;
}