import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  is_admin: boolean;
  created_at: string;
  updated_at: string;
};

export type GestureType = {
  id: string;
  name: string;
  display_name: string;
  action: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
};

export type RecognitionLog = {
  id: string;
  user_id: string;
  gesture_id: string | null;
  confidence: number;
  detected_at: string;
};

export type SystemStats = {
  id: string;
  total_recognitions: number;
  average_confidence: number;
  last_updated: string;
};
