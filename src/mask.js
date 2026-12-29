import * as THREE from 'three';
// What has been peeled. Two copies: a coarse one the rules can read, and a sharp one the picture is drawn from.
export const F = 96, NT = 6 * F * F;
const dirs = new Float32Array(NT * 3), area = new Float32Array(NT), nb = new Int32Array(NT * 4);
function faceDir(f, u, v) { // same layout the graphics card uses for cube pictures
  switch (f) { case 0: return [1, -v, -u]; case 1: return [-1, -v, u]; case 2: return [u, 1, v]; case 3: return [u, -1, -v]; case 4: return [u, -v, 1]; default: return [-u, -v, -1]; }
}
export function texel(x, y, z) {
  const ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z); let f, s, t, m;
  if (ax >= ay && ax >= az) { m = ax; if (x > 0) { f = 0; s = -z; t = -y; } else { f = 1; s = z; t = -y; } }
  else if (ay >= az) { m = ay; if (y > 0) { f = 2; s = x; t = z; } else { f = 3; s = x; t = -z; } }
  else { m = az; if (z > 0) { f = 4; s = x; t = -y; } else { f = 5; s = -x; t = -y; } }
  const i = Math.min(F - 1, ((s / m + 1) * .5 * F) | 0), j = Math.min(F - 1, ((t / m + 1) * .5 * F) | 0);
  return f * F * F + j * F + i;
}
let totA = 0;
for (let f = 0, o = 0; f < 6; f++) for (let j = 0; j < F; j++) for (let i = 0; i < F; i++, o++) {
  const u = (i + .5) / F * 2 - 1, v = (j + .5) / F * 2 - 1, d = faceDir(f, u, v), l = Math.hypot(d[0], d[1], d[2]);
  dirs[o * 3] = d[0] / l; dirs[o * 3 + 1] = d[1] / l; dirs[o * 3 + 2] = d[2] / l; area[o] = 1 / (l * l * l); totA += area[o];
}
for (let f = 0, o = 0; f < 6; f++) for (let j = 0; j < F; j++) for (let i = 0; i < F; i++, o++) {
  let k = 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const d = faceDir(f, (i + a + .5) / F * 2 - 1, (j + b + .5) / F * 2 - 1); nb[o * 4 + k++] = texel(d[0], d[1], d[2]); }
}
for (let i = 0; i < NT; i++) area[i] *= 4 * Math.PI / totA;
export { dirs, area, nb };
export const FREE = -1, STONE = -2;

