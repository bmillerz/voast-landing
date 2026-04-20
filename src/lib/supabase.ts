import { createClient } from '@supabase/supabase-js'

// These keys are public-by-design. The mobile app ships them in every .ipa;
// the landing site ships them in the browser bundle. Access control is
// enforced by Postgres RLS policies on the database, not by secrecy of the
// key. See supabase/migrations/20260420120000_waitlist.sql in the voast
// mobile repo for the waitlist table's RLS policy.
const SUPABASE_URL = 'https://lefvizahuzagxycadhnu.supabase.co'
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_guKJxQyEZTBYwI465NWEcQ_NTargCQY'

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
})
