'use strict';
/* Rajah hiasan slaid tajuk Bab 6 Reka Bentuk Pengaturcaraan (RBT Tahun 5). Dimuat SELEPAS ../teras/muka.js.
   viewBox 600×600, warna gelap; ditukar ke mod cerah oleh themed(). Carta alir ringkas + papan mikropengawal + LED. */
MUKA['r5-kod'] = ([c1, c2, c3]) => { const { P, R, L, T, g, AR, PG, C, N } = MK;
  return g(0, R(90, 40, 200, 60, c1, .2, 30, 5) + T(190, 70, 'MULA', c1, 26) + AR(190, 104, 190, 140, N, 4) +
      PG([[190, 145], [290, 215], [190, 285], [90, 215]], c2, .18, 5) + T(190, 215, 'Syarat?', c2, 24) + AR(190, 289, 190, 330, N, 4) +
      R(90, 335, 200, 60, c3, .18, 6, 5) + T(190, 365, 'Proses', c3, 24) + AR(190, 399, 190, 435, N, 4) + R(90, 440, 200, 60, c1, .2, 30, 5) + T(190, 470, 'TAMAT', c1, 26) +
      P('M290 215 H330 V120 H195', N, 0, 4)) +
    g(1, R(350, 250, 200, 150, c2, .22, 16, 6) + R(410, 290, 80, 70, c2, .55, 6, 4) + [0, 1, 2, 3, 4].map(k => L(370 + k * 40, 250, 370 + k * 40, 228, c2, 6)).join('')) +
    g(2, C(400, 140, 30, c3, .5, 5) + C(480, 140, 30, c1, .5, 5) + L(400, 170, 400, 228, c3, 5) + L(480, 170, 480, 228, c1, 5)) +
    g(3, R(360, 450, 180, 46, c1, .9, 10, 0) + T(450, 473, 'forever', '#FFFFFF', 22) + R(380, 500, 160, 40, c3, .9, 10, 0) + T(460, 520, 'set pin', '#FFFFFF', 20)); };
