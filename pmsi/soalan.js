'use strict';
/* =================== PMSI · SOALAN BAB 1 PENYELESAIAN MASALAH SECARA INVENTIF (RBT Tingkatan 2) ===================
   Soalan konsep (bukan nombor): bank tetap dipilih secara rawak. Latihan Kelas guna Math.random,
   Lembaran Kerja guna rawak berbenih (wri/wpick/WR) supaya bank sentiasa sama.
   Semua fakta ikut nota DSKP RBT T2 dan dek slaid guru. Nama global berawalan ps supaya tidak bertembung dengan teras. */

/* =================== pembantu rawak =================== */
const psRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const psRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const psShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const psAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);       // indeks tetap (Lembaran) atau rawak
const psDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1]);

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const psT = (x, y, t, c = 'tx', z = 18, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const psBox = (x, y, w, h, c, t, z = 17, tc = 'tx') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="2.5"/>` + (t ? String(t).split('\n').map((s, i, A) => psT(x + w / 2, y + h / 2 + (i - (A.length - 1) / 2) * z * 1.2, s, tc, z)).join('') : '');
const psEll = (cx, cy, rx, ry, c, t, z = 16) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="2.5"/>` + (t ? psT(cx, cy, t, 'tx', z) : '');
const psLn = (x1, y1, x2, y2, c = 'mu', w = 3, ex = '') => `<line x1="${+x1.toFixed(1)}" y1="${+y1.toFixed(1)}" x2="${+x2.toFixed(1)}" y2="${+y2.toFixed(1)}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"${ex}/>`;
function psHead(x2, y2, a, c, s = 16, fill = true) {
  const p1 = [x2 + s * Math.cos(a + Math.PI - .45), y2 + s * Math.sin(a + Math.PI - .45)], p2 = [x2 + s * Math.cos(a + Math.PI + .45), y2 + s * Math.sin(a + Math.PI + .45)];
  const d = `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  return fill ? `<path d="${d} Z" style="fill:var(--${c});stroke:var(--${c})" stroke-width="2" stroke-linejoin="round"/>` : `<path d="${d}" fill="none" style="stroke:var(--${c})" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const psArr = (x1, y1, x2, y2, c = 'mu', w = 3) => { const a = Math.atan2(y2 - y1, x2 - x1); return psLn(x1, y1, x2 - 8 * Math.cos(a), y2 - 8 * Math.sin(a), c, w) + psHead(x2, y2, a, c, 13); };
function psWavy(x1, y1, x2, y2, amp = 7, st = 11) {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux, n = Math.floor((L - 8) / st);
  let d = `M${x1.toFixed(1)} ${y1.toFixed(1)}`;
  for (let i = 1; i <= n; i++) { const t = i * st, a = i % 2 ? amp : -amp; d += ` L${(x1 + ux * t + nx * a).toFixed(1)} ${(y1 + uy * t + ny * a).toFixed(1)}`; }
  return d + ` L${x2.toFixed(1)} ${y2.toFixed(1)}`;
}
/* garisan interaksi DSKP: 1 penuh = berguna, 2 putus-putus = tidak mencukupi, 3 tebal = berlebihan, 4 beralun = memudaratkan, 0 = neutral (soalan) */
function psInter(k, x1, y1, x2, y2, c = 'tx') {
  const a = Math.atan2(y2 - y1, x2 - x1), bk = d => [x2 - d * Math.cos(a), y2 - d * Math.sin(a)];
  if (k === 1) { const [bx, by] = bk(10); return psLn(x1, y1, bx, by, c, 4) + psHead(x2, y2, a, c, 18); }
  if (k === 2) { const [bx, by] = bk(4); return psLn(x1, y1, bx, by, c, 4, ' stroke-dasharray="13 9"') + psHead(x2, y2, a, c, 18, false); }
  if (k === 3) { const [bx, by] = bk(16); return psLn(x1, y1, bx, by, c, 11) + psHead(x2, y2, a, c, 28); }
  if (k === 4) { const [bx, by] = bk(14); return `<path d="${psWavy(x1, y1, bx, by)}" fill="none" style="stroke:var(--rd)" stroke-width="4" stroke-linejoin="round"/>` + psHead(x2, y2, a, 'rd', 18); }
  const [bx, by] = bk(10); return psLn(x1, y1, bx, by, c, 4) + psHead(x2, y2, a, c, 16);
}
const psSvg = (vb, inner, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;

/* simbol garisan interaksi tunggal */
const psFigSym = k => psSvg('0 0 400 200', psInter(k, 60, 100, 330, 100, k === 4 ? 'rd' : 'tx') + psT(200, 160, 'Simbol garisan interaksi', 'mu', 16, 'middle', 600), 'Simbol garisan interaksi');
/* model fungsi berus gigi: show = jenis sebenar; hi = indeks garisan yang ditanya (lain dimalapkan, ditanda ?) */
const PSLINE = [
  { a: 'Pemegang', b: 'kepala berus', v: 'memegang', k: 1, why: 'Pemegang memegang kepala berus dengan baik.' },
  { a: 'Kepala berus', b: 'bulu berus', v: 'memegang', k: 1, why: 'Kepala berus memegang bulu berus dengan kukuh.' },
  { a: 'Bulu berus', b: 'gigi', v: 'membersihkan', k: 2, why: 'Bulu berus membersihkan gigi, tetapi kotoran di celah gigi tidak tertanggal sepenuhnya.' },
  { a: 'Bulu berus', b: 'gusi', v: 'menekan', k: 4, why: 'Bulu berus yang keras menekan dan melukakan gusi.' }
];
function psFigModel(hi = -1, show = false) {
  const L = [[132, 62, 162, 62], [290, 62, 318, 62], [392, 92, 360, 236], [360, 94, 138, 246]];
  let s = psBox(8, 36, 124, 52, 'pa', 'Pemegang', 15) + psBox(164, 36, 126, 52, 'tr', 'Kepala berus', 15) + psBox(320, 36, 112, 52, 'gr', 'Bulu berus', 15);
  s += psEll(360, 270, 74, 32, 'tr', 'Gigi (objek)', 15) + psEll(110, 274, 66, 30, 'rd', 'Gusi', 15);
  L.forEach((p, i) => {
    const on = hi < 0 || hi === i, ask = hi === i && !show, c = on ? (ask ? 'am' : 'tx') : 'mu';
    s += `<g${on ? '' : ' opacity=".55"'}>${psInter(ask ? 0 : PSLINE[i].k, ...p, c)}</g>`;
    if (hi === i && !show) s += psT((p[0] + p[2]) / 2 + (i > 1 ? 22 : 0), (p[1] + p[3]) / 2 - (i > 1 ? 0 : 20), '?', 'am', 26);
  });
  return psSvg('0 0 440 320', s, 'Model fungsi berus gigi');
}
/* rantai CECA; blank = indeks kotak yang dikosongkan */
const PSCECA = ['Gusi luka dan berdarah', 'Bulu berus menekan gusi terlalu kuat', 'Bulu berus terlalu keras', 'Kekerasan bulu berus'];
function psFigCeca(blank = -1) {
  const tag = ['MASALAH', 'KENAPA?', 'KENAPA?', 'PARAMETER PUNCA'], col = ['rd', 'am', 'am', 'gr'];
  let s = '';
  PSCECA.forEach((v, i) => {
    const y = 10 + i * 78;
    if (i) s += psArr(210, y - 20, 210, y - 3, 'mu', 3);
    s += psBox(40, y, 340, 56, col[i], blank === i ? '?' : v, 15) + `<rect x="40" y="${y}" width="${tag[i].length * 8 + 20}" height="20" rx="8" style="fill:var(--${col[i]})"/>` + psT(50, y + 10, tag[i], 'bg', 11, 'start', 800);
  });
  return psSvg('0 0 420 320', s, 'Rantai analisis berantai punca kesan (CECA)');
}
/* aliran masalah → penambahbaikan → kesan sampingan? */
function psFigSit(st, reveal) {
  const k = reveal ? (st.kesan ? st.kesan : 'Tiada') : '?';
  return psSvg('0 0 420 306', psBox(30, 14, 360, 64, 'tr', psWrap(st.m, 30), 15) + psArr(210, 82, 210, 108) +
    psBox(30, 112, 360, 64, 'pa', psWrap(st.b, 30), 15) + psArr(210, 180, 210, 206) +
    psBox(30, 210, 360, 84, reveal ? (st.kesan ? 'rd' : 'gr') : 'am', 'Kesan sampingan?\n' + psWrap(k, 34), 15), 'Aliran masalah dan penambahbaikan');
}
function psWrap(s, n) { const w = String(s).split(' '), out = []; let cur = ''; w.forEach(x => { if ((cur + ' ' + x).trim().length > n && cur) { out.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }); if (cur) out.push(cur); return out.slice(0, 2).join('\n'); }
/* meja + parameter */
function psFigMeja(pairs) {
  let s = `<rect x="110" y="70" width="200" height="14" rx="5" style="fill:color-mix(in srgb,var(--tr) 30%,transparent);stroke:var(--tr)" stroke-width="2.5"/>` +
    `<rect x="122" y="84" width="11" height="120" rx="3" style="fill:var(--tr)"/><rect x="287" y="84" width="11" height="120" rx="3" style="fill:var(--tr)"/>` + psLn(60, 205, 360, 205, 'mu', 3);
  s += `<rect x="116" y="80" width="24" height="128" rx="6" fill="none" style="stroke:var(--am)" stroke-width="2.5" stroke-dasharray="6 5"/>` + psT(128, 50, 'kaki meja', 'am', 15);
  if (pairs) s += psT(210, 250, pairs, 'tx', 18);
  return psSvg('0 0 420 290', s, 'Meja dengan kaki diserlahkan');
}
function psFigBerus() {
  let s = `<path d="M30 160 L250 150 L250 170 L40 180 Q26 178 26 170 Z" style="fill:color-mix(in srgb,var(--pa) 25%,transparent);stroke:var(--pa)" stroke-width="2.5"/>` +
    `<rect x="250" y="148" width="110" height="20" rx="7" style="fill:color-mix(in srgb,var(--tr) 25%,transparent);stroke:var(--tr)" stroke-width="2.5"/>`;
  for (let i = 0; i < 8; i++) s += psLn(262 + i * 12.5, 146, 262 + i * 12.5, 108, 'gr', 4);
  s += psT(110, 205, 'pemegang', 'pa', 15) + psT(305, 195, 'kepala berus', 'tr', 15) + psT(305, 90, 'bulu berus', 'gr', 15);
  return psSvg('0 0 400 230', s, 'Berus gigi dan komponennya');
}
function psFigFungsi(P, v, O) {
  return psSvg('0 0 420 220', psBox(14, 70, 150, 60, 'pa', P, 16) + psArr(170, 100, 262, 100, 'am', 3.5) + psT(216, 78, v || '?', 'am', 15) + psEll(336, 100, 72, 34, 'tr', O, 16) +
    psT(89, 160, 'PRODUK', 'pa', 13) + psT(216, 160, 'FUNGSI', 'am', 13) + psT(336, 160, 'OBJEK', 'tr', 13), 'Produk, fungsi dan objek');
}
function psFigProses(k, hide) {
  const L = PSPROSES; let s = '';
  L.forEach((t, i) => { const y = 8 + i * 60; if (i) s += psArr(210, y - 12, 210, y - 2, 'mu', 3); s += psBox(50, y, 320, 44, i === 4 ? 'gr' : 'pa', hide === i ? '?' : `${i + 1}. ${t}`, 15); });
  return psSvg('0 0 420 310', s, 'Proses penyelesaian masalah inventif');
}
function psFigIkon(jenis) {
  const I = {
    masalah: `<path d="M170 150a50 50 0 1 1 60 0q-10 10-10 26h-40q0-16-10-26z" style="fill:color-mix(in srgb,var(--am) 25%,transparent);stroke:var(--am)" stroke-width="4"/><rect x="180" y="182" width="40" height="12" rx="5" style="fill:var(--mu)"/><rect x="186" y="198" width="28" height="10" rx="5" style="fill:var(--mu)"/>`,
    prinsip: (() => { let g = ''; for (let k = 0; k < 8; k++) { g += `<rect x="191" y="62" width="18" height="26" rx="4" transform="rotate(${k * 45} 200 130)" style="fill:var(--pa)"/>`; } return g + `<circle cx="200" cy="130" r="52" style="fill:var(--pa)"/><circle cx="200" cy="130" r="20" style="fill:var(--bg)"/>`; })(),
    pf: psT(200, 120, 'panjang ⟷ pendek', 'tr', 26) + psT(200, 170, 'satu parameter, dua kehendak', 'mu', 16, 'middle', 600)
  };
  return psSvg('0 0 400 240', I[jenis] || I.masalah, 'Ikon soalan');
}
const psFigLukis = () => psSvg('0 0 420 260', `<rect x="10" y="10" width="400" height="240" rx="14" fill="none" style="stroke:var(--mu)" stroke-width="2" stroke-dasharray="8 7"/>` + psT(210, 236, 'Ruang lakaran', 'mu', 14, 'middle', 600), 'Ruang lakaran');

/* =================== data bersama (ikut DSKP + dek guru) =================== */
// Situasi: m = masalah, b = penambahbaikan, kesan = kesan sampingan (null = tiada). src: dek = dek guru, tambah = contoh tambahan (perlu semakan guru)
const PSSIT = [
  { s: 'Mentol terbakar, lalu ditukar dengan mentol baharu.', m: 'Mentol terbakar', b: 'Tukar mentol baharu', kesan: null },
  { s: 'Tayar basikal pancit, lalu tiub tayar itu ditampal.', m: 'Tayar basikal pancit', b: 'Tampal tiub tayar', kesan: null },
  { s: 'Skru kerusi longgar, lalu skru itu diketatkan.', m: 'Skru kerusi longgar', b: 'Ketatkan skru', kesan: null },
  { s: 'Mata pensel tumpul, lalu pensel itu diraut.', m: 'Mata pensel tumpul', b: 'Raut pensel', kesan: null },
  { s: 'Butang baju tercabut, lalu butang itu dijahit semula.', m: 'Butang baju tercabut', b: 'Jahit semula butang', kesan: null },
  { s: 'Bateri jam dinding habis, lalu bateri baharu dipasang.', m: 'Bateri jam dinding habis', b: 'Pasang bateri baharu', kesan: null },
  { s: 'Tali kasut putus, lalu tali kasut baharu dipasang.', m: 'Tali kasut putus', b: 'Pasang tali kasut baharu', kesan: null },
  { s: 'Beg sekolah dibesarkan supaya muat lebih banyak buku, tetapi beg menjadi lebih berat.', m: 'Beg tidak muat semua buku', b: 'Besarkan beg', kesan: 'beg menjadi lebih berat' },
  { s: 'Kipas dilajukan supaya lebih sejuk, tetapi kipas menjadi bising.', m: 'Bilik terasa panas', b: 'Lajukan kipas', kesan: 'kipas menjadi bising' },
  { s: 'Skrin telefon dibesarkan, tetapi bateri cepat habis.', m: 'Skrin telefon kecil', b: 'Besarkan skrin telefon', kesan: 'bateri cepat habis' },
  { s: 'Bulu berus gigi dibuat lebih keras supaya kotoran tertanggal, tetapi gusi menjadi luka.', m: 'Kotoran tidak tertanggal', b: 'Keraskan bulu berus', kesan: 'gusi menjadi luka' },
  { s: 'Kaki meja dipanjangkan untuk murid tinggi, tetapi murid rendah tidak sampai.', m: 'Murid tinggi terpaksa membongkok', b: 'Panjangkan kaki meja', kesan: 'murid rendah tidak sampai' },
  { s: 'Payung dibesarkan supaya badan tidak basah, tetapi payung menjadi berat dan sukar dibawa.', m: 'Badan basah walaupun berpayung', b: 'Besarkan payung', kesan: 'payung menjadi berat dan sukar dibawa' },
  { s: 'Dinding botol air dibuat lebih tebal supaya kuat, tetapi botol menjadi lebih berat.', m: 'Botol air mudah kemek', b: 'Tebalkan dinding botol', kesan: 'botol menjadi lebih berat' }
];
const PSSITB = PSSIT.filter(x => !x.kesan), PSSITI = PSSIT.filter(x => x.kesan);
const PSDEF = {
  inventif: 'masalah yang mempunyai kesan sampingan apabila usaha penambahbaikan berlaku',
  bukan: 'masalah yang tidak mempunyai kesan sampingan apabila usaha penambahbaikan berlaku',
  produk: 'sebuah sistem yang mempunyai satu atau lebih komponen',
  fungsi: 'tindakan (action) sesebuah produk untuk mengubah objek sasaran',
  objek: 'pengguna produk atau yang menerima kesan daripada fungsi produk',
  komponen: 'bahagian-bahagian kecil yang berfungsi menyokong sistem',
  model: 'gambaran keseluruhan hubungkait antara komponen dan kesannya dalam satu sistem',
  pf: 'salah satu parameter komponen yang bertentangan'
};
const PSPROSES = ['Kenal pasti masalah', 'Analisis fungsi', 'Cari percanggahan fizikal', 'Pilih prinsip inventif', 'Hasilkan reka bentuk baharu'];
const PSPROSESB = ['Kenal pasti masalah', 'Baiki atau ganti bahagian yang rosak', 'Masalah selesai tanpa kesan sampingan'];
// produk – fungsi – objek (4 pertama daripada dek guru; selebihnya contoh tambahan)
const PSPFO = [
  ['Gunting', 'memotong', 'kertas'], ['Kipas', 'menggerakkan', 'udara'], ['Cerek elektrik', 'memanaskan', 'air'], ['Berus gigi', 'membersihkan', 'gigi'],
  ['Seterika', 'melicinkan', 'baju'], ['Peti sejuk', 'menyejukkan', 'makanan'], ['Pengering rambut', 'mengeringkan', 'rambut'], ['Lampu', 'menerangi', 'bilik'], ['Penyapu', 'membersihkan', 'lantai']
];
const PSKOMP = [['Pemegang', 'Dipegang oleh tangan pengguna dan menyokong kepala berus'], ['Kepala berus', 'Memegang bulu berus dengan kukuh pada tempatnya'], ['Bulu berus', 'Menanggalkan kotoran dan sisa makanan pada gigi']];
const PSSIM = ['Berguna (normal)', 'Berguna tetapi tidak mencukupi', 'Berguna tetapi berlebihan', 'Memudaratkan (harmful)'];
const PSRUPA = ['garisan penuh', 'garisan putus-putus', 'garisan tebal', 'garisan beralun (berwarna merah)'];
// 11 prinsip inventif DSKP + contoh guru (dek)
const PSPR = [
  ['Pemisahan / pembahagian', 'Segmentation', 'Pembaris lipat yang boleh dipecah kepada beberapa bahagian.'],
  ['Pengekstrakan', 'Taking out / extraction', 'Bahagian pemampat penghawa dingin yang bising diletakkan di luar bilik.'],
  ['Kualiti setempat', 'Local quality', 'Pensel dengan pemadam di hujungnya: setiap bahagian ada fungsi berbeza.'],
  ['Penyarangan', 'Nested doll', 'Antena atau tongkat swafoto teleskopik yang bersarang.'],
  ['Getaran mekanik', 'Mechanical vibration', 'Berus gigi elektrik yang bergetar untuk membersihkan gigi.'],
  ['Maklum balas', 'Feedback', 'Cerek yang berbunyi apabila air mendidih.'],
  ['Meniru', 'Copying', 'Patung peragaan digunakan untuk menguji pakaian, bukan orang sebenar.'],
  ['Murah / tidak tahan lama', 'Cheap / short living', 'Cawan kertas pakai buang untuk majlis.'],
  ['Ubah warna', 'Colour changes', 'Sudu bayi yang bertukar warna jika makanan terlalu panas.'],
  ['Kehomogenan', 'Homogeneity', 'Botol dan penutupnya dibuat daripada plastik yang sama supaya mudah dikitar semula.'],
  ['Bahan komposit', 'Composite materials', 'Raket badminton gentian karbon yang ringan tetapi kuat.']
];
// percanggahan fizikal: [situasi, parameter, kehendak A, sebab A, kehendak B, sebab B]
const PSPF = [
  ['kaki meja yang digunakan oleh murid tinggi dan murid rendah', 'panjang kaki meja', 'panjang', 'selesa untuk murid tinggi', 'pendek', 'selesa untuk murid rendah'],
  ['bulu berus gigi', 'kekerasan bulu berus', 'keras', 'untuk menanggalkan kotoran', 'lembut', 'supaya gusi tidak luka'],
  ['beg sekolah', 'saiz beg', 'besar', 'supaya muat banyak buku', 'kecil', 'supaya ringan dibawa'],
  ['kipas di dalam bilik darjah', 'kelajuan kipas', 'laju', 'supaya bilik lebih sejuk', 'perlahan', 'supaya tidak bising'],
  ['payung', 'saiz payung', 'besar', 'supaya badan tidak basah', 'kecil', 'supaya mudah dibawa']
];
const PSMEJA = [['panjang', 'pendek'], ['berat', 'ringan'], ['tinggi', 'rendah']];

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 1.1 ---------- */
  kenal: [
    ({ s }) => ({ q: `Nyatakan sama ada situasi berikut ialah masalah inventif atau masalah bukan inventif.<br><i>${s}</i>` }),
    ({ s }) => ({ q: `<i>${s}</i><br>Kelaskan masalah ini sebagai inventif atau bukan inventif.` }),
    ({ s }) => ({ q: `Baca situasi ini: <i>${s}</i> Apakah jenis masalah ini?` }),
    ({ s, ans }) => { const N = vnama(), w = ans === 'Masalah inventif' ? 'bukan inventif' : 'inventif'; return Object.assign({ q: `${N} berkata situasi berikut ialah masalah ${w}. Adakah ${N} betul?<br><i>${s}</i>` }, salah(N, ans, 'Semak sama ada penambahbaikan itu membawa kesan sampingan.')); }
  ],
  maksud: [
    ({ jenis }) => ({ q: `Apakah maksud masalah ${jenis}?` }),
    ({ jenis }) => ({ q: `Takrifkan masalah ${jenis}.` }),
    ({ jenis }) => ({ q: `Lengkapkan ayat: Masalah ${jenis} ialah masalah yang …` })
  ],
  bs: [
    ({ s, ok }) => ({ q: `Nyatakan sama ada pernyataan berikut betul atau salah.<br>"${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Betul atau salah? "${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Tandakan (✓) jika betul atau (✗) jika salah: "${s}"`, ans: ok ? '✓ Betul' : '✗ Salah' })
  ],
  kesan: [
    ({ m, b }) => ({ q: `Masalah: ${m.toLowerCase()}. Penambahbaikan: ${b.toLowerCase()}. Nyatakan kesan sampingan penambahbaikan ini dan jenis masalahnya.` }),
    ({ b }) => ({ q: `Seorang murid mencadangkan: "${b}". Apakah kesan sampingan yang mungkin berlaku? Adakah ini masalah inventif?` }),
    ({ b }) => ({ q: `Penambahbaikan: <i>${b}</i>. Kenal pasti kesan sampingannya, kemudian kelaskan masalah ini.` })
  ],
  susun: [
    ({ ls }) => ({ q: `Susun langkah proses penyelesaian masalah inventif mengikut urutan yang betul: ${ls}` }),
    ({ ls }) => ({ q: `Langkah-langkah berikut tidak tersusun. Susun semula proses penyelesaian masalah inventif: ${ls}` }),
    ({ ls }) => ({ q: `Tulis semula langkah berikut mengikut urutan proses penyelesaian masalah inventif: ${ls}` })
  ],
  banding: [
    () => ({ q: 'Bezakan proses penyelesaian masalah bukan inventif dengan masalah inventif.' }),
    () => ({ q: 'Terangkan mengapa masalah inventif tidak boleh terus dibaiki seperti masalah bukan inventif.' }),
    () => ({ q: 'Terangkan proses penyelesaian masalah bukan inventif dan masalah inventif.' })
  ],
  /* ---------- 1.2 ---------- */
  defn: [
    ({ istilah }) => ({ q: `Apakah maksud <b>${istilah}</b> dalam analisis fungsi?` }),
    ({ istilah }) => ({ q: `Takrifkan <b>${istilah}</b>.` }),
    ({ istilah }) => ({ q: `Lengkapkan ayat: ${vcap(istilah)} ialah …` })
  ],
  pfo: [
    ({ ayat }) => ({ q: `Kenal pasti produk, fungsi dan objek dalam ayat berikut: <i>"${ayat}"</i>` }),
    ({ ayat }) => ({ q: `Berdasarkan ayat fungsi <i>"${ayat}"</i>, nyatakan produk, fungsi dan objeknya.` }),
    ({ ayat }) => ({ q: `Pecahkan ayat fungsi ini kepada [produk] + [fungsi] + [objek]: <i>"${ayat}"</i>` })
  ],
  simbol: [
    () => ({ q: 'Rajah menunjukkan satu simbol garisan interaksi. Apakah fungsi yang diwakili oleh simbol ini?' }),
    () => ({ q: 'Nyatakan jenis fungsi yang diwakili oleh garisan interaksi dalam rajah.' }),
    ({ nama, rupa }) => ({ q: `Huraikan rupa simbol garisan interaksi bagi fungsi <b>${nama.toLowerCase()}</b>.`, ans: `${vcap(rupa)} dengan anak panah`, rev: true })
  ],
  komp: [
    ({ k }) => ({ q: `Nyatakan fungsi komponen <b>${k.toLowerCase()}</b> pada berus gigi.` }),
    ({ k }) => ({ q: `Rajah menunjukkan sebatang berus gigi. Apakah fungsi ${k.toLowerCase()}?` }),
    ({ f }) => ({ q: `Komponen berus gigi manakah yang berfungsi: <i>${f.toLowerCase()}</i>?` })
  ],
  garis: [
    ({ a, b }) => ({ q: `Dalam model fungsi berus gigi, apakah jenis garisan interaksi antara <b>${a.toLowerCase()}</b> dan <b>${b}</b>?` }),
    ({ a, b }) => ({ q: `Garisan yang ditanda ? dalam model fungsi berus gigi menghubungkan ${a.toLowerCase()} dengan ${b}. Nyatakan jenis interaksinya.` }),
    ({ a, b }) => ({ q: `Kenal pasti jenis fungsi bagi interaksi ${a.toLowerCase()} → ${b} dan berikan sebabnya.` })
  ],
  mfungsi: [
    () => ({ q: 'Nyatakan simbol garisan interaksi yang merupakan masalah fungsi.' }),
    () => ({ q: 'Berdasarkan model fungsi berus gigi, nyatakan dua masalah fungsi yang wujud.' }),
    () => ({ q: 'Antara empat jenis garisan interaksi, yang manakah menunjukkan masalah fungsi? Terangkan.' })
  ],
  /* ---------- 1.3 ---------- */
  defpf: [
    () => ({ q: 'Apakah maksud percanggahan fizikal (PF)?' }),
    () => ({ q: 'Takrifkan percanggahan fizikal.' }),
    () => ({ q: 'Terangkan maksud percanggahan fizikal dan berikan satu contoh.' })
  ],
  meja: [
    ({ a }) => ({ q: `Parameter kaki meja boleh bertentangan. Nyatakan lawan bagi <b>${a}</b>.` }),
    ({ a }) => ({ q: `Lengkapkan pasangan parameter kaki meja yang bertentangan: ${a} – ____` }),
    ({ a }) => ({ q: `Kaki meja perlu ${a} untuk satu keadaan. Apakah kehendak bertentangannya yang menghasilkan percanggahan fizikal?` })
  ],
  prc: [
    ({ c }) => ({ q: `<i>${c}</i> Namakan prinsip inventif yang ditunjukkan.` }),
    ({ c }) => ({ q: `Contoh berikut menggunakan prinsip inventif yang mana? <i>${c}</i>` }),
    ({ c }) => ({ q: `Kenal pasti prinsip inventif dalam contoh ini: <i>${c}</i>` })
  ],
  pren: [
    ({ en }) => ({ q: `Apakah nama prinsip inventif <i>${en}</i> dalam Bahasa Melayu?` }),
    ({ en }) => ({ q: `Terjemahkan prinsip inventif <i>"${en}"</i> ke dalam Bahasa Melayu.` }),
    ({ en }) => ({ q: `Prinsip inventif <i>${en}</i> dikenali sebagai …` })
  ],
  kenalpf: [
    ({ x }) => ({ q: `Kenal pasti percanggahan fizikal bagi <b>${x}</b>.` }),
    ({ x }) => ({ q: `Analisis percanggahan fizikal bagi ${x}: nyatakan parameter dan dua kehendak yang bertentangan.` }),
    ({ x }) => ({ q: `Apakah parameter yang bertentangan pada ${x}? Terangkan.` })
  ]
};

/* =================== pembina soalan (r = psRG atau psRW; i = indeks tetap untuk Lembaran) =================== */
const PS = {};
/* ---------- 1.1 ---------- */
PS.kenal = (r, i) => {
  const st = i == null ? r.p(PSSIT) : (i % 2 ? PSSITI : PSSITB)[Math.floor(i / 2) % 7], inv = !!st.kesan, ans = inv ? 'Masalah inventif' : 'Masalah bukan inventif';
  return GEN_LQ('kenal', { s: st.s, ans, work: [inv ? `Penambahbaikan membawa kesan sampingan: ${st.kesan}.` : 'Masalah selesai dan tiada kesan sampingan selepas penambahbaikan.', inv ? 'Masalah inventif mempunyai kesan sampingan apabila usaha penambahbaikan berlaku.' : 'Masalah bukan inventif tidak mempunyai kesan sampingan apabila usaha penambahbaikan berlaku.'] }, { fig: psFigSit(st, false), figAns: psFigSit(st, true) });
};
PS.maksud = (r, i) => {
  const inv = i == null ? r.f() < .5 : i % 2 === 0, jenis = inv ? 'inventif' : 'bukan inventif';
  return GEN_LQ('maksud', { jenis, ans: vcap(PSDEF[inv ? 'inventif' : 'bukan']) + '.', work: [`Kata kunci: ${inv ? 'ada' : 'tiada'} kesan sampingan.`, inv ? 'Contoh: kipas dilajukan supaya sejuk, tetapi menjadi bising.' : 'Contoh: mentol terbakar ditukar dengan mentol baharu.'] });
};
const PSBS1 = [
  ['Masalah inventif mempunyai kesan sampingan apabila usaha penambahbaikan berlaku.', 1, 'Ini ialah maksud masalah inventif.'],
  ['Masalah bukan inventif mempunyai kesan sampingan apabila diperbaiki.', 0, 'Masalah bukan inventif tidak mempunyai kesan sampingan.'],
  ['Masalah bukan inventif boleh terus dibaiki atau diganti.', 1, 'Proses: kenal pasti masalah, baiki atau ganti, masalah selesai.'],
  ['Analisis fungsi tidak diperlukan untuk menyelesaikan masalah inventif.', 0, 'Masalah inventif perlu dianalisis fungsi dahulu.'],
  ['Mentol terbakar yang ditukar dengan mentol baharu ialah masalah inventif.', 0, 'Tiada kesan sampingan, jadi ia masalah bukan inventif.'],
  ['Langkah terakhir proses penyelesaian masalah inventif ialah menghasilkan reka bentuk baharu.', 1, 'Langkah: kenal pasti, analisis fungsi, cari PF, pilih prinsip inventif, reka bentuk baharu.'],
  ['Kesan sampingan ialah kata kunci yang membezakan masalah inventif dengan masalah bukan inventif.', 1, 'Inventif: ada kesan sampingan. Bukan inventif: tiada.'],
  ['Kipas yang dilajukan tetapi menjadi bising ialah masalah bukan inventif.', 0, 'Bising ialah kesan sampingan, jadi ia masalah inventif.']
];
const PSBS2 = [
  ['Produk ialah sebuah sistem yang mempunyai satu atau lebih komponen.', 1, 'Ini maksud produk dalam DSKP.'],
  ['Objek ialah bahagian kecil yang berfungsi menyokong sistem.', 0, 'Itu maksud komponen. Objek ialah pengguna produk atau yang menerima kesan fungsi.'],
  ['Garisan interaksi digunakan untuk menjejak punca masalah.', 1, 'Garisan interaksi dalam model fungsi menjejak punca masalah.'],
  ['Simbol berguna (normal) merupakan masalah fungsi.', 0, 'Hanya simbol 2, 3 dan 4 ialah masalah fungsi.'],
  ['Terdapat empat jenis garisan interaksi.', 1, 'Berguna, tidak mencukupi, berlebihan dan memudaratkan.'],
  ['Punca masalah dicari menggunakan analisis berantai punca kesan (CECA).', 1, 'CECA bertanya "Kenapa?" berulang kali.'],
  ['Fungsi ialah tindakan produk untuk mengubah objek sasaran.', 1, 'Fungsi = tindakan (action) produk.'],
  ['Dalam ayat "Gunting memotong kertas", kertas ialah produk.', 0, 'Kertas ialah objek. Gunting ialah produk.']
];
const PSBS3 = [
  ['Percanggahan fizikal ialah salah satu parameter komponen yang bertentangan.', 1, 'Ini maksud PF dalam DSKP.'],
  ['Mengecat kaki meja dengan warna terang menyelesaikan percanggahan panjang – pendek kaki meja.', 0, 'Warna tidak mengubah panjang kaki meja.'],
  ['Kualiti setempat (local quality) ialah salah satu prinsip inventif.', 1, 'Ia disenaraikan dalam DSKP.'],
  ['Kaki meja yang perlu panjang dan pendek ialah contoh percanggahan fizikal.', 1, 'Satu parameter (panjang kaki) dengan dua kehendak bertentangan.'],
  ['Cawan kertas pakai buang ialah contoh prinsip bahan komposit.', 0, 'Ia contoh prinsip murah / tidak tahan lama.'],
  ['Kaki meja teleskopik menggunakan prinsip penyarangan.', 1, 'Tiub kaki bersarang dan boleh ditarik keluar.']
];
PS.bs = (r, bank, i) => {
  const [s, ok, w] = psAt(r, bank, i);
  return GEN_LQ('bs', { s, ok, ans: ok ? 'Betul' : 'Salah', work: [w] });
};
PS.kesan = (r, i) => {
  const st = psAt(r, PSSITI, i);
  return GEN_LQ('kesan', { m: st.m, b: st.b, ans: `Kesan sampingan: ${st.kesan}. Ini masalah inventif.`, work: [`Masalah asal: ${st.m.toLowerCase()}.`, `Penambahbaikan (${st.b.toLowerCase()}) membawa kesan sampingan, jadi ia masalah inventif.`] }, { fig: psFigSit(st, false), figAns: psFigSit(st, true) });
};
PS.susun = r => {
  let o; do o = psShuf(r, [0, 1, 2, 3, 4]); while (o.every((v, k) => v === k));
  const ls = o.map((k, j) => `(${'abcde'[j]}) ${PSPROSES[k].toLowerCase()}`).join('; ');
  const ansL = [0, 1, 2, 3, 4].map(k => `(${'abcde'[o.indexOf(k)]})`).join(' → ');
  return GEN_LQ('susun', { ls, ans: ansL, work: [PSPROSES.join(' → ') + '.', 'Analisis fungsi (1.2) dan cari percanggahan fizikal (1.3) dibuat sebelum memilih prinsip inventif.'] }, { figAns: psFigProses() });
};
PS.banding = () => GEN_LQ('banding', { ans: 'Bukan inventif: terus baiki atau ganti kerana tiada kesan sampingan. Inventif: perlu dianalisis dahulu kerana ada kesan sampingan.', work: ['Bukan inventif: ' + PSPROSESB.join(' → ') + '.', 'Inventif: ' + PSPROSES.join(' → ') + '.'] });
PS.k11 = (r, i) => {
  const st = psAt(r, PSSITI, i);
  return { q: `Situasi: <i>${st.s}</i><br>(a) Kenal pasti jenis masalah ini.<br>(b) Nyatakan kesan sampingannya.<br>(c) Terangkan proses yang perlu dilalui untuk menyelesaikannya.`, ans: `(a) Masalah inventif. (b) ${vcap(st.kesan)}. (c) ${PSPROSES.join(' → ')}.`, work: ['Penambahbaikan membawa kesan sampingan, jadi ia masalah inventif.', 'Masalah inventif perlu dianalisis dahulu: analisis fungsi, cari percanggahan fizikal, kemudian pilih prinsip inventif.'], fig: psFigSit(st, false), figAns: psFigSit(st, true) };
};
/* ---------- 1.2 ---------- */
PS.defn = (r, i) => {
  const ks = ['produk', 'fungsi', 'objek', 'komponen', 'model fungsi'], key = ['produk', 'fungsi', 'objek', 'komponen', 'model'], k = i == null ? r.i(0, 4) : i % 5;
  const ex = ['Contoh: berus gigi.', 'Contoh: berus gigi <b>membersihkan</b> gigi.', 'Contoh: gigi menerima kesan berus gigi.', 'Contoh: pemegang, kepala berus dan bulu berus.', 'Garisan interaksi digunakan untuk menjejak punca masalah.'][k];
  return GEN_LQ('defn', { istilah: ks[k], ans: vcap(PSDEF[key[k]]) + '.', work: [ex] });
};
PS.pfo = (r, i) => {
  const [P, v, O] = psAt(r, PSPFO, i), ayat = `${P} ${v} ${O}.`;
  return GEN_LQ('pfo', { ayat, ans: `Produk: ${P.toLowerCase()}; fungsi: ${v}; objek: ${O}`, work: ['Ayat fungsi: [produk] + [fungsi: kata kerja] + [objek].', `${O[0].toUpperCase() + O.slice(1)} menerima kesan daripada fungsi ${P.toLowerCase()}.`] }, { figAns: psFigFungsi(P, v, O) });
};
PS.simbol = (r, i) => {
  const k = i == null ? r.i(1, 4) : (i % 4) + 1;
  return GEN_LQ('simbol', { nama: PSSIM[k - 1], rupa: PSRUPA[k - 1], ans: `${PSSIM[k - 1]}`, work: [`Simbol ${k}: ${PSRUPA[k - 1]}.`, k > 1 ? 'Simbol 2, 3 dan 4 merupakan masalah fungsi.' : 'Simbol ini bukan masalah fungsi.'] }, { fig: psFigSym(k) });
};
PS.komp = (r, i) => {
  const j = i == null ? r.i(0, 5) : i % 6, [k, f] = PSKOMP[j % 3];
  const v = vq('komp', { k, f, ans: '', work: [] });
  const tanyaKomp = /manakah/.test(v.q);
  return { q: v.q, ans: tanyaKomp ? k : f + '.', work: [`${k}: ${f.toLowerCase()}.`, 'Komponen ialah bahagian-bahagian kecil yang berfungsi menyokong sistem.'], fig: psFigBerus() };
};
PS.garis = (r, i) => {
  const j = i == null ? r.i(0, 3) : i % 4, L = PSLINE[j];
  return GEN_LQ('garis', { a: L.a, b: L.b, ans: PSSIM[L.k - 1], work: [L.why, L.k > 1 ? 'Ini ialah masalah fungsi.' : 'Ini fungsi berguna, bukan masalah fungsi.'] }, { fig: psFigModel(j, false), figAns: psFigModel(-1, true) });
};
PS.mfungsi = () => GEN_LQ('mfungsi', { ans: 'Simbol 2 (berguna tetapi tidak mencukupi), simbol 3 (berguna tetapi berlebihan) dan simbol 4 (memudaratkan). Dalam berus gigi: bulu berus → gigi (tidak mencukupi) dan bulu berus → gusi (memudaratkan).', work: ['Simbol 1 (berguna) bukan masalah fungsi.', 'Kotoran di celah gigi tidak tertanggal sepenuhnya; bulu yang keras melukakan gusi.'] }, { figAns: psFigModel(-1, true) });
PS.k12 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) { const b = r.i(1, 3); return { q: 'Lengkapkan rantai analisis berantai punca kesan (CECA) bagi masalah gusi luka dan berdarah apabila memberus gigi. Nyatakan kotak yang ditanda ?.', ans: PSCECA[b] + '.', work: ['Masalah: gusi luka dan berdarah → Kenapa? Bulu berus menekan gusi terlalu kuat → Kenapa? Bulu berus terlalu keras → Parameter punca: kekerasan bulu berus.', 'Teruskan bertanya "Kenapa?" sehingga jumpa parameter yang boleh diubah.'], fig: psFigCeca(b), figAns: psFigCeca(-1) }; }
  if (j === 1) return { q: 'Parameter punca masalah berus gigi ialah kekerasan bulu berus. Terangkan mengapa masalah ini tidak boleh diselesaikan dengan hanya membuat bulu berus lebih lembut.', ans: 'Bulu lembut tidak melukakan gusi, tetapi kotoran tidak tertanggal dengan bersih (masalah baharu). Bulu perlu keras DAN lembut: ini percanggahan fizikal.', work: ['Bulu keras: kotoran tertanggal, tetapi gusi luka.', 'Bulu lembut: gusi selamat, tetapi kotoran tertinggal.'] };
  return { q: 'Bina model fungsi bagi berus gigi. Nyatakan jenis setiap garisan interaksi dan kenal pasti masalah fungsinya.', ans: 'Pemegang → kepala berus: berguna. Kepala berus → bulu berus: berguna. Bulu berus → gigi: berguna tetapi tidak mencukupi. Bulu berus → gusi: memudaratkan. Masalah fungsi: bulu berus → gigi dan bulu berus → gusi.', work: ['Komponen: pemegang, kepala berus, bulu berus. Objek: gigi.', 'Simbol 2, 3 dan 4 merupakan masalah fungsi.'], figAns: psFigModel(-1, true) };
};
/* ---------- 1.3 ---------- */
PS.defpf = () => GEN_LQ('defpf', { ans: 'Percanggahan fizikal ialah salah satu parameter komponen yang bertentangan.', work: ['Contoh: kaki meja perlu panjang untuk murid tinggi DAN pendek untuk murid rendah.'] }, { figAns: psFigMeja('panjang ⟷ pendek') });
PS.meja = (r, i) => {
  const j = i == null ? r.i(0, 5) : i % 6, [x, y] = PSMEJA[j % 3], [a, b] = j < 3 ? [x, y] : [y, x];
  return GEN_LQ('meja', { a, ans: b, work: [`Pasangan parameter kaki meja: ${a} – ${b}.`, 'Contoh parameter kaki meja dalam DSKP: panjang – pendek; berat – ringan; tinggi – rendah.'] }, { fig: psFigMeja(`${a} ⟷ ?`), figAns: psFigMeja(`${a} ⟷ ${b}`) });
};
PS.prc = (r, i) => {
  const [n, en, c] = psAt(r, PSPR, i);
  return GEN_LQ('prc', { c, ans: `${n} (${en})`, work: [`Contoh ${n.toLowerCase()}: ${c}`] });
};
PS.pren = (r, i) => {
  const [n, en, c] = psAt(r, PSPR, i);
  return GEN_LQ('pren', { en, ans: n, work: [`Contoh: ${c}`] });
};
PS.kenalpf = (r, i) => {
  const [x, p, a, sa, b, sb] = psAt(r, PSPF, i);
  return GEN_LQ('kenalpf', { x, ans: `Parameter: ${p}. Perlu ${a} (${sa}) DAN ${b} (${sb}).`, work: ['Percanggahan fizikal ialah satu parameter komponen yang bertentangan.', `${vcap(p)} perlu ${a} dan ${b} pada masa yang sama.`] });
};
PS.pilih = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Kaki meja perlu panjang DAN pendek. Antara prinsip berikut, pilih yang paling sesuai dan justifikasikan: (A) penyarangan, (B) ubah warna, (C) murah / tidak tahan lama.', ans: '(A) Penyarangan. Kaki bersarang boleh dipanjangkan untuk murid tinggi dan dipendekkan untuk murid rendah.', work: ['(B) Warna tidak mengubah panjang kaki meja.', '(C) Meja pakai buang tidak menyelesaikan masalah panjang – pendek.'] };
  if (j === 1) return { q: 'Seorang murid mencadangkan prinsip <b>ubah warna</b> untuk menyelesaikan percanggahan panjang – pendek kaki meja. Adakah cadangan ini sesuai? Terangkan.', ans: 'Tidak sesuai. Warna tidak mengubah panjang kaki meja, jadi percanggahan masih ada.', work: ['Prinsip yang sesuai: penyarangan (kaki bersarang yang boleh ditarik keluar).'] };
  return { q: 'Bulu berus gigi perlu keras DAN lembut. Cadangkan satu prinsip inventif yang sesuai dan terangkan.', ans: 'Kualiti setempat: bahagian bulu yang berbeza boleh mempunyai kekerasan yang berbeza.', work: ['Percanggahan: bulu keras untuk menanggalkan kotoran, bulu lembut supaya gusi tidak luka.', 'Kualiti setempat: setiap bahagian produk ada ciri atau fungsi berbeza.'] };
};
PS.cadang = (r, i) => {
  const j = i == null ? r.i(0, 1) : i % 2;
  return j === 0
    ? { q: 'Cadangkan perubahan reka bentuk meja berdasarkan prinsip penyarangan.', ans: 'Kaki meja teleskopik: tiub kaki bersarang yang boleh ditarik keluar atau ditolak masuk untuk melaras panjang kaki.', work: ['Kaki dipanjangkan untuk murid tinggi dan dipendekkan untuk murid rendah.'] }
    : { q: 'Terangkan bagaimana kaki meja teleskopik menyelesaikan percanggahan fizikal meja.', ans: 'Panjang kaki boleh dilaras: dipanjangkan untuk murid tinggi dan dipendekkan untuk murid rendah, jadi satu meja sesuai untuk kedua-duanya.', work: ['Percanggahan: kaki perlu panjang DAN pendek.', 'Prinsip: penyarangan (nested doll).'] };
};
PS.k13 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Murid tinggi terpaksa membongkok, manakala murid rendah tidak sampai ke meja. Justifikasikan cadangan perubahan reka bentuk meja dalam bentuk jadual: Masalah · Percanggahan fizikal · Prinsip inventif · Cadangan.', ans: 'Masalah: meja tidak selesa untuk murid tinggi dan rendah · PF: kaki meja perlu panjang DAN pendek · Prinsip: penyarangan · Cadangan: kaki teleskopik yang boleh dilaras.', work: ['Pilih prinsip yang benar-benar mengubah parameter yang bercanggah (panjang kaki).'] };
  if (j === 1) return { q: 'Bulu berus gigi yang keras melukakan gusi. Lengkapkan jadual justifikasi: Masalah · Percanggahan fizikal · Prinsip inventif · Cadangan.', ans: 'Masalah: gusi luka dan berdarah · PF: bulu perlu keras (tanggal kotoran) DAN lembut (gusi tidak luka) · Prinsip: kualiti setempat · Cadangan: bahagian bulu yang berbeza mempunyai kekerasan yang berbeza.', work: ['Parameter punca masalah (daripada CECA): kekerasan bulu berus.'] };
  return { q: 'Lakarkan kaki meja yang diubah suai menggunakan prinsip penyarangan. Labelkan bahagian kaki yang bersarang dan tunjukkan arah ia dilaras.', ans: 'Lakaran kaki teleskopik: tiub dalam bersarang di dalam tiub luar, anak panah menunjukkan kaki boleh dipanjangkan dan dipendekkan.', work: ['Fokus lakaran pada bahagian yang mempunyai masalah inventif (kaki meja).'], fig: psFigLukis(), kind: 'lukis' };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '1.1': {
    m: [() => PS.kenal(psRG), () => PS.kenal(psRG), () => PS.maksud(psRG), () => PS.bs(psRG, PSBS1)],
    s: [() => PS.kesan(psRG), () => PS.susun(psRG), () => PS.banding(psRG)],
    k: [() => PS.k11(psRG)]
  },
  '1.2': {
    m: [() => PS.defn(psRG), () => PS.pfo(psRG), () => PS.simbol(psRG), () => PS.bs(psRG, PSBS2)],
    s: [() => PS.komp(psRG), () => PS.garis(psRG), () => PS.mfungsi(psRG)],
    k: [() => PS.k12(psRG)]
  },
  '1.3': {
    m: [() => PS.defpf(psRG), () => PS.meja(psRG), () => PS.prc(psRG), () => PS.pren(psRG), () => PS.bs(psRG, PSBS3)],
    s: [() => PS.kenalpf(psRG), () => PS.pilih(psRG), () => PS.cadang(psRG)],
    k: [() => PS.k13(psRG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const psOff = {};                                   // ofset berbenih setiap penjana (supaya urutan tidak sama setiap subtopik)
const psI = (g, i) => { if (psOff[g] == null || i === 0) psOff[g] = wri(0, 50); return i + psOff[g]; };
// 1.1
WG.kenal = i => PS.kenal(psRW, psI('kenal', i));
WG.maksud = i => PS.maksud(psRW, i);
WG.bs1 = i => PS.bs(psRW, PSBS1, psI('bs1', i));
WG.kesan = i => PS.kesan(psRW, psI('kesan', i));
WG.susun = () => PS.susun(psRW);
WG.banding = () => PS.banding(psRW);
WG.k11 = i => PS.k11(psRW, psI('k11', i));
// 1.2
WG.defn = i => PS.defn(psRW, i);
WG.pfo = i => PS.pfo(psRW, psI('pfo', i));
WG.simbol = i => PS.simbol(psRW, i);
WG.bs2 = i => PS.bs(psRW, PSBS2, psI('bs2', i));
WG.komp = i => PS.komp(psRW, i);
WG.garis = i => PS.garis(psRW, i);
WG.mfungsi = () => PS.mfungsi(psRW);
WG.k12 = i => PS.k12(psRW, i);
// 1.3
WG.defpf = () => PS.defpf(psRW);
WG.meja = i => PS.meja(psRW, i);
WG.prc = i => PS.prc(psRW, psI('prc', i));
WG.pren = i => PS.pren(psRW, psI('pren', i) + 5);
WG.bs3 = i => PS.bs(psRW, PSBS3, psI('bs3', i));
WG.kenalpf = i => PS.kenalpf(psRW, i);
WG.pilih = i => PS.pilih(psRW, i);
WG.cadang = i => PS.cadang(psRW, i);
WG.k13 = i => PS.k13(psRW, i);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '1.1': [['m', 'kenal', 8], ['m', 'maksud', 4], ['m', 'bs1', 6], ['s', 'kesan', 4], ['s', 'susun', 3], ['s', 'banding', 2], ['k', 'k11', 3]],
  '1.2': [['m', 'defn', 5], ['m', 'pfo', 6], ['m', 'simbol', 4], ['m', 'bs2', 3], ['s', 'komp', 3], ['s', 'garis', 4], ['s', 'mfungsi', 2], ['k', 'k12', 3]],
  '1.3': [['m', 'defpf', 3], ['m', 'meja', 3], ['m', 'prc', 6], ['m', 'pren', 4], ['m', 'bs3', 2], ['s', 'kenalpf', 4], ['s', 'pilih', 3], ['s', 'cadang', 2], ['k', 'k13', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function psOpts(ans, cands) {
  const w = shuffle([...new Set(cands.filter(x => x !== ans))]).slice(0, 3);
  const opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const psMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const PSJENIS = ['Masalah inventif', 'Masalah bukan inventif', 'Percanggahan fizikal', 'Masalah fungsi'];
const CQGEN = {
  masalah: [
    () => { const inv = Math.random() < .5; return psMcq(`Masalah yang ${inv ? '<b>mempunyai</b>' : '<b>tidak mempunyai</b>'} kesan sampingan apabila usaha penambahbaikan berlaku ialah …`, psFigIkon('masalah'), psOpts(inv ? 'Masalah inventif' : 'Masalah bukan inventif', PSJENIS)); },
    () => { const st = pick(PSSIT); return psMcq(`${st.s} Apakah jenis masalah ini?`, psFigSit(st, false), psOpts(st.kesan ? 'Masalah inventif' : 'Masalah bukan inventif', PSJENIS)); },
    () => { const st = pick(PSSITI); return psMcq(`Apakah kesan sampingan apabila kita <b>${st.b.toLowerCase()}</b>?`, psFigSit(st, false), psOpts(vcap(st.kesan), PSSITI.map(x => vcap(x.kesan)).concat(['Tiada kesan sampingan']))); }
  ],
  proses: [
    () => psMcq('Apakah langkah <b>pertama</b> dalam proses penyelesaian masalah inventif?', psFigProses(0, 0), psOpts('Kenal pasti masalah', PSPROSES.slice(1))),
    () => { const k = ri(1, 4); return psMcq(`Dalam proses penyelesaian masalah inventif, apakah langkah selepas <b>${PSPROSES[k - 1].toLowerCase()}</b>?`, psFigProses(0, k), psOpts(PSPROSES[k], PSPROSES.filter((_, j) => j !== k))); },
    () => { const b = Math.random() < .5; return psMcq(b ? 'Masalah bukan inventif diselesaikan dengan …' : 'Masalah inventif diselesaikan dengan …', psFigIkon('masalah'), psOpts(b ? 'Terus membaiki atau mengganti bahagian yang rosak' : 'Analisis fungsi, cari percanggahan fizikal, pilih prinsip inventif', ['Terus membaiki atau mengganti bahagian yang rosak', 'Analisis fungsi, cari percanggahan fizikal, pilih prinsip inventif', 'Mengecat semula produk dengan warna lain', 'Membiarkan masalah itu tanpa tindakan'])); }
  ],
  fungsi: [
    () => { const [P, v, O] = pick(PSPFO), j = ri(0, 2), lab = ['Produk', 'Fungsi', 'Objek'][j], w = [P.toLowerCase(), v, O][j]; return psMcq(`Dalam ayat "<i>${P} ${v} ${O}</i>", perkataan <b>${w}</b> ialah …`, psFigFungsi(P, v, O), psOpts(lab, ['Produk', 'Fungsi', 'Objek', 'Komponen'])); },
    () => { const T = [['Produk', 'produk'], ['Fungsi', 'fungsi'], ['Objek', 'objek'], ['Komponen', 'komponen']], [n, k] = pick(T); return psMcq(`${vcap(PSDEF[k])}. Istilah ini ialah …`, psFigBerus(), psOpts(n, T.map(x => x[0]))); },
    () => { const [k, f] = pick(PSKOMP); return psMcq(`Komponen berus gigi manakah yang berfungsi: <i>${f.toLowerCase()}</i>?`, psFigBerus(), psOpts(k, PSKOMP.map(x => x[0]).concat(['Ubat gigi']))); }
  ],
  interaksi: [
    () => { const k = ri(1, 4); return psMcq('Simbol garisan interaksi ini mewakili fungsi …', psFigSym(k), psOpts(PSSIM[k - 1], PSSIM)); },
    () => { const j = ri(0, 3), L = PSLINE[j]; return psMcq(`Dalam model fungsi berus gigi, apakah jenis interaksi ${L.a.toLowerCase()} → ${L.b}?`, psFigModel(j, false), Object.assign(psOpts(PSSIM[L.k - 1], PSSIM), {})); },
    () => Math.random() < .5
      ? psMcq('Kaedah untuk menjejak punca masalah dengan bertanya "Kenapa?" berulang kali ialah …', psFigCeca(-1), psOpts('Analisis berantai punca kesan (CECA)', ['Analisis berantai punca kesan (CECA)', 'Lakaran isometrik', 'Carta Gantt', 'Ubah warna']))
      : psMcq('Berdasarkan rantai CECA, apakah parameter punca masalah gusi berdarah?', psFigCeca(3), psOpts('Kekerasan bulu berus', ['Kekerasan bulu berus', 'Warna pemegang', 'Panjang pemegang', 'Saiz kepala berus']))
  ],
  pf: [
    () => psMcq('Salah satu parameter komponen yang bertentangan dikenali sebagai …', psFigIkon('pf'), psOpts('Percanggahan fizikal', ['Percanggahan fizikal', 'Masalah bukan inventif', 'Garisan interaksi', 'Model fungsi'])),
    () => { const [x, p, a, sa, b] = pick(PSPF); return psMcq(`Apakah percanggahan fizikal bagi ${x}?`, psFigIkon('pf'), psOpts(`${vcap(p)}: ${a} DAN ${b}`, PSPF.filter(y => y[1] !== p).map(y => `${vcap(y[1])}: ${y[2]} DAN ${y[4]}`).concat([`${vcap(p)}: ${a} sahaja`]))); },
    () => { const [a, b] = pick(PSMEJA); return psMcq(`Kaki meja perlu <b>${a}</b> DAN <b>${b}</b>. Ini contoh …`, psFigMeja(`${a} ⟷ ${b}`), psOpts('Percanggahan fizikal', PSJENIS.concat(['Bahan komposit']))); }
  ],
  prinsip: [
    () => { const [n, en] = pick(PSPR); return psMcq(`Prinsip inventif <i>${en}</i> dalam Bahasa Melayu ialah …`, psFigIkon('prinsip'), psOpts(n, PSPR.map(x => x[0]))); },
    () => { const [n, , c] = pick(PSPR); return psMcq(`<i>${c}</i> Prinsip inventif manakah ini?`, psFigIkon('prinsip'), psOpts(n, PSPR.map(x => x[0]))); },
    () => psMcq('Kaki meja perlu panjang DAN pendek. Prinsip inventif manakah paling sesuai?', psFigMeja('panjang ⟷ pendek'), psOpts('Penyarangan', ['Penyarangan', 'Ubah warna', 'Murah / tidak tahan lama', 'Maklum balas', 'Meniru']))
  ]
};
const CQT = { masalah: 'Jenis masalah', proses: 'Proses penyelesaian', fungsi: 'Produk, fungsi & objek', interaksi: 'Garisan interaksi & CECA', pf: 'Percanggahan fizikal', prinsip: 'Prinsip inventif' };
function psCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.masalah;
  const k = L === 0 ? (Math.random() < .7 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) { return psCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return psCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
