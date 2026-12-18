'use strict';
/* =================== APT · RAJAH SLAID TAJUK (Bab 2 Aplikasi Teknologi) ===================
   Ditambah pada MUKA (teras/muka.js) tanpa mengubah enjin. viewBox 600×600, warna gelap (themed() tukar mod cerah). */
if (typeof MUKA === 'object' && typeof MK === 'object') MUKA.apt = ([c1, c2, c3]) => {
  const { P, R, L, C, T, g, PG, N } = MK;
  const gear = (cx, cy, r1, r2, n) => Array.from({ length: n * 2 }, (_, k) => { const t = Math.PI * k / n, r = k % 2 ? r2 : r1; return [+(cx + r * Math.cos(t)).toFixed(1), +(cy + r * Math.sin(t)).toFixed(1)]; });
  return g(0, PG(gear(200, 200, 112, 90, 12), c2, .18, 5) + C(200, 200, 34, c2, .4, 5)) +
    g(1, PG(gear(352, 296, 72, 56, 9), c1, .18, 5) + C(352, 296, 22, c1, .4, 5)) +
    g(2, R(300, 400, 180, 130, c3, .14, 16, 5) + [330, 370, 410, 450].map(x => L(x, 400, x, 376, c3, 5) + L(x, 530, x, 554, c3, 5)).join('') +
      P('M402 418l-34 46h26l-12 40 40-54h-28z', c3, .9, 4)) +
    g(3, P('M80 470 Q140 400 200 470 T320 470', N, 0, 5) + T(150, 530, 'V = I × R', N, 30)); };
