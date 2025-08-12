import {createClient} from "@supabase/supabase-js"

const config = {
    supabaseUrl : String(import.meta.env.VITE_SUPABASE_URL),
    supabaseAnonKey : String(import.meta.env.VITE_SUPABASE_ANON_KEY),
}

export const supabase = createClient(config.supabaseUrl,config.supabaseAnonKey)

