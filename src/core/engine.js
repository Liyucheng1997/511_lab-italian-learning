// 渲染器、天空、时间光照、后期
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { N8AOPass } from 'n8ao';
import { lerp } from './tex.js';

const C = h => new THREE.Color(h);
// 四个时段。az/el 为太阳方位与高度（度）
export const TOD = {
  alba: { zh: '清晨', az: 58, el: 27, sun: C('#ffdcb0'), sunI: 3.3, hs: C('#cfdcf0'), hg: C('#c9ab90'), hi: 1.7, top: C('#4a92dc'), hor: C('#ffe0bd'), glow: C('#ffcf9a'), fog: C('#e7d6cb'), fd: .0052, exp: .9, lit: .25, star: 0, cloud: C('#fff3e6') },
  giorno: { zh: '白天', az: 38, el: 47, sun: C('#fff2dc'), sunI: 4.1, hs: C('#cfe3f7'), hg: C('#e0c29c'), hi: 1.75, top: C('#1f7fdc'), hor: C('#c4e4f7'), glow: C('#fff6df'), fog: C('#d2e2ea'), fd: .0036, exp: .92, lit: 0, star: 0, cloud: C('#ffffff') },
  tramonto: { zh: '黄昏', az: -52, el: 17, sun: C('#ffbd84'), sunI: 3.4, hs: C('#c3c6ea'), hg: C('#cfae98'), hi: 1.6, top: C('#4668c0'), hor: C('#ffb47c'), glow: C('#ff8d4d'), fog: C('#ecc4b0'), fd: .0058, exp: .95, lit: .7, star: .08, cloud: C('#ffb893') },
  notte: { zh: '夜晚', az: -40, el: 38, sun: C('#9db8f2'), sunI: 1.25, hs: C('#8ea4e6'), hg: C('#8a6f86'), hi: 2.7, top: C('#122456'), hor: C('#4a63a8'), glow: C('#7f97d6'), fog: C('#1f2d55'), fd: .0062, exp: 1.3, lit: 1, star: 1, cloud: C('#3c4a78') },
};

const SKY_FRAG = /* glsl */`
varying vec3 vD; uniform vec3 top,hor,glow,cloud,sunDir; uniform float star,time,night;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){
  vec3 d=normalize(vD); float y=max(d.y,0.), s=max(dot(d,sunDir),0.);
  vec3 c=mix(hor,top,pow(smoothstep(0.,.75,y),.62));
  c=mix(c,glow,pow(s,6.)*.55*(1.-y*.6)*(1.-night*.6));
  c+=glow*(pow(s,420.)*7.+pow(s,48.)*.32)*(1.-night);
  if(night>.01){ float m=smoothstep(.9991,.9993,s); c+=vec3(1.,.97,.88)*(m*2.4+pow(s,90.)*.22)*night; }
  if(d.y>.015){
    vec2 p=d.xz/(d.y+.16); float f=fbm(p*1.15+time*.006), g=fbm(p*2.6-time*.004+3.);
    float m=smoothstep(.5,.82,f*.72+g*.32)*smoothstep(.015,.2,d.y);
    float lit=smoothstep(.3,.9,fbm(p*1.15+sunDir.xz*.22+time*.006)); 
    c=mix(c,mix(cloud,mix(cloud*.72,hor,.4),lit),m*.86);
    vec2 q=floor(d.xz/(d.y+.35)*150.); float st=step(.9965,h(q))*h(q+3.); c+=st*star*(1.-m)*smoothstep(.05,.3,d.y)*(.65+.35*sin(time*2.+h(q)*60.))*1.4;
  }
  gl_FragColor=vec4(c,1.);
}`;

