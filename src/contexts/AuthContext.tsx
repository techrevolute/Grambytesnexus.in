import React, { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '../services/authService';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface AuthContextType {
  isAuthenticated: boolean;
  userEmail: string | null;
  role: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  userEmail: null,
  role: null,
  isLoading: true,
  login: async () => ({ success: false }),
  logout: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    async function checkAuth() {
      if (isSupabaseConfigured) {
        try {
          const session = await authService.getSession();
          if (session?.user) {
            setIsAuthenticated(true);
            setUserEmail(session.user.email || null);
            setRole(authService.getCurrentRole());
            setIsLoading(false);
            return;
          }
        } catch (e) {
          console.warn('Auth check error:', e);
        }
      }

      // Check local storage
      const authed = authService.isAuthenticated();
      setIsAuthenticated(authed);
      if (authed) {
        setUserEmail(authService.getCurrentAdminEmail());
        setRole(authService.getCurrentRole());
      }
      setIsLoading(false);
    }

    checkAuth();

    if (isSupabaseConfigured) {
      const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
        if (session?.user) {
          setIsAuthenticated(true);
          setUserEmail(session.user.email || null);
          setRole(authService.getCurrentRole());
        } else if (event === 'SIGNED_OUT') {
          setIsAuthenticated(false);
          setUserEmail(null);
          setRole(null);
        }
      });

      return () => {
        authListener?.subscription?.unsubscribe();
      };
    }
  }, []);

  const login = async (email: string, password: string) => {
    const result = await authService.signIn(email, password);
    if (result.success) {
      setIsAuthenticated(true);
      setUserEmail(email);
      setRole(authService.getCurrentRole());
      return { success: true };
    }
    return { success: false, error: result.error };
  };

  const logout = async () => {
    await authService.signOut();
    setIsAuthenticated(false);
    setUserEmail(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, userEmail, role, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
