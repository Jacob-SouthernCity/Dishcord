const requiredEnvVars = {
  EXPO_PUBLIC_SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
  EXPO_PUBLIC_SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
} as const;

for (const [key, value] of Object.entries(requiredEnvVars)) {
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

export const config = {
  supabase: {
    url: requiredEnvVars.EXPO_PUBLIC_SUPABASE_URL,
    anonKey: requiredEnvVars.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  },
} as const;
