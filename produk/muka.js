'use strict';
/* =================== PRODUK · RAJAH SLAID TAJUK (T3 Bab 2 Pembangunan Produk) ===================
   Ditambah pada MUKA (teras/muka.js) tanpa mengubah enjin. viewBox 600×600, warna gelap (themed() tukar mod cerah). */
if (typeof MUKA === 'object' && typeof MK === 'object') MUKA.produk = ([c1, c2, c3]) => {
  const { P, R, L, C, T, g, AR, N } = MK;
  return g(0, R(70, 80, 220, 290, c1, .14, 16, 5) + [140, 190, 240].map(y => L(105, y, 255, y, c1, 5)).join('') + P('M110 300l24 24 46-52', c3, 0, 7)) +
    g(1, R(340, 90, 190, 150, c2, .14, 14, 5) + P('M380 200l40-60 30 40 20-24 30 44z', c2, .5, 4) + T(435, 270, 'lakaran', N, 24, 'middle', 600)) +
    g(2, AR(300, 230, 336, 200, N, 4) + AR(430, 290, 430, 350, N, 4)) +
    g(3, R(330, 360, 200, 150, c3, .14, 14, 5) + [0, 1, 2, 3].map(k => R(350 + k * 44, 470 - k * 24, 30, 24 + k * 24, c3, .5, 4, 3)).join('') + T(180, 450, 'RM', c1, 64) + T(180, 520, 'bajet', N, 26, 'middle', 600)); };
