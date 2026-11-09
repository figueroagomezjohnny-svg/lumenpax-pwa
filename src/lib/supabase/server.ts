import 'server-only';
import { createClient } from '@supabase/supabase-js';

const FALLBACK_SERVICE_ROLE_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhubGxlbHl4ZHdlenhtZXZnZHhrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5MTMxNjQwMCwiZXhwIjoyMTA2ODkyNDAwfQ.vk_q7LypGsJExrp9y2l296Npc4ejdDKBS72lGyuVUEs';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xnllelyxdwezxmevgdxk.supabase.co';
const supabaseServiceKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  FALLBACK_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  '';

/**
 * Cliente administrativo de Supabase con bypass de RLS.
 * Uso exclusivo en Server Actions y Route Handlers (nunca importar en cliente).
 */
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { persistSession: false },
});
