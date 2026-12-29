import * as THREE from 'three';
import { FREE, STONE, area, dirs, NT } from './mask.js';
const V = THREE.Vector3, Qt = THREE.Quaternion;
const t1 = new V(), t2 = new V(), t3 = new V(), ax = new V();
export const DS = .036;
export const move = (p, h, s) => { ax.crossVectors(p, h).normalize(); const c = Math.cos(s), k = Math.sin(s), px = p.x, py = p.y, pz = p.z; p.set(px * c + h.x * k, py * c + h.y * k, pz * c + h.z * k).normalize(); h.set(h.x * c - px * k, h.y * c - py * k, h.z * c - pz * k); h.addScaledVector(p, -h.dot(p)).normalize(); };
const turn = (h, p, a) => { t3.crossVectors(p, h); const c = Math.cos(a), s = Math.sin(a); h.set(h.x * c + t3.x * s, h.y * c + t3.y * s, h.z * c + t3.z * s); };

// The knife: a point on the fruit with a heading, a blade width, and a few honest rules about where it can go.
export class Cut {
  constructor(mask, rules) { this.m = mask; this.rules = rules; this.serial = 0; this.p = new V(0, 0, 1); this.h = new V(1, 0, 0); this.v = 0; this.active = false; this.nodes = []; this.rail = 0; this.clean = 0; this.time = 0; this.ev = []; this.width = 1; }
  get w() { return this.rules.w; }
  look(q, serialNow) { // 0 skin, 1 already peeled, 2 stone. Ignores the bit just cut.
    const e = this.band ? this.band(q) : q, i = this.m.at(e.x, e.y, e.z); return i === FREE ? 0 : i === STONE ? 2 : i > serialNow - this.guard ? 0 : 1; }
  side(p, h, sg, max) { t1.crossVectors(p, h).multiplyScalar(sg); for (let q = .012; q < max; q += .012) { t2.copy(p).addScaledVector(t1, q).normalize(); const k = this.look(t2, this.serial); if (k) return { d: q, k }; } return { d: max, k: 0 }; }
  clearAhead(p, h, max) { for (let q = .03; q <= max; q += .02) { t2.copy(p).multiplyScalar(Math.cos(q)).addScaledVector(h, Math.sin(q)); const k = this.look(t2, this.serial); if (k) return q; } return max + .001; }
  start(p, dir) {
    this.guard = Math.ceil(2.3 * this.w / DS); this.p.copy(p); this.h.copy(dir).addScaledVector(p, -dir.dot(p)).normalize(); this.active = true; this.nodes = []; this.v = 0; this.serial += 400; this.rail = 0; this.clean = 0; this.len = 0; this.minSide = 0; this.firstSerial = this.serial; this.add(true); }
  // want: direction on the fruit the finger asks for (tangent), amt 0..1 how hard
  step(dt, want, amt) {
    const R = this.rules, w = this.w; this.time += dt; if (!this.active) return;
    let top = R.speed * amt; if (R.speedAt) top *= R.speedAt(this.p, this.h);
    const acc = R.glide ? (amt > .02 ? 1.6 : .55) : 11; this.v += (top - this.v) * (1 - Math.exp(-dt * acc)); if (amt < .02 && this.v < .03) this.v = 0;
    let left = this.v * dt; const minR = w * (R.turn || 1.05) ;
    while (left > 1e-5 && this.active) {
      const s = Math.min(left, .012); left -= s;
      let da = 0; if (want && amt > .02) { const d = t1.copy(want).addScaledVector(this.p, -want.dot(this.p)); if (d.lengthSq() > 1e-6) { d.normalize(); da = Math.atan2(t2.crossVectors(this.h, d).dot(this.p), this.h.dot(d)); } }
      if (R.grain) da += R.grain(this.p, this.h) * .6 * (amt > .02 ? 1 : 0);
      // feel for the edges of earlier cuts, a little ahead of the blade
      t3.copy(this.p); const fp = this._fp || (this._fp = new V()), fh = this._fh || (this._fh = new V()); fp.copy(this.p); fh.copy(this.h); move(fp, fh, .05);
      const far = w * 2.1, A = this.side(fp, fh, 1, far), B = this.side(fp, fh, -1, far); // +1 = left of travel (n×t)
      const near = A.d < B.d ? A : B, sg = A.d < B.d ? 1 : -1; this.rail += ((near.k === 1 && near.d < w * 1.35 && near.d > w * .55 ? 1 : 0) - this.rail) * Math.min(1, s * 14);
      let cap = s / minR;
      if (near.d < far) {
        const goal = w * .98, err = near.d - goal; // negative: too close
        if (err < 0) { da = sg > 0 ? Math.min(da, err / w * 1.5) : Math.max(da, -err / w * 1.5); cap *= 1 + 1.6 * Math.min(1, -err / w * 2); }
        else if (near.k === 1 && Math.abs(da) < .75 && err < w * .8) { const pull = Math.min(.5, err / w * .9) * sg; da = da * .45 + pull * .8; } // settle neatly alongside
      }
      let d = Math.max(-cap, Math.min(cap, da));
      // blocked dead ahead: look for a way round before giving up
      const reach = w * .95, c0 = this.clearAhead(this.p, this.h, reach);
      if (c0 < reach) {
        let best = 0, bs = -1; for (let k = 1; k <= 9; k++) for (const q of [1, -1]) { const a = q * k * .19; fh.copy(this.h); turn(fh, this.p, a); const c = this.clearAhead(this.p, fh, w * 1.7), sc = c - Math.abs(a) * .045 - Math.abs(a - Math.max(-1.5, Math.min(1.5, da))) * .02; if (sc > bs) { bs = sc; best = a; } }
        const gate = this.clearAhead(this.p, this.h, .05);
        if (gate < .05 && bs < w * .75) { this.end(); return; }
        const cap2 = s / (w * .5); d = Math.max(-cap2, Math.min(cap2, best)); if (gate < .045) { this.stuck = (this.stuck || 0) + 1; if (this.stuck > 26) { this.end(); return; } } else this.stuck = 0;
      } else this.stuck = 0;
      turn(this.h, this.p, d); move(this.p, this.h, s); this.len += s;
      const last = this.nodes[this.nodes.length - 1]; if (last.p.angleTo(this.p) >= DS) this.add(false);
    }
  }
  add(first) {
    const w = this.w, n = { p: this.p.clone(), t: this.h.clone(), b: new V().crossVectors(this.p, this.h).normalize(), L: w, R: w, kg: 0, mark: 0, s: this.serial };
    // b points to the left of travel. L reaches along -b (right hand), R along +b (left hand)
    const l = this.side(this.p, this.h, -1, w * 1.85), r = this.side(this.p, this.h, 1, w * 1.85);
    n.L = l.k === 1 ? l.d + .008 : l.k === 2 ? Math.min(w, l.d) : w; n.R = r.k === 1 ? r.d + .008 : r.k === 2 ? Math.min(w, r.d) : w;
    const a = this.nodes[this.nodes.length - 1];
    if (a) { const lim = .022; n.L = Math.max(a.L - lim * 2, Math.min(a.L + lim, n.L)); n.R = Math.max(a.R - lim * 2, Math.min(a.R + lim, n.R));
      t1.crossVectors(a.p, n.p).normalize(); const an = a.p.angleTo(n.p); t2.copy(a.t).applyAxisAngle(t1, an); n.kg = Math.atan2(t3.crossVectors(t2, n.t).dot(n.p), t2.dot(n.t)); n.ds = an; } else { n.L = n.R = w * .35; n.ds = DS; if (this.onNode) this.onNode(n); }
    this.serial++; n.s = this.serial; this.nodes.push(n); n.at = this.time;
    if (a) { // paint a hair wider wherever the neighbour is already bare, so no slivers are left standing
      const g = sg => { const k = (sg > 0 ? n.R : n.L) + .034; t2.copy(n.p).addScaledVector(n.b, sg * k).normalize(); return this.look(t2, this.serial) === 1 ? .034 : 0; }; n.gL = g(-1); n.gR = g(1); this.m.strip({ p: a.p, b: a.b, L: a.L + (a.gL || 0), R: a.R + (a.gR || 0) }, { p: n.p, b: n.b, L: n.L + n.gL, R: n.R + n.gR }, this.rules.tv ? this.rules.tv(this.time) : 0); const got = this.m.mark(a, n, this.serial, this.time, this.bandXZ); if (this.onNode) this.onNode(n); this.ev.push({ k: 'cut', n, got }); if (got < .15 * DS * w) { this.dry = (this.dry || 0) + 1; if (this.dry > 14 && !this.rules.endless) this.end(); } else this.dry = 0; }
    if (this.nodes.length >= (this.rules.maxNodes || 1500)) this.end();
  }
  end() { if (!this.active) return; this.active = false; this.v = 0; this.ev.push({ k: 'end' }); }
}
