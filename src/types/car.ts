export type Car = {
  id: string;

  name: string;
  city: string;
  description: string | null;

  brand: string | null;
  year: number | null;

  price: number;

  seats: number;

  transmission: string;
  fuel: string;

  image_url: string;
  image_url_2?: string | null;
  image_url_3?: string | null;
  image_url_4?: string | null;

  rating: number;
  reviews_count: number;

  air_conditioning: boolean;
  gps: boolean;
  bluetooth: boolean;

  created_at?: string;
};