import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Service = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  description: string;
  short_description: string;
  starting_price: number;
  price_unit: string;
  image_url: string | null;
  category: string;
  is_featured: boolean;
  order_index: number;
  created_at: string;
  updated_at: string;
};

export type ServiceFeature = {
  id: string;
  service_id: string;
  title: string;
  description: string | null;
  icon: string | null;
  order_index: number;
};

export type ServiceProcessStep = {
  id: string;
  service_id: string;
  step_number: number;
  title: string;
  description: string;
};

export type Testimonial = {
  id: string;
  service_id: string | null;
  client_name: string;
  client_company: string | null;
  rating: number;
  comment: string;
  location: string | null;
  date: string;
  is_featured: boolean;
  created_at: string;
};

export type Lead = {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  company?: string;
  message: string;
  contact_preference: 'email' | 'phone';
  service_id?: string;
};
