// The cut. B is one bar of the marmalade tune; the middle of the trailer changes picture on the bar line.
const save = process.env.SAVE, night = process.env.SAVE_NIGHT || save, B = 240 / 108; let bar = 0;
const W = (w, from, bot, o = {}) => { const n = o.bars || 1, s = { w, save, fx: 1, seed: 7, bar, from, end: from + B * n, bot: { kind: 'wander', seed: 2, ...bot }, ...o }; bar += n; return s; }; const whole = { kind: 'whole' };
const T0 = .12 + 4 * B, T1 = .12 + 8 * B;
module.exports = {
  look: { wait: 1.3, end: 27.1, cut: [[22.4, 22.43], [23.2, 23.23], [24.6, 24.63], [25.6, 25.63], [26.6, 26.63]], bot: whole },
  open: { wait: 1.3, end: T1 + 6 * B, cut: [[0, T0], [T1, T1 + 6 * B]], bot: whole, caps: [[4.6, 8.7, 'Peel it in one piece.'], [T1 + 6.1, T1 + 11.4, 'It sings the way you peeled it.', 84]] },
  cobble: W('cobble', 22.55, {}, { caps: [[22.7, 24.6, 'Every fruit']] }), bells: W('bellweather', 16.6, {}, { caps: [[16.7, 18.7, 'has its own ideas.']] }), frost: W('frost', 15.2), twins: W('twins', 18.9, whole),
  melon: W('melon', 20.6, whole, { bars: 2, caps: [[20.8, 22.6, 'Perfectly ordinary melon.']] }), carousel: W('carousel', 6, whole), lantern: W('lantern', 5.4), onion: W('onion', 20, whole), moss: W('moss', 22), peach: W('peach', 5),
  night: { w: 'night', save, seed: 7, end: 24, cut: [[1.2, 6.4], [18.6, 22.6]], bot: whole, caps: [[2, 6, 'And one of them, you are inside.', 80]] },
  end: { hub: 6, save: night, end: 14, from: 7, nohand: 1, logo: 1 }
};
