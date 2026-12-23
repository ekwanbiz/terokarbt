'use strict';
/* Rajah hiasan slaid tajuk Bab 8 Pembangunan Produk (RBT Tahun 6, SK 8.1 Penghasilan Produk). Dimuat SELEPAS ../teras/muka.js.
   viewBox 600×600, warna gelap; ditukar ke mod cerah oleh themed(). Tabung + syiling + lakaran berukuran. */
MUKA['r6-produk'] = ([c1, c2, c3]) => { const { P, R, L, T, g, C } = MK;
  return g(0, P('M140 220 L220 160 L500 160 L420 220 Z', c1, .2, 6) + R(140, 220, 280, 270, c1, .12, 10, 6) + P('M420 220 L500 160 L500 430 L420 490 Z', c1, .2, 6)) +
    g(1, R(290, 176, 110, 18, c2, 1, 6, 2) + C(345, 110, 34, c2, .3, 6) + T(345, 110, 'RM', c2, 24)) +
    g(2, R(190, 270, 180, 150, c3, .2, 12, 5) + P('M240 350 l26 26 54-60', c3, 0, 10)) +
    g(3, L(140, 515, 420, 515, c1, 3) + L(140, 503, 140, 527, c1, 3) + L(420, 503, 420, 527, c1, 3)); };
