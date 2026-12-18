'use strict';
/* =================== PROMOSAJI · RAJAH SLAID TAJUK (MUKA) ===================
   Ditambah ke dalam MUKA (teras/muka.js) tanpa mengubah fail teras. viewBox 600×600, warna gelap. */
MUKA['promosaji'] = ([c1, c2, c3]) => {
  const { C, P, R, T, g, L, N, TX } = MK;
  const cx = 240, cy = 330, r = 170;
  return g(0, C(cx, cy, r + 26, N, .06, 4) + C(cx, cy, r, N, .04, 3)) +
    g(1, P(`M${cx} ${cy}V${cy - r}A${r} ${r} 0 0 0 ${cx} ${cy + r}Z`, c1, .35, 4) + T(cx - 85, cy, '½', TX, 54)) +
    g(2, P(`M${cx} ${cy}H${cx + r}A${r} ${r} 0 0 0 ${cx} ${cy - r}Z`, c2, .35, 4) + T(cx + 72, cy - 68, '¼', TX, 44)) +
    g(3, P(`M${cx} ${cy}V${cy + r}A${r} ${r} 0 0 0 ${cx + r} ${cy}Z`, c3, .35, 4) + T(cx + 72, cy + 72, '¼', TX, 44)) +
    g(4, R(440, 70, 120, 200, '#38BDF8', .1, 22, 5) + P('M482 130v80l52-40z', '#FBBF24', 1, 3) + L(470, 248, 530, 248, '#38BDF8', 5)) +
    g(5, [0, 1, 2, 3, 4].map(k => P(`M${470 + k * 22} 300l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z`, '#FBBF24', k < 4 ? 1 : .2, 2)).join(''));
};
