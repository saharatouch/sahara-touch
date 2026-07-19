export type Apartment = {
  id: string;
  title: string;
  city: string;
  description: string | null;

  price: number;

  bedrooms: number;
  bathrooms: number;
  guests: number;

  image_url: string;
image_url_2?: string | null;
image_url_3?: string | null;
image_url_4?: string | null;

  rating: number;
  reviews_count: number;

  wifi: boolean;
  parking: boolean;
  kitchen: boolean;
  air_conditioning: boolean;
  tv: boolean;
  washing_machine: boolean;

  latitude: number | null;
  longitude: number | null;

  created_at?: string;
};