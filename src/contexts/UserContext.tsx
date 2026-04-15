'use client';

import React, { createContext, useContext, useState } from 'react';
import { UserProfile } from '@/lib/types';
import { MOCK_USER } from '@/lib/mockData';

interface UserContextType {
  user: UserProfile;
  setSubscription: (sub: 'free' | 'pro') => void;
}

const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile>(MOCK_USER);

  const setSubscription = (sub: 'free' | 'pro') => {
    setUser((prev) => ({ ...prev, subscription: sub }));
  };

  return (
    <UserContext.Provider value={{ user, setSubscription }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser(): UserContextType {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used inside UserProvider');
  return ctx;
}