export class Mask {
  constructor(renderer, size) {
    this.r = renderer;
    this.id = new Int32Array(NT).fill(FREE);       // which moment of the cut took this patch (FREE = still skin, STONE = cannot be cut)
    this.t = new Float32Array(NT);                 // when it was taken (for skins that grow back)
    this.lost = new Uint8Array(NT);
    this.cut = 0; this.stamp = new Int32Array(NT); this.gen = 0; this.stack = new Int32Array(NT);
    this.rt = new THREE.WebGLCubeRenderTarget(size, { generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
    this.cam = new THREE.CubeCamera(.01, 10, this.rt);
    this.scene = new THREE.Scene(); this.MS = 96;
    const g = this.geo = new THREE.BufferGeometry();
    this.sp = new Float32Array(this.MS * 6 * 3); this.sc = new Float32Array(this.MS * 6 * 3);
    g.setAttribute('position', new THREE.BufferAttribute(this.sp, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('val', new THREE.BufferAttribute(this.sc, 3).setUsage(THREE.DynamicDrawUsage));
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, depthTest: false, depthWrite: false, uniforms: { uBand: { value: new THREE.Vector4(0, 0, -2, 2) } },
      vertexShader: `attribute vec3 val;varying vec3 v,q;uniform vec4 uBand;void main(){v=val;q=position;vec3 p=position;float c=uBand.x,s=uBand.y;if(uBand.z>-1.5||uBand.w<1.5)p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
      fragmentShader: `varying vec3 v,q;uniform vec4 uBand;void main(){float y=normalize(q).y;if(y<uBand.z||y>uBand.w)discard;gl_FragColor=vec4(v,1.);}` }));
    m.frustumCulled = false; this.mesh = m; this.scene.add(m); this.nq = 0;
    this.lowData = Array.from({ length: 6 }, () => new Uint8Array(F * F * 4));
    this.low = new THREE.CubeTexture(this.lowData.map(d => { const t = new THREE.DataTexture(d, F, F); t.needsUpdate = true; return t; }));
    this.low.minFilter = this.low.magFilter = THREE.LinearFilter; this.low.generateMipmaps = false; this.low.format = THREE.RGBAFormat; this.low.needsUpdate = true;
    this.lowDirty = false; this.clear();
  }
  clear() {
    this.id.fill(FREE); this.lost.fill(0); this.cut = 0; this.t.fill(0); this.nq = 0; for (const d of this.lowData) d.fill(0); this.lowDirty = true;
    this._render(true);
  }
  _render(clear) {
    const r = this.r, c = this.cam; if (c.coordinateSystem !== r.coordinateSystem) { c.coordinateSystem = r.coordinateSystem; c.updateCoordinateSystem(); c.updateMatrixWorld(); }
    const old = r.getRenderTarget(), ac = r.autoClear; r.autoClear = false; this.geo.setDrawRange(0, this.nq * 6);
    if (this.nq) { this.geo.attributes.position.needsUpdate = true; this.geo.attributes.val.needsUpdate = true; }
    const cc = r.getClearColor(new THREE.Color()), ca = r.getClearAlpha(); r.setClearColor(0, 1);
    for (let f = 0; f < 6; f++) { r.setRenderTarget(this.rt, f); if (clear) r.clear(true, false, false); if (this.nq) r.render(this.scene, c.children[f]); }
    r.setClearColor(cc, ca); r.setRenderTarget(old); r.autoClear = ac;
  }
  // a: {p,b,L,R} previous slice, n: this slice
  strip(a, n, tv, on = 1, bl = 0) {
    if (this.nq >= this.MS) this.flush();
    const o = this.nq * 18, s = this.sp, w = (q, k, side) => { const x = q.p.x + q.b.x * k, y = q.p.y + q.b.y * k, z = q.p.z + q.b.z * k, l = 1 / Math.hypot(x, y, z); s[side] = x * l; s[side + 1] = y * l; s[side + 2] = z * l; };
    w(a, -a.L, o); w(a, a.R, o + 3); w(n, -n.L, o + 6); w(n, -n.L, o + 9); w(a, a.R, o + 12); w(n, n.R, o + 15);
    for (let i = 0; i < 6; i++) { this.sc[o + i * 3] = on; this.sc[o + i * 3 + 1] = tv; this.sc[o + i * 3 + 2] = bl; } this.nq++;
  }
  flush() { if (this.nq) { this._render(false); this.nq = 0; } if (this.lowDirty) { this.low.images.forEach(i => i.needsUpdate = true); this.low.needsUpdate = true; this.lowDirty = false; } }
  // mark the coarse copy; returns newly freed area
  mark(a, n, serial, time, bandFn) {
    let got = 0; const du = Math.max(2, Math.ceil(a.p.distanceTo(n.p) / .007)), W = Math.max(n.L + n.R, a.L + a.R), dv = Math.ceil(W / .0075);
    for (let i = 0; i <= du; i++) { const f = i / du, L = a.L + (n.L - a.L) * f, R = a.R + (n.R - a.R) * f, px = a.p.x + (n.p.x - a.p.x) * f, py = a.p.y + (n.p.y - a.p.y) * f, pz = a.p.z + (n.p.z - a.p.z) * f, bx = a.b.x + (n.b.x - a.b.x) * f, by = a.b.y + (n.b.y - a.b.y) * f, bz = a.b.z + (n.b.z - a.b.z) * f;
      for (let j = 0; j <= dv; j++) { const k = -L + (L + R) * j / dv; let x = px + bx * k, y = py + by * k, z = pz + bz * k; if (bandFn) { const q = bandFn(x, y, z, f); x = q[0]; z = q[1]; }
        const e = texel(x, y, z); if (this.id[e] === FREE) { this.id[e] = serial; this.t[e] = time; got += area[e]; this.cut += area[e]; }  } }
    return got;
  }
  at(x, y, z) { return this.id[texel(x, y, z)]; }
  get frac() { return this.cut / (4 * Math.PI); }
  setLow(e, ch, v) { this.lowData[(e / (F * F)) | 0][(e % (F * F)) * 4 + ch] = v; this.lowDirty = true; }
  // connected patches of remaining skin
  islands() {
    const g = ++this.gen, st = this.stamp, id = this.id, S = this.stack, out = [];
    for (let i = 0; i < NT; i++) if (id[i] === FREE && st[i] !== g) {
      let sp = 0, A = 0, cx = 0, cy = 0, cz = 0; const list = []; S[sp++] = i; st[i] = g;
      while (sp) { const e = S[--sp]; list.push(e); const a = area[e]; A += a; cx += dirs[e * 3] * a; cy += dirs[e * 3 + 1] * a; cz += dirs[e * 3 + 2] * a; for (let k = 0; k < 4; k++) { const q = nb[e * 4 + k]; if (st[q] !== g && id[q] === FREE) { st[q] = g; S[sp++] = q; } } }
      out.push({ area: A, list, c: new THREE.Vector3(cx, cy, cz).normalize() });
    }
    return out;
  }
  // a little patch comes away by itself (grown by one texel so no hairline of skin is left behind)
  pop(isl, serial) { for (const e of isl.list) { this.id[e] = serial; this.cut += area[e]; this.setLow(e, 0, 255); this.setLow(e, 1, 0); for (let k = 0; k < 4; k++) { const q = nb[e * 4 + k]; if (this.id[q] >= 0) { this.setLow(q, 0, 255); for (let m = 0; m < 4; m++) { const u = nb[q * 4 + m]; if (this.id[u] >= 0) this.setLow(u, 0, 255); } } } } }
  regrow(before) { // skins that heal: give back whatever was taken long enough ago
    let n = 0; for (let i = 0; i < NT; i++) if (this.id[i] >= 0 && this.t[i] < before) { this.id[i] = FREE; this.cut -= area[i]; n++; } return n; }
}
