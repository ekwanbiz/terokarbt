'use strict';
/* Rajah hiasan slaid tajuk Projek 3 Adiwira Digital (TnD T1). Dimuat SELEPAS ../teras/muka.js.
   viewBox 600×600, warna gelap; ditukar ke mod cerah oleh themed(). */
MUKA['adiwira'] = ([c1, c2, c3]) => { const { P, R, L, T, g, C, AR, N, Dt } = MK;
  const pad = P('M190 300h220c40 0 66 30 72 70l12 80c4 30-18 52-44 52-20 0-32-10-42-28l-18-30H210l-18 30c-10 18-22 28-42 28-26 0-48-22-44-52l12-80c6-40 32-70 72-70z', c2, .14, 6);
  const btn = C(410, 368, 15, c3, .9, 4) + C(444, 400, 15, '#FB923C', .9, 4) + C(376, 400, 15, '#F472B6', .9, 4);
  const blk = (x, y, w, c, s) => R(x, y, w, 46, c, .22, 10, 4) + T(x + 16, y + 23, s, c, 22, 'start', 700);
  return g(0, pad + L(190, 360, 190, 430, c1, 12) + L(155, 395, 225, 395, c1, 12)) + g(1, btn)
    + g(2, blk(70, 70, 230, c3, 'bila diklik') + blk(100, 128, 250, c1, 'ubah SKOR +1'))
    + g(3, P('M430 70l40 40-40 40-40-40z', '#FBBF24', .2, 5) + T(430, 110, '?', '#FBBF24', 30) + AR(430, 150, 430, 210, N, 4) + R(380, 212, 100, 44, N, .12, 22, 4) + T(430, 234, 'TAMAT', N, 18))
    + g(4, Dt(520, 300, '#FBBF24', 9) + Dt(546, 270, '#FBBF24', 6) + Dt(60, 260, c1, 7)); };
