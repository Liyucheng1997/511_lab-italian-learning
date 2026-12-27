// 跟读：语音识别逐词评分；同时录音，画出与母语者的语调对比曲线
import { actx, unlock } from './audio.js';
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canRecognize = !!SR; export const canRecord = !!navigator.mediaDevices?.getUserMedia;
export const norm = s => s.toLowerCase().replace(/[’']/g, "' ").replace(/[^a-zàèéìòóùü0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
const NUM = { 1: 'uno', 2: 'due', 3: 'tre', 5: 'cinque', 7: 'sette', 9: 'nove', 10: 'dieci', 19: 'diciannove', 26: 'ventisei', 42: 'quarantadue' };
const flat = w => (NUM[w] || w).normalize('NFD').replace(/[\u0300-\u036f']/g, '');
function lev(a, b) { const d = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; }
const sim = (a, b) => { a = flat(a); b = flat(b); return 1 - lev(a, b) / Math.max(a.length, b.length, 1); };
/** 目标句与识别结果逐词对齐 → [{w, s}]，s 为 0–1 */
export function compare(target, heard) {
  const A = norm(target).split(' '), B = norm(heard).split(' '), n = A.length, m = B.length, D = Array.from({ length: n + 1 }, () => new Float32Array(m + 1));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) { const s = sim(A[i - 1], B[j - 1]); D[i][j] = Math.max(D[i - 1][j], D[i][j - 1], D[i - 1][j - 1] + (s > .45 ? s : 0)); }
  const out = A.map(w => ({ w, s: 0 })); let i = n, j = m; while (i > 0 && j > 0) { const s = sim(A[i - 1], B[j - 1]); if (s > .45 && Math.abs(D[i][j] - D[i - 1][j - 1] - s) < 1e-4) { out[i - 1].s = s; i--; j--; } else if (D[i - 1][j] >= D[i][j - 1]) i--; else j--; }
  const tot = out.reduce((a, o) => a + o.w.length, 0); return { words: out, score: out.reduce((a, o) => a + o.s * o.w.length, 0) / tot };
}
/** 开始听。返回 {stop, result}；result → {heard:[候选], blob, pitch} */
export function listen({ onState, max = 9000 } = {}) {
  unlock(); let rec, mr, stream, chunks = [], heard = [], err = null, stopT, finished = false; const parts = [];
  const stop = () => { clearTimeout(stopT); try { rec && rec.stop(); } catch { } try { mr && mr.state !== 'inactive' && mr.stop(); } catch { } stream && stream.getTracks().forEach(t => t.stop()); };
  const result = (async () => {
    if (canRecord) try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); parts.push(new Promise(r => { mr = new MediaRecorder(stream); mr.ondataavailable = e => chunks.push(e.data); mr.onstop = r; mr.start(); })); meter(stream, onState, () => finished); } catch (e) { err = e.name === 'NotAllowedError' ? 'mic' : 'nomic'; }
    if (err) { finished = true; return { err, heard: [] }; }
    if (SR) parts.push(new Promise(r => { rec = new SR(); rec.lang = 'it-IT'; rec.maxAlternatives = 5; rec.interimResults = true; rec.onresult = e => { const L = e.results[e.results.length - 1]; heard = []; const pre = Array.from(e.results).slice(0, -1).map(q => q[0].transcript).join(' '); for (let i = 0; i < L.length; i++) heard.push((pre + ' ' + L[i].transcript).trim()); onState && onState({ text: heard[0] }); if (L.isFinal) stop(); }; rec.onerror = e => { if (!heard.length) err = e.error; r(); }; rec.onend = () => { stop(); r(); }; try { rec.start(); } catch { r(); } }));
    stopT = setTimeout(stop, max); await Promise.all(parts); finished = true; const blob = chunks.length ? new Blob(chunks, { type: mr.mimeType }) : null; let pitch = null; if (blob) try { pitch = contour(await actx().decodeAudioData(await blob.arrayBuffer())); } catch { } return { heard, blob, pitch, err };
  })(); return { stop, result };
}
function meter(stream, cb, done) { const c = actx(), s = c.createMediaStreamSource(stream), a = c.createAnalyser(); a.fftSize = 512; s.connect(a); const b = new Uint8Array(512); const f = () => { if (done()) { s.disconnect(); return; } a.getByteTimeDomainData(b); let m = 0; for (const v of b) m = Math.max(m, Math.abs(v - 128) / 128); cb && cb({ level: Math.min(1, m * 2) }); requestAnimationFrame(f); }; f(); }
/** 自相关求基频 → 归一化半音曲线 */
export function contour(ab) { const sr = ab.sampleRate, d = ab.getChannelData(0), k = Math.max(1, Math.floor(sr / 8000)), r = sr / k, x = new Float32Array(Math.floor(d.length / k)); for (let i = 0; i < x.length; i++) { let s = 0; for (let j = 0; j < k; j++) s += d[i * k + j]; x[i] = s / k; } const W = Math.floor(r * .04), hop = Math.floor(r * .015), out = []; let pk = 0; for (const v of x) pk = Math.max(pk, Math.abs(v)); for (let p = 0; p + W * 2 < x.length; p += hop) { let e = 0; for (let i = 0; i < W; i++) e += x[p + i] ** 2; if (Math.sqrt(e / W) < pk * .05) { out.push(null); continue; } let best = 0, bl = 0; for (let l = Math.floor(r / 420); l < r / 70; l++) { let c = 0, e2 = 0; for (let i = 0; i < W; i++) { c += x[p + i] * x[p + i + l]; e2 += x[p + i + l] ** 2; } const q = c / Math.sqrt(e * e2 + 1e-9); if (q > best + .02) { best = q; bl = l; } } out.push(best > .55 ? 12 * Math.log2(r / bl / 100) : null); } let a = out.findIndex(v => v !== null), z = out.length - 1; while (z > a && out[z] === null) z--; if (a < 0) return null; const t = out.slice(a, z + 1), v = t.filter(q => q !== null).sort((p, q) => p - q), med = v[v.length >> 1]; return t.map(q => q === null || Math.abs(q - med) > 11 ? null : q - med); }
export async function pitchOf(url) { const r = await fetch(url); return contour(await actx().decodeAudioData(await r.arrayBuffer())); }
