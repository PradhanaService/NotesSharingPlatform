import { createClient } from '@supabase/supabase-js'

function sanitizeEnvValue(value) {
  if (!value) return ''

  const trimmedValue = value.trim()
  const equalsIndex = trimmedValue.indexOf('=')

  if (trimmedValue.startsWith('VITE_') && equalsIndex !== -1) {
    return trimmedValue.slice(equalsIndex + 1).trim()
  }

  return trimmedValue
}

const supabaseUrl = sanitizeEnvValue(import.meta.env.VITE_SUPABASE_URL)
const supabaseAnonKey = sanitizeEnvValue(import.meta.env.VITE_SUPABASE_ANON_KEY)

export const supabaseEnvReady = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase = supabaseEnvReady ? createClient(supabaseUrl, supabaseAnonKey) : null
