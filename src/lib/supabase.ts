import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Create a singleton Supabase client
// If keys are missing, we expose a null client to handle graceful fallback in the UI
export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Types
export type SubscriptionPlan = 'bronze' | 'silver' | 'gold';
export type ProductStatus = 'pending' | 'approved' | 'rejected';

export interface User {
  id: string;
  phone: string;
  name?: string;
  role: 'supplier' | 'admin';
}

export interface Store {
  id: string;
  user_id: string;
  store_name: string;
  address: string;
  contact_info: string;
  business_description: string;
  license_url?: string;
  created_at: string;
}

export interface Product {
  id: string;
  store_id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  inventory: number;
  status: ProductStatus;
  attributes: Record<string, any>;
  created_at: string;
}
