// 程序化贴图：全部用噪声在内存里画出来，不依赖任何外部图片
import * as THREE from 'three';

let seed = 7;
export const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
export const srand = s => { seed = (s * 2654435761 + 12345) >>> 0; rnd(); };
export const pick = a => a[Math.floor(rnd() * a.length)];
export const rr = (a, b) => a + (b - a) * rnd();
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

const P = new Float32Array(65536); { let s = 99; for (let i = 0; i < 65536; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; P[i] = s / 0x7fffffff; } }
const h2 = (x, y) => P[((x * 374761393 + y * 668265263) >>> 0) % 65536];
export function noise(x, y, per = 0) { // 可平铺的值噪声
  let xi = Math.floor(x), yi = Math.floor(y); const fx = x - xi, fy = y - yi;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const w = i => per ? ((i % per) + per) % per : i;
  const a = h2(w(xi), w(yi)), b = h2(w(xi + 1), w(yi)), c = h2(w(xi), w(yi + 1)), d = h2(w(xi + 1), w(yi + 1));
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm(x, y, oct = 4, per = 0) { let s = 0, a = .5, n = 0; for (let i = 0; i < oct; i++) { s += a * noise(x, y, per); n += a; x *= 2; y *= 2; per *= 2; a *= .5; } return s / n; }
function voronoi(x, y, per) {
  const xi = Math.floor(x), yi = Math.floor(y); let d1 = 9, d2 = 9, id = 0;
  for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
    const cx = ((xi + i) % per + per) % per, cy = ((yi + j) % per + per) % per;
    const px = xi + i + .5 + (h2(cx, cy) - .5) * .55, py = yi + j + .5 + (h2(cx + 91, cy + 17) - .5) * .55;
    const d = Math.max(Math.abs(px - x), Math.abs(py - y)) * .6 + Math.hypot(px - x, py - y) * .5;
    if (d < d1) { d2 = d1; d1 = d; id = h2(cx + 5, cy + 71); } else if (d < d2) d2 = d;
  }
  return [d1, d2 - d1, id];
}

/** fn(u,v) -> [r,g,b(0..1), height(0..1), rough(0..1)] */
function make(size, fn, strength = 2) {
  const col = new Uint8Array(size * size * 4), nor = new Uint8Array(size * size * 4), H = new Float32Array(size * size), rough = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const o = fn(x / size, y / size), i = y * size + x;
    col[i * 4] = clamp(o[0]) * 255; col[i * 4 + 1] = clamp(o[1]) * 255; col[i * 4 + 2] = clamp(o[2]) * 255; col[i * 4 + 3] = 255; H[i] = o[3]; rough[i] = o[4] ?? .85;
  }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x, l = H[y * size + (x + size - 1) % size], r = H[y * size + (x + 1) % size], d = H[((y + size - 1) % size) * size + x], u = H[((y + 1) % size) * size + x];
    let nx = (l - r) * strength * size / 64, ny = (d - u) * strength * size / 64; const n = 1 / Math.hypot(nx, ny, 1);
    nor[i * 4] = (nx * n * .5 + .5) * 255; nor[i * 4 + 1] = (ny * n * .5 + .5) * 255; nor[i * 4 + 2] = (n * .5 + .5) * 255; nor[i * 4 + 3] = rough[i] * 255;
  }
  const t = (data, srgb) => { const T = new THREE.DataTexture(data, size, size, THREE.RGBAFormat); T.wrapS = T.wrapT = THREE.RepeatWrapping; T.magFilter = THREE.LinearFilter; T.minFilter = THREE.LinearMipmapLinearFilter; T.generateMipmaps = true; T.anisotropy = 8; if (srgb) T.colorSpace = THREE.SRGBColorSpace; T.needsUpdate = true; return T; };
  return { map: t(col, true), normalMap: t(nor, false) };
}
const g = (v, h, r) => [v, v, v, h, r];

