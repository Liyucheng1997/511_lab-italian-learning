// 人声、环境声、音乐（全部音效与音乐都是实时合成的）
import { S } from './store.js';
let ctx, master, voiceG, ambG, musG, an, buf, timings = {}; const base = import.meta.env.BASE_URL + 'audio/';
fetch(base + 'timings.json').then(r => r.json()).then(j => { timings = j; }).catch(() => {});
const el = new Audio(); el.preload = 'auto'; el.crossOrigin = 'anonymous'; let cur = null, unlocked = false;
export function unlock() {
  if (unlocked) { ctx.state === 'suspended' && ctx.resume(); return; } unlocked = true; ctx = new AudioContext(); master = ctx.createGain(); master.connect(ctx.destination); voiceG = ctx.createGain(); ambG = ctx.createGain(); musG = ctx.createGain(); an = ctx.createAnalyser(); an.fftSize = 512; buf = new Uint8Array(an.fftSize);
  ctx.createMediaElementSource(el).connect(voiceG); voiceG.connect(an); an.connect(master); const conv = ctx.createConvolver(); conv.buffer = ir(1.9); const wet = ctx.createGain(); wet.gain.value = .28; musG.connect(master); musG.connect(conv); conv.connect(wet); wet.connect(master); ambG.connect(master); volumes(); startAmb(); schedule();
}
export function volumes(duck = 1) { if (!ctx) return; const t = ctx.currentTime; voiceG.gain.setTargetAtTime(S.voice * 1.25, t, .05); ambG.gain.setTargetAtTime(S.amb * .5 * (duck < 1 ? .5 : 1), t, .25); musG.gain.setTargetAtTime(S.music * .42 * duck, t, .3); }
const url = id => `${base}${id.slice(0, 2)}/${id}.mp3`;
/** 播放一句。onWord(字符位置) 用于逐词高亮；返回 Promise（播完或被打断都会结束） */
export function say(id, { rate = S.rate, onWord } = {}) {
  stop(); unlock(); return new Promise(res => {
    const t = timings[id]; let i = -2; el.src = url(id); el.playbackRate = rate; el.preservesPitch = true; volumes(.3);
    const me = cur = { done: false, end: ok => { if (me.done) return; me.done = true; cancelAnimationFrame(me.raf); el.onended = el.onerror = null; if (cur === me) { cur = null; volumes(1); } onWord && onWord(-1); res(ok); } };
    const loop = () => { if (t && onWord) { const ms = el.currentTime * 1000 + 40; let j = -2; while (j + 2 < t.length && t[j + 2] <= ms) j += 2; if (j !== i && j >= 0) { i = j; onWord(t[j + 1]); } } me.raf = requestAnimationFrame(loop); };
    el.onended = () => me.end(true); el.onerror = () => { console.warn('缺少语音', id); me.end(false); }; el.play().then(loop).catch(() => me.end(false));
  });
}
export function preload(id) { const l = new Audio(); l.preload = 'auto'; l.src = url(id); }
export function stop() { if (cur) { el.pause(); cur.end(false); } }
export const speaking = () => !!cur;
export function level() { if (!an || !cur) return 0; an.getByteTimeDomainData(buf); let s = 0; for (const v of buf) { const x = (v - 128) / 128; s += x * x; } return Math.min(1, Math.sqrt(s / buf.length) * 6.5); }
export const actx = () => ctx;
function ir(sec) { const n = ctx.sampleRate * sec, b = ctx.createBuffer(2, n, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.8); } return b; }
// —— 小音效 ——
function tone(f, t, d, g, type = 'sine', dst = master) { const o = ctx.createOscillator(), a = ctx.createGain(); o.type = type; o.frequency.value = f; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .008); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a).connect(dst); o.start(t); o.stop(t + d + .05); return o; }
function hiss(t, d, g, f, q = 1, type = 'bandpass', dst = ambG) { const s = ctx.createBufferSource(); s.buffer = noiseB; s.loop = true; const b = ctx.createBiquadFilter(), a = ctx.createGain(); b.type = type; b.frequency.value = f; b.Q.value = q; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .006); a.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b).connect(a).connect(dst); s.start(t, Math.random() * 2); s.stop(t + d + .05); }
export function sfx(n) {
  if (!ctx) return; const t = ctx.currentTime, k = S.amb * .55 + .1;
  if (n === 'ok') [659, 784, 988].forEach((f, i) => pluck(f, t + i * .075, .34 * k, master)); if (n === 'no') { tone(196, t, .22, .12 * k, 'triangle'); tone(185, t + .1, .28, .12 * k, 'triangle'); }
  if (n === 'tap') tone(880, t, .05, .05 * k, 'triangle'); if (n === 'word') [988, 1319].forEach((f, i) => pluck(f, t + i * .06, .26 * k, master)); if (n === 'step') hiss(t, .06, .1, 900 + Math.random() * 500, 1.4); if (n === 'flap') for (let i = 0; i < 6; i++) hiss(t + i * .07 + Math.random() * .03, .06, .16, 1400, .8);
  if (n === 'bell') [1180, 1770, 2950].forEach((f, i) => { tone(f, t, .9, .1 / (i + 1) * k); tone(f, t + .22, .9, .1 / (i + 1) * k); }); if (n === 'star') [523, 659, 784, 1047, 1319].forEach((f, i) => pluck(f, t + i * .09, .36 * k, master)); if (n === 'page') hiss(t, .22, .14, 2600, .6, 'bandpass', master); if (n === 'place') { tone(240, t, .1, .12 * k, 'sine'); hiss(t, .04, .12, 1800, 1, 'bandpass', master); }
  if (n === 'church') [196, 392, 466, 587, 784, 1175].forEach((f, i) => tone(f * (1 + i * .0013), t, 5 - i * .55, .05 / (1 + i * .5), 'sine', ambG));
}
// —— 环境声 ——
let noiseB, amb = {}, kind = 'city', night = 0, nextEv = 0;
function startAmb() {
  noiseB = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate); const d = noiseB.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = b * .97 + w * .12; d[i] = w * .35 + b * .8; }
  const mk = (type, f, q, lfo, depth) => { const s = ctx.createBufferSource(); s.buffer = noiseB; s.loop = true; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = ctx.createGain(); g.gain.value = 0; const m = ctx.createGain(); m.gain.value = 1; if (lfo) { const o = ctx.createOscillator(), a = ctx.createGain(); o.frequency.value = lfo; a.gain.value = depth; o.connect(a).connect(m.gain); o.start(); } s.connect(fl).connect(m).connect(g).connect(ambG); s.start(0, Math.random() * 3); return g.gain; };
  amb = { sea: mk('lowpass', 620, .3, .11, .65), hiss: mk('bandpass', 2600, .5, .11, .7), fount: mk('bandpass', 3400, .35), murm: mk('bandpass', 420, 1.1, .31, .3), wind: mk('lowpass', 260, .5, .07, .5), lap: mk('bandpass', 700, 2.2, .52, .8) }; setInterval(events, 400);
}
export function ambience(k, isNight) { kind = k; night = isNight; if (!ctx) return; const L = { city: [0, 0, 0, .1, .1, 0], market: [0, 0, 0, .17, .08, 0], water: [.05, 0, 0, .05, .08, .2], sea: [.34, .075, 0, .05, .16, .05], country: [0, 0, 0, 0, .22, 0], map: [.1, .02, 0, 0, .25, 0] }[k] || [0, 0, 0, 0, 0, 0];['sea', 'hiss', 'fount', 'murm', 'wind', 'lap'].forEach((n, i) => amb[n].setTargetAtTime(L[i] * (n === 'murm' && isNight ? .6 : 1), ctx.currentTime, .8)); }
export function fountainNear(d) { amb.fount && amb.fount.setTargetAtTime(Math.max(0, .16 * (1 - d / 17)), ctx.currentTime, .3); }
function events() { if (!ctx || ctx.state !== 'running') return; const t = ctx.currentTime; if (t < nextEv) return; nextEv = t + .8 + Math.random() * 3.2; const r = Math.random(); if (night > .5) { if (['country', 'city'].includes(kind) && r < .8) for (let i = 0; i < 9; i++) tone(4300 + Math.random() * 60, t + i * .055, .035, .012, 'sine', ambG); return; } if (kind === 'sea' || kind === 'water') { if (r < .3) { for (let i = 0; i < 3; i++) { const o = tone(1250, t + i * .27, .22, .018, 'sawtooth', ambG); o.frequency.setValueAtTime(1500, t + i * .27); o.frequency.exponentialRampToValueAtTime(900, t + i * .27 + .2); } } } else if (r < .75) { const f = 2600 + Math.random() * 1800; for (let i = 0; i < 2 + Math.random() * 4; i++) { const o = tone(f, t + i * .13, .09, .022, 'sine', ambG); o.frequency.setValueAtTime(f * (1 + Math.random() * .3), t + i * .13); o.frequency.exponentialRampToValueAtTime(f * .8, t + i * .13 + .08); } } if (r > .985 && kind !== 'map') for (let i = 0; i < 4; i++) setTimeout(() => sfx('church'), i * 1500); }
// —— 音乐：Karplus–Strong 拨弦 + 手风琴 ——
const strings = new Map();
function ks(f) { const key = Math.round(f * 2); let b = strings.get(key); if (b) return b; const sr = ctx.sampleRate, n = Math.floor(sr * 1.9), N = Math.round(sr / f); b = ctx.createBuffer(1, n, sr); const d = b.getChannelData(0), r = new Float32Array(N); for (let i = 0; i < N; i++) r[i] = Math.random() * 2 - 1; for (let i = 1; i < N; i++) r[i] = r[i] * .55 + r[i - 1] * .45; let p = 0; const dec = f > 500 ? .4985 : .4992; for (let i = 0; i < n; i++) { const q = (p + 1) % N, v = (r[p] + r[q]) * dec; d[i] = r[p]; r[p] = v; p = q; } for (let i = 0; i < 1500; i++) d[n - 1 - i] *= i / 1500; strings.set(key, b); return b; }
function pluck(f, t, g, dst = musG) { const s = ctx.createBufferSource(), a = ctx.createGain(); s.buffer = ks(f); a.gain.value = g; s.connect(a).connect(dst); s.start(t); }
function reed(f, t, d, g) { const a = ctx.createGain(), l = ctx.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = 1500; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .09); a.gain.setValueAtTime(g, t + d - .08); a.gain.linearRampToValueAtTime(0, t + d + .06); a.connect(l).connect(musG); for (const k of [.997, 1.004]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f * k; o.connect(a); o.start(t); o.stop(t + d + .1); } }
const m2f = m => 440 * Math.pow(2, (m - 69) / 12);
// 原创旋律：[音高, 拍数]，0 为休止；和弦按小节
const TUNES = {
  valzer: { bpm: 132, beats: 3, trem: 1, mel: [[76, 2], [74, 1], [72, 2], [69, 1], [71, 1], [72, 1], [74, 1], [71, 3], [74, 2], [72, 1], [71, 2], [68, 1], [69, 1], [71, 1], [72, 1], [69, 3], [77, 2], [76, 1], [74, 2], [69, 1], [76, 2], [74, 1], [72, 3], [71, 1], [72, 1], [74, 1], [76, 1], [74, 1], [71, 1], [69, 3], [0, 3]], ch: ['Am', 'Am', 'E', 'E', 'E', 'E', 'Am', 'Am', 'Dm', 'Dm', 'Am', 'Am', 'E', 'E', 'Am', 'Am'] },
  tarantella: { bpm: 208, beats: 3, trem: 0, mel: [[69, 1], [72, 1], [76, 1], [76, 2], [77, 1], [76, 1], [74, 1], [72, 1], [71, 3], [71, 1], [74, 1], [77, 1], [77, 2], [76, 1], [74, 1], [72, 1], [71, 1], [72, 3], [69, 1], [72, 1], [76, 1], [81, 2], [79, 1], [77, 1], [76, 1], [74, 1], [74, 3], [76, 1], [74, 1], [72, 1], [71, 1], [68, 1], [71, 1], [69, 3], [0, 3]], ch: ['Am', 'Am', 'Am', 'E', 'E', 'E', 'E', 'Am', 'Am', 'A7', 'Dm', 'Dm', 'Am', 'E', 'Am', 'Am'] },
  canzone: { bpm: 96, beats: 4, trem: 1, mel: [[67, 1], [72, 1], [76, 1.5], [74, .5], [72, 3], [69, 1], [69, 1], [74, 1], [77, 1.5], [76, .5], [74, 3], [71, 1], [71, 1], [74, 1], [79, 1.5], [77, .5], [76, 2], [72, 2], [69, 1], [72, 1], [74, 1], [71, 1], [72, 3], [0, 1]], ch: ['C', 'Am', 'Dm', 'Dm', 'G', 'C', 'F', 'C'] },
  notte: { bpm: 84, beats: 4, trem: 0, mel: [[0, 1], [76, 1], [74, .5], [71, 1.5], [72, 3], [0, 1], [0, .5], [69, .5], [72, 1], [76, 1], [75, 1], [74, 4], [0, 1], [77, 1], [76, .5], [72, 1.5], [74, 2.5], [71, .5], [67, 1], [69, 1.5], [71, .5], [72, 1], [67, 1], [64, 4]], ch: ['Cmaj', 'Am7', 'Dm7', 'G7', 'Fmaj', 'G7', 'Am7', 'Cmaj'] },
};
const CH = { Am: [45, 57, 60, 64], E: [40, 56, 59, 64], Dm: [50, 57, 62, 65], A7: [45, 55, 61, 64], C: [48, 55, 60, 64], G: [43, 55, 59, 62], F: [41, 57, 60, 65], Cmaj: [48, 59, 64, 67], Am7: [45, 60, 64, 67], Dm7: [50, 60, 65, 69], G7: [43, 59, 65, 69], Fmaj: [41, 60, 64, 69] };
let tune = null, tp = null;
export function music(n) { if (tune === n) return; tune = n; tp = null; }
function schedule() { setInterval(() => {
  if (!ctx || ctx.state !== 'running' || !tune || S.music <= 0) return; const T = TUNES[tune], spb = 60 / T.bpm; if (!tp) tp = { t: ctx.currentTime + 1, mi: 0, mt: 0, bar: 0, bt: 0, rep: 0 }; const hor = ctx.currentTime + .5; if (tp.t < ctx.currentTime - 1) tp.t = ctx.currentTime - Math.min(tp.mt, tp.bt) * spb + .1;
  const len = T.ch.length * T.beats;
  while (tp.t + tp.mt * spb < hor && tp.mi < T.mel.length) { const [n, d] = T.mel[tp.mi++], t0 = tp.t + tp.mt * spb; if (n && tp.rep % 3 !== 2) { const up = tp.rep % 3 === 1 ? 0 : 0; if (T.trem && d >= 1.5) for (let i = 0; i < d * spb / .085; i++) pluck(m2f(n + up), t0 + i * .085, .13 + .05 * Math.sin(i * .5)); else pluck(m2f(n + up), t0, .26); if (tp.rep % 3 === 1) pluck(m2f(n - (T.beats === 4 ? 5 : 3) + (n % 12 === 4 ? -1 : 0)), t0, .1); } tp.mt += d; }
  while (tp.t + tp.bt * spb < hor && tp.bt < len) { const b = tp.bt % T.beats, c = CH[T.ch[Math.floor(tp.bt / T.beats)]], t0 = tp.t + tp.bt * spb; if (b === 0) { pluck(m2f(c[0]), t0, .34); if (tp.rep % 3 && tune !== 'notte') c.slice(1).forEach(n => reed(m2f(n), t0, T.beats * spb * .94, .011)); } else if (T.beats === 3 || b % 2 === 0 || tune === 'notte') c.slice(1).forEach((n, i) => pluck(m2f(n), t0 + i * .014, .1)); tp.bt++; }
  if (tp.mi >= T.mel.length && tp.bt >= len) { tp.t += len * spb + (tp.rep % 3 === 2 ? 6 : 0); tp.mi = tp.mt = tp.bt = 0; tp.rep++; }
}, 120); }
document.addEventListener('visibilitychange', () => { if (!ctx) return; document.hidden ? ctx.suspend() : ctx.resume(); });
