import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  throw new Error('Supabase env vars missing — VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY');
}

export const supabase = createClient(url, anonKey, {
  auth: { persistSession: false },
});

export type Review = {
  id: string;
  author: string;
  body: string;
  paper: 'kraft' | 'cream' | 'rose' | 'mint';
  pinned_at: 'top' | 'topleft';
  created_at: string;
};
