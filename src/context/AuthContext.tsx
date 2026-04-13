// SCRUM-20: Auth context — session management
// SCRUM-34: Cart is user-scoped; on logout cart is cleared

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { type User, authenticate, type AuthError } from '@/data/users';

const SESSION_KEY = 'saucedemo_user';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => { success: boolean; error?: AuthError };
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function loadUserFromSession(): User | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(loadUserFromSession);

  const login = useCallback((username: string, password: string) => {
    const result = authenticate(username, password);
    if (result.success && result.user) {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(result.user));
      setUser(result.user);
      return { success: true };
    }
    return { success: false, error: result.error };
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: user !== null, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
