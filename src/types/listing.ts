export type ListingType =
  | "apartment"
  | "car"
  | "camp"
  | "event"
  | "tour"
  | "transfer";

export interface Listing {
  id: string;

  owner_id: string;

  type: ListingType;

  title: string;

  city: string;

  description: string | null;

  price: number;

  image_cover: string | null;

  rating: number;

  reviews_count: number;

  is_active: boolean;

  created_at?: string;
slug: string | null;

address: string | null;

latitude: number | null;

longitude: number | null;

featured: boolean;

published: boolean;
}