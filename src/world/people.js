// 程序化角色：关节骨架 + 表情 + 口型 + 意大利手势
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, lerp } from '../core/tex.js';

let mat; const PI = Math.PI;
function material() {
  if (mat) return mat; mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .68 });
  mat.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float rim_=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.); outgoingLight+=diffuseColor.rgb*rim_*.28; outgoingLight+=diffuseColor.rgb*vec3(.05,.022,.012);\n#include <opaque_fragment>'); };
  return mat;
}
const col = new THREE.Color();
class Parts {
  constructor() { this.a = []; }
  add(g, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    g = g.index ? g.toNonIndexed() : g.clone(); g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz)));
    col.set(c); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = col.r; a[i * 3 + 1] = col.g; a[i * 3 + 2] = col.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.deleteAttribute('uv'); this.a.push(g); return this;
  }
  sph(r, c, x, y, z, sx = 1, sy = 1, sz = 1, seg = 20) { return this.add(new THREE.SphereGeometry(r, seg, Math.ceil(seg * .7)), c, x, y, z, 0, 0, 0, sx, sy, sz); }
  cap(r, l, c, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) { return this.add(new THREE.CapsuleGeometry(r, l, 6, 14), c, x, y, z, rx, ry, rz, sx, sy, sz); }
  cyl(a, b, h, c, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) { return this.add(new THREE.CylinderGeometry(a, b, h, 20), c, x, y, z, rx, ry, rz, sx, sy, sz); }
  lathe(p, c, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) { return this.add(new THREE.LatheGeometry(p.map(q => new THREE.Vector2(...q)), 24), c, x, y, z, 0, 0, 0, sx, sy, sz); }
  mesh() { const m = new THREE.Mesh(mergeGeometries(this.a), material()); m.castShadow = true; m.receiveShadow = true; return m; }
}
const shade = (c, k) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();

function hand(skin, type, side) {
  const p = new Parts(); p.sph(.042, skin, 0, -.035, 0, .8, 1.05, .55);
  if (type === 'open') { for (let i = 0; i < 4; i++) p.cap(.0115, .045, skin, 0 + (i - 1.5) * .0195, -.1 + Math.abs(i - 1.4) * .006, .004, .18, 0, (i - 1.5) * .06); p.cap(.0125, .035, skin, side * -.043, -.052, .012, 0, 0, side * -.6); }
  if (type === 'pinch') { for (let i = 0; i < 4; i++) p.cap(.0118, .05, skin, (i - 1.5) * .0115, -.098, .012 + Math.abs(i - 1.5) * -.003, .35, 0, -(i - 1.5) * .22); p.cap(.0128, .04, skin, 0, -.092, .034, -.25, 0, 0); }
  if (type === 'ok') { p.cap(.0118, .042, skin, side * -.018, -.085, .026, .9); p.cap(.0125, .038, skin, side * -.036, -.07, .03, .5, 0, side * -.3); for (let i = 1; i < 4; i++) p.cap(.0115, .046, skin, side * (i - 1.2) * .019, -.102, 0, .1, 0, side * i * .1); }
  if (type === 'point') { p.cap(.0118, .055, skin, side * -.02, -.105, 0); for (let i = 1; i < 4; i++) p.cap(.013, .018, skin, side * (i - 1.4) * .02, -.074, .02, 1.3); p.cap(.0125, .03, skin, side * -.03, -.06, .028, .9); }
  return p.mesh();
}

