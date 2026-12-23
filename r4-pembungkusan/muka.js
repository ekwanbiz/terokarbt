'use strict';
/* Rajah hiasan slaid tajuk Bab 4 Reka Bentuk Pembungkusan (RBT Tahun 4). Dimuat SELEPAS ../teras/muka.js.
   viewBox 600×600, warna gelap; ditukar ke mod cerah oleh themed(). Kotak (pembungkusan) + botol + label + bentangan kotak. */
MUKA['r4-pembungkusan'] = ([c1, c2, c3]) => { const { P, R, L, T, g, C, N } = MK;
  return g(0, P('M90 170 L230 130 L330 170 L190 214 Z', c1, .3, 6) + P('M90 170 V330 L190 380 V214 Z', c1, .16, 6) + P('M190 214 V380 L330 330 V170 Z', c1, .08, 6) + R(214, 250, 90, 50, c1, .3, 6, 4)) +
    g(1, P('M420 120 H470 V160 Q510 180 510 230 V380 Q510 396 494 396 H396 Q380 396 380 380 V230 Q380 180 420 160 Z', c2, .16, 6) + R(414, 96, 62, 26, c2, .5, 6, 5) + R(396, 260, 98, 70, c2, .3, 6, 4)) +
    g(2, R(80, 440, 90, 70, c3, .12, 2, 4) + R(170, 440, 60, 70, c3, .12, 2, 4) + R(230, 440, 90, 70, c3, .12, 2, 4) + R(320, 440, 60, 70, c3, .12, 2, 4) + R(80, 400, 90, 40, c3, .12, 2, 4) + R(80, 510, 90, 40, c3, .12, 2, 4)) +
    g(3, C(470, 500, 34, N, .1, 4) + T(470, 500, 'HALAL', N, 16));
};
