'use strict';
/* Rajah hiasan slaid tajuk Bab 3 Pengenalan kepada Teknologi (RBT Tahun 4). Dimuat SELEPAS ../teras/muka.js.
   viewBox 600×600, warna gelap; ditukar ke mod cerah oleh themed(). Tren (pengangkutan) + pengisar (peralatan moden) + lakaran berukuran. */
MUKA['r4-teknologi'] = ([c1, c2, c3]) => { const { P, R, L, T, g, C, N } = MK;
  const tingkap = [0, 1, 2, 3].map(k => R(100 + k * 70, 150, 52, 44, c1, .35, 6, 4)).join('');
  return g(0, P('M70 250 V140 Q70 110 110 110 H360 Q430 110 440 190 V250 Z', c1, .16, 6) + tingkap + C(130, 262, 16, c1, .5, 4) + C(210, 262, 16, c1, .5, 4) + C(330, 262, 16, c1, .5, 4) + C(400, 262, 16, c1, .5, 4) + L(40, 290, 480, 290, N, 5)) +
    g(1, R(440, 330, 90, 120, c2, .25, 12, 6) + R(430, 450, 110, 50, c2, .5, 12, 6) + P('M465 400 L485 380 L505 400', c2, 0, 5) + R(434, 312, 102, 20, c2, .4, 6, 5)) +
    g(2, P('M80 430 Q100 400 160 400 L300 400 Q350 404 356 424 Q350 444 300 446 L160 446 Q100 446 80 430', c3, 0, 5) + P('M200 446 L176 500 L214 500 L250 446', c3, 0, 5) + L(80, 530, 356, 530, c3, 3) + T(218, 556, '15 cm', c3, 26)) +
    g(3, T(150, 70, 'Teknologi', N, 34));
};
