'use strict';
/* Rajah hiasan slaid tajuk Bab 2 Pengenalan kepada Reka Bentuk (RBT Tahun 4). Dimuat SELEPAS ../teras/muka.js.
   viewBox 600×600, warna gelap; ditukar ke mod cerah oleh themed(). Pensel + garisan beralun + kereta bentuk asas. */
MUKA['r4-rekabentuk'] = ([c1, c2, c3]) => { const { P, R, L, C, g, N } = MK;
  return g(0, P('M120 470 L400 190 L450 240 L170 520 Z', c1, .16, 6) + P('M120 470 L95 545 L170 520', c1, .3, 6) + P('M400 190 L430 160 L480 210 L450 240', c1, .5, 6)) +
    g(1, P('M60 120 q35 -40 70 0 t70 0 t70 0 t70 0 t70 0 t70 0', c2, 0, 6)) +
    g(2, P('M60 200 L95 165 L130 200 L165 165 L200 200 L235 165 L270 200', c2, 0, 6)) +
    g(3, R(330, 380, 220, 70, c3, .18, 10, 5) + P('M375 380 L405 330 H480 L515 380', c3, .1, 5) + C(375, 460, 26, c3, .25, 5) + C(505, 460, 26, c3, .25, 5)) +
    g(4, L(70, 280, 300, 280, N, 3) + L(70, 300, 240, 300, N, 3)); };
