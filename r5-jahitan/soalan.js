'use strict';
/* =================== R5-JAHITAN · SOALAN BAB 4 TEKNOLOGI RUMAH TANGGA (RBT Tahun 5, SK 4.3 Artikel Jahitan) ===================
   Latihan Kelas guna Math.random; Lembaran Kerja guna rawak berbenih (wri/wpick/WR) supaya bank sentiasa sama.
   Semua fakta ikut DSKP RBT KSSR Tahun 5 (SP 4.3.1 – 4.3.7) dan buku teks RBT Tahun 5 (BT ms 2 – 19).
   Soalan untuk murid 10–11 tahun: ayat pendek, satu idea setiap soalan. Nama global berawalan rj. */

/* =================== pembantu rawak =================== */
const rjRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const rjRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const rjShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rjAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);
const rjLow = s => s[0].toLowerCase() + s.slice(1);
const rjRM = v => 'RM' + v.toFixed(2);

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const rjT = (x, y, t, c = 'tx', z = 17, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const rjBox = (x, y, w, h, c, t, z = 15, tc = 'tx') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="2.5"/>` + (t ? String(t).split('\n').map((s, i, A) => rjT(x + w / 2, y + h / 2 + (i - (A.length - 1) / 2) * z * 1.2, s, tc, z)).join('') : '');
const rjLn = (x1, y1, x2, y2, c = 'mu', w = 3) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"/>`;
const rjArr = (x1, y1, x2, y2, c = 'mu') => { const a = Math.atan2(y2 - y1, x2 - x1), s = 10, p = k => `${(x2 + s * Math.cos(a + Math.PI + k)).toFixed(1)} ${(y2 + s * Math.sin(a + Math.PI + k)).toFixed(1)}`; return rjLn(x1, y1, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), c, 3) + `<path d="M${p(-.45)} L${x2} ${y2} L${p(.45)} Z" style="fill:var(--${c})"/>`; };
const rjSvg = (vb, inner, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;
function rjWrap(s, n) { const w = String(s).split(' '), out = []; let cur = ''; w.forEach(x => { if ((cur + ' ' + x).trim().length > n && cur) { out.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }); if (cur) out.push(cur); return out.slice(0, 3).join('\n'); }
/* mata jahitan pada sekeping fabrik */
function rjFigJahit(kind) {
  const c = 'pk', m = 110; let s = `<rect x="20" y="50" width="410" height="120" rx="12" style="fill:color-mix(in srgb,var(--mu) 14%,transparent);stroke:var(--mu)" stroke-width="2"/>`;
  if (kind === 'kia') { for (let k = 0; k < 11; k++) s += rjLn(45 + k * 34, m, 79 + k * 34, m, c, 5); for (let k = 0; k < 12; k++) s += `<circle cx="${45 + k * 34}" cy="${m}" r="3" style="fill:var(--tx)"/>`; }
  else if (kind === 'halus') { for (let k = 0; k < 12; k++) s += rjLn(45 + k * 32, m, 63 + k * 32, m, c, 5); }
  else if (kind === 'kasar') { for (let k = 0; k < 4; k++) s += rjLn(45 + k * 96, m, 113 + k * 96, m, c, 5); }
  else if (kind === 'sembat') { s += rjLn(20, m + 12, 430, m + 12, 'mu', 2); for (let k = 0; k < 13; k++) s += rjLn(45 + k * 29, m + 24, 57 + k * 29, m - 18, c, 4); }
  else if (kind === 'pangkah') { let d = `M40 ${m - 22}`; for (let k = 0; k < 14; k++) d += ` L${40 + 27 * (k + 1)} ${k % 2 ? m - 22 : m + 22}`; s += `<path d="${d}" fill="none" style="stroke:var(--${c})" stroke-width="4" stroke-linejoin="round"/>`; for (let k = 1; k < 14; k++) { const y = k % 2 ? m + 22 : m - 22, x = 40 + 27 * k; s += rjLn(x - 6, y, x + 6, y, c, 4); } }
  else if (kind === 'insang') { s += rjLn(40, m + 34, 410, m + 34, c, 4); for (let k = 0; k < 13; k++) s += rjLn(48 + k * 28, m + 34, 48 + k * 28, m - 20, c, 4); }
  return rjSvg('0 0 450 200', s, 'Mata jahitan tangan');
}
/* aliran langkah; hide = indeks kotak '?' */
function rjFigAlir(list, hide, cols) {
  cols = cols || 3; const n = list.length, rows = Math.ceil(n / cols), bw = (430 - (cols - 1) * 16) / cols; let s = '';
  list.forEach((t, k) => { const x = 10 + (k % cols) * (bw + 16), y = 10 + Math.floor(k / cols) * 92; s += rjBox(x, y, bw, 70, k === hide ? 'pk' : ['tr', 'am', 'gr'][Math.floor(k / cols) % 3], k === hide ? '?' : `${k + 1}. ` + rjWrap(t, 15), 12) + (k % cols < cols - 1 && k < n - 1 ? rjArr(x + bw + 2, y + 35, x + bw + 14, y + 35) : ''); });
  return rjSvg(`0 0 450 ${rows * 92 + 10}`, s, 'Aliran langkah');
}
/* ikon ringkas */
function rjFigIkon(k) {
  if (k === 'alat') return rjSvg('0 0 450 200', rjLn(120, 70, 300, 120, 'tx', 7) + rjLn(120, 150, 300, 100, 'tx', 7) + `<ellipse cx="340" cy="70" rx="40" ry="26" fill="none" style="stroke:var(--pk)" stroke-width="7"/><ellipse cx="340" cy="150" rx="40" ry="26" fill="none" style="stroke:var(--pk)" stroke-width="7"/>` + rjT(110, 180, 'Alatan jahitan', 'mu', 15), 'Alatan jahitan');
  if (k === 'kos') return rjSvg('0 0 450 200', rjBox(20, 40, 190, 120, 'am', 'Harga seunit\n× kuantiti', 17) + rjArr(214, 100, 236, 100) + rjBox(240, 40, 190, 120, 'gr', 'Jumlah\n(RM)', 18), 'Anggaran kos');
  if (k === 'lakar') return rjSvg('0 0 450 200', `<rect x="140" y="30" width="170" height="130" rx="14" fill="none" style="stroke:var(--tr)" stroke-width="3"/>` + rjT(225, 95, 'Fabrik', 'mu', 15) + rjLn(325, 95, 360, 95, 'mu', 2) + rjT(395, 95, '25 cm', 'tx', 14) + rjT(225, 182, 'Lakaran bermaklumat', 'mu', 14), 'Lakaran');
  return rjFigJahit('kia');
}

/* =================== DATA (sumber: DSKP + buku teks) =================== */
// SP 4.3.1 · BT ms 4–5: [jenis, nama, tetap/sementara, kegunaan ringkas, kegunaan penuh]
const RJJAHIT = [
  ['kia', 'Jahitan kia', 'tetap', 'memulakan dan mematikan jahitan', 'memulakan dan mematikan jahitan; jahitan tetap; menjahit kelim yang meretas dan menggantikan jahitan mesin'],
  ['halus', 'Jahitan jelujur halus', 'tetap', 'membuat kedutan atau sulaman pada fabrik', 'jahitan tetap; membuat kedutan atau sulaman pada fabrik; membaiki kelepet yang meretas'],
  ['kasar', 'Jahitan jelujur kasar', 'sementara', 'menetapkan kedudukan dua atau lebih fabrik semasa menjahit', 'jahitan sementara untuk menetapkan kedudukan dua atau lebih fabrik semasa menjahit'],
  ['sembat', 'Jahitan sembat', 'tetap', 'menjahit bahagian kelepet atau bahan hiasan', 'jahitan tetap untuk menjahit bahagian kelepet atau bahan hiasan'],
  ['pangkah', 'Jahitan silang pangkah', 'tetap', 'mengemaskan kelepet, lipatan atau tepi kain', 'jahitan tetap untuk mengemaskan bahagian kelepet, lipatan atau tepi kain serta sebagai jahitan hiasan'],
  ['insang', 'Jahitan insang pari', 'tetap', 'mengemaskan tepi fabrik dan menjahit motif', 'jahitan tetap untuk mengemaskan bahagian tepi fabrik dan jahitan hiasan untuk menjahit motif']
];
const RJNAMA = RJJAHIT.map(x => x[1]);
// SP 4.3.2 · BT ms 7–9: [alatan, fungsi, ms]
const RJALAT = [
  ['Pita ukur', 'mengukur fabrik atau mengambil ukuran badan', 7], ['Pembaris', 'mengukur dan menandakan pola', 7], ['Kapur tukang jahit', 'membuat tanda pada fabrik', 7],
  ['Roda surih', 'memindahkan tanda pola ke fabrik', 7], ['Kertas karbon tukang jahit', 'memindahkan tanda pola, garisan dan motif ke fabrik dengan roda surih', 8],
  ['Jarum peniti', 'menyemat pola pada fabrik dan menetapkan kepingan fabrik sebelum menjahit', 8], ['Gunting fabrik', 'menggunting fabrik', 8], ['Gunting kertas', 'memotong kertas bagi membentuk pola', 8],
  ['Jarum jahit tangan', 'menjahit fabrik dengan tangan', 9], ['Mesin jahit tangan', 'menjahit fabrik secara manual', 9], ['Mesin jahit mini', 'menjahit fabrik dengan menggunakan elektrik', 9],
  ['Peretas jahitan', 'meretas dan menanggalkan mata jahitan serta memotong lubang butang', 9]
];
// SP 4.3.6 · BT ms 14: [nama, 'Alatan' / 'Bahan']
const RJAB = [['Jarum jahit tangan', 'Alatan'], ['Roda surih', 'Alatan'], ['Peretas jahitan', 'Alatan'], ['Gunting fabrik', 'Alatan'], ['Pembaris lurus', 'Alatan'], ['Kapur tukang jahit', 'Alatan'],
  ['Fabrik', 'Bahan'], ['Span', 'Bahan'], ['Velkro', 'Bahan'], ['Benang', 'Bahan'], ['Renda', 'Bahan'], ['Kertas perang', 'Bahan']];
// SP 4.3.3 – 4.3.7 · BT ms 10
const RJPROSES = ['Menjanakan idea kreatif', 'Melakar reka bentuk', 'Menilai lakaran dan membuat penambahbaikan', 'Mengira dan membuat anggaran kos', 'Menghasilkan artikel jahitan', 'Membuat pembentangan'];
// SP 4.3.4 · BT ms 12: [elemen, huraian]
const RJNILAI = [['Rupa', 'reka bentuk artikel'], ['Ruang', 'ruang pemakaian tali pinggang keledar'], ['Saiz', 'saiz artikel dengan lebar tali pinggang keledar'], ['Nilai', 'corak pada permukaan fabrik']];
// SP 4.3.5 · BT ms 13: [bahan, harga seunit, unit, kuantiti]
const RJKOS = [['fabrik', 3.50, 'meter', 0.3], ['span', 2.50, 'meter', 0.2], ['velkro', 3.00, 'meter', 0.15], ['renda', 2.50, 'meter', 0.3]];
// SP 4.3.6 · DSKP catatan + BT ms 14–17
const RJLANGKAH5 = ['Menyediakan pola', 'Menyusun atur pola', 'Memindahkan tanda pola', 'Menggunting fabrik', 'Mencantum'];
const RJLANGKAH = ['Lukis pola pada kertas mengikut saiz lakaran', 'Potong pola dengan gunting kertas', 'Susun pola di atas dua kepingan fabrik dan span', 'Semat jarum peniti untuk menetapkan kedudukan pola',
  'Tanda garisan gunting dengan kapur tukang jahit dan keluarkan pola', 'Gunting fabrik dan span mengikut garisan gunting', 'Letak kertas karbon di antara pola dengan S.D fabrik', 'Pindah garisan pemadan dengan roda surih',
  'Letak velkro pada S.L fabrik', 'Jahit velkro pada kedua-dua keping fabrik', 'Temukan S.L fabrik dan susun pada span', 'Jahit mengikut garisan pemadan dan tinggalkan ruang 5 cm hingga 7 cm',
  'Terbalikkan artikel melalui ruang yang ditinggalkan', 'Lengkapkan dengan mata jahitan sembat', 'Jahit renda pada bahagian tepi sebagai hiasan'];
// SP 4.3.7 · BT ms 18
const RJSEMAK = ['Perkenalkan ahli kumpulan', 'Perkenalkan produk', 'Hubung kait produk dengan situasi', 'Alatan dan bahan yang digunakan', 'Lakaran yang dihasilkan', 'Cara menghasilkan artikel jahitan',
  'Jenis mata jahitan yang digunakan', 'Kelebihan produk', 'Masalah semasa menghasilkan artikel jahitan', 'Cara menyelesaikan masalah', 'Sesi soal jawab'];

/* =================== QV: bank cara tanya =================== */
const QV = {
  bs: [
    ({ s }) => ({ q: `Betul atau salah?<br>"${s}"` }),
    ({ s }) => ({ q: `Nyatakan sama ada pernyataan ini betul atau salah.<br>"${s}"` }),
    ({ s, ok }) => ({ q: `Tandakan (✓) jika betul atau (✗) jika salah.<br>"${s}"`, ans: ok ? '✓ Betul' : '✗ Salah' })
  ],
  fungsi: [
    ({ x }) => ({ q: `Apakah fungsi <b>${rjLow(x)}</b>?` }),
    ({ x }) => ({ q: `Nyatakan kegunaan <b>${rjLow(x)}</b>.` }),
    ({ x }) => ({ q: `<b>${x}</b> digunakan untuk …` })
  ]
};

/* =================== pembina soalan (r = rjRG atau rjRW; i = indeks tetap untuk Lembaran) =================== */
const RJQ = {};
RJQ.bs = (r, bank, i) => { const [s, ok, w] = rjAt(r, bank, i); return GEN_LQ('bs', { s, ok, ans: ok ? 'Betul' : 'Salah', work: [w] }); };
// SP 4.3.1 · BT ms 4–5
RJQ.nama = (r, i) => { const [k, n, , g] = rjAt(r, RJJAHIT, i); return { q: `Mata jahitan dalam rajah digunakan untuk <i>${g}</i>. Namakan mata jahitan ini.`, ans: vcap(n), work: [`${n}: ${RJJAHIT.find(x => x[0] === k)[4]} (buku teks ms 4–5).`], fig: rjFigJahit(k) }; };
RJQ.guna = (r, i) => { const [k, n, , , g] = rjAt(r, RJJAHIT, i); return { q: `Nyatakan satu kegunaan <b>${rjLow(n)}</b>.`, ans: vcap(g.split(';')[0]) + '.', work: [`${n}: ${g} (buku teks ms 4–5).`], fig: rjFigJahit(k) }; };
RJQ.jenis = (r, i) => { const [k, n, j] = rjAt(r, RJJAHIT, i); return { q: `Adakah <b>${rjLow(n)}</b> jahitan tetap atau jahitan sementara?`, ans: vcap(j), work: [j === 'sementara' ? 'Jelujur kasar ialah jahitan sementara; ia ditanggalkan selepas selesai menjahit (buku teks ms 4).' : `${n} ialah jahitan tetap (buku teks ms 4–5).`], fig: rjFigJahit(k) }; };
// SP 4.3.2 · BT ms 7–9
RJQ.fungsi = (r, i) => { const [x, f, ms] = rjAt(r, RJALAT, i); return GEN_LQ('fungsi', { x, ans: vcap(f) + '.', work: [`${x}: ${f} (buku teks ms ${ms}).`] }, { fig: rjFigIkon('alat') }); };
RJQ.alatFor = (r, i) => { const [x, f, ms] = rjAt(r, RJALAT, i); return { q: `Alatan jahitan manakah digunakan untuk <i>${f}</i>?`, ans: x, work: [`${x} (buku teks ms ${ms}).`], fig: rjFigIkon('alat') }; };
const RJBS1 = [
  ['Fabrik ialah kain yang diperbuat daripada benang yang ditenun.', 1, 'Buku teks ms 4.'],
  ['Kapas, linen dan sutera ialah contoh fabrik.', 1, 'Buku teks ms 4.'],
  ['Jahitan jelujur kasar ialah jahitan tetap.', 0, 'Jelujur kasar ialah jahitan sementara (ms 4).'],
  ['Jarak mata jahitan jelujur halus ialah 3 mm hingga 5 mm.', 1, 'Tahukah Kamu ms 5.'],
  ['Gunting kertas digunakan untuk menggunting fabrik.', 0, 'Gunting kertas memotong kertas untuk membentuk pola (ms 8).'],
  ['Mesin jahit mini menggunakan elektrik untuk berfungsi.', 1, 'Buku teks ms 9.'],
  ['Fabrik dan benang ialah dua bahan penting dalam jahitan.', 1, 'Tahukah Kamu ms 9.'],
  ['Peretas jahitan digunakan untuk mengukur badan.', 0, 'Peretas meretas dan menanggalkan mata jahitan (ms 9).'],
  ['Mata jahitan boleh digunakan sebagai hiasan.', 1, 'Buku teks ms 4.']
];
RJQ.k3a = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Tepi kain pengelap tangan Siti mudah rosak. Pilih <b>satu</b> mata jahitan yang sesuai untuk mengemaskan tepinya dan berikan sebabnya.', ans: 'Jahitan insang pari (atau silang pangkah), kerana ia jahitan tetap untuk mengemaskan tepi fabrik dan juga cantik sebagai hiasan.', work: ['SP 4.3.1 · buku teks ms 5. Nama Siti ialah contoh rekaan.'], fig: rjFigJahit('insang') };
  if (j === 1) return { q: 'Bandingkan jahitan <b>kia</b> dengan jahitan <b>jelujur kasar</b>. Nyatakan satu persamaan dan satu perbezaan.', ans: 'Persamaan: kedua-duanya mata jahitan tangan. Perbezaan: kia jahitan tetap (mula dan mati jahitan); jelujur kasar jahitan sementara yang ditanggalkan selepas menjahit.', work: ['SP 4.3.1 · buku teks ms 4.'], fig: rjFigJahit('kasar') };
  return { q: 'Ali mahu memindahkan tanda pola ke fabrik. Namakan <b>dua</b> alatan yang dia perlukan dan terangkan cara menggunakannya.', ans: 'Kertas karbon tukang jahit dan roda surih. Letak kertas karbon di antara pola dan fabrik, kemudian gerakkan roda surih di atas garisan pola.', work: ['SP 4.3.2 · buku teks ms 7–8, 15–16. Nama Ali ialah contoh rekaan.'], fig: rjFigIkon('alat') };
};

// ---------- 4.3b · SP 4.3.3 – 4.3.5 · BT ms 10 – 13
RJQ.proses = (r, i) => { const j = i == null ? r.i(0, 5) : i % 6; return { q: `Rajah menunjukkan proses kerja menghasilkan artikel jahitan. Namakan langkah ke-${j + 1} yang bertanda <b>?</b>.`, ans: RJPROSES[j], work: ['Proses kerja: ' + RJPROSES.join(' → ') + ' (buku teks ms 10).'], fig: rjFigAlir(RJPROSES, j), figAns: rjFigAlir(RJPROSES, -1) }; };
RJQ.elemen = (r, i) => { const [e, h] = rjAt(r, RJNILAI, i); return { q: `Semasa menilai lakaran alas tali pinggang keledar, <i>${h}</i> dinilai di bawah elemen apa?`, ans: e, work: ['Elemen penilaian: rupa, ruang, saiz, nilai (buku teks ms 12).'], fig: rjFigIkon('lakar') }; };
const RJBS2 = [
  ['Idea reka bentuk boleh terhasil daripada masalah di sekeliling kita.', 1, 'Buku teks ms 10.'],
  ['Jika projek individu, cukup satu lakaran idea sahaja.', 0, 'Sekurang-kurangnya dua lakaran idea (ms 11).'],
  ['Dalam projek kumpulan, setiap ahli menyumbangkan satu lakaran idea.', 1, 'Buku teks ms 11.'],
  ['Kita boleh menggabungkan ciri menarik beberapa lakaran menjadi lakaran terbaik.', 1, 'Buku teks ms 12.'],
  ['Semasa menilai lakaran, kita boleh bersikap berat sebelah.', 0, 'Kita perlu rasional dan tidak berat sebelah (ms 13).'],
  ['Velkro mempunyai dua permukaan, iaitu hook dan loop.', 1, 'Tahukah Kamu ms 13.'],
  ['Lakaran bermaklumat perlu ada label bahan dan ukuran.', 1, 'Pastikan maklumat lengkap pada lakaran (nota guru ms 11).'],
  ['Jumlah kos bahan alas tali pinggang keledar dalam buku teks ialah RM3.55.', 1, 'Jadual kos ms 13.']
];
RJQ.lakar = (r, i) => {
  const S = [['Projek dibuat secara individu. Berapakah bilangan minimum lakaran idea?', 'Dua lakaran idea.'], ['Apakah yang perlu ada pada lakaran bermaklumat?', 'Label bahan dan ukuran.'], ['Mengapakah lakaran perlu dinilai sebelum menghasilkan artikel?', 'Supaya lakaran dapat ditambah baik dan dijadikan panduan menghasilkan artikel.']];
  const [q, a] = rjAt(r, S, i); return { q, ans: a, work: ['SP 4.3.3 – 4.3.4 · buku teks ms 11–13.'], fig: rjFigIkon('lakar') };
};
RJQ.kos = (r, i) => {
  const [b, h, u, k] = rjAt(r, RJKOS, i), j = Math.round(h * k * 100) / 100;
  return { q: `Harga ${b} ialah ${rjRM(h)} se${u}. Alia menggunakan <b>${k} ${u}</b>. Berapakah kosnya?`, ans: rjRM(j), work: [`${rjRM(h)} × ${k} = ${rjRM(j)}`, 'Jadual kos buku teks ms 13.'], fig: rjFigIkon('kos') };
};
RJQ.gandaan = (r, i) => {
  const S = [[4.50, 10, 'Amar'], [3.55, 2, 'Alia'], [2.80, 5, 'Mei Ling'], [1.50, 4, 'Ravi']], [h, n, nm] = rjAt(r, S, i), t = Math.round(h * n * 100) / 100;
  return { q: `Kos satu artikel jahitan ialah ${rjRM(h)}. ${nm} mahu membuat <b>${n}</b> artikel yang sama. Berapakah anggaran kosnya?`, ans: rjRM(t), work: [`${rjRM(h)} × ${n} = ${rjRM(t)}`, i % 4 === 0 ? 'Uji Minda buku teks ms 19.' : 'Contoh rekaan berdasarkan Uji Minda ms 19.'], fig: rjFigIkon('kos') };
};
RJQ.susun = r => {
  const L = RJPROSES.slice(0, 4); let o; do o = rjShuf(r, [0, 1, 2, 3]); while (o.every((v, k) => v === k));
  return { q: `Susun langkah ini mengikut urutan: ${o.map((k, j) => `(${'abcd'[j]}) ${rjLow(L[k])}`).join('; ')}.`, ans: [0, 1, 2, 3].map(k => `(${'abcd'[o.indexOf(k)]})`).join(' → '), work: [L.join(' → ') + ' (buku teks ms 10).'] };
};
RJQ.k3b = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Kira jumlah kos bahan: fabrik 0.3 meter (RM3.50 / meter), velkro 0.15 meter (RM3.00 / meter) dan renda 0.3 meter (RM2.50 / meter).', ans: 'RM1.05 + RM0.45 + RM0.75 = RM2.25', work: ['Darab harga seunit dengan kuantiti, kemudian tambah (jadual kos ms 13).'], fig: rjFigIkon('kos') };
  if (j === 1) return { q: 'Ibu Damia sukar mengeluarkan makanan daripada ketuhar yang panas. Cadangkan satu artikel jahitan dan nyatakan <b>dua</b> maklumat yang perlu ada pada lakarannya.', ans: 'Contoh: sarung tangan ketuhar. Maklumat lakaran: label bahan (fabrik, span) dan ukuran.', work: ['SP 4.3.3 · Uji Minda soalan 5 (buku teks ms 19). Terima cadangan munasabah.'], fig: rjFigIkon('lakar') };
  return { q: 'Selepas dinilai, saiz alas tali pinggang keledar dibesarkan. Di bawah elemen apakah penambahbaikan ini, dan mengapa ia dibuat?', ans: 'Elemen saiz. Saiz dibesarkan supaya artikel lebih selesa dipakai.', work: ['SP 4.3.4 · jadual penilaian buku teks ms 12–13.'], fig: rjFigIkon('lakar') };
};

