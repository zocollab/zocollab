// src/app/index.tsx
import { Redirect } from 'expo-router';
import { useAuth } from '@/context/auth';

export default function Index() {
  const { loading, session, profile } = useAuth();

  // Wait for the persisted session to resolve (splash stays up).
  if (loading) return null;

  // Not signed in -> start onboarding.
  if (!session) return <Redirect href="/(onboarding)/welcome" />;

  // Signed in but hasn't finished onboarding -> resume at the last step (link Instagram).
  if (!profile?.onboarding_completed) return <Redirect href="/(onboarding)/instagram" />;

  // Signed in and onboarded -> the app.
  return <Redirect href="/home" />;
}
