import * as THREE from 'three';
import { N3, INK } from './glsl.js';
const V = THREE.Vector3; const SP = [0, 0, 0];
// Cross-section of a strip of peel: skin on top, a pale wall, pith underneath.
const RING = []; { const top = 6, th = 1; for (let i = 0; i <= top; i++) RING.push([-1 + 2 * i / top, 0, 0]); for (let i = 0; i <= 2; i++) RING.push([1, i / 2, 1]); for (let i = 0; i <= top; i++) RING.push([1 - 2 * i / top, 1, 2]); for (let i = 0; i <= 2; i++) RING.push([-1, 1 - i / 2, 1]); }
const RN = RING.length; const geoCache = {};
function ribbonGeo(n) {
  if (geoCache[n]) return geoCache[n]; const g = new THREE.BufferGeometry(), a = new Float32Array(n * RN * 4), idx = new Uint32Array((n - 1) * (RN - 1) * 6);
  for (let i = 0, o = 0; i < n; i++) for (let j = 0; j < RN; j++) { a[o++] = i; a[o++] = RING[j][0]; a[o++] = RING[j][1]; a[o++] = RING[j][2]; }
  let o = 0; for (let i = 0; i < n - 1; i++) for (let j = 0; j < RN - 1; j++) { if ((j === 6 || j === 9 || j === 16)) { } const p = i * RN + j, q = p + 1, r = p + RN, s = r + 1; idx[o++] = p; idx[o++] = q; idx[o++] = r; idx[o++] = q; idx[o++] = s; idx[o++] = r; }
  g.setAttribute('position', new THREE.BufferAttribute(a.subarray(0, n * RN * 3), 3)); g.setAttribute('k', new THREE.BufferAttribute(a, 4)); g.setIndex(new THREE.BufferAttribute(idx, 1)); g.boundingSphere = new THREE.Sphere(new V(), 1e6); return geoCache[n] = g;
}
const vert = /* glsl */`
attribute vec4 k;uniform highp sampler2D uD;uniform float uN1,uTh,uScale,uFlat;uniform vec2 uSlim;uniform vec3 uOff,uMir;uniform vec4 uTaper;
varying vec3 vSkin,vN,vW;varying float vSide,vGlow,vV,vS,vDep;
vec4 T(int i,int r){return texelFetch(uD,ivec2(i,r),0);}
void main(){int i=int(k.x);int m=int(uN1);i=min(i,m);vec4 a=T(i,0),b=T(i,1),c=T(i,2),d=T(i,3);
 vec3 p0=T(max(i-1,0),0).xyz,p1=T(min(i+1,m),0).xyz;vec3 t=normalize(p1-p0+vec3(1e-6));vec3 n=normalize(b.xyz);n=normalize(n-t*dot(n,t));vec3 bi=cross(n,t);
 float fi=float(i),e0=fi/uTaper.x,e1=(float(m)-fi)/uTaper.y;float tp=sqrt(clamp(e0*(2.-min(e0,1.)),.0004,1.));if(e0>=1.)tp=1.;float te=e1>=1.?1.:sqrt(clamp(e1*(2.-e1),.0004,1.));te=mix(1.,te,uTaper.z);tp=mix(1.,tp,uTaper.w);
 float sl=mix(1.,uSlim.x,smoothstep(0.,uSlim.y,float(m)-fi));tp*=sl;float w=(k.y<0.?a.w:b.w)*k.y*tp*te;float w0=(k.y<0.?a.w:b.w)*k.y;
 float th=uTh*(k.z)*min(1.,tp*te*1.4);float cup=w*w*(1.-uFlat)*.42;
 vec3 P=a.xyz+bi*w-n*(th+cup);P*=uMir;P=P*uScale+uOff;
 vec3 N=k.w<.5?normalize(n+bi*w*.8*(1.-uFlat)):(k.w>1.5?-n:bi*sign(k.y));N*=uMir;
 vSkin=c.xyz+d.xyz*w0;vN=N;vW=P;vSide=k.w;vGlow=c.w;vV=k.y;vS=d.w;vDep=k.z;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`;
