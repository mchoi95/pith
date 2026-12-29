// Everything the orchard remembers, kept in this browser only.
const KEY = 'pith.v1'; const blank = () => ({ v: 1, w: {}, book: [], set: { music: 1, fx: 1, calm: 0 }, seen: {}, wind: { n: 0 }, end: 0, t: 0 });
export class Save {
  constructor() { this.d = blank(); try { const s = localStorage.getItem(KEY); if (s) { const o = JSON.parse(s); this.d = { ...blank(), ...o, set: { ...blank().set, ...(o.set || {}) }, wind: { n: 0, ...(o.wind || {}) } }; } } catch (e) { this.off = true; } }
  keep() { const go = () => localStorage.setItem(KEY, JSON.stringify(this.d)); try { go(); return true; } catch (e) { // full: let the oldest, dullest pages go first
      for (let k = 0; k < 12 && this.d.book.length > 6; k++) { const i = this.d.book.findIndex(b => !b.whole && !b.pin); this.d.book.splice(i < 0 ? 0 : i, 1); try { go(); return true; } catch (e2) { } } this.off = true; return false; } }
  w(id) { return this.d.w[id] || (this.d.w[id] = { n: 0, best: 0, st: [] }); } done(id) { return !!(this.d.w[id] && this.d.w[id].n); } has(id, s) { return !!(this.d.w[id] && this.d.w[id].st.includes(s)); }
  give(id, s) { const w = this.w(id); if (w.st.includes(s)) return false; w.st.push(s); return true; }
  page(p) { const b = this.d.book; b.push(p); while (b.length > 72) { const i = b.findIndex(q => !q.whole && !q.pin); b.splice(i < 0 ? 0 : i, 1); } }
  best(id) { let b = null; for (const p of this.d.book) if (p.id === id && (!b || p.whole && !b.whole || p.whole === b.whole && p.len > b.len)) b = p; return b; }
  wipe() { this.d = blank(); try { localStorage.removeItem(KEY); } catch (e) { } }
}
