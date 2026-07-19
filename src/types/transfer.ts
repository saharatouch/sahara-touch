export type Transfer = {
  id: string;

  title: string;

  from_city: string;
  to_city: string;

  description: string | null;

  vehicle_type: string | null;

  seats: number;

  price: number;

  image_url: string;
  image_url_2?: string | null;
  image_url_3?: string | null;
  image_url_4?: string | null;

  rating: number;
  reviews_count: number;

  created_at?: string;
};