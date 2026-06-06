// src/context/onboarding.tsx
import { createContext, useContext, useMemo, useState } from 'react';

export type Role = 'creator' | 'brand';

type OnboardingState = {
  role: Role | null;
  phone: string;
  setRole: (role: Role) => void;
  setPhone: (phone: string) => void;
};

const OnboardingContext = createContext<OnboardingState | null>(null);

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role | null>(null);
  const [phone, setPhone] = useState('');
  const value = useMemo(() => ({ role, phone, setRole, setPhone }), [role, phone]);
  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}

export function useOnboarding(): OnboardingState {
  const ctx = useContext(OnboardingContext);
  if (!ctx) throw new Error('useOnboarding must be used within OnboardingProvider');
  return ctx;
}
