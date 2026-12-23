'use strict';
/* =================== R4-PEMBUNGKUSAN · SOALAN BAB 4 REKA BENTUK PEMBUNGKUSAN (RBT KSSR Tahun 4, SK 4.1) ===================
   Soalan konsep: bank tetap dipilih secara rawak. Latihan Kelas guna Math.random, Lembaran Kerja guna rawak
   berbenih (wri/wpick/WR) supaya bank sentiasa sama. Fakta ikut DSKP RBT Tahun 4 (SP 4.1.1 – 4.1.10) dan
   buku teks RBT Tahun 4 ms 65 (ms 54 – 64 kosong dalam PDF). Isi bertanda "guru" bukan daripada DSKP/buku teks;
   harga bahan dan produk ialah contoh rekaan. Nama global berawalan r4p. */

/* =================== pembantu rawak =================== */
const r4pRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const r4pRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const r4pAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);
const r4pLow = s => s[0].toLowerCase() + s.slice(1);
const r4pRM = sen => 'RM' + (sen / 100).toFixed(2);

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const r4pT = (x, y, t, c = 'tx', z = 17, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const r4pBox = (x, y, w, h, c, t, z = 15, tc = 'tx') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="2.5"/>` + (t ? String(t).split('\n').map((s, i, A) => r4pT(x + w / 2, y + h / 2 + (i - (A.length - 1) / 2) * z * 1.2, s, tc, z)).join('') : '');
const r4pLn = (x1, y1, x2, y2, c = 'mu', w = 3, x = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
const r4pArr = (x1, y1, x2, y2, c = 'mu') => { const a = Math.atan2(y2 - y1, x2 - x1), s = 11, p = k => `${(x2 + s * Math.cos(a + Math.PI + k)).toFixed(1)} ${(y2 + s * Math.sin(a + Math.PI + k)).toFixed(1)}`; return r4pLn(x1, y1, x2 - 6 * Math.cos(a), y2 - 6 * Math.sin(a), c, 3) + `<path d="M${p(-.45)} L${x2} ${y2} L${p(.45)} Z" style="fill:var(--${c})"/>`; };
const r4pSvg = (vb, inner, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;
function r4pWrap(s, n, m = 2) { const w = String(s).split(' '), out = []; let cur = ''; w.forEach(x => { if ((cur + ' ' + x).trim().length > n && cur) { out.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }); if (cur) out.push(cur); return out.slice(0, m).join('\n'); }
/* kotak berlabel (produk rekaan); ask = indeks maklumat label yang ditanya */
function r4pFigLabel(ask) {
  const L = [['SERI', 60, 40, 'pa'], ['Roti Jagung', 225, 40, 'tx'], ['HALAL', 385, 40, 'gr'], ['RM6.90', 385, 120, 'am'], ['Jagung, gula', 90, 190, 'mu'], ['250 g', 230, 190, 'tx'], ['Luput 12/2027', 370, 190, 'rd']];
  let s = `<rect x="10" y="10" width="430" height="210" rx="10" style="fill:none;stroke:var(--tx)" stroke-width="3"/>`;
  L.forEach(([t, x, y, c], k) => { s += r4pBox(x - 58, y - 22, 116, 44, k === ask ? 'pk' : c, k === ask ? '?' : t, k === ask ? 20 : 13); });
  return r4pSvg('0 0 450 230', s, 'Label pada pembungkusan');
}
/* sembilan langkah Bab 4 (BT ms 65) */
function r4pFigLangkah(hide) {
  let s = '';
  R4PLANGKAH.forEach((t, k) => { const x = 8 + (k % 3) * 148, y = 8 + Math.floor(k / 3) * 74; s += r4pBox(x, y, 136, 62, k === hide ? 'pk' : (k >= 3 && k <= 5 ? 'tr' : 'mu'), k === hide ? '?' : `${k + 1}. ` + r4pWrap(t, 14, 3), 11.5); });
  return r4pSvg('0 0 450 232', s, 'Langkah Bab 4 Reka Bentuk Pembungkusan');
}
/* lakaran bermaklumat kotak biskut (contoh rekaan); ask = 'P' | 'L' | 'T' | 'B' */
function r4pFigLakar(ask) {
  const D = (k, t) => (ask === k ? '?' : t), dc = k => (ask === k ? 'pk' : 'am');
  let s = `<path d="M90 70 L240 40 L340 70 L190 104 Z" style="fill:none;stroke:var(--tx)" stroke-width="3"/><path d="M90 70 V190 L190 226 V104 Z" style="fill:none;stroke:var(--tx)" stroke-width="3"/><path d="M190 104 V226 L340 190 V70 Z" style="fill:none;stroke:var(--tx)" stroke-width="3"/>`;
  s += `<rect x="220" y="124" width="80" height="50" style="fill:none;stroke:var(--mu)" stroke-width="2" stroke-dasharray="6 5"/>` + r4pT(260, 149, 'tingkap', 'mu', 12, 'middle', 600);
  s += r4pLn(90, 206, 186, 242, 'am', 2) + r4pT(120, 244, D('L', '12 cm'), dc('L'), 14);
  s += r4pLn(196, 242, 344, 206, 'am', 2) + r4pT(290, 246, D('P', '20 cm'), dc('P'), 14);
  s += r4pLn(362, 70, 362, 190, 'am', 2) + r4pT(392, 130, D('T', '8 cm'), dc('T'), 14);
  s += r4pT(20, 18, 'Bahan: ' + D('B', 'kotak terpakai'), ask === 'B' ? 'pk' : 'tx', 14, 'start');
  return r4pSvg('0 0 450 262', s, 'Lakaran bermaklumat kotak biskut');
}
/* jadual kos bahan */
function r4pFigKos(rows, extra) {
  let s = r4pT(20, 18, 'BAHAN', 'mu', 13, 'start', 800) + r4pT(300, 18, 'HARGA', 'mu', 13, 'end', 800);
  rows.forEach(([n, sen], k) => { s += r4pT(20, 50 + k * 30, n, 'tx', 15, 'start', 600) + r4pT(300, 50 + k * 30, r4pRM(sen), 'tx', 15, 'end'); });
  const y = 50 + rows.length * 30;
  s += r4pLn(20, y - 12, 300, y - 12, 'mu', 2) + r4pT(20, y + 6, 'Jumlah', 'gr', 15, 'start') + r4pT(300, y + 6, '?', 'pk', 18, 'end');
  if (extra) s += r4pT(320, 50, extra, 'rd', 13, 'start', 600);
  return r4pSvg(`0 0 450 ${y + 26}`, s, 'Jadual kos bahan');
}
/* kategori produk (catatan DSKP) */
function r4pFigKat(hl) {
  const C = [['Makanan\nbasah', 'tr'], ['Makanan\nkering', 'am'], ['Pakaian', 'pu'], ['Aksesori\nkereta', 'gr']];
  let s = r4pBox(80, 8, 130, 40, 'tr', 'Makanan', 14) + r4pBox(240, 8, 130, 40, 'pu', 'Bukan makanan', 13);
  C.forEach(([t, c], k) => { s += r4pBox(8 + k * 110, 80, 100, 64, hl === k ? 'pk' : c, t, 13) + r4pLn(145 + (k > 1 ? 160 : 0), 48, 58 + k * 110, 80, 'mu', 2); });
  return r4pSvg('0 0 450 152', s, 'Kategori produk');
}
function r4pFigProses(hide) {
  const P = ['Ukur', 'Tanda', 'Potong', 'Lipat', 'Lekat', 'Hias dan label'];
  let s = '';
  P.forEach((t, k) => { const x = 6 + k * 74; s += r4pBox(x, 30, 66, 70, k === hide ? 'pk' : (k < 3 ? 'gr' : 'mu'), k === hide ? '?' : r4pWrap(t, 9), 12) + (k < 5 ? r4pArr(x + 67, 65, x + 73, 65) : ''); });
  return r4pSvg('0 0 450 130', s, 'Proses menghasilkan pembungkusan');
}
function r4pFigIkon(k) {
  if (k === 'lakar') return r4pFigLakar('');
  if (k === 'hasil') return r4pFigProses(-1);
  return r4pFigLabel(-1);
}

/* =================== DATA =================== */
// SP 4.1.1 · catatan DSKP: maklumat label [maklumat, apa yang ditunjukkan]
const R4PLABEL = [['Jenama', 'nama syarikat atau cap produk'], ['Nama produk', 'nama barang di dalam pembungkusan'], ['Tanda halal', 'produk halal digunakan'], ['Tanda harga', 'harga produk'],
  ['Kandungan bahan', 'bahan yang digunakan dalam produk'], ['Berat', 'berat produk'], ['Tarikh luput', 'tarikh akhir produk selamat digunakan']];
// SP 4.1.2 · catatan DSKP (kategori); contoh produk ialah contoh guru
const R4PKAT = ['Makanan basah', 'Makanan kering', 'Pakaian', 'Aksesori kereta'];
const R4PPROD = [['Kicap', 0], ['Susu', 0], ['Sos cili', 0], ['Biskut', 1], ['Kerepek', 1], ['Beras', 1], ['Baju T', 2], ['Stokin', 2], ['Penutup stereng', 3], ['Pewangi kereta', 3]];
// isi tambahan guru: ciri pembungkusan yang baik mengikut kategori
const R4PCIRI = ['tidak bocor dan tertutup rapat', 'kedap udara supaya produk kekal rangup', 'bersih dan tidak mudah koyak', 'kukuh supaya produk tidak rosak'];
// isi tambahan guru: kepentingan reka bentuk pembungkusan
const R4PKEP = ['Melindungi produk', 'Memberi maklumat kepada pengguna', 'Menarik minat pembeli', 'Memudahkan produk dibawa dan disimpan'];
const R4PSITK = [['Kotak tebal menghalang biskut daripada hancur.', 0], ['Label menunjukkan tarikh luput dan berat produk.', 1], ['Kotak berwarna terang dengan gambar yang cantik.', 2],
  ['Kotak minuman ada pemegang supaya senang diangkat.', 3], ['Botol bertutup rapat supaya kicap tidak tumpah.', 0], ['Label menyenaraikan kandungan bahan.', 1]];

/* =================== QV: bank cara tanya =================== */
const QV = {
  bs: [
    ({ s, ok }) => ({ q: `Betul atau salah?<br>"${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Nyatakan sama ada pernyataan ini betul atau salah: "${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Tandakan (✓) jika betul atau (✗) jika salah: "${s}"`, ans: ok ? '✓ Betul' : '✗ Salah' })
  ],
  kat: [
    ({ x }) => ({ q: `<b>${x}</b> tergolong dalam kategori produk apa?` }),
    ({ x }) => ({ q: `Kelaskan produk <b>${r4pLow(x)}</b>: makanan basah, makanan kering, pakaian atau aksesori kereta?` }),
    ({ x }) => ({ q: `Nyatakan kategori produk bagi <b>${r4pLow(x)}</b>.` })
  ]
};

const R4PQ = {};
R4PQ.bs = (r, bank, i) => { const [s, ok, w] = r4pAt(r, bank, i); return GEN_LQ('bs', { s, ok, ans: ok ? 'Betul' : 'Salah', work: [w] }); };

/* ---------- 4.1a Kenali Pembungkusan Produk ---------- */
// SP 4.1.1 · catatan DSKP
R4PQ.lbl = (r, i) => { const j = i == null ? r.i(0, 6) : i % 7, [m, f] = R4PLABEL[j]; return { q: `Maklumat label bertanda <b>?</b> menunjukkan ${f}. Namakan maklumat itu.`, ans: m, work: ['Maklumat label: jenama, nama produk, tanda harga, tarikh luput, kandungan bahan, berat dan tanda halal (catatan DSKP SP 4.1).'], fig: r4pFigLabel(j), figAns: r4pFigLabel(-1) }; };
// SP 4.1.2 · catatan DSKP (contoh produk: guru)
R4PQ.kat = (r, i) => { const [x, k] = r4pAt(r, R4PPROD, i); return GEN_LQ('kat', { x, ans: R4PKAT[k] + (k < 2 ? ' (produk makanan)' : ' (produk bukan makanan)'), work: ['Kategori produk: makanan (basah, kering) dan bukan makanan (pakaian, aksesori kereta) (catatan DSKP SP 4.1). Contoh produk ialah contoh guru.'] }, { fig: r4pFigKat(k) }); };
const R4PBS1 = [
  ['Tarikh luput ialah salah satu maklumat pada label pembungkusan.', 1, 'Catatan DSKP SP 4.1.'],
  ['Tanda halal tidak perlu ada pada label pembungkusan makanan.', 0, 'Tanda halal ialah maklumat label dalam catatan DSKP.'],
  ['Kategori produk terbahagi kepada produk makanan dan produk bukan makanan.', 1, 'Catatan DSKP SP 4.1.'],
  ['Pakaian ialah contoh produk makanan.', 0, 'Pakaian ialah produk bukan makanan (catatan DSKP).'],
  ['Aksesori kereta ialah contoh produk bukan makanan.', 1, 'Catatan DSKP SP 4.1.'],
  ['Berat produk boleh ditulis pada label pembungkusan.', 1, 'Catatan DSKP SP 4.1.'],
  ['Makanan basah dan makanan kering ialah contoh produk makanan.', 1, 'Catatan DSKP SP 4.1.'],
  ['Jenama ialah nama pembeli produk.', 0, 'Jenama ialah nama syarikat atau cap produk.'],
  ['Kandungan bahan memberitahu bahan yang digunakan dalam produk.', 1, 'Catatan DSKP SP 4.1.']
];
// SP 4.1.2 · isi tambahan guru
R4PQ.ciri = (r, i) => {
  const n = i == null ? r.i(0, 7) : i % 8, k = n % 4;
  return n < 4 ? { q: `Nyatakan satu ciri pembungkusan yang baik bagi produk <b>${r4pLow(R4PKAT[k])}</b>.`, ans: vcap(R4PCIRI[k]) + '.', work: ['Ciri pembungkusan mengikut kategori (cadangan guru; DSKP hanya menyenaraikan kategori).'], fig: r4pFigKat(k) }
    : { q: `Pembungkusan yang <i>${R4PCIRI[k]}</i> paling sesuai untuk kategori produk apa?`, ans: R4PKAT[k], work: ['Ciri pembungkusan mengikut kategori (cadangan guru).'], fig: r4pFigKat(-1) };
};
// SP 4.1.3 · isi tambahan guru
R4PQ.kep = (r, i) => { const [s, k] = r4pAt(r, R4PSITK, i); return { q: `${s}<br>Apakah kepentingan reka bentuk pembungkusan yang ditunjukkan?`, ans: R4PKEP[k] + '.', work: ['Kepentingan reka bentuk pembungkusan (cadangan guru). Uji Minda buku teks ms 65 soalan 2.'] }; };
// SP 4.1.1 · hubung kait (guru)
const R4PHUB = [['Mengapakah kicap dibungkus dalam botol bertutup?', 'Kicap ialah cecair; botol bertutup tidak bocor dan kicap tidak tumpah.'],
  ['Mengapakah kerepek dibungkus dalam paket yang tertutup rapat?', 'Supaya udara tidak masuk dan kerepek kekal rangup.'],
  ['Mengapakah kotak susu berbentuk tegak?', 'Mudah disusun di rak dan mudah dipegang.'],
  ['Mengapakah ada pembungkusan biskut yang mempunyai tingkap lutsinar?', 'Supaya pembeli boleh melihat biskut di dalam (menarik pembeli).']];
R4PQ.hub = (r, i) => { const [q, a] = r4pAt(r, R4PHUB, i); return { q, ans: a, work: ['SP 4.1.1 menghubung kait pembungkusan sedia ada dengan reka bentuk. Jawapan ialah cadangan guru.'] }; };
R4PQ.k4a = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Apakah kepentingan pembungkusan produk? Berikan <b>dua</b> kepentingan beserta contoh.', ans: 'Contoh: melindungi produk (botol kicap tidak bocor); memberi maklumat (label tarikh luput); menarik pembeli (warna dan gambar).', work: ['Uji Minda buku teks ms 65 soalan 2. Jawapan ialah cadangan guru (jawapan terbuka).'] };
  if (j === 1) return { q: 'Jelaskan kesan yang akan berlaku jika pembungkusan produk dalam keadaan yang tidak baik.', ans: 'Contoh: produk bocor, tumpah atau rosak; makanan cepat basi atau lemau; pengguna tidak tahu tarikh luput jika label rosak; pembeli tidak mahu membeli.', work: ['Uji Minda buku teks ms 65 soalan 4 (jawapan terbuka).'] };
  return { q: 'Bandingkan pembungkusan produk makanan dengan pembungkusan produk bukan makanan.', ans: 'Persamaan: kedua-duanya ada label (jenama, harga) dan melindungi produk. Perbezaan: makanan perlu tarikh luput, tanda halal dan tertutup rapat/kedap udara; bukan makanan (contoh pakaian) perlu bersih, kukuh dan tidak mudah koyak.', work: ['Uji Minda buku teks ms 65 soalan 5. Maklumat label ikut catatan DSKP; ciri ialah cadangan guru.'] };
};

/* ---------- 4.1b Lakaran Pembungkusan ---------- */
// BT ms 65 Imbas Kembali
const R4PLANGKAH = ['Hubung kait pembungkusan sedia ada', 'Senaraikan ciri ikut kategori', 'Terangkan kepentingan', 'Jana idea melalui lakaran', 'Buat dan huraikan lakaran', 'Nilai lakaran dan tambah baik', 'Kira kos bahan', 'Hasilkan pembungkusan', 'Bentangkan produk'];
R4PQ.lk = (r, i) => { const j = i == null ? r.i(3, 8) : 3 + (i % 6); return { q: `Rajah menunjukkan langkah dalam Bab 4. Namakan langkah ke-${j + 1} yang bertanda <b>?</b>.`, ans: R4PLANGKAH[j], work: ['Imbas Kembali buku teks ms 65.'], fig: r4pFigLangkah(j), figAns: r4pFigLangkah(-1) }; };
const R4PBS2 = [
  ['Lakaran pembungkusan perlu dibuat mengikut kategori produk.', 1, 'DSKP SP 4.1.5.'],
  ['Lakaran bermaklumat tidak perlu ada ukuran.', 0, 'Lakaran bermaklumat ada label dan ukuran.'],
  ['Kita perlu menjana idea sebelum membuat lakaran bermaklumat.', 1, 'Imbas Kembali ms 65.'],
  ['Menghuraikan lakaran bermaksud menerangkan lakaran kepada orang lain.', 1, 'DSKP SP 4.1.6.'],
  ['Bahagian lakaran yang sesuai perlu dibuang.', 0, 'Bahagian yang sesuai dikekalkan (buku teks Bab 2 ms 31).'],
  ['Lakaran dinilai dan ditambah baik sebelum pembungkusan dihasilkan.', 1, 'DSKP SP 4.1.7; Imbas Kembali ms 65.'],
  ['Hanya satu idea boleh dilakar untuk setiap produk.', 0, 'Kita boleh melakar beberapa idea dan memilih yang terbaik.'],
  ['Bahan kitar semula seperti kotak boleh ditulis sebagai bahan dalam lakaran.', 1, 'Cadangan aktiviti DSKP SP 4.1.']
];
R4PQ.ukur = (r, i) => {
  const U = [['P', 'panjang kotak', '20 cm'], ['L', 'lebar kotak', '12 cm'], ['T', 'tinggi kotak', '8 cm'], ['B', 'bahan yang digunakan', 'Kotak terpakai']], [k, n, a] = r4pAt(r, U, i);
  return { q: `Berdasarkan lakaran bermaklumat kotak biskut, nyatakan <b>${n}</b> yang bertanda <b>?</b>.`, ans: a, work: ['Lakaran bermaklumat ada label, ukuran dan bahan. Lakaran ialah contoh rekaan.'], fig: r4pFigLakar(k), figAns: r4pFigLakar('') };
};
R4PQ.elm = (r, i) => { const E = ['rupa', 'bentuk', 'saiz', 'ruang'], j = i == null ? r.i(0, 3) : i % 4, ada = E.filter((_, k) => k !== j); return { q: `Elemen yang dinilai pada lakaran ialah ${ada.join(', ')} dan …`, ans: vcap(E[j]), work: ['Jadual penilaian lakaran: rupa, bentuk, saiz, ruang (buku teks Bab 2 ms 31).'] }; };
const R4PTIND = [['Gambar biskut pada kotak sudah menarik.', 'Kekalkan'], ['Tinggi kotak terlalu rendah untuk biskut.', 'Ubah'], ['Hiasan berlebihan menutup label.', 'Buang'], ['Bentuk botol sos sudah sesuai.', 'Kekalkan'], ['Tingkap terlalu besar sehingga kotak lemah.', 'Ubah'], ['Lubang pada pembungkusan kerepek tidak diperlukan.', 'Buang']];
R4PQ.tind = (r, i) => { const [s, a] = r4pAt(r, R4PTIND, i); return { q: `Semasa menilai lakaran: "${s}"<br>Apakah tindakan yang sesuai: ubah, kekalkan atau buang?`, ans: a, work: ['Penilaian: mengubah, mengekalkan bahagian yang sesuai atau membuang bahagian yang tidak sesuai (buku teks Bab 2 ms 31). Situasi ialah contoh guru.'] }; };
const R4PPILIH = [['sos cili', 'makanan basah', 'Botol bertutup rapat'], ['kerepek', 'makanan kering', 'Paket kedap udara yang tertutup rapat'], ['baju T', 'pakaian', 'Kotak atau beg yang bersih dan tidak mudah koyak'], ['penutup stereng', 'aksesori kereta', 'Kotak kukuh yang melindungi produk']];
R4PQ.pilih = (r, i) => { const [p, k, a] = r4pAt(r, R4PPILIH, i); return { q: `Kamu mahu melakar pembungkusan untuk <b>${p}</b> (${k}). Cadangkan bentuk pembungkusan yang sesuai.`, ans: a + '.', work: ['DSKP SP 4.1.5: lakaran mengikut kategori produk. Cadangan bentuk ialah contoh guru.'] }; };
const R4PHURAI = [['Apakah produk dan kategori bagi lakaran ini?', 'Biskut, iaitu makanan kering.'], ['Huraikan ukuran kotak dalam lakaran ini.', 'Panjang 20 cm, lebar 12 cm dan tinggi 8 cm.'], ['Apakah fungsi tingkap pada lakaran kotak ini?', 'Supaya biskut di dalam kotak boleh dilihat oleh pembeli.']];
R4PQ.hurai = (r, i) => { const [q, a] = r4pAt(r, R4PHURAI, i); return { q, ans: a, work: ['DSKP SP 4.1.6 menghuraikan lakaran. Lakaran kotak biskut ialah contoh rekaan.'], fig: r4pFigLakar('') }; };
R4PQ.k4b = (r, i) => {
  const kotak = r4pSvg('0 0 420 200', `<rect x="10" y="10" width="400" height="180" rx="14" fill="none" style="stroke:var(--mu)" stroke-width="2" stroke-dasharray="8 7"/>` + r4pT(210, 176, 'Ruang lakaran', 'mu', 13, 'middle', 600), 'Ruang lakaran');
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Lukis lakaran bermaklumat pembungkusan untuk <b>kerepek</b>. Tulis tiga ukuran, satu bahan dan satu label maklumat.', ans: 'Lakaran dengan tiga ukuran (cm), bahan (contoh: kertas tebal atau kotak terpakai) dan label (contoh: jenama atau tarikh luput). Nilai kejelasan maklumat.', work: ['SP 4.1.5 · TP3.'], fig: kotak, kind: 'lukis' };
  if (j === 1) return { q: 'Lakaran kotak biskut seorang murid tiada ukuran dan tiada label. Nilai lakaran itu dan cadangkan dua penambahbaikan.', ans: 'Lakaran kurang bermaklumat. Cadangan: tambah ukuran panjang, lebar dan tinggi; tambah label seperti jenama, berat dan tarikh luput.', work: ['SP 4.1.7 · TP5. Maklumat label ikut catatan DSKP. Situasi ialah contoh guru.'] };
  return { q: 'Huraikan lakaran pembungkusan kamu kepada rakan dengan menjawab: untuk produk apa, bahan apa, berapa ukurannya dan apa yang istimewa.', ans: 'Jawapan terbuka: nama produk dan kategorinya, bahan, ukuran, ciri istimewa reka bentuk.', work: ['SP 4.1.6 · TP4.'] };
};

/* ---------- 4.1c Kos, Penghasilan dan Pembentangan ---------- */
// SP 4.1.8 (harga contoh rekaan, dalam sen)
const R4PKOS = [
  ['kotak biskut', [['kertas warna', 120], ['gam', 80], ['reben', 50]]],
  ['beg kertas', [['kertas tebal', 150], ['tali reben', 60], ['pelekat label', 40]]],
  ['bekas kerepek', [['kertas minyak', 90], ['pelekat label', 40], ['gam', 80]]],
  ['kotak baju', [['kadbod', 200], ['kertas pembalut', 110], ['pita pelekat', 70]]],
  ['bekas sos', [['botol terpakai', 0], ['pelekat label', 40], ['reben', 50]]],
  ['kotak hadiah', [['kotak terpakai', 0], ['kertas pembalut', 110], ['reben', 50]]]
];
const R4PALATAN = [['gunting', 500], ['pembaris keluli', 400], ['pisau pemotong', 350], ['gunting', 500], ['pembaris keluli', 400], ['pisau pemotong', 350]];
R4PQ.kosm = (r, i) => {
  const [p, b] = r4pAt(r, R4PKOS, i), two = b.filter(x => x[1] > 0).slice(0, 2), sum = two[0][1] + two[1][1];
  return { q: `Bahan untuk membuat ${p}: ${two[0][0]} <b>${r4pRM(two[0][1])}</b> dan ${two[1][0]} <b>${r4pRM(two[1][1])}</b>. Hitung jumlah kos bahan.`, ans: r4pRM(sum), work: [`${r4pRM(two[0][1])} + ${r4pRM(two[1][1])} = ${r4pRM(sum)}`, 'Harga ialah contoh rekaan.'], fig: r4pFigKos(two.map(([n, s]) => [vcap(n), s])) };
};
R4PQ.koss = (r, i) => {
  const n = i == null ? r.i(0, 5) : i % 6, [p, b] = R4PKOS[n], [al, alp] = R4PALATAN[n], sum = b.reduce((a, x) => a + x[1], 0);
  return { q: `Senarai untuk membuat ${p}: ${b.map(([x, s]) => `${x} ${r4pRM(s)}`).join(', ')} dan ${al} ${r4pRM(alp)}. Hitung <b>kos bahan</b>.`, ans: r4pRM(sum), work: [`${vcap(al)} ialah alatan, tidak dikira.`, b.map(x => r4pRM(x[1])).join(' + ') + ` = ${r4pRM(sum)}`, 'Bahan kitar semula percuma dikira RM0.00 (cadangan guru). Harga ialah contoh rekaan.'], fig: r4pFigKos(b.map(([x, s]) => [vcap(x), s]), `${vcap(al)}: alatan`) };
};
// SP 4.1.9 · catatan DSKP + BT ms 65 Uji Minda 1
const R4PALAT = [['Pembaris keluli', 'mengukur'], ['Pensel', 'menanda'], ['Gunting', 'memotong'], ['Pisau pemotong', 'memotong']];
R4PQ.alat = (r, i) => {
  const n = i == null ? r.i(0, 5) : i % 6;
  if (n < 4) { const [a, f] = R4PALAT[n]; return { q: `Apakah fungsi <b>${r4pLow(a)}</b> semasa menghasilkan pembungkusan?`, ans: vcap(f) + ' bahan.', work: ['Proses: mengukur, menanda dan memotong (catatan DSKP). Pensel dan pembaris keluli untuk mengukur dan menanda (Uji Minda ms 65).'] }; }
  return n === 4 ? { q: 'Namakan <b>dua</b> alatan untuk mengukur dan menanda bahan.', ans: 'Pensel dan pembaris keluli', work: ['Uji Minda buku teks ms 65 soalan 1 (jawapan C: II dan III).'] }
    : { q: 'Namakan <b>satu</b> alatan untuk memotong bahan pembungkusan.', ans: 'Gunting atau pisau pemotong', work: ['Proses mengukur, menanda dan memotong (catatan DSKP).'] };
};
const R4PBS3 = [
  ['Proses menghasilkan pembungkusan melibatkan aktiviti mengukur, menanda dan memotong bahan.', 1, 'Catatan DSKP SP 4.1.'],
  ['Bahan dipotong mengikut saiz pada lakaran.', 1, 'Catatan DSKP SP 4.1.'],
  ['Pen ialah alat yang paling sesuai untuk menanda bahan.', 0, 'Pensel dan pembaris keluli digunakan untuk mengukur dan menanda (Uji Minda ms 65).'],
  ['Kertas, botol dan kotak boleh dijadikan bahan kitar semula untuk pembungkusan.', 1, 'Cadangan aktiviti DSKP SP 4.1.'],
  ['Harga gunting dimasukkan dalam kos bahan.', 0, 'Gunting ialah alatan, bukan bahan.'],
  ['Pembentangan produk boleh dibuat menggunakan pelbagai media.', 1, 'Catatan DSKP SP 4.1.10.'],
  ['Langkah keselamatan tidak perlu diamalkan semasa memotong kotak.', 0, 'Catatan DSKP: amalkan langkah keselamatan dan amalan kerja yang baik.'],
  ['Kita perlu mengira kos bahan sebelum menghasilkan pembungkusan.', 1, 'Imbas Kembali ms 65.']
];
const R4PKITAR = [['Antara berikut, yang manakah bahan kitar semula untuk pembungkusan: kotak terpakai atau batu?', 'Kotak terpakai'], ['Namakan tiga bahan kitar semula yang dicadangkan untuk membuat pembungkusan.', 'Kertas, botol dan kotak'], ['Botol terpakai boleh dijadikan pembungkusan untuk produk kategori apa?', 'Makanan basah (contoh: sos), selepas dibersihkan']];
R4PQ.kitar = (r, i) => { const [q, a] = r4pAt(r, R4PKITAR, i); return { q, ans: a, work: ['Cadangan aktiviti DSKP SP 4.1: bahan kitar semula seperti kertas, botol, kotak.'] }; };
const R4PPROSES = ['Ukur', 'Tanda', 'Potong', 'Lipat', 'Lekat', 'Hias dan label'];
R4PQ.proses = (r, i) => { const j = i == null ? r.i(0, 5) : i % 6; return { q: `Rajah menunjukkan proses menghasilkan pembungkusan. Namakan langkah ke-${j + 1} yang bertanda <b>?</b>.`, ans: R4PPROSES[j], work: ['Ukur, tanda, potong ikut catatan DSKP; lipat, lekat, hias dan label ialah langkah cadangan guru.'], fig: r4pFigProses(j), figAns: r4pFigProses(-1) }; };
const R4PSELAMAT = [['Ali berlari sambil memegang gunting.', 'Tidak selamat'], ['Siti melapik meja sebelum memotong kotak dengan pisau pemotong.', 'Selamat'], ['Ah Meng menyimpan pisau pemotong selepas digunakan.', 'Selamat'], ['Ravi membiarkan sisa kertas di lantai.', 'Tidak selamat']];
R4PQ.selamat = (r, i) => { const [s, a] = r4pAt(r, R4PSELAMAT, i); return { q: `"${s}" Adakah amalan ini selamat atau tidak selamat?`, ans: a, work: ['Catatan DSKP: amalkan langkah keselamatan dan amalan kerja yang baik. Situasi dan nama ialah contoh rekaan.'] }; };
R4PQ.k4c = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Kelab RBT mahu membuat 4 buah kotak hadiah. Bahan sebuah: kotak terpakai (percuma), kertas pembalut RM1.10, reben RM0.50. Mereka juga membeli pembaris keluli RM4.00. Hitung kos bahan untuk 4 buah.', ans: 'RM6.40', work: ['Sebuah: RM0.00 + RM1.10 + RM0.50 = RM1.60', 'Empat buah: RM1.60 × 4 = RM6.40', 'Pembaris keluli ialah alatan, tidak dikira. Harga contoh rekaan.'] };
  if (j === 1) return { q: 'Cadangkan bahan kitar semula untuk membuat pembungkusan <b>pewangi kereta</b> (aksesori kereta). Terangkan langkah menghasilkannya.', ans: 'Contoh: kotak terpakai yang kukuh. Langkah: ukur dan tanda ikut saiz lakaran dengan pembaris keluli dan pensel, potong dengan gunting, lipat, lekat, hias dan label.', work: ['DSKP SP 4.1.9 · cadangan aktiviti bahan kitar semula (jawapan terbuka).'] };
  return { q: 'Rancang pembentangan pembungkusan kamu. Senaraikan tiga perkara yang dibentangkan dan pilih satu media.', ans: 'Contoh: nama produk dan kategori, ciri pembungkusan, lakaran dan kos bahan; media: poster, slaid atau produk sebenar.', work: ['DSKP SP 4.1.10 · TP6 (jawapan terbuka).'] };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '4.1a': {
    m: [() => R4PQ.lbl(r4pRG),                                                   // SP 4.1.1 · DSKP
      () => R4PQ.kat(r4pRG),                                                     // SP 4.1.2 · DSKP
      () => R4PQ.bs(r4pRG, R4PBS1)],                                             // SP 4.1.1 – 4.1.2 · DSKP
    s: [() => R4PQ.ciri(r4pRG), () => R4PQ.kep(r4pRG), () => R4PQ.hub(r4pRG)],   // SP 4.1.1 – 4.1.3 · DSKP (isi tambahan guru)
    k: [() => R4PQ.k4a(r4pRG)]                                                   // SP 4.1.3 · BT ms 65
  },
  '4.1b': {
    m: [() => R4PQ.lk(r4pRG),                                                    // SP 4.1.4 – 4.1.7 · BT ms 65
      () => R4PQ.bs(r4pRG, R4PBS2),                                              // SP 4.1.4 – 4.1.7 · DSKP
      () => R4PQ.ukur(r4pRG),                                                    // SP 4.1.5 · DSKP
      () => R4PQ.elm(r4pRG)],                                                    // SP 4.1.7 · BT ms 31 (Bab 2)
    s: [() => R4PQ.tind(r4pRG), () => R4PQ.pilih(r4pRG), () => R4PQ.hurai(r4pRG)],   // SP 4.1.5 – 4.1.7 · DSKP
    k: [() => R4PQ.k4b(r4pRG)]                                                   // SP 4.1.5 – 4.1.7 · DSKP
  },
  '4.1c': {
    m: [() => R4PQ.kosm(r4pRG),                                                  // SP 4.1.8 · DSKP
      () => R4PQ.alat(r4pRG),                                                    // SP 4.1.9 · DSKP, BT ms 65
      () => R4PQ.bs(r4pRG, R4PBS3),                                              // SP 4.1.8 – 4.1.10 · DSKP, BT ms 65
      () => R4PQ.kitar(r4pRG)],                                                  // SP 4.1.9 · DSKP
    s: [() => R4PQ.koss(r4pRG), () => R4PQ.proses(r4pRG), () => R4PQ.selamat(r4pRG)],   // SP 4.1.8 – 4.1.9 · DSKP
    k: [() => R4PQ.k4c(r4pRG)]                                                   // SP 4.1.8 – 4.1.10 · DSKP
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const r4pOff = {};
const r4pI = (g, i) => { if (r4pOff[g] == null || i === 0) r4pOff[g] = wri(0, 50); return i + r4pOff[g]; };
// 4.1a
WG.lbl = i => R4PQ.lbl(r4pRW, r4pI('lbl', i));                             // SP 4.1.1 · DSKP
WG.kat = i => R4PQ.kat(r4pRW, r4pI('kat', i));                             // SP 4.1.2 · DSKP
WG.bs1 = i => R4PQ.bs(r4pRW, R4PBS1, r4pI('bs1', i));                      // SP 4.1.1 – 4.1.2 · DSKP
WG.ciri = i => R4PQ.ciri(r4pRW, r4pI('ciri', i));                          // SP 4.1.2 · isi tambahan guru
WG.kep = i => R4PQ.kep(r4pRW, r4pI('kep', i));                             // SP 4.1.3 · isi tambahan guru · BT ms 65
WG.hub = i => R4PQ.hub(r4pRW, r4pI('hub', i));                             // SP 4.1.1 · isi tambahan guru
WG.k4a = i => R4PQ.k4a(r4pRW, i);                                          // SP 4.1.3 · BT ms 65
// 4.1b
WG.lk = i => R4PQ.lk(r4pRW, r4pI('lk', i));                                // SP 4.1.4 – 4.1.7 · BT ms 65
WG.bs2 = i => R4PQ.bs(r4pRW, R4PBS2, r4pI('bs2', i));                      // SP 4.1.4 – 4.1.7 · DSKP
WG.ukur = i => R4PQ.ukur(r4pRW, r4pI('ukur', i));                          // SP 4.1.5 · DSKP
WG.elm = i => R4PQ.elm(r4pRW, r4pI('elm', i));                             // SP 4.1.7 · BT ms 31 (Bab 2)
WG.tind = i => R4PQ.tind(r4pRW, r4pI('tind', i));                          // SP 4.1.7 · BT ms 31 (Bab 2)
WG.pilih = i => R4PQ.pilih(r4pRW, r4pI('pilih', i));                       // SP 4.1.5 · DSKP
WG.hurai = i => R4PQ.hurai(r4pRW, r4pI('hurai', i));                       // SP 4.1.6 · DSKP
WG.k4b = i => R4PQ.k4b(r4pRW, i);                                          // SP 4.1.5 – 4.1.7 · DSKP
// 4.1c
WG.kosm = i => R4PQ.kosm(r4pRW, r4pI('kosm', i));                          // SP 4.1.8 · DSKP
WG.alat = i => R4PQ.alat(r4pRW, r4pI('alat', i));                          // SP 4.1.9 · DSKP · BT ms 65
WG.bs3 = i => R4PQ.bs(r4pRW, R4PBS3, r4pI('bs3', i));                      // SP 4.1.8 – 4.1.10 · DSKP · BT ms 65
WG.kitar = i => R4PQ.kitar(r4pRW, i);                                      // SP 4.1.9 · DSKP
WG.koss = i => R4PQ.koss(r4pRW, r4pI('koss', i));                          // SP 4.1.8 · DSKP
WG.proses = i => R4PQ.proses(r4pRW, r4pI('proses', i));                    // SP 4.1.9 · DSKP
WG.selamat = i => R4PQ.selamat(r4pRW, r4pI('selamat', i));                 // SP 4.1.9 · DSKP
WG.k4c = i => R4PQ.k4c(r4pRW, i);                                          // SP 4.1.8 – 4.1.10 · DSKP

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '4.1a': [['m', 'lbl', 6], ['m', 'kat', 6], ['m', 'bs1', 6], ['s', 'ciri', 3], ['s', 'kep', 3], ['s', 'hub', 3], ['k', 'k4a', 3]],
  '4.1b': [['m', 'lk', 6], ['m', 'bs2', 6], ['m', 'ukur', 4], ['m', 'elm', 2], ['s', 'tind', 4], ['s', 'pilih', 3], ['s', 'hurai', 2], ['k', 'k4b', 3]],
  '4.1c': [['m', 'kosm', 5], ['m', 'alat', 5], ['m', 'bs3', 5], ['m', 'kitar', 3], ['s', 'koss', 4], ['s', 'proses', 3], ['s', 'selamat', 2], ['k', 'k4c', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function r4pOpts(ans, cands) { const w = shuffle([...new Set(cands.filter(x => x !== ans))]).slice(0, 3); const opts = shuffle([ans, ...w]); return { opts, c: opts.indexOf(ans) }; }
const r4pMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const CQGEN = {
  kenal: [                                                                                         // SP 4.1.1 – 4.1.3 · DSKP, BT ms 65
    () => { const j = ri(0, 6); return r4pMcq('Namakan maklumat label bertanda <b>?</b>.', r4pFigLabel(j), r4pOpts(R4PLABEL[j][0], R4PLABEL.map(x => x[0]))); },
    () => { const [x, k] = pick(R4PPROD); return r4pMcq(`<b>${x}</b> tergolong dalam kategori …`, r4pFigKat(-1), r4pOpts(R4PKAT[k], R4PKAT)); },
    () => { const [s, k] = pick(R4PSITK); return r4pMcq(`${s} Kepentingan reka bentuk pembungkusan ialah …`, r4pFigIkon('kenal'), r4pOpts(R4PKEP[k], R4PKEP)); }
  ],
  lakar: [                                                                                         // SP 4.1.4 – 4.1.7 · DSKP, BT ms 65
    () => { const j = ri(3, 8); return r4pMcq('Namakan langkah bertanda <b>?</b>.', r4pFigLangkah(j), r4pOpts(R4PLANGKAH[j], R4PLANGKAH)); },
    () => { const U = [['P', '20 cm'], ['L', '12 cm'], ['T', '8 cm']], [k, a] = pick(U); return r4pMcq('Ukuran bertanda <b>?</b> pada lakaran ialah …', r4pFigLakar(k), r4pOpts(a, ['20 cm', '12 cm', '8 cm', '15 cm', '10 cm'])); },
    () => { const [s, a] = pick(R4PTIND); return r4pMcq(`Menilai lakaran: "${s}" Tindakan yang sesuai ialah …`, r4pFigLakar(''), r4pOpts(a, ['Ubah', 'Kekalkan', 'Buang', 'Warnakan'])); }
  ],
  hasil: [                                                                                         // SP 4.1.8 – 4.1.10 · DSKP, BT ms 65
    () => { const [a, f] = pick(R4PALAT); return r4pMcq(`<b>${a}</b> digunakan untuk …`, r4pFigIkon('hasil'), r4pOpts(vcap(f), ['Mengukur', 'Menanda', 'Memotong', 'Melekat'])); },
    () => { const j = ri(0, 5); return r4pMcq('Namakan langkah bertanda <b>?</b> dalam proses menghasilkan pembungkusan.', r4pFigProses(j), r4pOpts(R4PPROSES[j], R4PPROSES)); },
    () => { const [p, b] = pick(R4PKOS), sum = b.reduce((a, x) => a + x[1], 0); return r4pMcq(`Jumlah kos bahan ${p} ialah …`, r4pFigKos(b.map(([x, s]) => [vcap(x), s])), r4pOpts(r4pRM(sum), [r4pRM(sum + 50), r4pRM(sum + 100), r4pRM(sum + 30), r4pRM(sum + 150)])); }
  ]
};
const CQT = { kenal: 'Kenali pembungkusan', lakar: 'Lakaran pembungkusan', hasil: 'Kos, hasil dan bentang' };
function r4pCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.kenal;
  const k = L === 0 ? (Math.random() < .7 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) { return r4pCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return r4pCqMake(pick(pool.length ? pool : Object.keys(CQT)), level); }
