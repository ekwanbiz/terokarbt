'use strict';
/* Rajah hiasan slaid tajuk Bab 5 Aplikasi Reka Bentuk Teknologi Kejuruteraan (RBT Tahun 6, SK 5.2 Produk Elektromekanikal). Dimuat SELEPAS ../teras/muka.js.
   viewBox 600×600, warna gelap; ditukar ke mod cerah oleh themed(). Gear (mekanikal) + motor (elektrik) + papan litar (elektronik). */
MUKA['r6-elektro'] = ([c1, c2, c3]) => { const { P, R, L, T, g, PG, C } = MK;
  const gear = (cx, cy, r1, r2, n) => Array.from({ length: n * 4 }, (_, k) => { const t = 2 * Math.PI * k / (n * 4), r = (k % 4 === 1 || k % 4 === 2) ? r2 : r1; return [+(cx + r * Math.cos(t)).toFixed(1), +(cy + r * Math.sin(t)).toFixed(1)]; });
  return g(0, PG(gear(200, 220, 96, 120, 12), c3, .16, 6) + C(200, 220, 34, c3, .3, 6)) +
    g(1, R(330, 140, 170, 110, c1, .2, 22, 6) + R(500, 175, 30, 40, c1, .4, 6, 4) + L(530, 195, 570, 195, c1, 8) + T(415, 195, 'M', c1, 54)) +
    g(2, R(90, 400, 420, 120, c2, .14, 16, 6) + [130, 190, 250].map(x => R(x, 430, 40, 60, c2, .5, 4, 3)).join('') + P('M310 460 H360 L380 430 H440 M330 490 H460', c2, 0, 6)) +
    g(3, C(560, 300, 12, c1, 1, 2) + C(40, 300, 12, c2, 1, 2)); };
