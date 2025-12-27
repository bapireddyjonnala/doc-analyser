import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// API helpers for Edge Functions
export const invokeEdgeFunction = async <T = any>(
  functionName: string,
  body: Record<string, any>
): Promise<{ data: T | null; error: string | null }> => {
  try {
    const { data, error } = await supabase.functions.invoke(functionName, { body });
    
    if (error) {
      console.error(`Edge function ${functionName} error:`, error);
      return { data: null, error: error.message };
    }
    
    return { data, error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error occurred';
    console.error(`Edge function ${functionName} exception:`, message);
    return { data: null, error: message };
  }
};