const GRADE = {
  uniforms: { tDiffuse: { value: null }, t: { value: 0 }, vig: { value: .3 }, warm: { value: .5 }, fade: { value: 0 } },
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: /* glsl */`varying vec2 vUv;uniform sampler2D tDiffuse;uniform float t,vig,warm,fade;
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;float l=dot(c,vec3(.299,.587,.114));
  c=mix(vec3(l),c,.93); c=mix(c,c*vec3(1.035,1.,.955)+vec3(.012,.004,.0),warm); c=mix(c,smoothstep(0.,1.,c),.12);
  vec2 q=vUv-.5;c*=1.-dot(q,q)*vig*1.5; c+=(fract(sin(dot(vUv+t,vec2(12.9898,78.233)))*43758.5453)-.5)*.014;
  gl_FragColor=vec4(mix(c,vec3(.97,.95,.9),fade),1.);}`,
};
const DOF = {
  uniforms: { tDiffuse: { value: null }, tDepth: { value: null }, near: { value: .1 }, far: { value: 500 }, focus: { value: 5 }, amount: { value: 0 }, res: { value: new THREE.Vector2() } },
  vertexShader: GRADE.vertexShader,
  fragmentShader: /* glsl */`varying vec2 vUv;uniform sampler2D tDiffuse,tDepth;uniform float near,far,focus,amount;uniform vec2 res;
  float z(vec2 u){float d=texture2D(tDepth,u).x;return near*far/(far-d*(far-near));}
  float coc(float d){return clamp((d-focus-1.)/(focus*2.2),0.,1.);}
  void main(){float c0=coc(z(vUv));vec4 s=texture2D(tDiffuse,vUv);float w=1.;float R=amount*c0;
  if(R>.3)for(int i=1;i<30;i++){float a=float(i)*2.39996,r=sqrt(float(i)/30.)*R;vec2 u=vUv+vec2(cos(a),sin(a))*r/res;float k=coc(z(u));k=max(k,.02);vec4 q=texture2D(tDiffuse,u);k*=1.+min(3.,dot(q.rgb,vec3(.33)))*.6;s+=q*k;w+=k;}
  gl_FragColor=s/w;}`,
};

