import type { Progress } from '../types';
const KEY = 'nederlands-samen-v2';
export function load(id: string, name: string): Progress {
  try { const x = JSON.parse(localStorage.getItem(`${KEY}:${id}`) || 'null'); if (x && Array.isArray(x.attempts)) return { attempts: x.attempts, name }; } catch {}
  return { attempts: [], name };
}
export function save(p: Progress, id: string) { localStorage.setItem(`${KEY}:${id}`, JSON.stringify(p)); }
