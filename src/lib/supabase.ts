import type { SupabaseClient } from '@supabase/supabase-js';
export { sanitizeHref } from './sanitizeHref';

export type UserRole = 'client' | 'admin';
export type ItemKind = 'post' | 'reel' | 'page' | 'report' | 'other';
export type ItemStatus =
  | 'planned'
  | 'in_progress'
  | 'awaiting_approval'
  | 'changes_requested'
  | 'approved'
  | 'published';
export type WebsiteStage = 'brief' | 'design' | 'build' | 'review' | 'live';

export interface Profile {
  id: string;
  full_name: string | null;
  role: UserRole;
  plan: string | null;
}

export interface PortalItem {
  id: string;
  client_id: string;
  kind: ItemKind;
  title: string;
  month: string | null;
  status: ItemStatus;
  preview_url: string | null;
  scheduled_for: string | null;
}

export interface ItemComment {
  id: string;
  item_id: string;
  author_id: string;
  body: string;
  created_at: string;
}

export interface PortalLink {
  id: string;
  client_id: string;
  label: string;
  url: string;
  month: string | null;
}

export interface WebsiteProgress {
  client_id: string;
  stage: WebsiteStage;
  note: string | null;
}

const rawUrl = import.meta.env.VITE_SUPABASE_URL;
const rawAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabaseUrl = typeof rawUrl === 'string' ? rawUrl.trim() : '';
const supabaseAnonKey = typeof rawAnonKey === 'string' ? rawAnonKey.trim() : '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let cachedClientPromise: Promise<SupabaseClient | null> | null = null;

export const getSupabaseClient = async (): Promise<SupabaseClient | null> => {
  if (!isSupabaseConfigured) return null;
  if (!cachedClientPromise) {
    cachedClientPromise = import('@supabase/supabase-js').then(({ createClient }) =>
      createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: false,
        },
      })
    );
  }
  return cachedClientPromise;
};
