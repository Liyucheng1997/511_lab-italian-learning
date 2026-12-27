// 建模工具箱：把成千上万个零件按材质合批成十几个网格
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { TEX, buildTextures, rnd, rr, pick, srand } from '../core/tex.js';

let M = null;
// 世界坐标大尺度色差 + 墙根做旧，消除贴图重复感
function patch(m, uni, { wind = 0, macro = .16, dirt = .22, lit = null } = {}) {
  m.onBeforeCompile = s => {
    s.uniforms.uTime = uni.time; s.uniforms.uLit = uni.lit;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; uniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${wind ? `float w_=sin(uTime*1.3+position.x*.35+position.z*.28)+.5*sin(uTime*2.7+position.x*1.7+position.y); transformed+=vec3(w_,.25*w_,w_*.6)*${(wind).toFixed(3)};` : ''}\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; uniform float uLit,uTime;
      float hh(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
      float nn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+1.),f.x),f.y),f.z);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n float mc=nn(vWP*.33)*.6+nn(vWP*1.1)*.4; diffuseColor.rgb*=1.+(mc-.5)*${(macro * 2).toFixed(3)};
      ${dirt ? `diffuseColor.rgb*=1.-${dirt.toFixed(3)}*smoothstep(1.6,0.,vWP.y+nn(vWP*1.7)*.9)*step(0.,vWP.y+.6);` : ''}`);
    if (lit) s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', lit);
    if (m.normalMap && m.userData.rough) s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', 'float roughnessFactor=roughness*texture2D(normalMap,vNormalMapUv).a;');
  };
  m.customProgramCacheKey = () => JSON.stringify([wind, macro, dirt, !!lit, m.userData.rough]);
  return m;
}
export function materials(uni) {
  if (M) return M; buildTextures();
  const std = (t, scale, o = {}, p = {}) => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, map: t?.map || null, normalMap: t?.normalMap || null, roughness: 1, metalness: 0, ...o }); m.userData.scale = scale; m.userData.rough = !!t?.normalMap; if (m.normalMap) m.normalScale.setScalar(o.ns ?? 1); delete m.ns; return patch(m, uni, p); };
  const alpha = (t, o = {}, p = {}) => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, map: t, alphaTest: .45, side: THREE.DoubleSide, roughness: .85, ...o }); m.userData.keep = true; m.userData.leaf = true; return patch(m, uni, { macro: .22, dirt: 0, ...p }); };
  M = {
    plaster: std(TEX.plaster, 5, {}, { macro: .14, dirt: .3 }),
    stone: std(TEX.stone, 3.2), brick: std(TEX.brick, 1.9), roof: std(TEX.roof, 2.3, {}, { dirt: 0, macro: .25 }),
    cobble: std(TEX.cobble, 1.7, {}, { dirt: 0, macro: .3 }), slab: std(TEX.slab, 4.2, {}, { dirt: 0, macro: .22 }),
    wood: std(TEX.wood, 1.1, {}, { dirt: 0, macro: .1 }), louver: std(TEX.louver, .62, {}, { dirt: 0, macro: .08 }),
    marble: std(TEX.marble, 3, {}, { dirt: .12, macro: .08 }), ground: std(TEX.ground, 6, {}, { dirt: 0, macro: .35 }),
    rock: std(TEX.rock, 9, {}, { dirt: 0, macro: .3 }), fabric: std(TEX.fabric, .8, { side: THREE.DoubleSide }, { dirt: 0, macro: .06, wind: .006 }),
    smooth: std(null, 1, { roughness: .62 }, { dirt: 0, macro: .05 }), gloss: std(null, 1, { roughness: .22 }, { dirt: 0, macro: 0 }),
    metal: std(null, 1, { roughness: .42, metalness: .75 }, { dirt: 0, macro: .1 }), gold: std(null, 1, { roughness: .28, metalness: 1 }, { dirt: 0, macro: 0 }),
    glass: std(null, 1, { roughness: .08, metalness: .55 }, { dirt: 0, macro: 0 }),
    vetro: std(null, 1, { roughness: .05, metalness: 0, transparent: true, opacity: .3, depthWrite: false }, { dirt: 0, macro: 0 }),
    // 顶点色作为夜晚的发光色
    window: std(null, 1, { roughness: .12, metalness: .35 }, { dirt: 0, macro: 0, lit: 'float wl=hh(floor(vWP*.37)); totalEmissiveRadiance+=mix(vec3(1.,.62,.27),vec3(1.,.82,.52),wl)*uLit*(.55+wl*.75);' }),
    lamp: std(null, 1, { roughness: .4 }, { dirt: 0, macro: 0, lit: 'totalEmissiveRadiance+=vColor.rgb*(.12+uLit*3.6);' }),
    glow: std(null, 1, { roughness: .5 }, { dirt: 0, macro: 0, lit: 'totalEmissiveRadiance+=vColor.rgb*(.75+uLit*.5);' }),
    leaf: alpha(TEX.leaf, {}, { wind: .03 }), flower: alpha(TEX.flower, { roughness: .7 }, { wind: .02 }), needle: alpha(TEX.needle, {}, { wind: .015 }),
  };
  M.window.color.set('#ffffff'); return M;
}

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(1, 1, 1), _p = new THREE.Vector3(), _c = new THREE.Color();
const cache = new Map(); const memo = (k, f) => { let g = cache.get(k); if (!g) cache.set(k, g = f()); return g; };
export const col = (c, v = 0) => { _c.set(c); if (v) { const k = 1 + rr(-v, v); _c.multiplyScalar(k); } return _c.clone(); };

export class Kit {
  constructor(uni) { this.M = materials(uni); this.b = {}; this.st = [new THREE.Matrix4()]; this.colliders = []; this.lights = []; this.hots = {}; this.group = new THREE.Group(); this.noCol = false; }
  get top() { return this.st[this.st.length - 1]; }
  push(x = 0, y = 0, z = 0, ry = 0, s = 1) { const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(s, s, s)); this.st.push(this.top.clone().multiply(m)); return this; }
  pop() { this.st.pop(); return this; }
  at(x, y, z, ry, fn, s = 1) { this.push(x, y, z, ry, s); fn(this); this.pop(); }
  world(x, y, z) { return new THREE.Vector3(x, y, z).applyMatrix4(this.top); }
  add(geo, mat, color = '#fff', x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), _s.set(sx, sy, sz)); const m = this.top.clone().multiply(_m);
    (this.b[mat] ??= []).push({ geo, m, c: color.isColor ? color : col(color) }); return this;
  }
  box(w, h, d, mat, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { return this.add(memo('b', () => new THREE.BoxGeometry(1, 1, 1)), mat, c, x, y + h / 2, z, rx, ry, rz, w, h, d); }
  cyl(r1, r2, h, mat, c, x = 0, y = 0, z = 0, seg = 14, rx = 0, ry = 0, rz = 0) { return this.add(memo(`c${r1},${r2},${h},${seg}`, () => new THREE.CylinderGeometry(r1, r2, h, seg)), mat, c, x, y + h / 2, z, rx, ry, rz); }
  sph(r, mat, c, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 14) { return this.add(memo('s' + seg, () => new THREE.SphereGeometry(1, seg, Math.ceil(seg * .7))), mat, c, x, y, z, 0, 0, 0, r * sx, r * sy, r * sz); }
  cone(r, h, mat, c, x = 0, y = 0, z = 0, seg = 14) { return this.add(memo(`k${r},${h},${seg}`, () => new THREE.ConeGeometry(r, h, seg)), mat, c, x, y + h / 2, z); }
  torus(r, t, mat, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, arc = 6.2832) { return this.add(memo(`t${r},${t},${arc}`, () => new THREE.TorusGeometry(r, t, 8, 28, arc)), mat, c, x, y, z, rx, ry, rz); }
  lathe(pts, mat, c, x = 0, y = 0, z = 0, seg = 24) { return this.add(memo('l' + pts.join() + seg, () => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg)), mat, c, x, y, z); }
  extrude(shape, depth, mat, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, key, seg = 8) { const mk = () => new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: seg }); return this.add(key ? memo('e' + key, mk) : mk(), mat, c, x, y, z, rx, ry, rz); }
  tube(pts, r, mat, c, seg = 20) { return this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), seg, r, 6), mat, c); }
  tri(verts, mat, c) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3)); g.computeVertexNormals(); return this.add(g, mat, c); }
  quad(a, b, c2, d, mat, c) { return this.tri([...a, ...b, ...c2, ...a, ...c2, ...d], mat, c); }
  /** 叶片簇：四边形卡片 + 球形法线，得到蓬松的绘本树冠 */
  leaves(x, y, z, rx, ry, rz, n, size, c, { mat = 'leaf', v = .22, shell = .55, dark = .45 } = {}) {
    const pos = [], nor = [], uv = [], cc = [], idx = [], base = col(c), N = new THREE.Vector3(), T = new THREE.Vector3(), B = new THREE.Vector3(), R = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      R.set(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1).normalize(); const k = shell + (1 - shell) * rnd(), px = R.x * rx * k, py = R.y * ry * k, pz = R.z * rz * k;
      N.copy(R).add(T.set(rr(-.5, .5), rr(-.3, .6), rr(-.5, .5))).normalize(); T.set(rr(-1, 1), rr(-1, 1), rr(-1, 1)).cross(N).normalize(); B.crossVectors(N, T);
      const s = size * rr(.7, 1.3), sh = (1 - dark) + dark * (R.y * .5 + .5) * k, q = 1 + rr(-v, v), o = pos.length / 3;
      for (const [u, w] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { pos.push(px + (T.x * u + B.x * w) * s, py + (T.y * u + B.y * w) * s, pz + (T.z * u + B.z * w) * s); nor.push(R.x * .8, R.y * .8 + .35, R.z * .8); uv.push(u * .5 + .5, w * .5 + .5); cc.push(sh * q, sh * q * (1 + rr(-.05, .05)), sh * q); }
      idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); g.setIndex(idx);
    return this.add(g, mat, base, x, y, z);
  }
  /** 贴图平面（招牌、海报） */
  sign(tex, w, h, x, y, z, ry = 0, { lit = .25, rx = 0, back = false, depth = .05, frame = '#3a2a1c' } = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: .6, emissive: '#fff', emissiveMap: tex, emissiveIntensity: lit, side: back ? THREE.DoubleSide : THREE.FrontSide }));
    const mm = this.top.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, 0, 'YXZ')), new THREE.Vector3(1, 1, 1))); m.applyMatrix4(mm); m.castShadow = false; m.receiveShadow = true; this.group.add(m);
    if (depth) this.box(w + .08, h + .08, depth, 'smooth', frame, x - Math.sin(ry) * (depth / 2 + .012), y - h / 2 - .04, z - Math.cos(ry) * (depth / 2 + .012), 0, ry); return m;
  }
  /** 碰撞体：局部坐标矩形 / 圆 */
  solid(x, z, w, d, h = 9, ry = 0) { if (this.noCol) return this; const p = this.world(x, 0, z), a = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry).transformDirection(this.top), s = this.top.getMaxScaleOnAxis(); this.colliders.push({ x: p.x, z: p.z, hw: w / 2 * s, hd: d / 2 * s, c: a.x, s: -a.z, h: p.y + h * s, y: p.y }); return this; }
  round(x, z, r, h = 3) { if (this.noCol) return this; const p = this.world(x, 0, z), s = this.top.getMaxScaleOnAxis(); this.colliders.push({ x: p.x, z: p.z, r: r * s, h: p.y + h * s, y: p.y }); return this; }
  light(x, y, z, c = '#ffb566', i = 14, d = 11) { this.lights.push({ p: this.world(x, y, z), c, i, d }); return this; }
  hot(id, x, y, z) { (this.hots[id] ??= []).push(this.world(x, y, z)); return this; }

  build() {
    const V = new THREE.Vector3(), N = new THREE.Vector3(), T = new THREE.Vector3(), B = new THREE.Vector3(), nm = new THREE.Matrix3(); let tris = 0;
    for (const [name, parts] of Object.entries(this.b)) {
      const mat = this.M[name]; let nv = 0, ni = 0;
      for (const p of parts) { const g = p.geo; nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
      const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), cc = new Float32Array(nv * 3), idx = new Uint32Array(ni), S = mat.userData.scale || 1, keep = mat.userData.keep; let v = 0, i = 0;
      for (const p of parts) {
        const a = p.geo.attributes, n = a.position.count, vc = a.color; nm.getNormalMatrix(p.m); const flip = p.m.determinant() < 0;
        for (let k = 0; k < n; k++) {
          const o = v + k; V.fromBufferAttribute(a.position, k).applyMatrix4(p.m); N.fromBufferAttribute(a.normal, k).applyMatrix3(nm).normalize();
          pos[o * 3] = V.x; pos[o * 3 + 1] = V.y; pos[o * 3 + 2] = V.z; nor[o * 3] = N.x; nor[o * 3 + 1] = N.y; nor[o * 3 + 2] = N.z;
          if (keep) { uv[o * 2] = a.uv.getX(k); uv[o * 2 + 1] = a.uv.getY(k); }
          else if (Math.abs(N.y) > .96) { uv[o * 2] = V.x / S; uv[o * 2 + 1] = V.z / S; }
          else { T.set(N.z, 0, -N.x).normalize(); B.crossVectors(N, T); uv[o * 2] = V.dot(T) / S; uv[o * 2 + 1] = V.dot(B) / S; }
          cc[o * 3] = p.c.r * (vc ? vc.getX(k) : 1); cc[o * 3 + 1] = p.c.g * (vc ? vc.getY(k) : 1); cc[o * 3 + 2] = p.c.b * (vc ? vc.getZ(k) : 1);
        }
        if (p.geo.index) for (let k = 0; k < p.geo.index.count; k += 3) { const q = p.geo.index; idx[i++] = v + q.getX(k); idx[i++] = v + q.getX(k + (flip ? 2 : 1)); idx[i++] = v + q.getX(k + (flip ? 1 : 2)); }
        else for (let k = 0; k < n; k++) idx[i++] = v + k;
        v += n;
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.BufferAttribute(cc, 3)); g.setIndex(new THREE.BufferAttribute(idx, 1));
      const m = new THREE.Mesh(g, mat); m.name = name; m.castShadow = !['lamp', 'glow', 'vetro'].includes(name); if (name === 'vetro') m.renderOrder = 3; m.receiveShadow = true; this.group.add(m); tris += ni / 3;
      if (mat.userData.leaf && !mat.userData.dep) mat.userData.dep = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: mat.map, alphaTest: .45, side: THREE.DoubleSide });
      if (mat.userData.dep) m.customDepthMaterial = mat.userData.dep;
    }
    this.b = {}; this.group.userData.tris = tris; return this.group;
  }
}
export { rnd, rr, pick, srand, THREE };
