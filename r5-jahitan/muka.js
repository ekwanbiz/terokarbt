'use strict';
/* Rajah hiasan slaid tajuk Bab 4 Teknologi Rumah Tangga (RBT Tahun 5, SK 4.3 Artikel Jahitan). Dimuat SELEPAS ../teras/muka.js.
   viewBox 600×600, warna gelap; ditukar ke mod cerah oleh themed(). Fabrik + mata jahitan + jarum dan benang + gelendong. */
MUKA['r5-jahitan'] = ([c1, c2, c3]) => { const { P, R, L, T, g, AR, PG, C, N } = MK;
  const kia = [0, 1, 2, 3, 4, 5].map(k => L(110 + k * 52, 200, 146 + k * 52, 200, c1, 9)).join('');
  const zig = 'M100 300 ' + Array.from({ length: 10 }, (_, k) => `L${100 + 34 * (k + 1)} ${k % 2 ? 300 : 340}`).join(' ');
  return g(0, R(70, 130, 430, 300, c1, .12, 26, 6) + kia) +
    g(1, P(zig, c2, 0, 7)) +
    g(2, L(260, 520, 540, 110, c3, 8) + P('M530 120 C 590 210, 500 320, 400 250 S 290 170, 240 220', c3, 0, 6)) +
    g(3, R(90, 440, 110, 34, c2, .5, 8, 4) + R(110, 474, 70, 60, c1, .35, 6, 4) + R(90, 534, 110, 34, c2, .5, 8, 4)); };
