// 存档
const KEY = 'settima-cartolina-v1';
const def = { gender: 'm', tier: 'base', subs: 'both', rate: 1, music: .5, voice: 1, amb: .6, quality: 'high', done: {}, words: {}, notes: {}, gestures: {}, cards: {}, games: {}, srs: {}, xp: 0, days: {}, started: false, finale: false };
export const S = Object.assign(structuredClone(def), JSON.parse(localStorage.getItem(KEY) || '{}'));
export const save = () => localStorage.setItem(KEY, JSON.stringify(S));
export const reset = () => { localStorage.removeItem(KEY); location.reload(); };
const day = () => new Date().toLocaleDateString('sv');
export function xp(n) { S.xp += n; S.days[day()] = (S.days[day()] || 0) + n; save(); }
export function streak() { let n = 0; const d = new Date(); if (!S.days[day()]) d.setDate(d.getDate() - 1); while (S.days[d.toLocaleDateString('sv')]) { n++; d.setDate(d.getDate() - 1); } return n; }
export const TIER = { base: { zh: '初级', cefr: 'A1–A2', it: 'Turista' }, medio: { zh: '中级', cefr: 'B1', it: 'Residente' }, avanzato: { zh: '高级', cefr: 'B2–C1', it: 'Quasi italiano' } };
export const rankOf = x => [[0, 'Turista', '游客'], [150, 'Viaggiatore', '旅人'], [400, 'Ospite', '常客'], [800, 'Vicino di casa', '邻居'], [1500, 'Cittadino', '市民'], [2600, 'Italiano d\'adozione', '半个意大利人']].filter(r => x >= r[0]).pop();
// —— 间隔复习 ——
const GAP = [0, 1, 3, 7, 16, 35, 90];
export function learn(it, zh, kind = 'w', aid) { const k = it.toLowerCase(); if (!S.srs[k]) { S.srs[k] = { it, zh, kind, box: 0, due: Date.now(), aid }; save(); return true; } return false; }
export function graded(k, ok) { const r = S.srs[k]; if (!r) return; r.box = ok ? Math.min(6, r.box + 1) : Math.max(0, r.box - 2); r.due = Date.now() + (ok ? GAP[r.box] * 864e5 - 36e5 * 4 : 6e4); save(); }
export const due = () => Object.entries(S.srs).filter(([, r]) => r.due <= Date.now()).map(([k]) => k);
