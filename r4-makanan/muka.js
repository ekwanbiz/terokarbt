'use strict';
/* Rajah hiasan slaid tajuk Bab 5 Reka Bentuk Makanan (RBT Tahun 4, SK 5.1). Dimuat SELEPAS ../teras/muka.js.
   viewBox 600×600, warna gelap; ditukar ke mod cerah oleh themed(). Pinggan + roti bermuka + tembikai bintang + penekap. */
MUKA['r4-makanan'] = ([c1, c2, c3]) => { const { P, R, L, T, g, C, N, PG, reg } = MK;
  const star = (cx, cy, r1, r2) => reg(cx, cy, r1, 10).map((p, k) => k % 2 ? reg(cx, cy, r2, 10)[k] : p);
  return g(0, C(300, 300, 230, N, .08, 6) + C(300, 300, 180, N, 0, 3)) +
    g(1, C(300, 250, 95, c2, .25, 8) + C(262, 232, 17, c1, .9, 3) + C(338, 232, 17, c1, .9, 3) + P('M258 285 Q300 320 342 285', c2, 0, 7)) +
    g(2, PG(star(190, 420, 62, 30), c1, .3, 6) + PG(star(300, 450, 64, 31), c1, .3, 6) + PG(star(410, 420, 62, 30), c1, .3, 6)) +
    g(3, R(470, 60, 100, 100, c3, .15, 50, 6) + T(520, 190, 'tekap', c3, 26) + L(80, 90, 160, 170, N, 8) + R(56, 60, 40, 70, N, .3, 10, 4)); };
