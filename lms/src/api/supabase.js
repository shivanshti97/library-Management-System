import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

const demoMode = !supabaseUrl || !supabaseAnonKey

if (demoMode) {
  // eslint-disable-next-line no-console
  console.warn('Supabase config missing. Running in demo mode with static data.')
}

// Create Supabase client
export const supabase = demoMode 
  ? null 
  : createClient(supabaseUrl, supabaseAnonKey)

export { demoMode }

