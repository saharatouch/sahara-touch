export type EventCategory =
  | "gala"
  | "festival"
  | "conference"
  | "concert"
  | "wedding"
  | "exhibition"
  | "private";

export interface Event {
  id: string;

  title: string;

  slug: string;

  category: EventCategory;

  city: string;

  location: string;

  date: string;

  startTime: string;

  endTime: string;

  price: number;

  image: string;

  gallery: string[];

  description: string;

  rating: number;

  reviews: number;

  featured: boolean;

  recommended: boolean;

  popular: boolean;

  isNew: boolean;

  discount: number;
}