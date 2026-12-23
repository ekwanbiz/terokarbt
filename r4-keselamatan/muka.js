'use strict';
/* Rajah hiasan slaid tajuk Bab 1 Keselamatan Bengkel (RBT Tahun 4). Dimuat SELEPAS ../teras/muka.js.
   viewBox 600×600, warna gelap; ditukar ke mod cerah oleh themed(). Perisai + tanda amaran + palang pertolongan cemas. */
MUKA['r4-keselamatan'] = ([c1, c2, c3]) => { const { P, R, L, T, C, g, N } = MK;
  return g(0, P('M300 70 L470 130 V260 C470 380 390 460 300 500 C210 460 130 380 130 260 V130 Z', c1, .14, 7)) +
    g(1, P('M230 280 L285 335 L385 220', c1, 0, 16)) +
    g(2, P('M90 520 L150 410 L210 520 Z', c2, .2, 6) + L(150, 450, 150, 485, c2, 8) + C(150, 503, 5, c2, 1, 2)) +
    g(3, R(400, 420, 110, 110, c3, .2, 16, 6) + P('M440 445 h30 v25 h25 v30 h-25 v25 h-30 v-25 h-25 v-30 h25 z', c3, .9, 3)) +
    g(4, T(300, 560, 'SELAMAT DI BENGKEL', N, 24)); };