function hair(p, o) {
  const c = o.hair || '#3a261a', st = o.style || 'short', R = .168;
  const cap = (k = 1, th = PI * .52, rx = -.42, y = .012, z = -.012) => p.add(new THREE.SphereGeometry(R * 1.07 * k, 28, 18, 0, PI * 2, 0, th), c, 0, y, z, rx, 0, 0, .97, 1.03, 1.02);
  if (st === 'bald') { p.add(new THREE.SphereGeometry(R * 1.04, 28, 10, 0, PI * 2, PI * .42, PI * .2), c, 0, 0, -.022, -.25); return; }
  if (st === 'short') { cap(); for (let i = 0; i < 6; i++) p.sph(.05, c, (i - 2.5) * .042, .135 - Math.abs(i - 2) * .012, .098, 1, .62, .9, 12); }
  if (st === 'side') { cap(1.02); p.sph(.1, c, -.035, .108, .068, 1.25, .5, .85); p.sph(.075, c, .075, .1, .066, .95, .5, .85); }
  if (st === 'curly') { cap(1); for (let i = 0; i < 46; i++) { const a = i * 2.4, t = i / 46, y = 1 - t * 1.12, r = Math.sqrt(Math.max(0, 1 - y * y)); const x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > .5 && y < .55) continue; p.sph(.044, c, x * R * 1.06, y * R * 1.06 + .01, z * R * 1.06 - .012, 1, 1, 1, 9); } }
  if (st === 'long') { cap(1.03, PI * .55, -.36); p.cap(.12, .17, c, 0, -.1, -.082, .06, 0, 0, 1.22, 1, .6); for (const s of [-1, 1]) { p.cap(.036, .17, c, s * .146, -.07, .012, 0, 0, s * .06, 1, 1, 1.3); p.sph(.085, c, s * .066, .096, .064, 1.05, .66, .95, 16); } }
  if (st === 'wavy') { cap(1.05, PI * .56, -.34); for (let i = 0; i < 26; i++) { const a = PI * (.92 + 1.16 * ((i % 9) / 8)), y = -.02 - Math.floor(i / 9) * .075; p.sph(.052, c, Math.cos(a) * .148, y, Math.sin(a) * .13 - .012, 1, 1.15, 1, 10); } for (const s of [-1, 1]) p.sph(.085, c, s * .066, .1, .066, 1.08, .66, .95, 16); }
  if (st === 'bun') { cap(1.02, PI * .53, -.38); p.sph(.085, c, 0, .165, -.1); p.cyl(.06, .06, .02, shade(c, .75), 0, .128, -.075, -.65); for (const s of [-1, 1]) p.sph(.082, c, s * .058, .098, .062, 1.1, .62, .95, 16); }
  if (st === 'bob') { cap(1.05, PI * .56, -.33); for (const s of [-1, 1]) p.cap(.054, .1, c, s * .138, -.045, -.012, 0, 0, s * -.08, .85, 1, 1.75); p.cap(.12, .06, c, 0, -.045, -.085, 0, 0, 0, 1.12, 1, .6); for (let i = 0; i < 5; i++) p.sph(.042, c, (i - 2) * .046, .11, .122, 1, .85, .55, 10); }
  if (st === 'tail') { cap(1.03, PI * .54, -.38); p.cap(.045, .22, c, 0, -.06, -.2, .25); p.sph(.03, o.shirt || '#c33', 0, .07, -.175); p.sph(.09, c, -.045, .102, .064, 1.15, .6, .92, 16); p.sph(.075, c, .068, .096, .064, 1, .66, .92, 16); }
}
function hat(p, t, o) {
  if (t === 'boater') { p.cyl(.135, .14, .085, '#ecd89a', 0, .185, -.01, -.1); p.cyl(.225, .225, .014, '#ecd89a', 0, .145, -.005, -.1); p.cyl(.143, .144, .035, '#b8262c', 0, .165, -.008, -.1); }
  if (t === 'chef') { p.cyl(.15, .145, .09, '#fbfaf6', 0, .165, -.01, -.08); for (let i = 0; i < 7; i++) p.sph(.075, '#fbfaf6', Math.cos(i * .9) * .085, .24, Math.sin(i * .9) * .085 - .02, 1, .9, 1, 12); p.sph(.12, '#fbfaf6', 0, .24, -.02, 1, .75, 1); }
  if (t === 'cap') { p.add(new THREE.SphereGeometry(.186, 24, 12, 0, PI * 2, 0, PI * .46), o.hatC || '#2c3e57', 0, .03, -.008, -.12); p.cyl(.12, .12, .014, shade(o.hatC || '#2c3e57', .8), 0, .092, .12, .12, 0, 0, 1.1, 1, 1); }
  if (t === 'coppola') { p.sph(.19, o.hatC || '#6b5a48', 0, .11, .005, 1, .42, 1.12); p.cyl(.13, .13, .016, shade(o.hatC || '#6b5a48', .75), 0, .085, .11, .2); }
  if (t === 'straw') { p.sph(.15, '#d9bd7c', 0, .13, -.01, 1, .75, 1); p.cyl(.3, .32, .012, '#d9bd7c', 0, .105, -.01, -.06); p.cyl(.155, .156, .03, '#7a4a2a', 0, .125, -.01, -.06); }
  if (t === 'beret') { p.sph(.17, o.hatC || '#a3202c', .03, .13, -.02, 1.12, .42, 1.08); p.cyl(.01, .012, .03, shade(o.hatC || '#a3202c', .7), .03, .21, -.02); }
  if (t === 'scarfhead') { p.add(new THREE.SphereGeometry(.186, 24, 14, 0, PI * 2, 0, PI * .56), o.hatC || '#b8352c', 0, .008, -.012, -.4); p.sph(.03, o.hatC || '#b8352c', 0, -.13, -.13); }
}

