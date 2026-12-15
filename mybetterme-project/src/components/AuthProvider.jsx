import { useEffect, useState } from 'react';
import { supabase } from '../../supabaseClient';
import { AuthContext } from './AuthContext';

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(supabase ? undefined : null);
  const [profile, setProfile] = useState(null);
  const user = session?.user ?? null;
  const userId = user?.id;

  useEffect(() => {
    if (!supabase) return;

    let active = true;
    let receivedAuthEvent = false;
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      receivedAuthEvent = true;
      setSession(nextSession);
    });
    supabase.auth.getSession().then(
      ({ data }) => {
        if (active && !receivedAuthEvent) setSession(data?.session ?? null);
      },
      () => {
        if (active && !receivedAuthEvent) setSession(null);
      },
    );

    return () => {
      active = false;
      listener?.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!userId) return;

    let active = true;
    const fetchProfile = async () => {
      try {
        const { data, error } = await supabase.from('perfiles').select('*').eq('id', userId).single();
        if (error) throw error;
        if (active) setProfile({ userId, data });
      } catch (error) {
        console.error('Error al obtener perfil:', error.message);
        if (active) setProfile({ userId, data: null });
      }
    };
    fetchProfile();
    return () => { active = false; };
  }, [userId]);

  const logout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setProfile(null);
  };

  const userData = userId && profile?.userId === userId ? profile.data : null;
  const loading = session === undefined || Boolean(userId && profile?.userId !== userId);

  return (
    <AuthContext.Provider value={{ user, userData, loading, logout, accessToken: session?.access_token }}>
      {children}
    </AuthContext.Provider>
  );
};
