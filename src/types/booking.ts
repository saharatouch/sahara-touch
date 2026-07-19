export type BookingStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed";

export type Booking = {
  id: string;
  listing_id: string;
  user_id: string;
  status: BookingStatus;
  check_in: string | null;
  check_out: string | null;
  guests: number;
  total_price: number;
  note: string | null;
  created_at: string;
};

export type NewBooking = {
  listing_id: string;
  check_in: string;
  check_out: string;
  guests: number;
  total_price: number;
  note?: string | null;
};
