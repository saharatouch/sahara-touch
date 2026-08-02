export type FuelType =
  | "gasoline"
  | "diesel"
  | "hybrid"
  | "electric";

export type Transmission =
  | "manual"
  | "automatic";

export interface Car {
  id: string;

  brand: string;

  model: string;

  slug: string;

  city: string;

  year: number;

  pricePerDay: number;

  seats: number;

  doors: number;

  transmission: Transmission;

  fuel: FuelType;

  image: string;

  gallery: string[];

  description: string;

  features: string[];

  rating: number;

  reviews: number;

  featured: boolean;

  recommended: boolean;

  popular: boolean;

  isNew: boolean;

  discount: number;
}