import * as THREE from 'three';
// One small tiling block of noise, built at start-up. R: clouds  G: distance to nearest cell  B: distance to cell wall  A: cell id
export function makeNoise(S = 64) {
  const d = new Uint8Array(S * S * S * 4);
  let seed = 1234567; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const lat = (n) => { const a = new Float32Array(n * n * n); for (let i = 0; i < a.length; i++) a[i] = rnd(); return a; };
  const oct = [[4, .5, lat(4)], [8, .28, lat(8)], [16, .15, lat(16)], [32, .07, lat(32)]];
  const C = 6, cx = [], id = []; for (let i = 0; i < C * C * C; i++) { cx.push([.1 + .8 * rnd(), .1 + .8 * rnd(), .1 + .8 * rnd()]); id.push(rnd()); }
  const sm = t => t * t * (3 - 2 * t);
  let o = 0;
  for (let z = 0; z < S; z++) for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let v = 0;
    for (const [n, a, L] of oct) {
      const X = x / S * n, Y = y / S * n, Z = z / S * n, xi = X | 0, yi = Y | 0, zi = Z | 0, fx = sm(X - xi), fy = sm(Y - yi), fz = sm(Z - zi);
      const x1 = (xi + 1) % n, y1 = (yi + 1) % n, z1 = (zi + 1) % n, g = (a, b, c) => L[(c * n + b) * n + a];
      const p = (g(xi, yi, zi) * (1 - fx) + g(x1, yi, zi) * fx) * (1 - fy) + (g(xi, y1, zi) * (1 - fx) + g(x1, y1, zi) * fx) * fy;
      const q = (g(xi, yi, z1) * (1 - fx) + g(x1, yi, z1) * fx) * (1 - fy) + (g(xi, y1, z1) * (1 - fx) + g(x1, y1, z1) * fx) * fy;
      v += a * (p * (1 - fz) + q * fz);
    }
    const X = x / S * C, Y = y / S * C, Z = z / S * C, xi = X | 0, yi = Y | 0, zi = Z | 0; let a = 9, b = 9, k = 0;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let l = -1; l <= 1; l++) {
      const q = (((zi + l + C) % C) * C + (yi + j + C) % C) * C + (xi + i + C) % C, c = cx[q];
      const dx = xi + i + c[0] - X, dy = yi + j + c[1] - Y, dz = zi + l + c[2] - Z, e = dx * dx + dy * dy + dz * dz;
      if (e < a) { b = a; a = e; k = q; } else if (e < b) b = e;
    }
    a = Math.sqrt(a); b = Math.sqrt(b);
    d[o++] = Math.max(0, Math.min(255, (v - .5) * 1.7 * 255 + 127)); d[o++] = Math.min(255, a * 235); d[o++] = Math.min(255, (b - a) * 300); d[o++] = id[k] * 255;
  }
  const t = new THREE.Data3DTexture(d, S, S, S); t.format = THREE.RGBAFormat; t.minFilter = t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.needsUpdate = true; return t;
}
