import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Client for browser/client-side use
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Client for server-side use with service role key (admin access)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey)

// Helper function to check if Supabase is configured
export const isSupabaseConfigured = () => {
  return supabaseUrl && supabaseAnonKey && supabaseUrl !== 'your_supabase_project_url'
}

// Database connection test
export const testSupabaseConnection = async () => {
  try {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase is not configured. Please check your environment variables.')
    }
    
    const { data, error } = await supabase.from('categories').select('count', { count: 'exact', head: true })
    
    if (error) {
      throw error
    }
    
    return { success: true, message: 'Supabase connection successful' }
  } catch (error) {
    console.error('Supabase connection test failed:', error)
    return { success: false, message: error instanceof Error ? error.message : 'Unknown error' }
  }
}