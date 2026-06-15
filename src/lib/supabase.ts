import 'react-native-url-polyfill/auto';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

import type { Database } from '@/types/database.types';

/**
 * The Supabase client — our connection to the backend (login + database).
 *
 * The URL and key come from the .env file (see .env.example). They MUST be
 * prefixed with EXPO_PUBLIC_ for Expo to expose them to the app.
 *
 * Import it anywhere with:  import { supabase } from '@/lib/supabase';
 */
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // A clear error now beats a confusing crash later.
  throw new Error(
    'Missing Supabase env vars. Copy .env.example to .env and fill in ' +
      'EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.'
  );
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    // AsyncStorage keeps the user logged in across app restarts.
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    // Not needed on mobile (this is for web magic-link redirects).
    detectSessionInUrl: false,
  },
});
