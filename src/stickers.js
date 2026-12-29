// Three stickers a fruit. [id, picture, name, what to do]. The third keeps its mouth shut until you find it; you only get the hint.
export const STICKERS = {
  marmalade: [['one', 'rose', 'In One', 'Peel the whole fruit in a single ribbon.'], ['feat', 'whale', 'One Breath', 'Do it without ever lifting your finger.'], ['secret', 'house', 'Back Where We Started', 'A peel can meet its own beginning.']],
  bellweather: [['one', 'bell', 'In One', 'Peel the whole fruit in a single ribbon.'], ['feat', 'pagoda', 'Full Peal', 'Ring twenty bells with one ribbon.'], ['secret', 'house', 'Somebody at the Door', 'High bell, low bell. Then stop.']],
  cobble: [['one', 'church', 'In One', 'Peel the whole fruit in a single ribbon.'], ['feat', 'man', 'Corker', 'Pop five stones with one ribbon.'], ['secret', 'sheep', 'Knock Knock', 'A stone does not mind being tapped. Three times is polite.']],
  whorl: [['one', 'flower', 'In One', 'Peel the whole fruit in a single ribbon.'], ['feat', 'boat', 'Light Fingers', 'Bare in under half a minute.'], ['secret', 'octo', 'Against the Grain', 'Some people insist on going the hard way, and will not be told.']],
  frost: [['one', 'pine', 'In One', 'Peel the whole fruit in a single ribbon.'], ['feat', 'skater', 'Figure of Eight', 'Curl right round one way, then right round the other, in one ribbon.'], ['secret', 'fish', 'Look, No Hands', 'Let go. It will not mind.']],
  melon: [['one', 'moon', 'In One', 'Peel the whole fruit in a single ribbon.'], ['feat', 'jelly', 'Awfully Rude', 'Poke it in the eye three times.'], ['secret', 'angler', 'Who Blinks First', 'Look at it. Do not move. It cannot keep it up for ever.']],
  twins: [['one', 'bee', 'In One', 'Peel both in a single pair of ribbons.'], ['feat', 'flower', 'Of One Mind', 'Pop three stones with one ribbon.'], ['secret', 'bird', 'Butterfly', 'A small fat wing makes the best butterfly.']],
  moss: [['one', 'shroom', 'In One', 'Peel the whole fruit in a single ribbon.'], ['feat', 'snail', 'Before Breakfast', 'Bare in under half a minute.'], ['secret', 'fern', 'Live and Let Live', 'Start something. Then leave it alone until nobody would ever know.']],
  onion: [['one', 'castle', 'Four in Four', 'Four skins, four ribbons.'], ['feat', 'dino', 'All the Way Down', 'Reach the middle.'], ['secret', 'volcano', 'Ticklish', 'She is not as serious at heart as she looks.']],
  lantern: [['one', 'star', 'In One', 'Peel the whole fruit in a single ribbon.'], ['feat', 'jelly', 'Lamplighter', 'Light all twelve lamps with one ribbon.'], ['secret', 'angler', 'Eyes Adjusted', 'Before you begin, just sit in the dark a while.']],
  peach: [['one', 'carp', 'In One', 'Peel the whole fruit in a single ribbon.'], ['feat', 'tent', 'Gotcha', 'Catch it in the first ten seconds.'], ['secret', 'bunny', 'Good With Animals', 'It is only running because you are.']],
  carousel: [['one', 'flower', 'In One', 'Peel the whole fruit in a single ribbon.'], ['feat', 'bunny', 'Good Seats', 'Bare in six ribbons or fewer.'], ['secret', 'cow', 'Along for the Ride', 'Put your blade in, and let the fruit do the walking.']],
  moon: [['one', 'moon', 'In One', 'Peel the whole fruit in a single ribbon.'], ['feat', 'star', 'By Moonlight', 'Spend less than four seconds in the dark.'], ['secret', 'cow', 'Over the Moon', 'Somebody jumped and did not come down.']],
  night: [['one', 'moon', 'In One', 'Take the whole night down in a single ribbon.'], ['feat', 'star', 'Roll Call', 'Wake every one of your peels.'], ['secret', 'sheep', 'Can’t Sleep', 'Count them.']],
};
export const TOTAL = Object.values(STICKERS).reduce((a, s) => a + s.length, 0);
// watches a stage and calls give(id) the moment something is earned
export function watch(st, give) {
  const id = st.w.id, M = { t: 0, bells: 0, stones: 0, turnL: 0, turnR: 0, eightL: 0, eightR: 0, against: 0, coast: 0, pokes: 0, still: 0, rides: 0, near: 0, taps: 0 }; const has = {}; const g = k => { if (!has[k] && STICKERS[id]) { has[k] = 1; give(k); } };
  st.on('start', () => { M.bells = 0; M.stones = 0; M.run = 0; M.eightL = M.eightR = 0; M.seq = []; M.begun = 1; });
  st.on('bell', b => { M.bells++; (M.seq = M.seq || []).push(b.deg); if (id === 'bellweather' && M.bells >= 20) g('feat'); if (id === 'lantern' && M.bells >= 12) g('feat'); if (id === 'night') { M.woke = (M.woke || 0) + 1; if (M.woke >= st.bells.length) g('feat'); } });
  st.on('stone', () => { if (st.done) return; M.stones++; if (id === 'cobble' && M.stones >= 5) g('feat'); if (id === 'twins' && M.stones >= 3) g('feat'); });
  st.on('tapstone', () => { M.taps++; M.tapT = 0; if (id === 'cobble' && M.taps >= 3) g('secret'); });
  st.on('poke', () => { M.pokes++; if (id === 'melon' && st.eyeHit) { M.eye = (M.eye || 0) + 1; if (M.eye >= 3) g('feat'); } if (id === 'onion' && st.done && st.layer >= 3 && ++M.tick >= 3) g('secret'); }); M.tick = 0;
  st.on('cut', n => { if (id === 'moon' && st.cow && n.p.angleTo(st.cow) < .16) g('secret'); if (n.kg > 0) { M.turnL += n.kg; } else M.turnR -= n.kg; if (id === 'frost') { // a full curl one way, then a full curl back
      if (n.kg > .004) { M.eightL += n.kg; if (M.dirn !== 1) { M.dirn = 1; M.eightL = n.kg; } } else if (n.kg < -.004) { if (M.dirn !== -1) { M.dirn = -1; M.eightR = 0; } M.eightR -= n.kg; } if (M.eightL > 5) M.fullL = st.t; if (M.eightR > 5) M.fullR = st.t; if (M.fullL && M.fullR && Math.abs(M.fullL - M.fullR) < 9) g('feat'); }
    if (id === 'marmalade') { const f = st.cut.nodes[0]; if (st.cut.nodes.length > 60 && f && f.p.angleTo(n.p) < .30) M.met = 1; } });
  st.on('free', (r) => { M.fullL = M.fullR = 0; if (id === 'marmalade' && M.met && st.cut.nodes.length) { const a = st.cut.nodes[0].p, b = st.cut.nodes[st.cut.nodes.length - 1].p; if (a.angleTo(b) < .62) g('secret'); } M.met = 0; if (id === 'bellweather' && M.seq && M.seq.length === 2 && M.seq[0] > M.seq[1]) g('secret'); if (id === 'twins' && r.len > 1.1 && r.len < 3.4) g('secret'); });
  st.on('lump', () => { if (st.t - (M.t0 || 0) < 10 && !st.done) g('feat'); });
  st.on('layer', i => { }); st.on('complete', s => { if (id === 'onion') { g('feat'); if (st.pieces <= 4) g('one'); } else if (s.whole) g('one'); if (id === 'marmalade' && s.whole && s.lifts === 0) g('feat'); if ((id === 'whorl' || id === 'moss') && M.clock < 30) g('feat'); if (id === 'carousel' && st.pieces <= 6) g('feat'); if (id === 'moon' && (st.stats.dark || 0) < 4) g('feat'); });
  st.on('tap', l => { if (id === 'moon' && st.cow && l.angleTo(st.cow) < .15) g('secret'); });
  M.clock = 0; return dt => { const c = st.cut, pt = st.ptr; if (st.pieces || c.active) { if (!st.done && !st.rel) M.clock += dt; } if (!M.t0 && c.active) M.t0 = st.t; if (M.tapT !== undefined && (M.tapT += dt) > 1.4) M.taps = 0;
    if (id === 'whorl' && c.active && c.v > .1) { if (st.grainAt(c.p, c.h) > .8) M.against += dt; else M.against = Math.max(0, M.against - dt * 2); if (M.against > 2.6) g('secret'); }
    if (id === 'frost') { if (c.active && !pt.on && c.v > .25) { M.coast += dt; if (M.coast > 1.5) g('secret'); } else M.coast = 0; }
    if (id === 'melon' && st.eye && st.eye.seen) { const mv = Math.hypot(pt.x - (M.px || 0), pt.y - (M.py || 0)) + (c.active ? c.v : 0); M.px = pt.x; M.py = pt.y; if (mv < .004 && !st.done) { M.still += dt; st.stare = M.still; if (M.still > 9) { g('secret'); st.stareWon = 1; } } else { M.still = 0; st.stare = 0; } }
    if (id === 'moss' && !c.active && !st.rel && st.pieces && !st.done) { if (st.mask.cut < .002) g('secret'); }
    if (id === 'lantern' && !st.pieces && !c.active && !st.done) { M.dark = (M.dark || 0) + dt; if (M.dark > 14) g('secret'); }
    if (id === 'peach' && st.lump && st.lump.on && c.active && c.v < .05 && st.lump.p.angleTo(c.p) < .5) { M.near += dt; if (M.near > 1.2) g('secret'); }
    if (id === 'carousel') { if (c.active && c.v < .04) { const b = Math.max(0, Math.min(6, Math.floor((c.p.y + 1) * 3.5))); M.rides += Math.abs(st.om[b]) * dt; if (M.rides > 1.5) g('secret'); } else M.rides = 0; }
    if (id === 'night' && st.sheep >= 5) g('secret'); };
    
}
