export type Camp = {
  id: string;

  title: string;
  city: string;
  description: string | null;

  price: number;

  capacity: number;

  breakfast: boolean;
  dinner: boolean;

  image_url: string;
  image_url_2?: string | null;
  image_url_3?: string | null;
  image_url_4?: string | null;

  rating: number;
  reviews_count: number;

  is_active: boolean;

  created_at?: string;
  updated_at?: string;
};