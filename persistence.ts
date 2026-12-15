import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const remote = Boolean(process.env.VERCEL || process.env.SUPABASE_URL);
const dir = path.resolve(process.env.SPA_DATA_DIR || 'data');
export const remoteStorage = remote;
export const state: Record<string, any> = {};
export function load<T>(name: string, initial: T): T {
 if (remote) { if (!(name in state)) state[name] = structuredClone(initial); return structuredClone(state[name]); }
 const file = path.join(dir, name + '.json');
 if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, 'utf8')) as T;
 save(name, initial); return initial;
}
export function save(name: string, value: unknown) {
 if (remote) { state[name] = structuredClone(value); return; }
 fs.mkdirSync(dir, {recursive:true, mode:0o700});
 const file = path.join(dir, name + '.json');
 const tmp = file + '.' + crypto.randomUUID();
 fs.writeFileSync(tmp, JSON.stringify(value), {mode:0o600});
 fs.renameSync(tmp, file);
}
export async function database(method: string, query: string, body?: unknown) {
 const url = process.env.SUPABASE_URL; const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
 if (!url || !key || !(process.env.AUTH_SECRET || process.env.ADMIN_JWT_SECRET)) throw new Error('Missing database or authentication configuration');
 const response = await fetch(`${url.replace(/\/$/, '')}/rest/v1/spa_state${query}`, {method, headers:{apikey:key, Authorization:`Bearer ${key}`, 'Content-Type':'application/json', Prefer:'return=representation'}, body:body===undefined?undefined:JSON.stringify(body), signal:AbortSignal.timeout(10000)});
 if (!response.ok) throw new Error(`Database request failed (${response.status})`);
 return response.json();
}
