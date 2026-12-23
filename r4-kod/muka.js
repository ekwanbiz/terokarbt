'use strict';
/* Rajah hiasan slaid tajuk Bab 6 Reka Bentuk Pengaturcaraan (RBT Tahun 4). Dimuat SELEPAS ../teras/muka.js.
   viewBox 600×600, warna gelap; ditukar ke mod cerah oleh themed(). Carta alir ringkas + timbunan blok kod. */
MUKA['r4-kod'] = ([c1, c2, c3]) => { const { R, T, g, AR, N } = MK;
  const blk = (x, y, w, c, s) => R(x, y, w, 54, c, .3, 10, 5) + T(x + 18, y + 27, s, c, 24, 'start');
  return g(0, R(70, 60, 190, 64, c1, .18, 32, 5) + T(165, 92, 'MULA', c1, 26) + AR(165, 128, 165, 168, N, 4) + R(60, 172, 210, 70, N, .1, 6, 4) + T(165, 207, 'PROSES', N, 24) + AR(165, 246, 165, 286, N, 4) + R(70, 290, 190, 64, c1, .18, 32, 5) + T(165, 322, 'TAMAT', c1, 26)) +
    g(1, blk(320, 120, 230, c2, 'when clicked')) + g(2, blk(320, 180, 200, c1, 'move 10')) + g(3, blk(320, 240, 250, c3, 'say Hello!') + R(330, 410, 220, 120, N, .08, 14, 4) + T(440, 470, 'Stage', N, 26)); };