const frag = /* glsl */`
precision highp float;uniform samplerCube uSkin;uniform vec3 uInk,uPith,uGlowC,uZest;uniform float uTime,uMirror,uShade,uFade;varying vec3 vSkin,vN,vW;varying float vSide,vGlow,vV,vS,vDep;
${INK}${N3}
void main(){vec3 d=normalize(vW-cameraPosition);vec3 N=normalize(vN);if(vSide<.5||vSide>1.5)if(dot(N,d)>0.)N=-N;vec3 L=normalize(vec3(-.5,.75,.65));float df=dot(N,L)*.5+.5;vec3 c;
 vec3 q=normalize(vSkin);float hv=dot(vW,vec3(.36,.8,.2));
 if(vSide<.5){vec4 s=texture(uSkin,q);c=s.rgb;float dark=clamp(1.-df*1.25,0.,1.);c=mix(c,uInk,stripes(hv*26.,dark*.62)*.55);c*=mix(.86,1.05,df);
  c=mix(c,uInk,smoothstep(.93,.985,abs(vV))*.55);float sp=pow(max(dot(reflect(d,N),L),0.),26.);c+=sp*.16;}
 else if(vSide>1.5){float f=nz(q*2.3).r;c=uPith*(.93+.1*f);c=mix(c,mix(uPith,uZest,.45),smoothstep(.55,.8,nz(q*5.1).r)*.35);c*=mix(.72,1.04,df);c=mix(c,mix(uPith,uInk,.5),stripes(hv*22.+f*.6,clamp(.75-df,0.,1.)*.7)*.4);c=mix(c,uZest,smoothstep(.9,1.,abs(vV))*.5);}
 else{c=mix(uZest,uPith,smoothstep(.12,.34,vDep));c*=mix(.8,1.05,df);}
 c=mix(c,uGlowC,clamp(vGlow,0.,1.)*(vSide<.5?.75:.5));c+=uGlowC*max(0.,vGlow-.6)*.5;c=mix(c,uGlowC*0.+c*uShade,1.);
 float g=nz(vec3(gl_FragCoord.xy*.011,.5)).r;c*=.965+.07*g;if(uFade<1.){float n=nz(vec3(gl_FragCoord.xy*.043,.1)).r;if(n>uFade)discard;}
 gl_FragColor=vec4(c,1.);}`;
const shFrag = `uniform vec3 uCol;varying float vSide;void main(){gl_FragColor=vec4(uCol,1.);}`;

