import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type UserRole = 'farmer' | 'buyer' | 'guest';

interface UserSession {
  email: string;
  displayName: string;
  role: UserRole;
}

interface MockUser {
  email: string;
  password: string;
  displayName: string;
  role: UserRole;
}

const DEFAULT_USERS: MockUser[] = [
  { email: 'farmer@test.com', password: '1234', displayName: 'Jean Baptiste', role: 'farmer' },
  { email: 'buyer@test.com', password: '1234', displayName: 'Marie Claire', role: 'buyer' },
];

let registeredUsers: MockUser[] = [...DEFAULT_USERS];

interface AuthContextType {
  session: UserSession | null;
  isLoading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string, displayName: string, role: UserRole) => Promise<{ success: boolean; error?: string }>;
  loginAsGuest: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<UserSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem('user_session').then((v) => {
      if (v) setSession(JSON.parse(v));
      setIsLoading(false);
    });
  }, []);

  const persistSession = async (s: UserSession | null) => {
    setSession(s);
    if (s) await AsyncStorage.setItem('user_session', JSON.stringify(s));
    else await AsyncStorage.removeItem('user_session');
  };

  const login = async (email: string, password: string, role: UserRole) => {
    // Prototype: if empty, auto-prefill demo credentials
    const effectiveEmail = email.trim() || (role === 'farmer' ? 'farmer@test.com' : 'buyer@test.com');
    const effectivePassword = password.trim() || '1234';

    const found = registeredUsers.find((u) => u.email.toLowerCase() === effectiveEmail.toLowerCase());
    if (found && found.role !== role) {
      return { success: false, error: `This account is registered as a ${found.role}` };
    }

    // Simulate success for any credential
    const displayName = found?.displayName || effectiveEmail.split('@')[0];
    await persistSession({ email: effectiveEmail, displayName, role });
    return { success: true };
  };

  const register = async (email: string, password: string, displayName: string, role: UserRole) => {
    const exists = registeredUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { success: false, error: 'Email already registered' };
    registeredUsers.push({ email, password, displayName, role });
    return { success: true };
  };

  const loginAsGuest = () => {
    persistSession({ email: 'guest', displayName: 'Guest', role: 'guest' });
  };

  const logout = () => {
    persistSession(null);
  };

  return (
    <AuthContext.Provider value={{ session, isLoading, login, register, loginAsGuest, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