export class Person {
  constructor(o = {}) {
    this.o = o; const g = this.g = new THREE.Group(), skin = o.skin || '#e9b896', fat = o.fat || 1, sh = o.shirt || '#f2eee6', pa = o.pants || '#3b4a63', f = !!o.f, S = o.h || 1; g.scale.setScalar(S);
    this.bone = {}; const B = (n, par, x, y, z) => { const q = new THREE.Group(); q.position.set(x, y, z); par.add(q); this.bone[n] = q; return q; };
    const hips = B('hips', g, 0, .84, 0), chest = B('chest', hips, 0, .1, 0), head = B('head', chest, 0, .55, .005);
    // 躯干
    let p = new Parts(); const w = (f ? .155 : .172) * fat;
    p.lathe([[0, -.06], [w * .92, -.05], [w * .96, .03], [w * (f ? .8 : .95), .15], [w * 1.02, .29], [w * .98, .37], [w * .62, .44], [.052, .47], [.05, .5], [0, .5]], sh, 0, 0, 0, 1.06, 1, .72 * (fat > 1.1 ? 1.15 : 1));
    if (fat > 1.1 && !o.apron && !o.shawl) p.sph(w * .98, sh, 0, .09, .03, 1.04, .82, .84); if (f) p.sph(.105, o.jacket && !o.apron ? shade(sh, .98) : sh, 0, .27, .048, 1.16, .74, .74);
    p.cyl(.05, .054, .1, skin, 0, .5, .004); if (o.collar !== false) for (const s of [-1, 1]) p.add(new THREE.BoxGeometry(.075, .02, .06), o.collar || shade(sh, .93), s * .042, .455, .055, .75, s * .5, s * .35);
    if (o.stripes) for (let i = 0; i < 6; i++) p.lathe([[w * [.97, .88, .97, 1.03, 1.03, .95][i], i * .067 - .02], [w * [.97, .88, .97, 1.03, 1.03, .95][i] + .003, i * .067 + .012]], o.stripes, 0, 0, 0, 1.07, 1, .735);
    if (o.jacket) { p.add(new THREE.LatheGeometry([[w * 1.06, -.17], [w * 1.04, 0], [w * .98, .15], [w * 1.09, .3], [w * 1.03, .385], [w * .66, .45]].map(q => new THREE.Vector2(...q)), 24, .32, PI * 2 - .64), o.jacket, 0, 0, .002, 0, 0, 0, 1.08, 1, .8); for (const s of [-1, 1]) p.add(new THREE.BoxGeometry(.05, .2, .012), shade(o.jacket, .8), s * .062, .3, .122, -.12, s * .3, s * .22); }
    if (o.tie) { p.add(new THREE.BoxGeometry(.04, .24, .012), o.tie, 0, .28, .128, -.03); p.sph(.02, o.tie, 0, .43, .098); }
    if (o.vest) p.lathe([[w * 1.03, -.03], [w * 1.02, .15], [w * 1.08, .3], [w * .8, .42]], o.vest, 0, 0, 0, 1.07, 1, .76);
    if (o.apron) { p.add(new THREE.CylinderGeometry(w * 1.03, w * 1.12, .27, 20, 1, true, -1.1, 2.2), o.apron, 0, .2, .006, 0, 0, 0, 1.08, 1, .8 * (fat > 1.1 ? 1.2 : 1)); p.add(new THREE.CylinderGeometry(w * 1.12, w * 1.3, .42, 20, 1, true, -1.25, 2.5), o.apron, 0, -.13, .008, 0, 0, 0, 1.06, 1, .84 * (fat > 1.1 ? 1.2 : 1)); for (const s of [-1, 1]) p.cap(.008, .16, o.apron, s * .07, .4, .085, -.5, 0, s * -.2); p.add(new THREE.BoxGeometry(.13, .075, .01), shade(o.apron, .88), 0, -.1, w * 1.03); }
    if (o.scarf) { p.add(new THREE.TorusGeometry(.075, .03, 10, 22), o.scarf, 0, .475, .008, PI / 2 + .15); p.sph(.034, o.scarf, .05, .455, .085, 1, .9, .7); }
    if (o.shawl) p.lathe([[w * 1.24, .19], [w * 1.2, .3], [w * .86, .42], [.06, .47]], o.shawl, 0, 0, 0, 1.1, 1, .92);
    if (o.bag) { p.add(new THREE.BoxGeometry(.25, .3, .12), o.bag, 0, .24, -.175); p.add(new THREE.BoxGeometry(.17, .12, .05), shade(o.bag, .82), 0, .17, -.245); for (const s of [-1, 1]) p.cap(.014, .28, shade(o.bag, .75), s * .1, .3, .108, -.1, 0, s * .03, 1, .8, .7); }
    if (o.camera) { p.add(new THREE.BoxGeometry(.09, .06, .045), '#26262a', 0, .17, .15); p.cyl(.024, .024, .04, '#3b3b42', 0, .17, .18, PI / 2); for (const s of [-1, 1]) p.cap(.005, .22, '#5a3a22', s * .05, .32, .115, .1, 0, s * .2); }
    if (o.medal) p.sph(.018, '#e2b653', 0, .34, .13);
    chest.add(p.mesh());
    // 臀 / 裙
    p = new Parts(); if (o.skirt) p.lathe([[w * .9, .06], [w * 1.02, -.02], [w * 1.28, -.22], [w * 1.5, -(o.skirtL || .42)], [w * 1.42, -(o.skirtL || .42)]].reverse(), o.skirt, 0, 0, 0, 1.05, 1, .97); else p.sph(w * .98, pa, 0, .0, 0, 1.05, .72, .78);
    p.cyl(w * .97, w * .97, .03, o.belt || shade(o.skirt || pa, .6), 0, .065, 0, 0, 0, 0, 1.05, 1, .74); hips.add(p.mesh());
    // 腿
    for (const s of [-1, 1]) {
      const n = s < 0 ? 'l' : 'r', T = B(n + 'Th', hips, s * .082, -.03, 0), bare = o.skirt || o.shorts, lc = bare ? skin : pa;
      p = new Parts(); p.cap(o.skirt ? .05 : .07, .27, o.shorts ? pa : lc, 0, -.18, 0, 0, 0, 0, fat > 1.1 && !o.skirt ? 1.12 : 1, 1, 1); T.add(p.mesh()); const K = B(n + 'Kn', T, 0, -.38, 0);
      p = new Parts(); p.cap(.055, .26, lc, 0, -.17, -.004); if (!bare) p.cyl(.062, .068, .05, shade(pa, .86), 0, -.33, 0); const sc = o.shoes || '#4a2f20'; p.sph(.062, sc, 0, -.39, .035, .82, .66, 1.55); p.add(new THREE.BoxGeometry(.095, .025, .2), shade(sc, .5), 0, -.425, .035); p.cyl(.05, .055, .06, bare && !o.socks ? skin : sc, 0, -.36, -.012); K.add(p.mesh());
    }
    // 手臂
    this.hands = {}; for (const s of [-1, 1]) {
      const n = s < 0 ? 'l' : 'r', slv = o.jacket || sh, A = B(n + 'Sh', chest, s * (w * 1.0 + .014), .372, 0), sl = o.sleeve === 'short';
      p = new Parts(); p.sph(.056, slv, 0, -.008, 0); p.cap(.048, .17, sl ? skin : slv, 0, -.12, 0); if (sl) p.cyl(.06, .066, .13, slv, 0, -.065, 0); A.add(p.mesh()); const E = B(n + 'El', A, 0, -.24, 0);
      p = new Parts(); p.cap(.041, .16, sl || o.sleeve === 'rolled' ? skin : slv, 0, -.09, 0); if (!sl && o.sleeve !== 'rolled') p.cyl(.047, .047, .03, o.jacket ? sh : shade(slv, .9), 0, -.18, 0); else if (!sl) p.cyl(.054, .054, .045, shade(slv, .92), 0, -.015, 0); if (o.watch && s < 0) p.cyl(.045, .045, .02, '#3a2a1c', 0, -.17, 0); E.add(p.mesh());
      const W = B(n + 'Wr', E, 0, -.2, 0); this.hands[n] = {}; for (const t of s > 0 ? ['open', 'pinch', 'ok', 'point'] : ['open', 'pinch']) { const m = hand(skin, t, s); m.visible = t === 'open'; W.add(m); this.hands[n][t] = m; }
    }
    // 头
    p = new Parts(); const old = o.age > 60, blush = '#' + new THREE.Color(skin).lerp(new THREE.Color('#e06a5a'), .38).getHexString(); p.sph(.165, skin, 0, .01, 0, .93, 1.02, .96, 32); p.sph(.11, skin, 0, -.092, .03, .98, .82, .92, 24); for (const s of [-1, 1]) { p.sph(.034, skin, s * .154, -.012, -.005, .5, 1.05, .8, 12); p.sph(.03, blush, s * .085, -.056, .121, 1, .62, .3, 12); }
    p.sph(o.nose || .025, shade(skin, .965), 0, -.028, .166, .95, .95, 1.05, 14); p.sph(.017, skin, 0, 0, .156, .75, 1.6, .8, 10);
    if (old) for (const s of [-1, 1]) { p.add(new THREE.TorusGeometry(.03, .0022, 5, 14, 1.4), shade(skin, .78), s * .062, -.02, .146, .1, s * .35, PI + .85); p.add(new THREE.TorusGeometry(.05, .0024, 5, 14, .9), shade(skin, .78), s * .05, -.075, .133, .1, s * .4, s > 0 ? -.45 : PI - .45); }
    if (o.earrings) for (const s of [-1, 1]) p.sph(.014, o.earrings, s * .158, -.06, 0);
    if (!['cap', 'scarfhead'].includes(o.hat)) hair(p, o); else { p.add(new THREE.SphereGeometry(.172, 24, 10, 0, PI * 2, PI * .42, PI * .2), o.hair || '#3a261a', 0, 0, -.02, -.25); if (o.style === 'long') p.cap(.1, .14, o.hair, 0, -.1, -.09, 0, 0, 0, 1.25, 1, .6); }
    if (o.hat) hat(p, o.hat, o); const hc = o.hair || '#3a261a';
    if (o.beard) { p.add(new THREE.SphereGeometry(.123, 24, 14, 0, PI * 2, PI * .5, PI * .5), hc, 0, -.075, .028, .22, 0, 0, 1.05, .98, 1); for (const s of [-1, 1]) p.cap(.02, .06, hc, s * .137, -.05, .03); }
    if (o.mustache) for (const s of [-1, 1]) p.cap(.0145 * o.mustache, .035, hc, s * .026, -.0605, .148, 0, s * .45, PI / 2 + s * -.28);
    if (o.glasses) { for (const s of [-1, 1]) { p.add(new THREE.TorusGeometry(.036, .0048, 8, 24), o.glasses, s * .056, .012, .16, 0, s * .22); p.add(new THREE.BoxGeometry(.004, .005, .15), o.glasses, s * .118, .018, .078, 0, s * -.28); } p.cap(.004, .018, o.glasses, 0, .016, .168, 0, 0, PI / 2); }
    if (o.flowerHair) p.sph(.03, o.flowerHair, .12, .1, .06);
    head.add(p.mesh());
    const small = (r, c, x, y, z, sx = 1, sy = 1, sz = 1, ro = .25) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshStandardMaterial({ color: c, roughness: ro })); m.position.set(x, y, z); m.scale.set(sx, sy, sz); return m; };
    this.eyes = []; this.lids = []; this.brows = [];
    for (const s of [-1, 1]) { const E = new THREE.Group(); E.position.set(s * .056, .012, .134); head.add(E); E.add(small(.0275, '#fbf8f2', 0, 0, 0, .92, 1.14, .62)); const I = new THREE.Group(); E.add(I); I.add(small(.0172, o.eye || '#4a2c17', 0, 0, .0095, 1, 1.12, .55), small(.0098, '#0e0908', 0, 0, .0158, 1, 1.12, .5), small(.0045, '#ffffff', .0065, .0085, .0195, 1, 1, .6)); I.children[2].material.emissive.set('#fff'); this.eyes.push(I);
      const lid = new THREE.Mesh(new THREE.SphereGeometry(.0302, 16, 10, 0, PI * 2, 0, PI * .5), material2(skin)); lid.scale.set(.98, 1.14, .72); lid.rotation.x = -.62; E.add(lid); this.lids.push(lid);
      const b = new THREE.Mesh(new THREE.CapsuleGeometry(.0068 * (f ? .8 : 1.15), .036, 4, 8), material2(old ? shade(hc, .85) : shade(hc, .8))); b.position.set(s * .058, .066, .149); b.rotation.set(0, s * .3, PI / 2 + s * -.12); head.add(b); this.brows.push(b);
      if (f) { const l = new THREE.Mesh(new THREE.TorusGeometry(.0275, .0034, 5, 14, PI * .8), material2('#1f1410')); l.position.z = .008; l.rotation.z = PI * .1; l.scale.y = 1.15; E.add(l); } }
    const mo = this.mouth = new THREE.Group(); mo.position.set(0, -.089, .1275); mo.rotation.x = .16; head.add(mo);
    this.mIn = new THREE.Mesh(new THREE.SphereGeometry(.026, 18, 12), material2('#5a1a1c')); this.mIn.scale.set(1, .1, .35); mo.add(this.mIn); this.teeth = new THREE.Mesh(new THREE.BoxGeometry(.03, .007, .006), material2('#fdfbf5')); mo.add(this.teeth);
    this.lip = new THREE.Mesh(new THREE.TorusGeometry(.031, .0042, 6, 18, 2.1), material2(f ? (o.lips || '#c4545a') : shade(skin, .68))); this.lip.rotation.z = PI + .52; this.lip.position.set(0, .022, .003); mo.add(this.lip);
    this.t = Math.random() * 9; this.blink = 2 + Math.random() * 3; this.speed = 0; this.phase = 0; this.amp = 0; this.talking = false; this.ges = null; this.look = null; this.pose = {}; this.sit = o.sit; this.idle = o.idle;
  }
  gesture(n) { this.ges = n ? { n, t: 0 } : null; }
  setHand(n, t) { for (const k in this.hands[n]) this.hands[n][k].visible = k === t; }
  update(dt) {
    this.t += dt; const t = this.t, b = this.bone, P = { rs: [0, 0, .1], re: -.18, ls: [0, 0, -.1], le: -.18, rw: 0, chest: [0, 0, 0], head: [0, 0, 0], hy: 0, rT: 0, lT: 0, rK: 0, lK: 0, sh: 0 }; let rh = 'open', lh = 'open';
    const v = this.speed; this.phase += dt * (3.2 + v * 2.15) * (v > .05 ? 1 : 0); const s = Math.sin(this.phase), c = Math.cos(this.phase), k = clamp(v / 2.2, 0, 1.35);
    P.chest[0] += Math.sin(t * 1.6) * .012; P.chest[2] += Math.sin(t * .55) * .014 * (1 - Math.min(1, k)); P.head[1] += Math.sin(t * .43) * .09 * (1 - Math.min(1, k)); P.head[0] += Math.sin(t * .7) * .025;
    if (k > .02) { P.rT = -s * .62 * k; P.lT = s * .62 * k; P.rK = Math.max(0, c) * .95 * k; P.lK = Math.max(0, -c) * .95 * k; P.rs[0] = s * .55 * k; P.ls[0] = -s * .55 * k; P.re = -.35 - k * .25; P.le = -.35 - k * .25; P.hy = Math.abs(c) * .028 * k - .012 * k; P.chest[0] += .06 * k; P.chest[1] = s * .09 * k; }
    if (this.sit) { P.rT = P.lT = -1.45; P.rK = P.lK = 1.45; P.hy = -.36; P.rs = [-.55, 0, .06]; P.ls = [-.55, 0, -.06]; P.re = P.le = -.75; }
    if (this.idle === 'arms') { P.rs = [-.42, 0, -.28]; P.ls = [-.5, 0, .28]; P.re = -1.75; P.le = -1.7; } else if (this.idle === 'hips') { P.rs = [.25, 0, .62]; P.re = -1.6; P.ls = [.25, 0, -.62]; P.le = -1.6; } else if (this.idle === 'phone') { P.rs = [-.5, 0, .02]; P.re = -1.7; P.head[0] += .35; } else if (this.idle === 'oar') { P.rs = [-1.05, 0, .1]; P.re = -.7; P.ls = [-.95, 0, -.1]; P.le = -.9; P.chest[0] += Math.sin(t * .9) * .06; }
    if (this.talking) { const e = .35 + this.amp * .65; P.rs = [-.55 - Math.sin(t * 2.1) * .2 * e, 0, .16 + Math.sin(t * 1.3) * .12]; P.re = -1.15 - Math.sin(t * 2.9 + 1) * .38 * e; P.ls = [-.4 - Math.sin(t * 1.7 + 2) * .22 * e, 0, -.16]; P.le = -1 - Math.sin(t * 2.3) * .35 * e; P.head[0] += Math.sin(t * 3.3) * .05 * e - .02; P.head[2] += Math.sin(t * 1.9) * .05; P.chest[1] += Math.sin(t * 1.2) * .06; }
    if (this.ges) {
      const G = this.ges; G.t += dt; const q = G.t; if (q > 2.7) this.ges = null;
      if (G.n === 'chevuoi') { const w = Math.sin(q * 9) * .2; P.rs = [-.82 + w * .3, 0, .05]; P.re = -1.92 + w; P.ls = [-.75 + w * .3, 0, -.05]; P.le = -1.85 + w; P.rw = -.25; rh = lh = 'pinch'; P.head[0] -= .08; P.head[2] = .1; P.sh = .02; }
      if (G.n === 'perfetto') { const m = clamp((q - .3) / 1.2); P.rs = [-1.25, 0, -.42 + m * .95]; P.re = -.95; P.rw = .1; rh = 'ok'; P.head[0] += .05; }
      if (G.n === 'buono') { P.rs = [-1.12, 0, .52]; P.re = -2.35; P.rw = Math.sin(q * 11) * .5; rh = 'point'; P.head[2] = -.16; }
      if (G.n === 'boh') { P.rs = [-.35, 0, .62]; P.re = -1.5; P.ls = [-.35, 0, -.62]; P.le = -1.5; P.sh = .045; P.head[2] = .16; P.head[0] -= .04; }
    }
    this.setHand('r', rh); this.setHand('l', lh);
    if (this.look) { const L = this.g.worldToLocal(this._v ??= new THREE.Vector3().copy(this.look)); this._v = null; const yaw = clamp(Math.atan2(L.x, L.z), -1.1, 1.1), pit = clamp(-Math.atan2(L.y - 1.5, Math.hypot(L.x, L.z)), -.4, .5); P.head[1] += yaw * .8; P.head[0] += pit * .8; this.eyes.forEach(e => { e.position.x = clamp(yaw * .008, -.006, .006); }); }
    const a = Math.min(1, dt * 11), L = (g, x, y, z) => { g.rotation.x = lerp(g.rotation.x, x, a); g.rotation.y = lerp(g.rotation.y, y, a); g.rotation.z = lerp(g.rotation.z, z, a); };
    L(b.rSh, ...P.rs); L(b.lSh, ...P.ls); L(b.rEl, P.re, 0, 0); L(b.lEl, P.le, 0, 0); L(b.rWr, 0, P.rw, 0); L(b.chest, ...P.chest); L(b.head, ...P.head); L(b.rTh, P.rT, 0, 0); L(b.lTh, P.lT, 0, 0); L(b.rKn, P.rK, 0, 0); L(b.lKn, P.lK, 0, 0);
    b.hips.position.y = lerp(b.hips.position.y, .84 + P.hy, a); b.rSh.position.y = lerp(b.rSh.position.y, .372 + P.sh, a); b.lSh.position.y = lerp(b.lSh.position.y, .372 + P.sh, a);
    // 眨眼与口型
    this.blink -= dt; if (this.blink < -.13) this.blink = 1.6 + Math.random() * 3.6; const bl = this.blink < 0 ? 1 : 0; this.lids.forEach(l => { l.rotation.x = lerp(l.rotation.x, bl ? .75 : -.62, Math.min(1, dt * 34)); });
    this.brows.forEach((r, i) => { r.position.y = .066 + (this.talking ? this.amp * .012 : 0) + (this.ges?.n === 'chevuoi' ? .012 : 0); });
    const open = this.talking ? clamp(this.amp * 1.25) : 0; this.mo = lerp(this.mo || 0, open, Math.min(1, dt * 24)); const o = this.mo; this.mIn.scale.set(.92 - o * .2 + Math.sin(t * 7) * .08 * o, .06 + o * .72, .42); this.mIn.position.y = -o * .008; this.teeth.visible = o > .16; this.teeth.position.set(0, .0105 * o + .001, .005); this.lip.scale.set(1 - o * .12, 1 - o * .55, 1); this.lip.visible = o < .55;
  }
}
const m2 = new Map(); function material2(c) { let m = m2.get(c); if (!m) { m = new THREE.MeshStandardMaterial({ color: c, roughness: .6 }); m2.set(c, m); } return m; }

