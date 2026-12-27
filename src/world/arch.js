// 意大利民居生成器：灰泥墙、百叶窗、阳台、陶瓦顶、店铺
import { rnd, rr, pick, THREE } from './kit.js';
import { textTexture } from '../core/tex.js';

const V2 = THREE.Vector2;
export function archShape(w, h, pointed = 0) { // 底边在 y=0 的拱形
  const s = new THREE.Shape(), r = w / 2; s.moveTo(-r, 0); s.lineTo(r, 0); s.lineTo(r, h - r * (pointed ? 1.35 : 1));
  if (pointed) { s.bezierCurveTo(r, h - r * .5, r * .28, h - r * .42, 0, h + r * .12); s.bezierCurveTo(-r * .28, h - r * .42, -r, h - r * .5, -r, h - r * 1.35); }
  else s.absarc(0, h - r, r, 0, Math.PI, false);
  s.lineTo(-r, 0); return s;
}
export function archRing(w, h, t, pointed = 0) { const s = archShape(w + t * 2, h + t, pointed); const i = archShape(w, h, pointed); const p = new THREE.Path(i.getPoints(12)); s.holes.push(p); return s; }

export function flowers(k, x, y, z, w, c = pick(['#d8304a', '#e8476a', '#f4f0ea', '#e2559a', '#e8442e']), dense = 1) {
  k.box(w, .17, .2, 'smooth', '#a4532f', x, y, z);
  k.leaves(x, y + .24, z + .03, w * .5, .15, .16, Math.ceil(w * 9 * dense), .13, '#5d8a3c');
  k.leaves(x, y + .31, z + .06, w * .52, .14, .17, Math.ceil(w * 9 * dense), .09, c, { mat: 'flower', shell: .8, dark: .2 });
  k.leaves(x, y + .08, z + .14, w * .46, .16, .06, Math.ceil(w * 4 * dense), .1, c, { mat: 'flower', shell: .8, dark: .2 });
}
export function railing(k, w, d, y, c = '#22262b') { // 铸铁阳台栏杆，正面朝 +Z
  const h = .95; k.box(w, .04, .05, 'metal', c, 0, y + h, d); k.box(w, .03, .03, 'metal', c, 0, y + .08, d);
  for (const s of [-1, 1]) { k.box(.04, .04, d, 'metal', c, s * w / 2, y + h, d / 2); k.box(.05, h, .05, 'metal', c, s * w / 2, y, d); for (let i = 1; i < d / .16; i++) k.box(.018, h, .018, 'metal', c, s * w / 2, y, i * .16); }
  for (let i = 1; i < w / .14; i++) k.box(.018, h, .018, 'metal', c, -w / 2 + i * .14, y, d);
}
export function balcony(k, x, y, w = 1.9, o = {}) {
  k.at(x, y, 0, 0, () => {
    const d = o.d || .8; k.box(w, .12, d + .06, 'marble', '#d8d0c2', 0, -.12, d / 2); k.box(w * .94, .08, d, 'marble', '#cdc4b4', 0, -.2, d / 2);
    for (const s of [-1, 1]) k.box(.12, .32, .34, 'marble', '#cdc4b4', s * w * .36, -.48, .17);
    railing(k, w, d, 0); if (rnd() < (o.fl ?? .75)) flowers(k, 0, .72, d + .1, w * .86);
    if (rnd() < .4) { k.cyl(.16, .12, .28, 'smooth', '#b0603a', w * .3, 0, d * .5); k.leaves(w * .3, .5, d * .5, .24, .28, .24, 16, .14, '#4f7f3a'); }
  });
}
export function win(k, x, y, w, h, o = {}) {
  const st = o.win || 'persiana', trim = o.trim || '#e6dcc8', lit = rnd() < .5 ? 'window' : 'glass', gc = '#2b3946', fr = o.frame || '#efe9dc';
  if (st === 'gotica') { // 威尼斯哥特窗
    k.extrude(archShape(w, h, 1), .06, lit, gc, x, y, 0, 0, 0, 0, `gw${w},${h}`); k.extrude(archRing(w, h, .15, 1), .16, 'marble', '#efe8da', x, y, 0, 0, 0, 0, `gr${w},${h}`);
    k.box(.05, h * .8, .1, 'smooth', '#5a4632', x, y, .02); k.box(w, .05, .1, 'smooth', '#5a4632', x, y + h * .42, .02); k.box(w + .5, .13, .28, 'marble', '#efe8da', x, y - .13, .08);
    k.sph(.11, 'marble', '#efe8da', x, y + h + .3, .1, 1, 1.5, 1, 8); return;
  }
  if (st === 'arco') { k.extrude(archShape(w, h), .06, lit, gc, x, y, 0, 0, 0, 0, `aw${w},${h}`); k.extrude(archRing(w, h, .17), .13, 'stone', trim, x, y, 0, 0, 0, 0, `ar${w},${h}`); k.box(.06, h * .95, .1, 'smooth', fr, x, y, .02); k.box(w, .05, .1, 'smooth', fr, x, y + h * .5, .02); k.box(w + .5, .12, .24, 'stone', trim, x, y - .12, .06); return; }
  k.box(w, h, .05, lit, gc, x, y, .01);
  k.box(.07, h, .09, 'smooth', fr, x, y, .02); for (const s of [-1, 1]) k.box(.07, h, .1, 'smooth', fr, x + s * (w / 2 - .035), y, .02);
  for (const f of [0, .62, 1]) k.box(w, .06, .1, 'smooth', fr, x, y + f * (h - .06), .02);
  const t = .13; k.box(w + t * 2, t, .1, 'marble', trim, x, y + h, .03); for (const s of [-1, 1]) k.box(t, h, .1, 'marble', trim, x + s * (w / 2 + t / 2), y, .03);
  if (!o.noSill) k.box(w + .4, .1, .26, 'marble', trim, x, y - .1, .08);
  if (o.ped) { k.box(w + .55, .12, .3, 'marble', trim, x, y + h + .22, .1); if (o.ped > 1) k.tri([x - w / 2 - .27, y + h + .34, .2, x + w / 2 + .27, y + h + .34, .2, x, y + h + .72, .2], 'marble', trim); }
  if (o.sh !== false) {
    const c = o.sh || '#3f6b4c', r = rnd(), hw = w / 2;
    if (r < .16) for (const s of [-1, 1]) k.box(hw - .02, h, .05, 'louver', c, x + s * hw / 2, y, .1);
    else if (r < .3) { k.box(hw - .02, h, .05, 'louver', c, x - hw / 2, y, .1); k.box(hw - .02, h, .05, 'louver', c, x + hw * 1.55, y, .1); }
    else for (const s of [-1, 1]) { const a = rr(.05, .55), ww = hw - .02; k.box(ww, h, .05, 'louver', c, x + s * (hw + .06 + Math.cos(a) * ww / 2), y, .1 + Math.sin(a) * ww / 2, 0, -s * a); }
  }
  if (rnd() < (o.fl ?? .28)) flowers(k, x, y + .02, .2, w + .1);
}
export function door(k, x, w, h, o = {}) {
  const c = o.door || pick(['#4a2f1d', '#2f4a3a', '#5b3420', '#3a3f55']), t = o.trim || '#d8ceba';
  k.extrude(archShape(w, h), .06, 'wood', c, x, 0, 0, 0, 0, 0, `dw${w},${h}`); k.extrude(archRing(w, h, .24), .16, 'stone', t, x, 0, 0, 0, 0, 0, `dr${w},${h}`);
  k.box(.04, h * .98, .09, 'smooth', '#1d130c', x, 0, .02);
  for (const s of [-1, 1]) for (const [y, q] of [[.2, .7], [1.05, .8]]) k.box(w * .32, q, .1, 'wood', c, x + s * w * .24, y, .02);
  k.sph(.05, 'gold', '#d6a548', x + .1, 1.05, .1); k.box(w + .5, .14, .5, 'stone', t, x, 0, .2); k.box(.22, .34, .2, 'stone', t, x, h - .02, .1);
}
export function awning(k, x, y, w, d = 1.35, c1 = '#b8352c', c2 = '#f5ecd9', drop = .55) {
  const n = Math.max(3, Math.round(w / .34)) | 1, s = w / n;
  for (let i = 0; i < n; i++) { const a = x - w / 2 + i * s, b = a + s, c = i % 2 ? c2 : c1, ym = y - drop * .42, z1 = d * .5;
    k.quad([a, ym, z1], [b, ym, z1], [b, y, 0], [a, y, 0], 'fabric', c); k.quad([a, y - drop, d], [b, y - drop, d], [b, ym, z1], [a, ym, z1], 'fabric', c);
    k.tri([a, y - drop, d, a + s * .08, y - drop - .2, d, b - s * .08, y - drop - .2, d, a, y - drop, d, b - s * .08, y - drop - .2, d, b, y - drop, d], 'fabric', c); }
  for (const q of [-1, 1]) { k.box(.03, .03, Math.hypot(d, drop), 'metal', '#333', x + q * (w / 2 - .02), y - drop / 2, d / 2, Math.atan2(drop, d)); }
}
export function shop(k, x, w, h, o = {}) {
  const c = o.c || '#2d4b3b'; k.box(w, h, .12, 'wood', c, x, 0, .02);
  const gw = o.door === false ? w - .3 : (w - .5) * .62, gx = o.door === false ? x : x - w / 2 + .18 + gw / 2;
  k.box(gw, h - .95, .06, 'window', '#3a4650', gx, .62, .08); for (let i = 0; i <= 2; i++) k.box(.05, h - .95, .1, 'wood', c, gx - gw / 2 + i * gw / 2, .62, .08);
  k.box(gw + .1, .08, .34, 'wood', c, gx, .54, .18);
  if (o.door !== false) { const dw = w - gw - .62, dx = x + w / 2 - .22 - dw / 2; k.box(dw, h - .5, .05, 'window', '#3a4650', dx, .18, .09); for (const s of [-1, 1]) k.box(.07, h - .45, .1, 'wood', c, dx + s * dw / 2, .12, .09); k.box(dw, .5, .1, 'wood', c, dx, .12, .09); k.cyl(.02, .02, .4, 'gold', '#d6a548', dx - dw * .36, .95, .18, 6); }
  k.box(w + .16, .1, .3, 'wood', c, x, h, .1);
  if (o.sign) k.sign(textTexture(o.sign, { w: Math.round(Math.min(5, w / .62) * 128), h: 128, bg: o.signBg || c, fg: o.signFg || '#f6e7bd', sub: o.sub || '' }), w * .96, w * .96 / Math.min(5, w / .62), x, h + .12 + w * .48 / Math.min(5, w / .62), .14, 0, { lit: .3, frame: c });
  if (o.awn) awning(k, x, h - .02, w + .2, 1.4, o.awn, o.awn2 || '#f7efdf');
}
export function hipRoof(k, w, d, y, o = {}) {
  const ov = o.over ?? .55, c = o.roofC || pick(['#c8744a', '#bf6a43', '#cd8158', '#b9653f']);
  if (d > w) return k.at(0, 0, 0, Math.PI / 2, () => hipRoof(k, d, w, y, { ...o, roofC: c }));
  const W = w / 2 + ov, D = d / 2 + ov, h = o.rh || D * .5, r = o.gable ? W : Math.max(.01, W - D), y0 = y;
  k.box(w + ov * 2, .1, d + ov * 2, 'wood', '#6d4c33', 0, y - .1, 0);
  k.quad([-W, y0, D], [W, y0, D], [r, y0 + h, 0], [-r, y0 + h, 0], 'roof', c); k.quad([W, y0, -D], [-W, y0, -D], [-r, y0 + h, 0], [r, y0 + h, 0], 'roof', c);
  if (o.gable) for (const s of [-1, 1]) { const x = s * w / 2, a = [x, y0, s * d / 2], b = [x, y0, -s * d / 2], t = [x, y0 + h * .92, 0]; k.tri([...a, ...b, ...t], 'plaster', o.c || '#d9a877'); }
  else { k.tri([W, y0, D, W, y0, -D, r, y0 + h, 0], 'roof', c); k.tri([-W, y0, -D, -W, y0, D, -r, y0 + h, 0], 'roof', c); }
  k.cyl(.11, .11, r * 2, 'roof', c, 0, y0 + h - r, 0, 8, 0, 0, Math.PI / 2);
  for (const s of [-1, 1]) { k.cyl(.06, .06, W * 2, 'metal', '#7a5a45', 0, y0 - W - .02, s * D, 6, 0, 0, Math.PI / 2); }
  const n = o.chim ?? (rnd() < .75 ? 1 : 2);
  for (let i = 0; i < n; i++) { const x = rr(-r, r) * .8, z = rr(-.4, .4) * D, yy = y0 + h * (1 - Math.abs(z) / D) - .3; k.box(.55, 1.2, .55, 'plaster', '#d3a988', x, yy, z); k.box(.72, .08, .72, 'brick', '#b8775a', x, yy + 1.2, z); for (const s of [-1, 1]) k.box(.1, .26, .5, 'brick', '#b8775a', x + s * .22, yy + 1.28, z); k.box(.8, .08, .8, 'roof', c, x, yy + 1.54, z); }
  if (rnd() < .4) { const x = rr(-r, r) * .7; k.cyl(.02, .02, 2, 'metal', '#555', x, y0 + h, 0, 5); for (let i = 0; i < 4; i++) k.box(.7 - i * .1, .02, .02, 'metal', '#666', x, y0 + h + 1.2 + i * .22, 0, 0, .5); }
}
export function terrace(k, w, d, y, c, o = {}) {
  k.box(w, .1, d, 'slab', '#c99b7c', 0, y, 0); for (const s of [-1, 1]) { k.box(w, .9, .2, 'plaster', c, 0, y, s * (d / 2 - .1)); k.box(.2, .9, d, 'plaster', c, s * (w / 2 - .1), y, 0); k.box(w + .16, .1, .32, 'marble', '#e8decb', 0, y + .9, s * (d / 2 - .1)); k.box(.32, .1, d + .16, 'marble', '#e8decb', s * (w / 2 - .1), y + .9, 0); }
  if (rnd() < .6) { k.box(2, 2.2, 1.8, 'plaster', c, w * .2, y, -d * .2); k.box(2.3, .12, 2.1, 'roof', '#c8744a', w * .2, y + 2.2, -d * .2); }
  if (rnd() < .6) { k.cyl(.5, .5, 1.1, 'smooth', '#c9cdd0', -w * .28, y + .2, -d * .22); }
  if (rnd() < .7) { const a = -w * .35, b = w * .1; for (const x of [a, b]) k.box(.06, 1.9, .06, 'metal', '#666', x, y, d * .1); laundry(k, [a, y + 1.8, d * .1], [b, y + 1.8, d * .1], .1); }
  for (let i = 0; i < 3; i++) { const x = rr(-.4, .4) * w; k.cyl(.2, .15, .34, 'smooth', '#b0603a', x, y + 1, d / 2 - .1, 10); k.leaves(x, y + 1.6, d / 2 - .1, .32, .36, .32, 22, .15, pick(['#5d8a3c', '#6f9a48'])); }
}
const CL = ['#f4f1ea', '#f7f5ef', '#7fb0cf', '#d95d4e', '#f0c65a', '#e8a7b0', '#4f7f9c', '#8cb58a', '#f2ede0', '#cf8354'];
export function laundry(k, a, b, sag = .35, n) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B), pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10, p = A.clone().lerp(B, t); p.y -= Math.sin(t * Math.PI) * sag; pts.push([p.x, p.y, p.z]); }
  k.tube(pts, .012, 'smooth', '#ddd', 12); const ang = Math.atan2(-(B.z - A.z), B.x - A.x); n ??= Math.floor(L / .75);
  for (let i = 0; i < n; i++) {
    const t = (i + .6) / (n + .2), p = A.clone().lerp(B, t); p.y -= Math.sin(t * Math.PI) * sag; const c = pick(CL), q = rnd();
    k.at(p.x, p.y, p.z, ang + rr(-.08, .08), () => {
      const sh = q < .42 ? shirt() : null, h = rr(.6, 1.1), w = rr(.42, .66);
      if (sh) k.add(sh, 'fabric', c, 0, 0, 0, rr(-.12, .12)); else if (q < .62) { for (const s of [-1, 1]) k.box(.2, .85, .02, 'fabric', c, s * .12, -.95, 0, rr(-.05, .05)); k.box(.44, .22, .03, 'fabric', c, 0, -.2, 0); }
      else k.add(cloth(w, h), 'fabric', c, 0, 0, 0);
    });
  }
}
let _sh; function shirt() { if (_sh) return _sh; const s = new THREE.Shape([[-.13, 0], [-.42, -.16], [-.36, -.36], [-.22, -.28], [-.23, -.76], [.23, -.76], [.22, -.28], [.36, -.36], [.42, -.16], [.13, 0], [0, -.07]].map(p => new V2(...p))); return _sh = new THREE.ShapeGeometry(s); }
function cloth(w, h) { const g = new THREE.PlaneGeometry(w, h, 6, 5); g.translate(0, -h / 2, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 14) * .035 * (-p.getY(i) / h)); g.computeVertexNormals(); return g; }

