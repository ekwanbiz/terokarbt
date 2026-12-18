'use strict';
/* Rajah hiasan slaid tajuk Projek 1 Penyiasat Muda (dimuat SELEPAS ../teras/muka.js). viewBox 600×600, warna gelap. */
MUKA['penyiasat'] = ([c1, c2, c3]) => {
  const { P, R, L, C, T, g, N, PG } = MK;
  // kanta pembesar
  const kanta = C(250, 250, 130, c1, .1, 12) + L(345, 345, 470, 470, c1, 30);
  // plag 3 pin di dalam kanta
  const plag = R(190, 200, 120, 110, c2, .18, 18, 6) + R(232, 150, 16, 50, N, .5, 4, 4) + R(205, 150, 14, 40, N, .5, 4, 4) + R(262, 150, 14, 40, N, .5, 4, 4) + P('M250 310V360', c2, 0, 10);
  // titisan air (perpaipan)
  const titis = P('M500 90C480 120 470 140 470 155A30 30 0 0 0 530 155C530 140 520 120 500 90Z', c3, .35, 5);
  // kerusi (perabot)
  const kerusi = P('M70 450H170V520M70 450V520M70 450V380', N, 0, 8) + PG([[66, 444], [176, 444], [176, 458], [66, 458]], c3, .5, 3);
  // tanda semak
  const semak = P('M430 520L462 552L530 470', c1, 0, 14);
  return g(0, kanta) + g(1, plag) + g(2, titis) + g(3, kerusi) + g(4, semak) + g(5, T(120, 90, '?', c2, 90));
};
