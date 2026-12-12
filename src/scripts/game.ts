// Rootward — client-side gamification engine. Runs in the browser; no backend.
// State lives in localStorage. All challenge answers are verified against a
// sha256 hash so the plaintext answer is never shipped in the bundle.

import { RANKS, ACHIEVEMENTS, type Achievement } from '../data/game';
import type { Lang } from '../data/types';

const KEY = 'rootward.v1';

export interface State {
  xp: number;
  flags: string[]; // challenge ids captured
  lessonsRead: string[]; // module ids whose briefing was read
  quizzes: string[]; // module ids whose quiz was passed
  hintsUsed: string[]; // challenge ids where a hint was revealed
  achievements: string[]; // achievement ids unlocked
  lang: Lang;
  lastDay: string; // YYYY-MM-DD of last activity
  streak: number;
}

function blank(): State {
  return { xp: 0, flags: [], lessonsRead: [], quizzes: [], hintsUsed: [], achievements: [], lang: 'en', lastDay: '', streak: 0 };
}

export function load(): State {
  if (typeof localStorage === 'undefined') return blank();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return blank();
    return { ...blank(), ...JSON.parse(raw) };
  } catch {
    return blank();
  }
}

export function save(s: State) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* quota / private mode */ }
  window.dispatchEvent(new CustomEvent('rootward:update', { detail: s }));
}

export function reset() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent('rootward:update', { detail: blank() }));
}

export function rankFor(xp: number) {
  let r = RANKS[0];
  for (const cand of RANKS) if (xp >= cand.minXp) r = cand;
  return r;
}

export function nextRank(xp: number) {
  return RANKS.find((r) => r.minXp > xp);
}

export async function sha256(text: string): Promise<string> {
  const data = new TextEncoder().encode(text.trim().toLowerCase());
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// ───── toasts ─────
export function toast(title: string, body: string) {
  let box = document.getElementById('toasts');
  if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<div class="t-title"></div><div class="t-body"></div>`;
  (el.querySelector('.t-title') as HTMLElement).textContent = title;
  (el.querySelector('.t-body') as HTMLElement).textContent = body;
  box.appendChild(el);
  setTimeout(() => { el.style.transition = 'opacity .4s'; el.style.opacity = '0'; setTimeout(() => el.remove(), 400); }, 4200);
}

// ───── XP / rank transitions ─────
export function addXp(s: State, amount: number) {
  const before = rankFor(s.xp).name.en;
  s.xp += amount;
  const after = rankFor(s.xp);
  if (after.name.en !== before) {
    const lvlTitle = s.lang === 'es' ? 'SUBES DE RANGO' : 'RANK UP';
    toast('⬆ ' + lvlTitle, after.name[s.lang]);
    if (after.minXp === RANKS[RANKS.length - 1].minXp) grant(s, 'elite');
  }
}

export function grant(s: State, id: string) {
  if (s.achievements.includes(id)) return;
  const a: Achievement | undefined = ACHIEVEMENTS.find((x) => x.id === id);
  if (!a) return;
  s.achievements.push(id);
  const label = s.lang === 'es' ? 'Logro desbloqueado' : 'Achievement unlocked';
  toast(a.icon + ' ' + label, a.name[s.lang]);
}

export function touchStreak(s: State) {
  const today = new Date().toISOString().slice(0, 10);
  if (s.lastDay === today) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  s.streak = s.lastDay === yesterday ? s.streak + 1 : 1;
  s.lastDay = today;
  if (s.streak >= 3) grant(s, 'streak3');
  const h = new Date().getHours();
  if (h >= 0 && h < 5) grant(s, 'night_owl');
}

export { ACHIEVEMENTS, RANKS };
