export type Tour = {
  id: string;

  title: string;
  city: string;

  description: string | null;

  duration: string;

  price: number;

  image_url: string;
  image_url_2?: string | null;
  image_url_3?: string | null;
  image_url_4?: string | null;

  included: string | null;
  excluded: string | null;

  rating: number;
  reviews_count: number;

  latitude: number | null;
  longitude: number | null;

  created_at?: string;
};