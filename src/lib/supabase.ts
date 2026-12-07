import { createClient, type SupabaseClient } from '@supabase/supabase-js';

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

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    })
  : null;

/**
 * Validates external/internal href values to allow only safe http(s) URLs or single-leading-slash relative paths.
 */
export const sanitizeHref = (value: string | null | undefined): string | null => {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return null;
  }

  return null;
};
