import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import type { Session } from '@supabase/supabase-js';
import { getSupabaseClient, isSupabaseConfigured, type Profile } from '@/lib/supabase';

interface PortalAuthContextValue {
  isDemoMode: boolean;
  initialized: boolean;
  loading: boolean;
  session: Session | null;
  profile: Profile | null;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  ensureInitialized: () => Promise<void>;
}

const PortalAuthContext = createContext<PortalAuthContextValue>({
  isDemoMode: !isSupabaseConfigured,
  initialized: !isSupabaseConfigured,
  loading: false,
  session: null,
  profile: null,
  signOut: async () => {},
  refreshProfile: async () => {},
  ensureInitialized: async () => {},
});

const shouldEagerlyInitAuth = (): boolean => {
  if (typeof window === 'undefined') return false;
  if (window.location.pathname.startsWith('/dashboard')) return true;
  try {
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith('sb-') && key.includes('-auth-token')) {
        return true;
      }
    }
  } catch {
    // Ignore storage access errors
  }
  return false;
};

export const PortalAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isDemoMode = !isSupabaseConfigured;
  const [initialized, setInitialized] = useState<boolean>(isDemoMode);
  const [loading, setLoading] = useState<boolean>(false);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const mountedRef = useRef(true);
  const initializedRef = useRef(false);
  const initPromiseRef = useRef<Promise<void> | null>(null);
  const unsubscribeRef = useRef<(() => void) | null>(null);

  const loadProfile = useCallback(async (userId: string) => {
    const supabase = await getSupabaseClient();
    if (!supabase) return;
    const { data, error } = await supabase
      .from('profiles')
      .select('id, full_name, role, plan')
      .eq('id', userId)
      .maybeSingle();

    if (!mountedRef.current) return;
    if (error) {
      setProfile(null);
      return;
    }
    setProfile((data as Profile | null) ?? null);
  }, []);

  const ensureInitialized = useCallback(async () => {
    if (!isSupabaseConfigured || initializedRef.current) {
      if (initPromiseRef.current) {
        await initPromiseRef.current;
      }
      return;
    }

    initializedRef.current = true;
    setLoading(true);

    initPromiseRef.current = (async () => {
      try {
        const supabase = await getSupabaseClient();
        if (!supabase || !mountedRef.current) return;

        const { data } = await supabase.auth.getSession();
        if (!mountedRef.current) return;
        const currentSession = data.session ?? null;
        setSession(currentSession);
        if (currentSession?.user?.id) {
          await loadProfile(currentSession.user.id);
        } else {
          setProfile(null);
        }

        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, nextSession) => {
          if (!mountedRef.current) return;
          setSession(nextSession);
          if (nextSession?.user?.id) {
            setLoading(true);
            void loadProfile(nextSession.user.id).finally(() => {
              if (mountedRef.current) setLoading(false);
            });
          } else {
            setProfile(null);
            setLoading(false);
          }
        });
        unsubscribeRef.current = () => subscription.unsubscribe();
      } finally {
        if (mountedRef.current) {
          setInitialized(true);
          setLoading(false);
        }
      }
    })();

    await initPromiseRef.current;
  }, [loadProfile]);

  useEffect(() => {
    mountedRef.current = true;
    if (isSupabaseConfigured && shouldEagerlyInitAuth()) {
      void ensureInitialized();
    }
    return () => {
      mountedRef.current = false;
      unsubscribeRef.current?.();
      unsubscribeRef.current = null;
    };
  }, [ensureInitialized]);

  const signOut = useCallback(async () => {
    const supabase = await getSupabaseClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setProfile(null);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (session?.user?.id) {
      await loadProfile(session.user.id);
    }
  }, [session?.user?.id, loadProfile]);

  return (
    <PortalAuthContext.Provider
      value={{
        isDemoMode,
        initialized,
        loading,
        session,
        profile,
        signOut,
        refreshProfile,
        ensureInitialized,
      }}
    >
      {children}
    </PortalAuthContext.Provider>
  );
};

export const usePortalAuth = () => useContext(PortalAuthContext);
