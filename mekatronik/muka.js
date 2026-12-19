'use strict';
/* Rajah hiasan slaid tajuk Bab 1 Aplikasi Teknologi (RBT T3, SK 1.1 Reka Bentuk Mekatronik). Dimuat SELEPAS ../teras/muka.js.
   viewBox 600×600, warna gelap; ditukar ke mod cerah oleh themed(). Gear (mekanikal) + cip (kawalan) + rajah blok I-P-O. */
MUKA['mekatronik'] = ([c1, c2, c3]) => { const { P, R, L, T, g, AR, PG, C, N } = MK;
  const gear = (cx, cy, r1, r2, n) => Array.from({ length: n * 4 }, (_, k) => { const t = 2 * Math.PI * k / (n * 4), r = (k % 4 === 1 || k % 4 === 2) ? r2 : r1; return [+(cx + r * Math.cos(t)).toFixed(1), +(cy + r * Math.sin(t)).toFixed(1)]; });
  const pins = [0, 1, 2].map(k => L(372 + k * 28, 120, 372 + k * 28, 100, c2, 6) + L(372 + k * 28, 236, 372 + k * 28, 256, c2, 6)).join('');
  return g(0, PG(gear(190, 230, 100, 126, 10), c1, .16, 6) + C(190, 230, 40, c1, .3, 6)) +
    g(1, R(340, 120, 116, 116, c2, .25, 16, 6) + R(370, 150, 56, 56, c2, .6, 8, 4) + pins) +
    g(2, P('M290 230 H340 M300 180 L340 150', c3, 0, 6) + C(290, 230, 8, c3, 1, 2)) +
    g(3, R(60, 430, 140, 70, c1, .18, 12, 5) + T(130, 465, 'Input', c1, 26) + AR(204, 465, 236, 465, N, 4) + R(240, 430, 140, 70, c2, .18, 12, 5) + T(310, 465, 'Proses', c2, 26) + AR(384, 465, 416, 465, N, 4) + R(420, 430, 140, 70, c3, .18, 12, 5) + T(490, 465, 'Output', c3, 26)); };
