// The cut. B is one bar of the marmalade tune. The middle of the trailer changes picture on the bar line,
// and the music under it is the band playing back the tune from the peel you have just watched.
const save = process.env.SAVE, night = process.env.SAVE_NIGHT || save, B = 240 / 108, SING = 22.54, DROP = SING + 3 * B, T0 = .12 + 4 * B, T1 = .12 + 8 * B; let bar = 0;
const W = (w, from, bot, o = {}) => { const n = o.bars || 1, s = { w, save, fx: 1, seed: 7, bar, from, end: from + B * n, bot: { kind: 'wander', seed: 2, ...bot }, ...o }; bar += n; return s; }, whole = { kind: 'whole' };
const S = {
  open: { wait: 1.3, end: DROP, tail: 10 * B + 3, hush: DROP + 10 * B - .05, cut: [[0, T0], [T1, DROP]], bot: whole, caps: [[4.4, 8.6, 'Peel it in one piece.'], [SING + .9, SING + 5.9, 'It sings the way you peeled it.', 84]] },
  cobble: W('cobble', 22.55, {}, { caps: [[22.65, 24.72, 'Every fruit']] }), bells: W('bellweather', 16.6, {}, { caps: [[16.65, 18.72, 'has its own ideas.']] }), frost: W('frost', 15.2), twins: W('twins', 18.9, whole),
  melon: W('melon', 20.5, whole, { bars: 2, caps: [[22.55, 24.8, 'Perfectly ordinary melon.']] }), carousel: W('carousel', 6, whole), lantern: W('lantern', 5.4), onion: W('onion', 13, whole, { bars: .5 }), moss: W('moss', 5.6, {}, { bars: .5 }), peach: W('peach', 5, {}, { bars: .5 }), whorl: W('whorl', 9, whole, { bars: .5 }),
  night: { w: 'night', save, seed: 7, end: 22.4, cut: [[1.2, 6.4], [18.6, 22.4]], bot: whole, caps: [[2, 6.1, 'And one of them, you are inside.', 80]] },
  end: { hub: 6, save: night, from: 7, end: 14, nohand: 1, logo: 8.1 }
};
// whole frames only, and never drifting off the beat
let T = 0; for (const k in S) { const s = S[k]; s.T = T; s.f = []; for (const [a, b] of s.cut || [[s.from || 0, s.end]]) { s.f.push(Math.round((T + b - a) * 30) - Math.round(T * 30)); T += b - a; } } S.total = T; module.exports = S; Object.defineProperty(S, 'total', { enumerable: false });
