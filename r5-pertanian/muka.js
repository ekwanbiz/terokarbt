'use strict';
/* Rajah hiasan slaid tajuk Bab 7 Teknologi Pertanian (RBT Tahun 5). Dimuat SELEPAS ../teras/muka.js.
   viewBox 600×600, warna gelap; ditukar ke mod cerah oleh themed(). Bangunan bandar + bekas pengairan kendiri + pokok. */
MUKA['r5-pertanian'] = ([c1, c2, c3]) => { const { P, R, L, T, g, PG, C, N } = MK;
  const daun = (x, y, s, c) => P(`M${x} ${y} V${y - 50 * s}`, c, 0, 5) + P(`M${x} ${y - 25 * s} C${x - 38 * s} ${y - 36 * s} ${x - 42 * s} ${y - 70 * s} ${x - 8 * s} ${y - 64 * s} C${x - 3 * s} ${y - 50 * s} ${x} ${y - 38 * s} ${x} ${y - 25 * s}Z`, c, .35, 4) +
    P(`M${x} ${y - 38 * s} C${x + 32 * s} ${y - 56 * s} ${x + 44 * s} ${y - 84 * s} ${x + 10 * s} ${y - 84 * s} C${x + 3 * s} ${y - 68 * s} ${x} ${y - 52 * s} ${x} ${y - 38 * s}Z`, c, .35, 4);
  return g(0, R(40, 120, 110, 380, N, .08, 6, 4) + R(170, 200, 90, 300, N, .08, 6, 4) + [0, 1, 2, 3, 4, 5].map(k => R(60 + (k % 2) * 46, 150 + Math.floor(k / 2) * 90, 26, 34, c2, .3, 3, 2)).join('') + L(20, 500, 580, 500, N, 4)) +
    g(1, PG([[300, 240], [540, 240], [520, 490], [320, 490]], c2, .12, 6) + R(312, 400, 216, 86, c2, .35, 4, 0) + PG([[320, 300], [520, 300], [470, 400], [370, 400]], c3, .25, 5) + R(490, 190, 20, 260, N, .15, 4, 4)) +
    g(2, P('M408 400 q-14 40 -28 84 M432 400 q14 40 28 84', c3, 0, 5)) +
    g(3, daun(380, 302, 1.6, c1) + daun(460, 302, 1.3, c1)); };