export function wallLamp(k, x, y, light = true) { k.box(.05, .05, .5, 'metal', '#25282c', x, y, .25); k.torus(.16, .015, 'metal', '#25282c', x, y - .1, .2, 0, Math.PI / 2, 0, 3); lantern(k, x, y - .5, .5); if (light) k.light(x, y - .3, .8, '#ffb566', 9, 9); }
export function lantern(k, x, y, z, s = 1) { k.cyl(.13 * s, .08 * s, .34 * s, 'lamp', '#ffd9a0', x, y, z, 6); k.cone(.2 * s, .16 * s, 'metal', '#25282c', x, y + .34 * s, z, 6); k.cyl(.09 * s, .06 * s, .05 * s, 'metal', '#25282c', x, y - .05 * s, z, 6); k.sph(.03 * s, 'metal', '#25282c', x, y + .53 * s, z); }

/** 一栋楼。局部坐标：底面中心为原点，正面朝 +Z */
export function building(k, o = {}) {
  const { w = 8, d = 8, floors = 3, fh = 3.1, gh = 3.6, c = '#d99a56', faces = [1, 0, 1, 1], ground = [], roof = 'hip', col = true } = o, H = gh + fh * (floors - 1) + (o.par ?? .5), wall = o.mat || 'plaster';
  k.box(w, H, d, wall, c, 0, 0, 0); if (col) k.solid(0, 0, w, d, H);
  if (o.plinth !== false) k.box(w + .12, .7, d + .12, 'stone', o.plinthC || '#a89c8b', 0, 0, 0);
  if (o.band !== false) for (let f = 1; f < floors; f++) if (f === 1 || o.bands) k.box(w + .1, .16, d + .1, 'marble', o.trim || '#e3d8c3', 0, gh + fh * (f - 1) - .1, 0);
  k.box(w + .24, .16, d + .24, 'marble', o.trim || '#e3d8c3', 0, H - .42, 0); k.box(w + .5, .16, d + .5, 'marble', o.trim || '#e3d8c3', 0, H - .2, 0);
  if (o.quoin) for (const sx of [-1, 1]) for (let y = .7, i = 0; y < H - .6; y += .5, i++) k.box(i % 2 ? .5 : .75, .44, .1, 'stone', '#b3aa9a', sx * (w / 2 - (i % 2 ? .22 : .34)), y, d / 2 + .03);
  const F = [[0, 0, d / 2, w], [Math.PI, 0, -d / 2, w], [-Math.PI / 2, -w / 2, 0, d], [Math.PI / 2, w / 2, 0, d]];
  F.forEach(([ry, x, z, W], fi) => {
    if (!faces[fi]) return;
    k.at(x, 0, z, ry, () => {
      const n = Math.max(1, Math.floor((W - .8) / (o.bay || 2.5))), s = (W - .6) / n, ww = o.ww || 1.05, wh = o.wh || 1.7;
      for (let f = 1; f < floors; f++) { const y = gh + fh * (f - 1) + .85;
        for (let i = 0; i < n; i++) { const X = -W / 2 + .3 + s * (i + .5); const bal = fi === 0 && (o.balc ? o.balc(f, i, n) : rnd() < (o.balP ?? .16));
          if (bal) { win(k, X, y - .72, ww, wh + .7, { ...o, fl: 0, noSill: 1 }); balcony(k, X, y - .72, ww + 1); } else win(k, X, y, ww, wh, o); } }
      const G = fi === 0 ? ground : []; let i = 0; const taken = [];
      for (const g of G) { const X = g.x ?? (-W / 2 + .3 + s * (i + .5)); if (g.t === 'shop') shop(k, X, g.w || Math.min(W - .8, 4), g.h || 2.75, g); else if (g.t === 'door') door(k, X, g.w || 1.4, g.h || 2.6, { ...o, ...g }); taken.push([X, (g.w || 1.4) / 2 + .8]); i++; }
      for (let j = 0; j < n; j++) { const X = -W / 2 + .3 + s * (j + .5); if (taken.some(([a, b]) => Math.abs(a - X) < b)) continue; if (!G.length && j === (n >> 1) && fi < 2) door(k, X, 1.3, 2.5, o); else { win(k, X, 1.35, ww * .95, 1.35, { ...o, fl: 0, ped: 0 }); if (rnd() < .3) for (let b = 0; b < 5; b++) k.box(.025, 1.35, .025, 'metal', '#2a2a2a', X - .4 + b * .2, 1.35, .16); } }
      if (rnd() < .7) k.cyl(.055, .055, H - .5, 'metal', '#8a6a50', W / 2 - .18, 0, .1, 6);
      if (o.lampP && rnd() < o.lampP && fi === 0) wallLamp(k, -W / 2 + .5, 3.1);
      if (o.ivy && rnd() < o.ivy) { const X = rr(-.4, .4) * W; for (let q = 0; q < 6; q++) k.leaves(X + rr(-.6, .6), 1 + q * H * .13, .12, .9 - q * .06, .9, .18, 40, .17, pick(['#4d7a35', '#5c8a3e'])); }
    });
  });
  if (roof === 'hip') hipRoof(k, w, d, H, o); else if (roof === 'gable') hipRoof(k, w, d, H, { ...o, gable: 1, over: .35 }); else if (roof === 'flat') terrace(k, w, d, H - .02, c);
  return H;
}
/** 沿直线排一串楼：side 朝向由 ry 决定 */
export function row(k, x, z, ry, specs, base = {}) { let t = 0; k.at(x, 0, z, ry, () => { for (const s of specs) { const o = { ...base, ...s }, w = o.w || 8; k.at(t + w / 2, o.y || 0, -(o.d || 8) / 2 + (o.off || 0), 0, () => { o.H = building(k, o); o.after && o.after(k, o); }); t += w + (o.gap || 0); } }); return t; }