// ---------- 4.3c · SP 4.3.6 – 4.3.7 · BT ms 14 – 18
RJQ.ab = (r, i) => { const [x, k] = rjAt(r, RJAB, i); return { q: `Adakah <b>${rjLow(x)}</b> alatan atau bahan untuk menghasilkan alas tali pinggang keledar?`, ans: k, work: ['Senarai alatan dan bahan buku teks ms 14.'] }; };
RJQ.l5 = (r, i) => { const j = i == null ? r.i(0, 4) : i % 5; return { q: `Rajah menunjukkan langkah utama menghasilkan artikel jahitan. Namakan langkah ke-${j + 1} yang bertanda <b>?</b>.`, ans: RJLANGKAH5[j], work: ['Langkah dalam catatan DSKP SP 4.3.6: ' + RJLANGKAH5.join(' → ') + '.'], fig: rjFigAlir(RJLANGKAH5, j), figAns: rjFigAlir(RJLANGKAH5, -1) }; };
RJQ.istilah = (r, i) => {
  const S = [['Apakah maksud <b>S.D</b> pada fabrik?', 'Sebelah dalam.'], ['Apakah maksud <b>S.L</b> pada fabrik?', 'Sebelah luar.'], ['Apakah itu <b>pola jahitan</b>?', 'Potongan kepingan kertas yang menyerupai reka bentuk artikel jahitan yang hendak dihasilkan.']];
  const [q, a] = rjAt(r, S, i); return { q, ans: a, work: ['Buku teks ms 15–16.'] };
};
const RJBS3 = [
  ['Alatan dan bahan perlu disediakan sebelum mula menjahit.', 1, 'Buku teks ms 14.'],
  ['Kertas perang boleh digantikan dengan bahan lain yang sesuai untuk membuat pola.', 1, 'Nota guru ms 14.'],
  ['Pola dipotong dengan gunting fabrik.', 0, 'Pola dipotong dengan gunting kertas (langkah 2, ms 14).'],
  ['Kekabu tiruan daripada serat poliester boleh menggantikan span.', 1, 'Tahukah Kamu ms 17.'],
  ['Artikel dilengkapkan dengan mata jahitan sembat.', 1, 'Langkah 14 (ms 17).'],
  ['Semasa membentang, kita perlu yakin dan berfikiran positif.', 1, 'Buku teks ms 18.']
];
RJQ.seterus = (r, i) => { const j = i == null ? r.i(0, 13) : i % 14; return { q: `Langkah ini sudah siap: <i>${rjLow(RJLANGKAH[j])}</i>. Apakah langkah seterusnya?`, ans: vcap(RJLANGKAH[j + 1]) + '.', work: [`Langkah ${j + 1} → langkah ${j + 2} (buku teks ms 14–17).`] }; };
RJQ.sebab = (r, i) => {
  const S = [['Mengapakah kita tinggalkan ruang 5 cm hingga 7 cm semasa menjahit fabrik dan span?', 'Untuk menterbalikkan artikel.', 'Langkah 12–13 (ms 17).'],
    ['Mengapakah kita menyemat jarum peniti sebelum menggunting fabrik dan span?', 'Supaya kedudukan fabrik dan span tetap dan tidak bergerak.', 'Langkah 6 (ms 15).'],
    ['Mengapakah kedudukan pasangan velkro perlu dipastikan sebelum dijahit?', 'Supaya velkro dapat bertemu dan melekat dengan betul.', 'Nota guru ms 16.'],
    ['Apakah fungsi renda yang dijahit pada bahagian tepi artikel?', 'Sebagai hiasan.', 'Langkah 15 (ms 17).']];
  const [q, a, w] = rjAt(r, S, i); return { q, ans: a, work: [w] };
};
RJQ.semak = (r, i) => { const x = rjAt(r, RJSEMAK, i); return { q: `Betul atau salah? "<i>${x}</i>" ialah satu perkara dalam senarai semak pembentangan artikel jahitan.`, ans: 'Betul', work: ['Senarai semak pembentangan (buku teks ms 18).'] }; };
RJQ.k3c = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Susun langkah utama menghasilkan artikel jahitan: (a) menggunting fabrik; (b) menyediakan pola; (c) mencantum; (d) menyusun atur pola; (e) memindahkan tanda pola.', ans: '(b) → (d) → (e) → (a) → (c)', work: ['Catatan DSKP SP 4.3.6: ' + RJLANGKAH5.join(' → ') + '.'], fig: rjFigAlir(RJLANGKAH5, -1) };
  if (j === 1) return { q: 'Semasa menjahit, seorang murid tersalah jahit. Namakan alatan untuk membetulkannya dan <b>satu</b> langkah keselamatan semasa menggunakannya.', ans: 'Peretas jahitan. Contoh langkah keselamatan: gunakan dengan berhati-hati dan simpan semula selepas digunakan.', work: ['SP 4.3.2, 4.3.6 · buku teks ms 9, 15. Langkah keselamatan ialah contoh guru.'] };
  return { q: 'Kamu akan membentangkan artikel jahitan. Senaraikan <b>tiga</b> perkara yang perlu dibentangkan dan satu sikap semasa membentang.', ans: 'Contoh: perkenalkan produk; lakaran yang dihasilkan; jenis mata jahitan. Sikap: yakin dan berfikiran positif.', work: ['SP 4.3.7 · senarai semak buku teks ms 18.'] };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '4.3a': {
    m: [() => RJQ.nama(rjRG), () => RJQ.fungsi(rjRG), () => RJQ.bs(rjRG, RJBS1)],                 // SP 4.3.1 – 4.3.2 · BT ms 4–9
    s: [() => RJQ.guna(rjRG), () => RJQ.alatFor(rjRG), () => RJQ.jenis(rjRG)],                     // SP 4.3.1 – 4.3.2 · BT ms 4–9
    k: [() => RJQ.k3a(rjRG)]                                                                    // SP 4.3.1 – 4.3.2 · BT ms 4–16
  },
  '4.3b': {
    m: [() => RJQ.proses(rjRG), () => RJQ.elemen(rjRG), () => RJQ.bs(rjRG, RJBS2), () => RJQ.lakar(rjRG)],   // SP 4.3.3 – 4.3.5 · BT ms 10–13
    s: [() => RJQ.kos(rjRG), () => RJQ.gandaan(rjRG), () => RJQ.susun(rjRG)],                      // SP 4.3.5 · BT ms 13, 19; SP 4.3.3 · BT ms 10
    k: [() => RJQ.k3b(rjRG)]                                                                    // SP 4.3.3 – 4.3.5 · BT ms 11–19
  },
  '4.3c': {
    m: [() => RJQ.ab(rjRG), () => RJQ.l5(rjRG), () => RJQ.istilah(rjRG), () => RJQ.bs(rjRG, RJBS3)],         // SP 4.3.6 · BT ms 14–17
    s: [() => RJQ.seterus(rjRG), () => RJQ.sebab(rjRG), () => RJQ.semak(rjRG)],                    // SP 4.3.6 – 4.3.7 · BT ms 14–18
    k: [() => RJQ.k3c(rjRG)]                                                                    // SP 4.3.6 – 4.3.7 · BT ms 14–18
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const rjOff = {};
const rjI = (g, i) => { if (rjOff[g] == null || i === 0) rjOff[g] = wri(0, 50); return i + rjOff[g]; };
// 4.3a
WG.nama = i => RJQ.nama(rjRW, i);                          // SP 4.3.1 · BT ms 4–5
WG.fungsi = i => RJQ.fungsi(rjRW, rjI('fungsi', i));       // SP 4.3.2 · BT ms 7–9
WG.bs1 = i => RJQ.bs(rjRW, RJBS1, rjI('bs1', i));          // SP 4.3.1 – 4.3.2 · BT ms 4–9
WG.guna = i => RJQ.guna(rjRW, rjI('guna', i));             // SP 4.3.1 · BT ms 4–5
WG.alatFor = i => RJQ.alatFor(rjRW, rjI('alatFor', i));    // SP 4.3.2 · BT ms 7–9
WG.k3a = i => RJQ.k3a(rjRW, i);                            // SP 4.3.1 – 4.3.2 · BT ms 4–16
// 4.3b
WG.proses = i => RJQ.proses(rjRW, i);                      // SP 4.3.3 – 4.3.7 · BT ms 10
WG.elemen = i => RJQ.elemen(rjRW, i);                      // SP 4.3.4 · BT ms 12
WG.bs2 = i => RJQ.bs(rjRW, RJBS2, rjI('bs2', i));          // SP 4.3.3 – 4.3.5 · BT ms 10–13
WG.lakar = i => RJQ.lakar(rjRW, i);                        // SP 4.3.3 – 4.3.4 · BT ms 11–13
WG.kos = i => RJQ.kos(rjRW, i);                            // SP 4.3.5 · BT ms 13
WG.gandaan = i => RJQ.gandaan(rjRW, i);                    // SP 4.3.5 · BT ms 19
WG.susun = () => RJQ.susun(rjRW);                          // SP 4.3.3 – 4.3.5 · BT ms 10
WG.k3b = i => RJQ.k3b(rjRW, i);                            // SP 4.3.3 – 4.3.5 · BT ms 11–19
// 4.3c
WG.ab = i => RJQ.ab(rjRW, rjI('ab', i));                   // SP 4.3.6 · BT ms 14
WG.l5 = i => RJQ.l5(rjRW, i);                              // SP 4.3.6 · DSKP catatan
WG.istilah = i => RJQ.istilah(rjRW, i);                    // SP 4.3.6 · BT ms 15–16
WG.bs3 = i => RJQ.bs(rjRW, RJBS3, rjI('bs3', i));          // SP 4.3.6 – 4.3.7 · BT ms 14–18
WG.seterus = i => RJQ.seterus(rjRW, rjI('seterus', i));        // SP 4.3.6 · BT ms 14–17
WG.sebab = i => RJQ.sebab(rjRW, i);                        // SP 4.3.6 · BT ms 15–17
WG.k3c = i => RJQ.k3c(rjRW, i);                            // SP 4.3.6 – 4.3.7 · BT ms 14–18

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '4.3a': [['m', 'nama', 6], ['m', 'fungsi', 8], ['m', 'bs1', 4], ['s', 'guna', 5], ['s', 'alatFor', 4], ['k', 'k3a', 3]],
  '4.3b': [['m', 'proses', 6], ['m', 'elemen', 4], ['m', 'bs2', 5], ['m', 'lakar', 3], ['s', 'kos', 4], ['s', 'gandaan', 4], ['s', 'susun', 1], ['k', 'k3b', 3]],
  '4.3c': [['m', 'ab', 8], ['m', 'l5', 5], ['m', 'istilah', 3], ['m', 'bs3', 2], ['s', 'seterus', 6], ['s', 'sebab', 3], ['k', 'k3c', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function rjOpts(ans, cands) { const w = shuffle([...new Set(cands.filter(x => x !== ans))]).slice(0, 3); const opts = shuffle([ans, ...w]); return { opts, c: opts.indexOf(ans) }; }
const rjMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const CQGEN = {
  jahitan: [                                                                                   // SP 4.3.1 · BT ms 4–5
    () => { const [k, n] = pick(RJJAHIT); return rjMcq('Namakan mata jahitan dalam rajah.', rjFigJahit(k), rjOpts(n, RJNAMA)); },
    () => { const [k, n, , g] = pick(RJJAHIT); return rjMcq(`Mata jahitan untuk <i>${g}</i> ialah …`, rjFigIkon('jahit'), rjOpts(n, RJNAMA)); },
    () => Math.random() < .5 ? rjMcq('Jahitan <b>sementara</b> ialah …', rjFigJahit('kasar'), rjOpts('Jahitan jelujur kasar', RJNAMA))
      : rjMcq('Jarak mata jahitan jelujur halus ialah …', rjFigJahit('halus'), rjOpts('3 mm hingga 5 mm', ['3 mm hingga 5 mm', '1 cm hingga 2 cm', '10 cm', '20 mm hingga 30 mm']))
  ],
  alatan: [                                                                                    // SP 4.3.2 · BT ms 7–9
    () => { const [x, f] = pick(RJALAT); return rjMcq(`Alatan untuk <i>${f}</i> ialah …`, rjFigIkon('alat'), rjOpts(x, RJALAT.map(a => a[0]))); },
    () => { const [x, f] = pick(RJALAT); return rjMcq(`Fungsi <b>${rjLow(x)}</b> ialah …`, rjFigIkon('alat'), rjOpts(vcap(f), RJALAT.map(a => vcap(a[1])))); },
    () => Math.random() < .5 ? rjMcq('Alatan yang digunakan bersama <b>kertas karbon tukang jahit</b> ialah …', rjFigIkon('alat'), rjOpts('Roda surih', ['Roda surih', 'Pita ukur', 'Gunting kertas', 'Peretas jahitan']))
      : rjMcq('Mesin jahit yang menggunakan <b>elektrik</b> ialah …', rjFigIkon('alat'), rjOpts('Mesin jahit mini', ['Mesin jahit mini', 'Jarum jahit tangan', 'Jarum peniti', 'Roda surih']))
  ],
  rancang: [                                                                                   // SP 4.3.3 – 4.3.5 · BT ms 10–13
    () => { const j = ri(0, 5); return rjMcq('Namakan langkah bertanda <b>?</b>.', rjFigAlir(RJPROSES, j), rjOpts(RJPROSES[j], RJPROSES)); },
    () => { const [e, h] = pick(RJNILAI); return rjMcq(`<i>${vcap(h)}</i> dinilai di bawah elemen …`, rjFigIkon('lakar'), rjOpts(e, ['Rupa', 'Ruang', 'Saiz', 'Nilai'])); },
    () => { const [b, h, u, k] = pick(RJKOS), j = Math.round(h * k * 100) / 100; return rjMcq(`${vcap(b)} ${rjRM(h)} se${u}, guna ${k} ${u}. Kosnya …`, rjFigIkon('kos'), rjOpts(rjRM(j), [rjRM(j), rjRM(h + k), rjRM(h * 10 * k), rjRM(Math.max(0.05, j - 0.1)), rjRM(j + 0.5)])); }
  ],
  hasil: [                                                                                     // SP 4.3.6 – 4.3.7 · BT ms 14–18
    () => { const j = ri(0, 4); return rjMcq('Namakan langkah utama bertanda <b>?</b>.', rjFigAlir(RJLANGKAH5, j), rjOpts(RJLANGKAH5[j], RJLANGKAH5)); },
    () => { const [x, k] = pick(RJAB); return rjMcq(`<b>${x}</b> ialah …`, rjFigIkon('alat'), rjOpts(k, ['Alatan', 'Bahan', 'Mata jahitan', 'Langkah kerja'])); },
    () => Math.random() < .5 ? rjMcq('Ruang 5 cm hingga 7 cm ditinggalkan untuk …', rjFigIkon('jahit'), rjOpts('Menterbalikkan artikel', ['Menterbalikkan artikel', 'Menjahit renda', 'Menyimpan jarum', 'Menanda pola']))
      : rjMcq('S.D bermaksud …', rjFigIkon('jahit'), rjOpts('Sebelah dalam', ['Sebelah dalam', 'Sebelah luar', 'Sisi depan', 'Saiz dua']))
  ]
};
const CQT = { jahitan: 'Mata jahitan tangan', alatan: 'Alatan jahitan', rancang: 'Lakar, nilai dan kos', hasil: 'Menghasilkan dan membentang' };
function rjCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.jahitan;
  const k = L === 0 ? (Math.random() < .7 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) { return rjCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return rjCqMake(pick(pool.length ? pool : Object.keys(CQT)), level); }
