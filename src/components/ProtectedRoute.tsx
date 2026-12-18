import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from '@/lib/router-compat';
import { supabase } from '@/integrations/supabase/client';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const [checking, setChecking] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.pathname;

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!session?.user) {
        setChecking(false);
        return;
      }
      const { data: roles } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', session.user.id)
        .eq('role', 'admin');
      
      setIsAdmin(roles && roles.length > 0 ? true : false);
      setChecking(false);
    });
  }, []);

  // Redirect once, from an effect: a <Navigate> here re-fires on every render.
  useEffect(() => {
    if (!checking && !isAdmin) {
      navigate('/admin', { state: { from }, replace: true });
    }
  }, [checking, isAdmin, navigate, from]);

  if (checking || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