export const TEX = {};
export function buildTextures() {
  if (TEX.plaster) return TEX;
  TEX.plaster = make(512, (u, v) => {
    const big = fbm(u * 4, v * 4, 4, 4), fine = fbm(u * 48, v * 48, 3, 48), drip = fbm(u * 24, v * 3, 3, 0 || 24);
    const patch = smooth(.6, .72, fbm(u * 6 + 3, v * 6 + 9, 4, 6));
    const k = .82 + big * .2 - patch * .1 + (fine - .5) * .06 - smooth(.6, .8, drip) * .05;
    return [k, k * .99, k * (.97 - patch * .04), .5 + (fine - .5) * .35 + big * .25 - patch * .12, .9];
  }, 1.1);
  TEX.stone = make(512, (u, v) => { // 4 行条石
    const rows = 6, r = Math.floor(v * rows), off = (r % 2) * .5, cols = 3, cu = u * cols + off, c = Math.floor(cu) % cols;
    const fx = cu - Math.floor(cu), fy = v * rows - r, e = Math.min(fx, 1 - fx) * 2.2, f = Math.min(fy, 1 - fy);
    const m = smooth(.02, .09, Math.min(e, f)), n = fbm(u * 24, v * 24, 4, 24), id = h2(c + 3, r + 11);
    const k = (.74 + id * .2 + (n - .5) * .22) * (.62 + .38 * m); return [k, k * .985, k * .95, m * .6 + n * .3, .88];
  }, 2.2);
  TEX.brick = make(512, (u, v) => {
    const rows = 16, r = Math.floor(v * rows), cu = u * 8 + (r % 2) * .5, c = Math.floor(cu) % 8, fx = cu - Math.floor(cu), fy = v * rows - r;
    const m = smooth(.03, .1, Math.min(Math.min(fx, 1 - fx) * 2, Math.min(fy, 1 - fy))), id = h2(c + 31, r + 7), n = fbm(u * 40, v * 40, 3, 40);
    const k = lerp(.82, .62 + id * .36 + (n - .5) * .2, m); return [k, lerp(k * .96, k * .98, m), lerp(k * .88, k, m), m * .7 + n * .2, .92];
  }, 2);
  TEX.cobble = make(512, (u, v) => {
    const N = 11, [d1, e, id] = voronoi(u * N, v * N, N), m = smooth(.02, .16, e), n = fbm(u * 40, v * 40, 3, 40);
    const k = lerp(.36, .66 + id * .3 + (n - .5) * .16, m); return [k, k * .985, k * .96, m * (.9 - d1 * .7) + n * .08, lerp(.95, .62, m)];
  }, 2.4);
  TEX.slab = make(512, (u, v) => {
    const rows = 4, r = Math.floor(v * rows), W = [2, 3, 2, 3][r], cu = u * W + h2(r, 5), c = Math.floor(cu) % W, fx = cu - Math.floor(cu), fy = v * rows - r;
    const m = smooth(.008, .035, Math.min(Math.min(fx, 1 - fx) * (4 / W), Math.min(fy, 1 - fy))), id = h2(c + 9, r + 41), n = fbm(u * 30, v * 30, 5, 30);
    const k = lerp(.56, .76 + id * .16 + (n - .5) * .2, m); return [k, k * .99, k * .97, m * .6 + n * .16, lerp(.95, .66 + n * .2, m)];
  }, 1.8);
  TEX.roof = make(512, (u, v) => { // 陶土筒瓦
    const C = 8, R = 5, cx = u * C, cc = Math.floor(cx), fx = cx - cc, ry = v * R + (cc % 2) * .08, rr_ = Math.floor(ry), fy = ry - rr_;
    const arch = Math.sqrt(Math.max(0, 1 - Math.pow((fx - .5) / .5, 2))), step = smooth(0, .12, fy), id = h2((cc % C) + 13, (rr_ % R) + 5), n = fbm(u * 32, v * 32, 4, 32);
    const moss = smooth(.62, .78, fbm(u * 6, v * 6, 4, 6));
    const k = (.6 + id * .4) * (.4 + .6 * arch) * (.72 + .28 * step) + (n - .5) * .14;
    return [k * lerp(1, .8, moss), k * lerp(.97, .86, moss) - id * .03, k * (.95 - id * .1), arch * .75 + (1 - fy) * .22 * arch + n * .05, .9];
  }, 3.2);
  TEX.wood = make(256, (u, v) => {
    const b = Math.floor(u * 4), fx = u * 4 - b, m = smooth(.01, .05, Math.min(fx, 1 - fx)), n = fbm(u * 40 + b * 7, v * 4, 4, 0), id = h2(b, 77);
    const k = (.66 + id * .16 + (n - .5) * .5) * (.55 + .45 * m); return [k, k * .98, k * .95, m * .5 + n * .3, .8];
  }, 1.4);
  TEX.louver = make(128, (u, v) => { const f = v * 12 - Math.floor(v * 12), k = .55 + f * .45; const e = u < .06 || u > .94 ? 1 : 0; return g(e ? .95 : k, e ? 1 : f * .8, .75); }, 1.2);
  TEX.marble = make(512, (u, v) => {
    const n = fbm(u * 6, v * 6, 5, 6), w = Math.abs(Math.sin((u * 2 + v * 2 + n * 1.8) * Math.PI)), vein = smooth(.12, 0, w) * .22;
    const k = .93 - vein + (fbm(u * 20, v * 20, 3, 20) - .5) * .08; return [k, k, k * .985, .5 + n * .05, .42];
  }, .5);
  TEX.ground = make(512, (u, v) => { const n = fbm(u * 10, v * 10, 5, 10), f = fbm(u * 90, v * 90, 2, 90); const k = .82 + (n - .5) * .34 + (f - .5) * .2; return [k, k, k * .94, n * .4 + f * .35, .97]; }, .7);
  TEX.fabric = make(128, (u, v) => { const a = Math.sin(u * 128 * Math.PI) * .5 + .5, b = Math.sin(v * 128 * Math.PI) * .5 + .5, n = fbm(u * 6, v * 6, 3, 6); const k = .88 + (a * b) * .08 + (n - .5) * .1; return g(k, a * b * .3 + n * .3, .95); }, .6);
  TEX.rock = make(512, (u, v) => { const n = fbm(u * 5, v * 5, 6, 5), r = 1 - Math.abs(fbm(u * 8 + 4, v * 14, 5, 0 || 8) * 2 - 1), k = .56 + n * .42 - smooth(.94, 1, r) * .08; return [k, k * .97, k * .92, n * .9 - smooth(.9, 1, r) * .1, .95]; }, 2.6);
  TEX.leaf = leafCard(false); TEX.flower = leafCard(true); TEX.needle = needleCard();
  return TEX;
}
function canvas(w, h, draw, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
export { canvas };
function leafCard(flower) {
  return canvas(256, 256, (x) => {
    srand(flower ? 3 : 5); x.clearRect(0, 0, 256, 256);
    for (let i = 0; i < (flower ? 46 : 64); i++) {
      const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 96, cx = 128 + Math.cos(a) * r, cy = 128 + Math.sin(a) * r, s = flower ? rr(12, 20) : rr(15, 27), L = Math.floor(rr(165, 255));
      x.save(); x.translate(cx, cy); x.rotate(rnd() * 6.28); x.fillStyle = `rgb(${L},${L},${Math.floor(L * .92)})`;
      if (flower) { for (let p = 0; p < 5; p++) { x.rotate(6.283 / 5); x.beginPath(); x.ellipse(0, -s * .5, s * .38, s * .55, 0, 0, 7); x.fill(); } x.fillStyle = '#fff6c8'; x.beginPath(); x.arc(0, 0, s * .18, 0, 7); x.fill(); }
      else { x.beginPath(); x.moveTo(0, -s); x.quadraticCurveTo(s * .55, -s * .1, 0, s); x.quadraticCurveTo(-s * .55, -s * .1, 0, -s); x.fill(); x.strokeStyle = 'rgba(0,0,0,.13)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(0, -s); x.lineTo(0, s); x.stroke(); }
      x.restore();
    }
  });
}
function needleCard() {
  return canvas(256, 256, x => { srand(8); for (let i = 0; i < 420; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 88, L = Math.floor(rr(130, 255)); x.strokeStyle = `rgb(${L},${L},${L})`; x.lineWidth = rr(2, 4.5); const cx = 128 + Math.cos(a) * r, cy = 128 + Math.sin(a) * r, b = a + rr(-.7, .7), l = rr(12, 32); x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(b) * l, cy + Math.sin(b) * l); x.stroke(); } });
}
/** 招牌、海报等文字贴图 */
export function textTexture(text, { w = 512, h = 128, bg = '#1f3b63', fg = '#fff8e7', font = '700 72px "Bodoni Moda Variable", Georgia, serif', border = true, sub = '', draw } = {}) {
  return canvas(w, h, (x) => {
    x.fillStyle = bg; x.fillRect(0, 0, w, h);
    const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,.10)'); gr.addColorStop(1, 'rgba(0,0,0,.14)'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    if (border) { x.strokeStyle = fg; x.globalAlpha = .8; x.lineWidth = 3; x.strokeRect(9, 9, w - 18, h - 18); x.globalAlpha = 1; }
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = font;
    let m = x.measureText(text).width; if (m > w - 50) { x.font = font.replace(/(\d+)px/, (_, n) => Math.floor(n * (w - 50) / m) + 'px'); }
    x.fillText(text, w / 2, h * (sub ? .42 : .54)); if (sub) { x.font = '400 26px "Titillium Web", sans-serif'; x.fillText(sub, w / 2, h * .8); }
    if (draw) draw(x, w, h);
  });
}
