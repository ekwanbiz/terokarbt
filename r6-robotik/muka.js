'use strict';
/* Rajah hiasan slaid tajuk Bab 6 Reka Bentuk Pengaturcaraan (RBT Tahun 6, SK 6.5 Pengenalan Asas Sistem Robotik). Dimuat SELEPAS ../teras/muka.js.
   viewBox 600×600, warna gelap; ditukar ke mod cerah oleh themed(). Robot + gelombang sensor + papan LED. */
MUKA['r6-robotik'] = ([c1, c2, c3]) => { const { P, R, L, T, g, C } = MK;
  const led = [[0,0,0,0,0],[0,0,0,0,1],[0,0,0,1,0],[1,0,1,0,0],[0,1,0,0,0]];
  return g(0, R(200, 120, 200, 140, c1, .16, 26, 6) + C(255, 190, 20, c1, .9, 4) + C(345, 190, 20, c1, .9, 4) + L(300, 120, 300, 70, c1, 6) + C(300, 62, 10, c1, 1, 2)) +
    g(1, R(170, 280, 260, 190, c2, .14, 20, 6) + led.map((r, i) => r.map((v, j) => R(240 + j * 26, 310 + i * 26, 16, 16, c2, v ? 1 : .2, 3, 2)).join('')).join('') + L(170, 320, 110, 400, c2, 14) + L(430, 320, 490, 260, c2, 14)) +
    g(2, [0, 1, 2].map(k => P(`M${470 + k * 34} 120 q26 50 0 100`, c3, 0, 6)).join('') + R(200, 470, 60, 70, c3, .3, 8, 4) + R(340, 470, 60, 70, c3, .3, 8, 4)) +
    g(3, C(110, 160, 14, c3, 1, 2) + C(500, 420, 14, c1, 1, 2)); };
