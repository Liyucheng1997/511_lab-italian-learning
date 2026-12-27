// 水面：平面反射 + 程序波纹 + 菲涅尔
import * as THREE from 'three';
export class Water extends THREE.Mesh {
  constructor(geo, eng, o = {}) {
    const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 0 });
    const tm = new THREE.Matrix4();
    const mat = new THREE.ShaderMaterial({
      fog: true, uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { deep: { value: new THREE.Color(o.deep || '#1d5a5e') }, shal: { value: new THREE.Color(o.shallow || '#4aa39a') }, amp: { value: o.amp ?? 1 }, scale: { value: o.scale ?? 1 }, refl: { value: o.refl ?? 1 }, hor: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3() }, lum: { value: 1 }, shore: { value: o.shore ?? 1e4 }, shoreDir: { value: new THREE.Vector2(...(o.shoreDir || [0, 1])) } }]),
      vertexShader: /* glsl */`uniform mat4 tMat; varying vec4 vR; varying vec3 vW; 
#include <common>
#include <fog_pars_vertex>
void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vR=tMat*w;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,
      fragmentShader: /* glsl */`uniform sampler2D tR; uniform float time,amp,scale,refl,lum,shore; uniform vec2 shoreDir; uniform vec3 deep,shal,hor,sunC,sunDir; varying vec4 vR; varying vec3 vW;
#include <common>
#include <fog_pars_fragment>
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float H(vec2 p){float t=time;return n(p*.55+vec2(t*.22,t*.13))*.9+n(p*1.3+vec2(-t*.3,t*.24))*.45+n(p*3.1+vec2(t*.5,-t*.42))*.2+n(p*7.+vec2(-t*.8,t*.7))*.07;}
void main(){vec2 p=vW.xz*scale;float d=length(cameraPosition-vW),e=.05+d*.002;float a=H(p),nx=(H(p+vec2(e,0.))-a)/e,nz=(H(p+vec2(0.,e))-a)/e;float at=amp/(1.+d*.016);
vec3 N=normalize(vec3(-nx*.16*at,1.,-nz*.16*at)),V=normalize(cameraPosition-vW);float f=.03+.97*pow(1.-max(dot(N,V),0.),4.2);
vec2 uv=vR.xy/vR.w+N.xz*vec2(.32,.5)*min(1.,6./d+.25);vec3 r=mix(hor,texture2D(tR,uv).rgb,refl);
float cr=smoothstep(.6,1.35,a);vec3 b=mix(deep,shal,.2+.55*cr)*lum;vec3 c=mix(b,r,clamp(f*1.05+.06,0.,.94));
float s=pow(max(dot(reflect(-V,N),sunDir),0.),260.);c+=sunC*s*2.2;
float sd=dot(vW.xz,shoreDir)-shore;if(sd>-14.){float w=sin(sd*1.1-time*1.1+n(vW.xz*.5)*3.)*.5+.5;float fo=smoothstep(-5.,-.3,sd)*smoothstep(.62,.95,w*.75+n(vW.xz*2.4+time*.3)*.5);c=mix(c,shal*1.5*lum,smoothstep(-13.,0.,sd)*.45);c=mix(c,vec3(1.)*lum,fo*.8);}
gl_FragColor=vec4(c,1.);
#include <fog_fragment>
}` });
    mat.uniforms.tR = { value: rt.texture }; mat.uniforms.tMat = { value: tm }; mat.uniforms.time = eng.uni.time; geo.rotateX(-Math.PI / 2); super(geo, mat);
    const U = mat.uniforms, vc = new THREE.PerspectiveCamera(), pl = new THREE.Plane(), cp = new THREE.Vector4(), q = new THREE.Vector4(); let last = -1, busy = false; this.receiveShadow = false; this.isWater = true;
    const P = new THREE.Vector3(), L = new THREE.Vector3(), Y = this;
    this.prep = () => { U.hor.value.copy(eng.skyU.hor.value); U.sunC.value.copy(eng.sun.color).multiplyScalar(eng.sun.intensity * .5); U.sunDir.value.copy(eng.sunDir); U.lum.value = .28 + .72 * Math.min(1, eng.sun.intensity / 3.2) * (1 - eng.skyU.star.value * .55); };
    this.onBeforeRender = (r, scene, cam) => {
      if (busy || cam.isOrthographicCamera || last === eng.frame) return; last = eng.frame; Y.prep(); const y = Y.position.y; if (cam.position.y < y || U.refl.value <= 0) return;
      busy = true; const s = r.getDrawingBufferSize(new THREE.Vector2()), k = eng.quality === 'high' ? .5 : .33; if (rt.width !== Math.floor(s.x * k) || rt.height !== Math.floor(s.y * k)) rt.setSize(Math.floor(s.x * k), Math.floor(s.y * k));
      P.setFromMatrixPosition(cam.matrixWorld); cam.getWorldDirection(L); vc.position.set(P.x, 2 * y - P.y, P.z); vc.up.set(0, 1, 0); vc.lookAt(vc.position.x + L.x, vc.position.y - L.y, vc.position.z + L.z); vc.projectionMatrix.copy(cam.projectionMatrix); vc.updateMatrixWorld();
      // 镜像相机：左右翻转由纹理矩阵抵消
      tm.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
      pl.set(new THREE.Vector3(0, 1, 0), -y).applyMatrix4(vc.matrixWorldInverse); cp.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); const pm = vc.projectionMatrix.elements; q.set((Math.sign(cp.x) + pm[8]) / pm[0], (Math.sign(cp.y) + pm[9]) / pm[5], -1, (1 + pm[10]) / pm[14]); cp.multiplyScalar(2 / cp.dot(q)); pm[2] = cp.x; pm[6] = cp.y; pm[10] = cp.z + 1; pm[14] = cp.w;
      const ort = r.getRenderTarget(), au = r.shadowMap.autoUpdate, tmo = r.toneMapping; Y.visible = false; r.shadowMap.autoUpdate = false; r.toneMapping = THREE.NoToneMapping; r.setRenderTarget(rt); r.clear(); r.render(scene, vc); r.setRenderTarget(ort); r.shadowMap.autoUpdate = au; r.toneMapping = tmo; Y.visible = true; busy = false;
    };
  }
}
