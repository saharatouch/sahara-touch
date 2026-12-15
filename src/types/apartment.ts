export interface ApartmentImage {
  id: string;
  listing_id: string;
  image_url: string;
  is_cover: boolean;
  sort_order: number;
}

export interface ApartmentDetails {
  bedrooms: number;
  bathrooms: number;
  guests: number;
  wifi: boolean;
  parking: boolean;
  kitchen: boolean;
  air_conditioning: boolean;
  tv: boolean;
  washing_machine: boolean;
}

export interface Apartment {
  id: string;
  slug: string | null;
  title: string;
  description: string | null;
  city: string;
  address: string;
  price: number;
  currency: string;
  rating: number;
  reviews_count: number;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  wifi: boolean;
  parking: boolean;
  kitchen: boolean;
  air_conditioning: boolean;
  tv: boolean;
  washing_machine: boolean;
  latitude: number | null;
  longitude: number | null;
  image_url: string | null;
  image_url_2: string | null;
  image_url_3: string | null;
  image_url_4: string | null;
  images: ApartmentImage[];
  is_featured: boolean;
  is_published: boolean;

  // 🔴 الحقول المطلوبة للمعاينة و الـ Owner Check
  status?: string | null;
  owner_id?: string | null;

  host_name?: string | null;
  host_avatar?: string | null;

  created_at: string;
  updated_at: string;
}