export class Ribbon {
  constructor(max, look) {
    this.max = max; this.n = 0; this.d = new Float32Array(max * 4 * 4); this.tex = new THREE.DataTexture(this.d, max, 4, THREE.RGBAFormat, THREE.FloatType); this.tex.needsUpdate = true;
    this.x = new Float32Array(max * 3); this.v = new Float32Array(max * 3); this.nm = new Float32Array(max * 3); this.kg = new Float32Array(max); this.ds = new Float32Array(max); this.glow = new Float32Array(max); this.age = new Float32Array(max);
    this.tx = new Float32Array(max * 3); // target pose
    const u = this.u = { uD: { value: this.tex }, uN1: { value: 0 }, uTh: { value: look.th || .055 }, uScale: { value: 1 }, uFlat: { value: 0 }, uSlim: { value: new THREE.Vector2(1, 10) }, uOff: { value: new V() }, uMir: { value: new V(1, 1, 1) }, uTaper: { value: new THREE.Vector4(12, 6, 0, 1) }, uSkin: { value: look.skin }, uInk: { value: look.ink }, uPith: { value: look.pith }, uZest: { value: look.zest }, uGlowC: { value: look.glow }, uTime: { value: 0 }, uMirror: { value: 0 }, uShade: { value: 1 }, uFade: { value: 1 }, uN: { value: look.noise } };
    this.mat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: vert, fragmentShader: frag, side: THREE.DoubleSide });
    this.mesh = new THREE.Mesh(ribbonGeo(max), this.mat); this.mesh.frustumCulled = false; this.look = look; this.mode = 'peel'; this.T = new V(); this.N = new V(); this.t = 0; this.seed = Math.random() * 100; this.curl = look.curl || .4; this.sgn = 1; this.R = 1; this.inside = false;
    this.group = new THREE.Group(); this.group.add(this.mesh); this.notes = [];
  }
  addMirror() { const u = { ...this.u, uMir: { value: new V(-1, 1, 1) } }; const m = new THREE.Mesh(this.mesh.geometry, new THREE.ShaderMaterial({ uniforms: u, vertexShader: vert, fragmentShader: frag, side: THREE.DoubleSide })); m.frustumCulled = false; this.mirU = u; this.mesh2 = m; this.group.add(m); }
  addShadow(col) { const u = { ...this.u, uCol: { value: col } }; this.shU = { ...u, uOff: { value: new V() } }; const m = this.shadow = new THREE.Mesh(this.mesh.geometry, new THREE.ShaderMaterial({ uniforms: this.shU, vertexShader: vert, fragmentShader: shFrag, side: THREE.DoubleSide, depthWrite: false })); m.frustumCulled = false; m.renderOrder = -5; m.visible = false; this.group.add(m); if (this.mirU) { this.shU2 = { ...this.mirU, uCol: { value: col }, uOff: this.shU.uOff }; const m2 = this.shadow2 = new THREE.Mesh(this.mesh.geometry, new THREE.ShaderMaterial({ uniforms: this.shU2, vertexShader: vert, fragmentShader: shFrag, side: THREE.DoubleSide, depthWrite: false })); m2.frustumCulled = false; m2.renderOrder = -5; m2.visible = false; this.group.add(m2); } }
  // node from the knife. w: world position/frames
  push(node, P, N, T) {
    if (this.n >= this.max) return; const i = this.n++, d = this.d, M = this.max; this.setRest(i, node); this.x.set([P.x, P.y, P.z], i * 3); this.nm.set([N.x, N.y, N.z], i * 3); this.v.fill(0, i * 3, i * 3 + 3); this.age[i] = 0; this.glow[i] = 1.; }
  setRest(i, node) { const d = this.d, M = this.max; this.kg[i] = node.kg; this.ds[i] = node.ds; let o = i * 4; d[o + 3] = node.L * this.R; o += M * 4; d[o + 3] = node.R * this.R; o += M * 4; d[o] = node.p.x; d[o + 1] = node.p.y; d[o + 2] = node.p.z; o += M * 4; d[o] = node.b.x / this.R; d[o + 1] = node.b.y / this.R; d[o + 2] = node.b.z / this.R; d[o + 3] = i; }
  // live end follows the knife exactly; the rest is a springy strip that remembers how it was cut
  peel(dt, P, N, T, tipDs, wind, time) {
    const n = this.n; if (!n) return; const x = this.x, v = this.v, nm = this.nm, R = this.R; this.t += dt;
    let Tx = T.x, Ty = T.y, Tz = T.z, Nx = N.x, Ny = N.y, Nz = N.z, Px = P.x, Py = P.y, Pz = P.z; let back = tipDs;
    const k60 = dt * 60, damp = Math.exp(-dt * 4.2), ins = this.inside ? -1 : 1;
    for (let i = n - 1; i >= 0; i--) {
      const ds = (i === n - 1 ? tipDs : this.ds[i + 1]) * R; back += ds / R; this.age[i] += dt;
      const lift = Math.min(1, Math.max(0, (back - .03) / .3)), sm = lift * lift * (3 - 2 * lift);
      const rough = Math.sin(i * .11 + this.seed) * .5 + Math.sin(i * .043 + this.seed * 2.) * .5;
      const rel = Math.min(1, Math.max(0, (back - .22) / .35));
      const kn = (-ins * (1 - sm) + sm * (1 / this.curl) * .9 * (1 - rel)) / R; const kg = (i === n - 1 ? 0 : this.kg[i + 1] / (this.ds[i + 1] || 1)) / R * ins * (1 - .8 * rel);
      let Bx = Ny * Tz - Nz * Ty, By = Nz * Tx - Nx * Tz, Bz = Nx * Ty - Ny * Tx;
      let ux = Tx - ds * (kn * Nx + kg * Bx), uy = Ty - ds * (kn * Ny + kg * By), uz = Tz - ds * (kn * Nz + kg * Bz); let l = 1 / Math.hypot(ux, uy, uz); ux *= l; uy *= l; uz *= l;
      if (this.stream && back > .16) { const S = this.stream(back + .3, SP), rr = Math.hypot(Px, Py, Pz) || 1; let dx = S[0] - Px, dy = S[1] - Py, dz = S[2] - Pz, q = 1 / (Math.hypot(dx, dy, dz) || 1); const o_ = this.inside ? 0 : Math.max(0, 1.62 * R - rr) * 4.2 / R * Math.max(0, 1.3 - back); dx = dx * q + Px / rr * o_; dy = dy * q + Py / rr * o_; dz = dz * q + Pz / rr * o_; q = ds / R * 5.2 * Math.min(1, (back - .16) / .3); ux -= dx * q; uy -= dy * q; uz -= dz * q; l = 1 / Math.hypot(ux, uy, uz); ux *= l; uy *= l; uz *= l; }
      let nx = Nx + ds * kn * Tx, ny = Ny + ds * kn * Ty, nz = Nz + ds * kn * Tz;
      let gx = Px - ds * ux, gy = Py - ds * uy, gz = Pz - ds * uz; const o = i * 3;
      if (this.stream && back > .5) { const S = this.stream(back, SP), q = .55 * Math.min(1, (back - .5) / .8); gx += (S[0] - gx) * q; gy += (S[1] - gy) * q; gz += (S[2] - gz) * q; }
      if (back < .05) { x[o] = gx; x[o + 1] = gy; x[o + 2] = gz; v[o] = v[o + 1] = v[o + 2] = 0; }
      else {
        const ox = x[o], oy = x[o + 1], oz = x[o + 2]; const f = Math.min(1, back * .6);
        v[o] = v[o] * damp + wind.x * f * dt; v[o + 1] = v[o + 1] * damp + wind.y * f * dt; v[o + 2] = v[o + 2] * damp + wind.z * f * dt;
        let ax = ox + v[o] * dt, ay = oy + v[o + 1] * dt, az = oz + v[o + 2] * dt; const st = 1 - Math.pow(1 - (back < .4 ? .7 : back < 1.6 ? .42 : .3), k60);
        ax += (gx - ax) * st; ay += (gy - ay) * st; az += (gz - az) * st;
        if (!this.inside) { const r = Math.hypot(ax, ay, az), mr = R * 1.03; if (r < mr && back > .12) { const q = mr / r; ax *= q; ay *= q; az *= q; } }
        let dx = Px - ax, dy = Py - ay, dz = Pz - az; const e = ds / (Math.hypot(dx, dy, dz) || 1); ax = Px - dx * e; ay = Py - dy * e; az = Pz - dz * e;
        const iv = 1 / Math.max(dt, .004); v[o] += ((ax - ox) * iv - v[o]) * .55; v[o + 1] += ((ay - oy) * iv - v[o + 1]) * .55; v[o + 2] += ((az - oz) * iv - v[o + 2]) * .55;
        const vm = Math.hypot(v[o], v[o + 1], v[o + 2]); if (vm > 9) { const q = 9 / vm; v[o] *= q; v[o + 1] *= q; v[o + 2] *= q; }
        x[o] = ax; x[o + 1] = ay; x[o + 2] = az;
      }
      Tx = (Px - x[o]) / ds; Ty = (Py - x[o + 1]) / ds; Tz = (Pz - x[o + 2]) / ds;
      const tw = 1 - Math.pow(.35, k60); nx = nm[o] + (nx - nm[o]) * tw; ny = nm[o + 1] + (ny - nm[o + 1]) * tw; nz = nm[o + 2] + (nz - nm[o + 2]) * tw;
      const dn = nx * Tx + ny * Ty + nz * Tz; nx -= dn * Tx; ny -= dn * Ty; nz -= dn * Tz; l = 1 / (Math.hypot(nx, ny, nz) || 1); nm[o] = Nx = nx * l; nm[o + 1] = Ny = ny * l; nm[o + 2] = Nz = nz * l;
      Px = x[o]; Py = x[o + 1]; Pz = x[o + 2]; this.glow[i] *= Math.exp(-dt * 7);
    }
    this.upload(P, N, null);
  }
  // inside the night there is no room for physics: the strip is carried round you on a smooth path
  carry(P, N, Q, tip) { const n = this.n, x = this.x, nm = this.nm, R = this.R, p = new V(), g = new V(); let back = tip; this.u.uSlim.value.set(.20, 30);
    for (let i = n - 1; i >= 0; i--) { back += i === n - 1 ? 0 : this.ds[i + 1]; const o = i * 3, k = Math.min(1, Math.max(0, (back - .04) / 1.05)), w = k * k * (3 - 2 * k); let sx = 0, sy = 0, sz = 0, mx = 0, my = 0, mz = 1; if (w < 1) { const d = this.d, q = this.max * 8 + i * 4; p.set(d[q], d[q + 1], d[q + 2]).applyQuaternion(Q); mx = -p.x; my = -p.y; mz = -p.z; sx = p.x * R; sy = p.y * R; sz = p.z * R; } const S = this.stream(back, SP), l = Math.hypot(S[0], S[1]) || 1; x[o] = sx + (S[0] - sx) * w; x[o + 1] = sy + (S[1] - sy) * w; x[o + 2] = sz + (S[2] - sz) * w - Math.sin(w * Math.PI) * .5; g.set(mx + (-S[0] / l - mx) * w, my + (-S[1] / l - my) * w, mz + (-.55 - mz) * w).normalize(); nm[o] = g.x; nm[o + 1] = g.y; nm[o + 2] = g.z; this.glow[i] *= .9; }
    this.upload(P, N, null); }
  // the true flat shape of this strip: what you would see if you pressed it under glass
  flatten() {
    const n = this.n, o = new Float32Array(n * 2); let a = 0, x = 0, y = 0; for (let i = 0; i < n; i++) { o[i * 2] = x; o[i * 2 + 1] = y; if (i < n - 1) { a += this.kg[i + 1] * (this.inside ? -1 : 1); const d = this.ds[i + 1] * this.R; x += Math.cos(a) * d; y += Math.sin(a) * d; } } return o; }
  // lay it on the page, turned to suit the screen. returns the fitted scale
  layout(w, h, cx, cy, z, half) {
    const f = this.flatten(), n = this.n; let mx = 0, my = 0; for (let i = 0; i < n; i++) { mx += f[i * 2]; my += f[i * 2 + 1]; } mx /= n; my /= n;
    let best = null; const W0 = .2 * this.R;
    for (let k = 0; k < 36; k++) { const a = k / 36 * Math.PI * (half ? 2 : 1), c = Math.cos(a), s = Math.sin(a); let x0 = 9e9, x1 = -9e9, y0 = 9e9, y1 = -9e9; for (let i = 0; i < n; i += 3) { const X = f[i * 2] * c - f[i * 2 + 1] * s, Y = f[i * 2] * s + f[i * 2 + 1] * c; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; } x0 -= W0; x1 += W0; y0 -= W0; y1 += W0; const sc = half ? Math.min(w / 2 / (x1 - x0), h / (y1 - y0)) : Math.min(w / (x1 - x0), h / (y1 - y0)); const hx = (f[(n - 1) * 2] * s + f[(n - 1) * 2 + 1] * c - (y0 + y1) / 2) / (y1 - y0); const q = sc * (1 + .1 * hx); if (!best || q > best.q) best = { q, sc, a, x0, x1, y0, y1 }; }
    const c = Math.cos(best.a), s = Math.sin(best.a), sc = this.pressScale = Math.min(best.sc, 1.15), mX = half ? best.x0 : (best.x0 + best.x1) / 2, mY = (best.y0 + best.y1) / 2; this.pressA = best.a;
    for (let i = 0; i < n; i++) { const X = f[i * 2] * c - f[i * 2 + 1] * s, Y = f[i * 2] * s + f[i * 2 + 1] * c; this.tx[i * 3] = (X - mX) * sc + cx; this.tx[i * 3 + 1] = (Y - mY) * sc + cy; this.tx[i * 3 + 2] = z + i * .00035; }
    return sc; }
  // k 0..1: from wherever it was to flat on the page
  press(dt, k) {
    const n = this.n, x = this.x, v = this.v, t = this.tx, nm = this.nm; this.t += dt; const S = this.scale = (this.scale || 1) + ((this.pressScale) - (this.scale || 1)) * (1 - Math.exp(-dt * 5)); const st = 26 * k * k, da = Math.exp(-dt * (2.2 + 7 * k));
    for (let i = 0; i < n; i++) { const o = i * 3, lag = Math.max(0, Math.min(1, k * 1.9 - .9 * (n - 1 - i) / n)); const s2 = st * lag; for (let q = 0; q < 3; q++) { const a = (t[o + q] - x[o + q]) * s2 + (q === 1 ? -.7 * (1 - lag) : 0); v[o + q] = (v[o + q] + a * dt) * da; x[o + q] += v[o + q] * dt; } const e = 1 - Math.exp(-dt * 6 * lag); nm[o] += (0 - nm[o]) * e; nm[o + 1] += (0 - nm[o + 1]) * e; nm[o + 2] += (1 - nm[o + 2]) * e; this.glow[i] *= Math.exp(-dt * 3.2); }
    this.u.uFlat.value += (1 - this.u.uFlat.value) * (1 - Math.exp(-dt * 4)); this.upload(); }
  // swim: the head goes where it likes, the body follows with a wriggle
  swim(dt, H, up, wig = 1) {
    const n = this.n, x = this.x, nm = this.nm, S = this.scale || 1; this.t += dt; this.u.uFlat.value += (.35 - this.u.uFlat.value) * (1 - Math.exp(-dt * 1.5));
    let o = (n - 1) * 3; const px = x[o], py = x[o + 1], pz = x[o + 2]; x[o] = H.x; x[o + 1] = H.y; x[o + 2] = H.z; this.glow[n - 1] *= Math.exp(-dt * 3.2);
    const pull = 1 - Math.exp(-dt * 5);
    for (let i = n - 2; i >= 0; i--) {
      o = i * 3; const q = o + 3, ds = this.ds[i + 1] * S * this.R; let dx = x[q] - x[o], dy = x[q + 1] - x[o + 1], dz = x[q + 2] - x[o + 2]; const l = Math.hypot(dx, dy, dz) || 1e-5; dx /= l; dy /= l; dz /= l;
      // sideways wave travelling down the body, across the flat of the peel
      const b = (n - 1 - i) * this.ds[i + 1] * this.R, w = Math.sin(b * 2.3 / S * .55 - this.t * 4.6 + this.seed) * .055 * wig * Math.min(1, b * .8) * S; const nx = nm[q], ny = nm[q + 1], nz = nm[q + 2]; dx += nx * w * .5; dy += ny * w * .5; dz += nz * w * .5;
      if (i < n - 2) { const r = q + 3; let ex = x[r] - x[q], ey = x[r + 1] - x[q + 1], ez = x[r + 2] - x[q + 2]; const el = 1 / (Math.hypot(ex, ey, ez) || 1); const kk = .02; dx += ex * el * kk * 3; dy += ey * el * kk * 3; dz += ez * el * kk * 3; }
      const e = ds / (Math.hypot(dx, dy, dz) || 1); x[o] = x[q] - dx * e; x[o + 1] = x[q + 1] - dy * e; x[o + 2] = x[q + 2] - dz * e;
      this.glow[i] *= Math.exp(-dt * 3.2);
    }
    // carry the flat of the peel along smoothly, leaning towards the viewer so the map stays readable
    let nx = up.x, ny = up.y, nz = up.z; for (let i = n - 1; i >= 0; i--) { o = i * 3; const a = Math.max(0, i - 1) * 3, b = Math.min(n - 1, i + 1) * 3; let tx = x[b] - x[a], ty = x[b + 1] - x[a + 1], tz = x[b + 2] - x[a + 2]; let l = 1 / (Math.hypot(tx, ty, tz) || 1); tx *= l; ty *= l; tz *= l; const tw = Math.sin(i * .045 + this.t * .9) * .5; let gx = up.x + tw * .4, gy = up.y + tw * .6, gz = up.z; let d = nx * tx + ny * ty + nz * tz; nx -= d * tx; ny -= d * ty; nz -= d * tz; d = gx * tx + gy * ty + gz * tz; gx -= d * tx; gy -= d * ty; gz -= d * tz; nx += gx * .08; ny += gy * .08; nz += gz * .08; l = 1 / (Math.hypot(nx, ny, nz) || 1); nx *= l; ny *= l; nz *= l; const e = 1 - Math.exp(-dt * 7); nm[o] += (nx - nm[o]) * e; nm[o + 1] += (ny - nm[o + 1]) * e; nm[o + 2] += (nz - nm[o + 2]) * e; }
    this.upload(); }
  upload(P, N) {
    const n = this.n, d = this.d, M = this.max * 4, x = this.x, nm = this.nm, S = this.mode === 'peel' ? 1 : (this.scale || 1); let m = n;
    for (let i = 0; i < n; i++) { const o = i * 4, q = i * 3; d[o] = x[q]; d[o + 1] = x[q + 1]; d[o + 2] = x[q + 2]; d[M + o] = nm[q]; d[M + o + 1] = nm[q + 1]; d[M + o + 2] = nm[q + 2]; d[M * 2 + o + 3] = this.glow[i]; if (S !== this._S) { } }
    if (P && n < this.max) { const o = n * 4; for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++) d[M * r + o + q] = d[M * r + o - 4 + q]; d[o] = P.x; d[o + 1] = P.y; d[o + 2] = P.z; d[M + o] = N.x; d[M + o + 1] = N.y; d[M + o + 2] = N.z; m = n + 1; if (this.tip) { d[o + 3] = this.tip.L * this.R; d[M + o + 3] = this.tip.R * this.R; d[M * 2 + o] = this.tip.p.x; d[M * 2 + o + 1] = this.tip.p.y; d[M * 2 + o + 2] = this.tip.p.z; d[M * 3 + o] = this.tip.b.x / this.R; d[M * 3 + o + 1] = this.tip.b.y / this.R; d[M * 3 + o + 2] = this.tip.b.z / this.R; } }
    this.u.uN1.value = m - 1; this.mesh.geometry.drawRange.start = 0; this.mesh.visible = m > 2; this.count = (m - 1) * (RN - 1) * 6; this.tex.needsUpdate = true; }
  widths(S) { if (this._S === S) return; const r = S / (this._S || 1), d = this.d, M = this.max * 4; for (let i = 0; i < this.n; i++) { d[i * 4 + 3] *= r; d[M + i * 4 + 3] *= r; } for (let i = 0; i < this.n; i++) for (let q = 0; q < 3; q++) d[M * 3 + i * 4 + q] /= r; this._S = S; this.u.uTh.value *= r; }
  headFrame(P, T, N, back = 2) { const i = (this.n - 1) * 3, j = Math.max(0, this.n - 1 - back * 2) * 3, x = this.x, k = Math.max(0, this.n - 1 - back) * 3; P.set(x[k], x[k + 1], x[k + 2]); T.set(x[i] - x[j], x[i + 1] - x[j + 1], x[i + 2] - x[j + 2]).normalize(); N.set(this.nm[k], this.nm[k + 1], this.nm[k + 2]).normalize(); }
  dispose() { this.tex.dispose(); this.mat.dispose(); this.mesh2 && this.mesh2.material.dispose(); this.shadow && this.shadow.material.dispose(); this.shadow2 && this.shadow2.material.dispose(); this.group.removeFromParent(); }
}
