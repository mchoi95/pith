import * as THREE from 'three';
import { FREE, dirs } from './mask.js';
const V = THREE.Vector3; const p = new V(), h = new V(), d = new V(), a = new V(), q = new THREE.Quaternion();
// A pretend thumb. It only uses down / move / up, exactly like a person, so whatever it can do a person can do.
export class Robot {
  constructor(st, o = {}) { this.s = st; this.o = o; this.t = 0; this.mode = 'idle'; this.wait = 0; this.kind = o.kind || 'whole'; this.x = 0; this.y = 0; this.seed = o.seed || 1; this.lead = o.lead || .42; }
  toScreen(v, out) { const s = this.s; a.copy(v).multiplyScalar(s.S).add(s.C); if (s.w.twin) a.addScaledVector(s.tw, s.port ? 1 : -1); a.project(s.cam); out.x = a.x; out.y = a.y; return out; }
  go(x, y, k) { this.x += (x - this.x) * k; this.y += (y - this.y) * k; }
  tick(dt) {
    const s = this.s, c = s.cut; this.t += dt; if (this.wait > 0) { this.wait -= dt; return; } if (s.done || s.rel) { if (s.ptr.on) s.up(); this.mode = 'idle'; return; }
    const o = {};
    if (c.active) {
      if (!s.ptr.on) { this.toScreen(p.copy(c.p).applyQuaternion(s.Q), o); this.x = o.x; this.y = o.y; s.down(o.x, o.y); }
      p.copy(c.p).applyQuaternion(s.Q); h.copy(c.h).applyQuaternion(s.Q); let ang = 0; const t = this.t, sd = this.seed;
      if (this.kind === 'whole') ang = (this.o.dir || 1) * (this.o.hug || 1.0); else if (this.kind === 'wander') ang = 1.1 * Math.sin(t * 1.3 + sd) + .7 * Math.sin(t * .53 + sd * 2); else if (this.kind === 'novice') { ang = .9 * Math.sin(t * .9 + sd) + .8 * Math.sin(t * .37 + sd * 3); }
      d.copy(h).applyAxisAngle(p, ang); a.copy(p).multiplyScalar(Math.cos(this.lead)).addScaledVector(d, Math.sin(this.lead)); this.toScreen(p.copy(a), o); this.go(o.x, o.y, 1 - Math.exp(-dt * 14)); s.move(this.x, this.y); return; }
    // no blade in the skin: find the biggest patch left, roll it into view, and bite
    if (this.mode === 'turn') { const g = this.goal; p.copy(g).applyQuaternion(s.Q); if (p.z > .8 || this.turnT > 3) { s.up(); this.mode = 'idle'; this.wait = .1; return; } this.turnT += dt; const k = dt * 1.7; s.move(s.ptr.x - p.x / Math.hypot(p.x, p.y) * k / s.cam.aspect, s.ptr.y - p.y / Math.hypot(p.x, p.y) * k); return; }
    if (this.mode === 'bite') { this.bt += dt; this.x += .25 * dt * (this.bd || 1); s.move(this.x, this.y); if (this.bt > .6) { s.up(); this.mode = 'idle'; } return; }
    if (s.ptr.on) s.up(); const L = s.mask.islands(); if (!L.length) return; L.sort((x, y) => y.area - x.area); const I = L[0]; let best = null, bs = -9; for (let k = 0; k < 60; k++) { const e = I.list[(Math.random() * I.list.length) | 0]; if (s.mask.id[e] !== FREE) continue; p.set(dirs[e * 3], dirs[e * 3 + 1], dirs[e * 3 + 2]); const w = s.rules.w; let near = 0; for (let j = 0; j < 8; j++) { a.set(Math.sin(j * 2.4), Math.cos(j * 1.7), Math.sin(j * 4.1)).cross(p).normalize().multiplyScalar(w * 1.1).add(p).normalize(); const id = s.mask.at(a.x, a.y, a.z); if (id !== FREE) near++; } const f = a.copy(p).applyQuaternion(s.Q).z; const sc = f * 1.5 - near * .3; if (sc > bs) { bs = sc; best = p.clone(); } }
    if (!best) return; if (this.first === undefined && this.kind === 'whole') { this.first = 1; best.set(0, 0, 1).applyQuaternion(q.copy(s.Q).invert()); const e = s.mask.at(best.x, best.y, best.z); if (e !== FREE) best.set(.35, .2, 1).normalize().applyQuaternion(q.copy(s.Q).invert()); }
    p.copy(best).applyQuaternion(s.Q); if (p.z < .72) { this.goal = best; this.mode = 'turn'; this.turnT = 0; s.down(0, s.port ? -.93 : -.97); if (s.ptr.mode !== 'turn') { s.up(); s.down(.97, .9); } return; }
    this.toScreen(p, o); this.x = o.x; this.y = o.y; s.down(o.x, o.y); this.mode = 'bite'; this.bt = 0; }
}
