import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';
if (typeof globalThis.WebSocket === 'undefined') globalThis.WebSocket = class {};
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const env = {};
for (const line of fs.readFileSync(path.resolve(__dirname, '../.env.local'), 'utf8').split('\n')) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/); if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '').trim();
}
export const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
export async function fetchAll(table, select, filter) {
  const out = []; let from = 0;
  for (;;) { let q = sb.from(table).select(select).range(from, from + 999); if (filter) q = filter(q);
    const { data, error } = await q; if (error) throw error; out.push(...data); if (data.length < 1000) break; from += 1000; }
  return out;
}
export const LANGS = ['es','en','pt','it','fr','pl','de','tl','ko','vi','ml','id','sw','hr','ht'];
