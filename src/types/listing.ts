export type ListingType =
  | "apartment"
  | "car"
  | "camp"
  | "event"
  | "tour"
  | "transfer";

export type ListingImage = {
  id: string;
  listing_id: string;
  image_url: string;
  alt_text: string | null;
  is_cover: boolean | null;
  sort_order: number | null;
  created_at: string | null;
};

export type Listing = {
  id: string;
  owner_id: string | null;
  city_id: string | null;
  category_id: string | null;
  type: ListingType;
  title: string;
  slug: string | null;
  description: string | null;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  price: number;
  currency: string;
  rating: number;
  reviews_count: number;

  // 🔴 إضافة الحالات الخاصة بالموافقة والتفعيل
  status?: "pending" | "approved" | "rejected" | string | null;
  is_published: boolean;
  is_featured: boolean;

  created_at: string;
  updated_at: string;

  image_cover?: string | null;
  listing_images?: ListingImage[];

  cities?: {
    name: string;
  } | null;

  categories?: {
    name: string;
  } | null;
};