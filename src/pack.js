import * as THREE from 'three'; import { move } from './cut.js';
const V = THREE.Vector3; const c1 = new V();
// A peel, folded small enough to keep. Start point, start heading, then for every step: how far, how much it turned, how wide each side.
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
const un64 = s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
export function fold(nodes) {
  const n = nodes.length, u = new Uint8Array(12 + n * 4), d = new DataView(u.buffer), a = nodes[0]; [a.p.x, a.p.y, a.p.z, a.t.x, a.t.y, a.t.z].forEach((v, i) => d.setInt16(i * 2, Math.round(v * 32000)));
  let err = 0; for (let i = 0; i < n; i++) { const q = nodes[i], o = 12 + i * 4, k = q.kg + err, e = Math.max(-127, Math.min(127, Math.round(k / .003))); err = k - e * .003; d.setInt8(o, e); u[o + 1] = Math.min(255, Math.round(q.ds / .0003)); u[o + 2] = Math.min(255, Math.round(q.L * 600)); u[o + 3] = Math.min(255, Math.round(q.R * 600)); } return b64(u); }
export function unfold(s, skip = 1) {
  const u = un64(s), d = new DataView(u.buffer), f = i => d.getInt16(i * 2) / 32000, p = new V(f(0), f(1), f(2)).normalize(), h = new V(f(3), f(4), f(5)); h.addScaledVector(p, -h.dot(p)).normalize(); const n = (u.length - 12) >> 2, out = []; let kg = 0, ds = 0;
  for (let i = 0; i < n; i++) { const o = 12 + i * 4, k = d.getInt8(o) * .003, q = u[o + 1] * .0003; if (i) { move(p, h, q); c1.crossVectors(p, h); const c = Math.cos(k), s = Math.sin(k); h.set(h.x * c + c1.x * s, h.y * c + c1.y * s, h.z * c + c1.z * s).normalize(); } kg += i ? k : 0; ds += q; if (i % skip === 0 || i === n - 1) { out.push({ p: p.clone(), t: h.clone(), b: new V().crossVectors(p, h).normalize(), kg, ds, L: u[o + 2] / 600, R: u[o + 3] / 600 }); kg = 0; ds = 0; } }
  return out; }
// put a kept peel back into a ribbon that can be drawn
export function unroll(r, nodes) { const z = new V(0, 0, 1), o = new V(), t = new V(1, 0, 0); r.n = 0; for (const n of nodes) { o.set(0, 0, 0); r.push(n, o, z, t); } r.widths(1); return r; }
