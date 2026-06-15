// src/app/(app)/_layout.tsx
import { Ionicons } from '@expo/vector-icons';
import { Redirect, Tabs } from 'expo-router';
import { useAuth } from '@/context/auth';

const ACTIVE = '#FFFFFF';
const INACTIVE = '#6B7689';

export default function AppTabsLayout() {
  const { loading, session } = useAuth();

  // Protect the logged-in app: bounce out if there's no session.
  if (loading) return null;
  if (!session) return <Redirect href="/(onboarding)/welcome" />;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: ACTIVE,
        tabBarInactiveTintColor: INACTIVE,
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: '#0A0E16',
          borderTopColor: 'rgba(255,255,255,0.08)',
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{ tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? 'home' : 'home-outline'} size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="discover"
        options={{ tabBarIcon: ({ color }) => <Ionicons name="scan-outline" size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="connections"
        options={{ tabBarIcon: ({ color }) => <Ionicons name="people-outline" size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="messages"
        options={{ tabBarIcon: ({ color }) => <Ionicons name="chatbubble-outline" size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="profile"
        options={{ tabBarIcon: ({ color }) => <Ionicons name="person-outline" size={24} color={color} /> }}
      />
    </Tabs>
  );
}