export const LOOKS = {
  sofia: { f: 1, hair: '#4a2a18', style: 'tail', shirt: '#f7f4ec', apron: '#23402f', pants: '#2b2f38', sleeve: 'rolled', earrings: '#e2b653', skin: '#efc19f' },
  renato: { hair: '#5f5a55', style: 'side', mustache: 1.2, shirt: '#dfe8f0', vest: '#27406b', tie: '#8f2430', pants: '#27324a', hat: 'cap', hatC: '#27406b', fat: 1.08, skin: '#e2ab86', nose: .03 },
  carla: { f: 1, hair: '#c9beb2', style: 'bun', shirt: '#a8456a', skirt: '#4d3a5c', shawl: '#d9b86a', skirtL: .48, age: 65, glasses: '#7a2f3d', earrings: '#e2b653', fat: 1.1, skin: '#eebf9f', h: .95 },
  beppe: { hair: '#2b1d15', style: 'curly', beard: 1, shirt: '#c94b36', apron: '#3f6d46', pants: '#4b4136', sleeve: 'rolled', fat: 1.2, skin: '#dfa27a', nose: .031, idle: 'hips' },
  giulia: { f: 1, hair: '#b5552b', style: 'bob', shirt: '#24324d', skirt: '#24324d', glasses: '#1b1b1f', scarf: '#e6b13c', skin: '#f3cdb2', eye: '#3c6b4a', skirtL: .4 },
  vasco: { hair: '#dcd8d2', style: 'bald', mustache: 1.5, shirt: '#e7ddc8', vest: '#6b4a32', apron: '#7a4a28', pants: '#4a3c30', sleeve: 'rolled', age: 72, glasses: '#b08a3c', skin: '#e0ab88', h: .96, nose: .032 },
  alvise: { hair: '#2a1b12', style: 'short', shirt: '#f7f5ee', stripes: '#20304f', pants: '#1c1f28', hat: 'boater', scarf: '#b8262c', collar: false, skin: '#d99b72', h: 1.04, idle: 'hips' },
  marina: { f: 1, hair: '#1f1714', style: 'bun', shirt: '#f6f2ea', jacket: '#5a2036', skirt: '#5a2036', scarf: '#d6a548', skin: '#e9b795', earrings: '#f2ede0' },
  fosca: { f: 1, hair: '#6b2134', style: 'wavy', shirt: '#2d2540', skirt: '#46305e', shawl: '#8d2f4d', skirtL: .52, skin: '#f0c7ab', earrings: '#3aa0a8', eye: '#2f6c70', flowerHair: '#e2b653' },
  gennaro: { hair: '#1c1310', style: 'short', shirt: '#fbfaf5', apron: '#f4efe2', pants: '#38465a', hat: 'chef', scarf: '#c93a32', fat: 1.24, mustache: 1.1, skin: '#dba079', sleeve: 'rolled', nose: .032, idle: 'hips' },
  imma: { f: 1, hair: '#3b2519', style: 'bob', shirt: '#cfe6dc', jacket: '#fdfdfb', pants: '#5b6b7b', glasses: '#2f6b5a', skin: '#e5b08c' },
  titina: { f: 1, hair: '#e6e1da', style: 'bun', shirt: '#31465c', skirt: '#31465c', apron: '#f0dfc2', shawl: '#3b3540', skirtL: .5, age: 80, fat: 1.22, skin: '#e6b390', h: .87, sit: true, earrings: '#e2b653' },
  chiara: { f: 1, hair: '#e0ab54', style: 'tail', shirt: '#ffd9df', apron: '#fbfaf5', pants: '#5f8fae', hat: 'beret', hatC: '#ea7f8e', sleeve: 'short', skin: '#f1c4a2', eye: '#3a7ca0' },
  baciccia: { hair: '#efece6', style: 'short', beard: 1, shirt: '#274a6b', stripes: '#e9e4d8', pants: '#5a5146', hat: 'coppola', hatC: '#3d4a55', age: 75, fat: 1.12, skin: '#c98a62', nose: .034, collar: false, h: .97 },
  luca: { hair: '#7b4d28', style: 'curly', shirt: '#f4c24a', pants: '#2f7f9a', shorts: 1, sleeve: 'short', skin: '#dfa47c', eye: '#4d7a45', shoes: '#e9e4d8' },
  beatrice: { f: 1, hair: '#191314', style: 'bob', shirt: '#1d1d22', jacket: '#e9dfd0', pants: '#1d1d22', earrings: '#e2b653', scarf: '#c93a4a', skin: '#efc6aa', lips: '#c0222f', h: 1.03 },
  ferri: { hair: '#8d8a88', style: 'side', shirt: '#f4f4f2', jacket: '#2f3a4d', tie: '#7c2436', pants: '#2f3a4d', glasses: '#3a3a40', skin: '#e4b08d', h: 1.04, watch: 1, shoes: '#1d1613' },
  elena: { f: 1, hair: '#5a3520', style: 'wavy', shirt: '#9c2f3b', skirt: '#1f1c22', skin: '#edbf9f', earrings: '#e2b653', skirtL: .46, eye: '#5b6b3a' },
  dario: { hair: '#6b4527', style: 'curly', beard: 1, shirt: '#7f9a6a', pants: '#6b5540', hat: 'straw', sleeve: 'rolled', skin: '#d59a70', shoes: '#5d3c22' },
  rosa: { f: 1, hair: '#7d7068', style: 'bun', shirt: '#e2b2a0', skirt: '#7c5a48', apron: '#fbf7ec', hat: 'scarfhead', hatC: '#c94f3e', fat: 1.22, sleeve: 'rolled', skin: '#e8b592', h: .94, age: 61 },
  lucia: { f: 1, hair: '#f2efea', style: 'long', shirt: '#7f9fc4', skirt: '#c9d5e4', shawl: '#f0c35a', skirtL: .52, age: 80, skin: '#efc4a5', h: .93, eye: '#4a7aa8', flowerHair: '#f7bf26' },
  player_m: { hair: '#17120f', style: 'short', shirt: '#f1ebdd', jacket: '#2f5f8f', pants: '#8b7355', bag: '#b8562f', camera: 1, skin: '#edc19c', shoes: '#f0ece2', eye: '#2d1c12' },
  player_f: { f: 1, hair: '#17120f', style: 'bob', shirt: '#f1ebdd', jacket: '#d9a62e', pants: '#3f5f86', bag: '#b8562f', camera: 1, skin: '#f2caa8', shoes: '#f0ece2', eye: '#2d1c12' },
};
const pk = (a) => a[Math.floor(Math.random() * a.length)];
export function randomLook() { const f = Math.random() < .5; const old = Math.random() < .22; return { f, hair: old ? pk(['#d8d2ca', '#a9a39c']) : pk(['#2a1b12', '#4a2a18', '#7b4d28', '#c99a4a', '#1a1412', '#8a3f22']), style: f ? pk(['long', 'wavy', 'bob', 'bun', 'tail']) : pk(['short', 'side', 'curly', 'bald']), beard: !f && Math.random() < .3, mustache: !f && Math.random() < .2, glasses: Math.random() < .25 ? '#33272a' : null, shirt: pk(['#f2eee6', '#7fa6b8', '#d9694f', '#e6b13c', '#8cb58a', '#c9a0b4', '#36506e', '#b9493f']), jacket: Math.random() < .35 ? pk(['#5a4a3c', '#2f3a4d', '#7a3b32', '#8a8f7a', '#c9b48e']) : null, pants: pk(['#3b4a63', '#4b4136', '#2b2f38', '#8b7355', '#6f7f92']), skirt: f && Math.random() < .5 ? pk(['#c94f3e', '#36506e', '#e2b65a', '#5d8a6a', '#f0e6d4']) : null, hat: Math.random() < .16 ? pk(['straw', 'coppola', 'beret']) : null, hatC: pk(['#6b5a48', '#a3202c', '#2c3e57']), scarf: Math.random() < .2 ? pk(['#b8262c', '#e6b13c', '#3f7f7a']) : null, skin: pk(['#efc19f', '#e2ab86', '#d99b72', '#c58a62', '#f3cdb2', '#8a5a3c']), age: old ? 70 : 30, h: .92 + Math.random() * .13, fat: 1 + (Math.random() < .25 ? .15 : 0), sleeve: pk(['short', 'rolled', null]) }; }
