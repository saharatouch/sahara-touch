export type PartnerDashboardStats = {
  listings: number;
  activeListings: number;
  bookings: number;
  revenue: number;
  averageRating: string;
};

export type PartnerRecentBooking = {
  id: string;
  booking_number: string;
  status: string;
  check_in: string;
  check_out: string;
  nights: number;
  adults: number;
  children: number;
  total_price: number;
  currency: string;

  listing: {
    title: string;
  } | null;

  customer: {
    full_name: string | null;
    avatar_url: string | null;
  } | null;
};