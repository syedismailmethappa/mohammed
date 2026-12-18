import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { isSupabaseConfigured, setRememberSession, supabase } from '../lib/supabase';

const AuthContext = createContext(null);
const configurationMessage = 'Authentication is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.';

function requireSupabase() {
  if (!supabase) throw new Error(configurationMessage);
  return supabase;
}

function getRedirectUrl(path) {
  const basePath = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return new URL(`${basePath}${path}`, window.location.origin).toString();
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [initializationError, setInitializationError] = useState('');
  const [recoverySession, setRecoverySession] = useState(false);

  useEffect(() => {
    if (!supabase) return undefined;

    let active = true;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      setLoading(false);
      const search = new URLSearchParams(window.location.search);
      const hash = new URLSearchParams(window.location.hash.slice(1));
      const resetCallback = window.location.pathname.endsWith('/reset-password')
        && (search.has('code') || hash.get('type') === 'recovery');
      if (event === 'PASSWORD_RECOVERY' || (event === 'SIGNED_IN' && resetCallback)) {
        setRecoverySession(true);
      } else if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
        setRecoverySession(false);
      }
    });

    supabase.auth.getSession()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setInitializationError(error.message);
        } else {
          setSession(data.session);
        }
        setLoading(false);
      })
      .catch((error) => {
        if (!active) return;
        setInitializationError(error.message || 'Unable to restore your session.');
        setLoading(false);
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const value = useMemo(() => ({
    user: session?.user ?? null,
    session,
    loading,
    configured: isSupabaseConfigured,
    initializationError,
    recoverySession,
    async signUp({ name, email, password }) {
      const client = requireSupabase();
      const { data, error } = await client.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: { full_name: name.trim() },
          emailRedirectTo: getRedirectUrl('login?verified=1'),
        },
      });
      if (error) throw error;
      return data;
    },
    async signIn({ email, password, remember }) {
      const client = requireSupabase();
      setRememberSession(remember);
      const { data, error } = await client.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });
      if (error) throw error;
      return data;
    },
    async signInWithGoogle(remember = true) {
      const client = requireSupabase();
      setRememberSession(remember);
      const { data, error } = await client.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: getRedirectUrl('dashboard') },
      });
      if (error) throw error;
      return data;
    },
    async signOut() {
      const client = requireSupabase();
      const { error } = await client.auth.signOut();
      if (error) throw error;
    },
    async sendPasswordReset(email) {
      const client = requireSupabase();
      const { error } = await client.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
        redirectTo: getRedirectUrl('reset-password'),
      });
      if (error) throw error;
    },
    async updatePassword(password) {
      const client = requireSupabase();
      const { error } = await client.auth.updateUser({ password });
      if (error) throw error;
    },
    async getProfile(userId) {
      const client = requireSupabase();
      return client.from('profiles').select('full_name').eq('id', userId).maybeSingle();
    },
  }), [session, loading, initializationError, recoverySession]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider.');
  return context;
}