export class Engine {
  constructor(canvas, quality = 'high') {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFShadowMap;
    this.r.toneMapping = THREE.NeutralToneMapping;
    this.camera = new THREE.PerspectiveCamera(42, 1, .15, 900);
    this.scene = new THREE.Scene();
    this.time = 0; this.uni = { time: { value: 0 }, lit: { value: 0 }, wind: { value: 1 } };
    this.skyU = { top: { value: C('#fff') }, hor: { value: C('#fff') }, glow: { value: C('#fff') }, cloud: { value: C('#fff') }, sunDir: { value: new THREE.Vector3(0, 1, 0) }, star: { value: 0 }, night: { value: 0 }, time: this.uni.time };
    const skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: this.skyU, fragmentShader: SKY_FRAG, vertexShader: 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}' });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 24), skyMat); this.sky.frustumCulled = false; this.sky.renderOrder = -10;
    this.envScene = new THREE.Scene(); this.envScene.add(new THREE.Mesh(this.sky.geometry, skyMat));
    this.envFloor = new THREE.Mesh(new THREE.CircleGeometry(300, 32).rotateX(-Math.PI / 2).translate(0, -30, 0), new THREE.MeshBasicMaterial({ color: '#8a7763' })); this.envScene.add(this.envFloor);
    this.pmrem = new THREE.PMREMGenerator(this.r);
    this.sun = new THREE.DirectionalLight('#fff', 3); this.sun.castShadow = true; this.sun.shadow.bias = -.0004; this.sun.shadow.normalBias = .045; this.sun.shadow.radius = 2.4;
    this.hemi = new THREE.HemisphereLight('#fff', '#888', 1);
    this.cur = null; this.focus = new THREE.Vector3(); this.shadowSize = 34; this.dof = 0; this.dofDist = 4;
    // 后期链
    this.comp = new EffectComposer(this.r, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }));
    this.ao = new N8AOPass(this.scene, this.camera, 4, 4);
    Object.assign(this.ao.configuration, { aoRadius: 1.5, distanceFalloff: 1, intensity: 2.2, gammaCorrection: false, color: new THREE.Color('#2a1a22') });
    this.bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .28, .7, 1.9);
    this.dofPass = new ShaderPass(DOF); this.grade = new ShaderPass(GRADE); this.smaa = new SMAAPass(4, 4);
    [this.ao, this.dofPass, this.bloom, new OutputPass(), this.grade, this.smaa].forEach(p => this.comp.addPass(p));
    this.setQuality(quality);
    addEventListener('resize', () => this.resize());
  }
  setQuality(q) {
    this.quality = q; const s = { low: 1024, medium: 2048, high: 4096 }[q];
    this.sun.shadow.mapSize.set(s, s); if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    this.ao.setQualityMode({ low: 'Performance', medium: 'Low', high: 'Medium' }[q]); this.ao.configuration.halfRes = q !== 'high';
    this.ao.configuration.intensity = q === 'low' ? 0 : 2.6;
    this.pr = Math.min(devicePixelRatio, { low: 1, medium: 1.25, high: 2 }[q]); this.smaa.enabled = q !== 'low'; this.resize();
  }
  resize() {
    const w = innerWidth, h = innerHeight; this.r.setPixelRatio(this.pr); this.r.setSize(w, h, false); this.comp.setPixelRatio(this.pr); this.comp.setSize(w, h);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.dofPass.uniforms.res.value.set(w, h);
  }
  use(scene) { // 切换到新场景
    this.scene = scene; this.ao.scene = scene; scene.add(this.sky, this.sun, this.sun.target, this.hemi); scene.fog = new THREE.FogExp2('#fff', .004); this.cur && this.apply(this.cur);
  }
  setTime(name, instant = false) {
    const to = TOD[name]; this.tod = name;
    if (instant || !this.cur) { this.cur = snap(to); this.anim = null; this.apply(this.cur, true); }
    else this.anim = { from: snap(this.cur), to, t: 0, env: 0 };
  }
  apply(p, env = true) {
    const a = p.az * Math.PI / 180, e = p.el * Math.PI / 180; this.sunDir = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e));
    this.sun.color.copy(p.sun); this.sun.intensity = p.sunI; this.hemi.color.copy(p.hs); this.hemi.groundColor.copy(p.hg); this.hemi.intensity = p.hi * .62;
    for (const k of ['top', 'hor', 'glow', 'cloud']) this.skyU[k].value.copy(p[k]); this.skyU.sunDir.value.copy(this.sunDir); this.skyU.star.value = p.star; this.skyU.night.value = p.star;
    this.uni.lit.value = p.lit; this.r.toneMappingExposure = p.exp; this.envFloor.material.color.copy(p.hg).multiplyScalar(.7);
    if (this.scene.fog) { this.scene.fog.color.copy(p.fog); this.scene.fog.density = p.fd * (this.fogMul ?? 1); }
    this.bloom.strength = .2 + p.lit * .22;
    if (env) { const old = this.envRT; this.envRT = this.pmrem.fromScene(this.envScene, 0, .1, 1000); if (old) old.dispose(); }
    this.scene.environment = this.envRT.texture; this.scene.environmentIntensity = .8;
  }
  tick(dt) {
    this.time += dt; this.uni.time.value = this.time;
    if (this.anim) {
      const A = this.anim; A.t = Math.min(1, A.t + dt / 2.6); const k = A.t * A.t * (3 - 2 * A.t);
      for (const q in A.to) { const v = A.to[q]; if (typeof v === 'number') this.cur[q] = lerp(A.from[q], v, k); else if (v.isColor) this.cur[q].copy(A.from[q]).lerp(v, k); }
      A.env += dt; const e = A.env > .3 || A.t === 1; if (e) A.env = 0; this.apply(this.cur, e); if (A.t === 1) this.anim = null;
    }
    const S = this.shadowSize, c = this.sun.shadow.camera; if (c.right !== S) { c.left = c.bottom = -S; c.right = c.top = S; c.near = 1; c.far = S * 5 + 60; c.updateProjectionMatrix(); }
    const step = S * 2 / this.sun.shadow.mapSize.x * 8, f = this.focus; // 量化，避免阴影抖动
    this.sun.target.position.set(Math.round(f.x / step) * step, f.y, Math.round(f.z / step) * step);
    this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir, S * 2.4 + 20);
    this.sky.position.copy(this.camera.position);
  }
  render() {
    this.dofPass.enabled = this.dof > .02; const d = this.dofPass.uniforms; d.amount.value = this.dof; d.focus.value = this.dofDist; d.tDepth.value = this.ao.beautyRenderTarget.depthTexture; d.near.value = this.camera.near; d.far.value = this.camera.far;
    this.grade.uniforms.t.value = this.time % 10; this.comp.render();
  }
}
const snap = p => Object.fromEntries(Object.entries(p).map(([k, v]) => [k, v.isColor ? v.clone() : v]));
