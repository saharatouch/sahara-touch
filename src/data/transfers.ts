export type TransferType =
  | "airport-pickup"
  | "airport-dropoff"
  | "private-driver"
  | "vip"
  | "group";

export interface Transfer {
  id: string;

  title: string;

  slug: string;

  type: TransferType;

  city: string;

  from: string;

  to: string;

  duration: string;

  price: number;

  image: string;

  gallery: string[];

  description: string;

  vehicle: string;

  passengers: number;

  features: string[];

  rating: number;

  reviews: number;

  featured: boolean;

  recommended: boolean;

  popular: boolean;

  isNew: boolean;

  discount: number;
}