import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  isLoading: boolean;
  login: (email: string, password?: string) => Promise<User>;
  register: (name: string, email: string, phone: string, password?: string) => Promise<User>;
  logout: () => void;
  demoLoginCustomer: () => Promise<User>;
  demoLoginAdmin: () => Promise<User>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('vtravels_user');
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (e) {
      console.warn('Failed to parse saved user session', e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveUserSession = (u: User | null) => {
    setUser(u);
    if (u) {
      localStorage.setItem('vtravels_user', JSON.stringify(u));
    } else {
      localStorage.removeItem('vtravels_user');
    }
  };

  const login = async (email: string) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Login failed');
    saveUserSession(data.user);
    return data.user;
  };

  const register = async (name: string, email: string, phone: string) => {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Registration failed');
    saveUserSession(data.user);
    return data.user;
  };

  const logout = () => {
    saveUserSession(null);
  };

  const demoLoginCustomer = async () => {
    return login('traveler@vtravels.com');
  };

  const demoLoginAdmin = async () => {
    return login('vtravels794@gmail.com');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin: user?.role === 'admin',
        isLoading,
        login,
        register,
        logout,
        demoLoginCustomer,
        demoLoginAdmin
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
