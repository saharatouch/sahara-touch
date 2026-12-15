// src/lib/actions/camps.ts
import { createClient } from '@/lib/supabase/server'; // aw tariqa bach kat-creeyi supabase client f-server

export interface GetCampsParams {
  page?: number;
  limit?: number;
  location?: string;
  priceMin?: number;
  priceMax?: number;
  sort?: string;
}

export async function getCamps({
  page = 1,
  limit = 9,
  location,
  priceMin,
  priceMax,
  sort,
}: GetCampsParams = {}) {
  const supabase = await createClient();

  let query = supabase
    .from('camps')
    .select('*', { count: 'exact' });

  // Filters
  if (location) {
    query = query.ilike('location', `%${location}%`);
  }
  if (priceMin !== undefined) {
    query = query.gte('price', priceMin);
  }
  if (priceMax !== undefined) {
    query = query.lte('price', priceMax);
  }

  // Sorting
  if (sort === 'price_asc') {
    query = query.order('price', { ascending: true });
  } else if (sort === 'price_desc') {
    query = query.order('price', { ascending: false });
  } else {
    query = query.order('created_at', { ascending: false });
  }

  // Pagination
  const from = (page - 1) * limit;
  const to = from + limit - 1;
  query = query.range(from, to);

  const { data: camps, count, error } = await query;

  if (error) {
    console.error('Error fetching camps:', error);
    return { camps: [], totalPages: 0, totalCount: 0 };
  }

  const totalCount = count || 0;
  const totalPages = Math.ceil(totalCount / limit);

  return {
    camps: camps || [],
    totalPages,
    totalCount,
  };
}