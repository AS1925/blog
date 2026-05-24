import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authAPI } from '../api/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('ani_blog_token'));
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('ani_blog_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [checkingAuth, setCheckingAuth] = useState(Boolean(token));

  useEffect(() => {
    if (!token) {
      setCheckingAuth(false);
      return;
    }

    authAPI.me()
      .then((res) => {
        setUser(res.data);
        localStorage.setItem('ani_blog_user', JSON.stringify(res.data));
      })
      .catch(() => logout())
      .finally(() => setCheckingAuth(false));
  }, [token]);

  const login = (nextToken, nextUser) => {
    localStorage.setItem('ani_blog_token', nextToken);
    localStorage.setItem('ani_blog_user', JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  };

  const logout = () => {
    localStorage.removeItem('ani_blog_token');
    localStorage.removeItem('ani_blog_user');
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({ token, user, checkingAuth, isAuthenticated: Boolean(token && user), login, logout }),
    [token, user, checkingAuth],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
