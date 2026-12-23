'use strict';
/* Rajah hiasan slaid tajuk Bab 5 Aplikasi Reka Bentuk Teknologi Kejuruteraan (RBT Tahun 5, SK 5.1 Tenaga Boleh Baharu).
   Dimuat SELEPAS ../teras/muka.js. viewBox 600×600, warna gelap; ditukar ke mod cerah oleh themed(). Matahari + panel solar + kincir angin. */
MUKA['r5-tenaga'] = ([c1, c2, c3]) => { const { P, R, L, C, g } = MK;
  const rays = Array.from({ length: 8 }, (_, k) => { const t = k * Math.PI / 4; return L(+(150 + 72 * Math.cos(t)).toFixed(1), +(150 + 72 * Math.sin(t)).toFixed(1), +(150 + 98 * Math.cos(t)).toFixed(1), +(150 + 98 * Math.sin(t)).toFixed(1), c1, 7); }).join('');
  const cells = [1, 2, 3].map(k => L(120 + k * 65, 300, 120 + k * 65, 420, c2, 4)).join('') + L(120, 360, 380, 360, c2, 4);
  const blades = [0, 120, 240].map(a => { const t = (a - 90) * Math.PI / 180; return L(470, 230, +(470 + 95 * Math.cos(t)).toFixed(1), +(230 + 95 * Math.sin(t)).toFixed(1), c3, 12); }).join('');
  return g(0, C(150, 150, 56, c1, .25, 6) + rays) +
    g(1, R(120, 300, 260, 120, c2, .2, 8, 6) + cells + L(250, 420, 250, 500, c2, 8) + L(190, 500, 310, 500, c2, 8)) +
    g(2, P('M462 520 L466 230 L474 230 L478 520 Z', c3, .2, 5) + blades + C(470, 230, 12, c3, .8, 4)) +
    g(3, P('M120 260 L200 290 M180 230 L240 290', c1, 0, 5, 'stroke-dasharray="12 10"')); };
