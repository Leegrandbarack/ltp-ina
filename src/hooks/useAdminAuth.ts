import { useState, useEffect } from 'react';
import { useNavigate } from '@/lib/router-compat';
import { supabase } from '@/integrations/supabase/client';
import type { User } from '@supabase/supabase-js';

export const useAdminAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    let revision = 0;
    const check = async (nextUser: User | null) => {
      const current = ++revision;
      if (!nextUser) {
        if (active) { setUser(null); setIsAdmin(false); setLoading(false); navigate('/admin', { replace: true }); }
        return;
      }
      const { data, error } = await supabase.from('user_roles').select('role').eq('user_id', nextUser.id).eq('role', 'admin');
      if (!active || current !== revision) return;
      const allowed = !error && !!data?.length;
      setUser(allowed ? nextUser : null);
      setIsAdmin(allowed);
      setLoading(false);
      if (!allowed) navigate('/admin', { replace: true });
    };
    // Never await an authenticated API call inside the auth callback's lock.
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      queueMicrotask(() => { if (active) void check(session?.user || null); });
    });
    void supabase.auth.getSession().then(({ data }) => { if (active) void check(data.session?.user || null); });
    return () => { active = false; subscription.unsubscribe(); };
  }, [navigate]);

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setIsAdmin(false);
    navigate('/admin', { replace: true });
  };
  return { user, isAdmin, loading, logout };
};
