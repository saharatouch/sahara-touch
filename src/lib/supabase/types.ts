export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  role: "customer" | "partner" | "admin";
  city: string | null;
  created_at: string;
  updated_at: string;
}

export interface City {
  id: string;
  name: string;
  slug: string;
  region: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
}

export interface Listing {
  id: string;
  owner_id: string;
  city_id: string;
  category_id: string;

  type:
    | "apartment"
    | "hotel"
    | "camp"
    | "car"
    | "experience"
    | "event";

  title: string;
  slug: string;
  description: string | null;

  price: number;
  currency: string;

  rating: number;
  reviews_count: number;

  address: string | null;

  bedrooms: number | null;
  bathrooms: number | null;
  guests: number | null;

  latitude: number | null;
  longitude: number | null;

  is_featured: boolean;
  is_published: boolean;

  created_at: string;
  updated_at: string;
}

export interface ListingImage {
  id: string;
  listing_id: string;
  image_url: string;
  is_cover: boolean;
  sort_order: number;
}

export interface Review {
  id: string;
  listing_id: string;
  user_id: string;

  rating: number;

  title: string | null;
  comment: string | null;

  created_at: string;
}

export interface Booking {
  id: string;
  booking_number: string;

  listing_id: string;

  customer_id: string;

  partner_id: string;

  status: string;

  check_in: string;

  check_out: string;

  total_price: number;
}