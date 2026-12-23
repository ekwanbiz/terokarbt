'use strict';
/* =================== R4-MAKANAN · SOALAN BAB 5 REKA BENTUK MAKANAN (RBT KSSR Tahun 4, SK 5.1) ===================
   Soalan konsep: bank tetap dipilih secara rawak. Latihan Kelas guna Math.random, Lembaran Kerja guna rawak
   berbenih (wri/wpick/WR) supaya bank sentiasa sama. Fakta ikut DSKP RBT Tahun 4 (SP 5.1.1 – 5.1.9) dan buku teks
   Tahun 4 ms 72 – 75 (ms 66 – 71 kosong dalam PDF sumber). Rujukan silang: buku teks ms 28, 31 (Bab 2) dan
   DSKP SP 3.1.6 (kos bahan). Isi bertanda "contoh rekaan" bukan daripada sumber. Nama global berawalan r4m. */

/* =================== pembantu rawak =================== */
const r4mRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const r4mRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const r4mShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const r4mAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);
const r4mLow = s => s[0].toLowerCase() + s.slice(1);
const r4mRM = sen => 'RM ' + (sen / 100).toFixed(2);

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const r4mT = (x, y, t, c = 'tx', z = 17, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const r4mBox = (x, y, w, h, c, t, z = 15) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="2.5"/>` + (t ? String(t).split('\n').map((s, i, A) => r4mT(x + w / 2, y + h / 2 + (i - (A.length - 1) / 2) * z * 1.2, s, 'tx', z)).join('') : '');
const r4mArr = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), s = 11, p = k => `${(x2 + s * Math.cos(a + Math.PI + k)).toFixed(1)} ${(y2 + s * Math.sin(a + Math.PI + k)).toFixed(1)}`; return `<line x1="${x1}" y1="${y1}" x2="${(x2 - 6 * Math.cos(a)).toFixed(1)}" y2="${(y2 - 6 * Math.sin(a)).toFixed(1)}" style="stroke:var(--mu)" stroke-width="3" stroke-linecap="round"/><path d="M${p(-.45)} L${x2} ${y2} L${p(.45)} Z" style="fill:var(--mu)"/>`; };
const r4mSvg = (vb, inner, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;
const r4mStar = (cx, cy, r1, r2) => Array.from({ length: 10 }, (_, k) => { const r = k % 2 ? r2 : r1, t = (-90 + k * 36) * Math.PI / 180; return `${(cx + r * Math.cos(t)).toFixed(1)},${(cy + r * Math.sin(t)).toFixed(1)}`; }).join(' ');
/* hidangan roti bulat bermuka + tembikai bintang (lukisan semula projek buku teks ms 73) */
function r4mFigHidang() {
  let s = `<circle cx="225" cy="125" r="112" style="fill:color-mix(in srgb,var(--tx) 6%,transparent);stroke:var(--mu)" stroke-width="3"/>`;
  s += `<circle cx="225" cy="100" r="50" style="fill:#F6E3B4;stroke:#D9A35B" stroke-width="5"/><circle cx="206" cy="92" r="9" style="fill:#EF4444"/><circle cx="244" cy="92" r="9" style="fill:#EF4444"/><path d="M205 116 Q225 134 245 116" style="fill:none;stroke:#D9A35B" stroke-width="4" stroke-linecap="round"/>`;
  [[160, 185], [225, 200], [290, 185]].forEach(([x, y]) => { s += `<polygon points="${r4mStar(x, y, 30, 14)}" style="fill:#EF4444;stroke:#B91C1C" stroke-width="2"/>`; });
  return r4mSvg('0 0 450 245', s, 'Hidangan roti bulat bermuka dan tembikai bintang');
}
/* empat cara mereka bentuk: hide = indeks '?' */
const R4MCARAN = ['Memotong', 'Menekap', 'Membentuk', 'Mengukir'];
function r4mFigCara(hide) {
  let s = ''; R4MCARAN.forEach((t, k) => { s += r4mBox(10 + k * 110, 60, 100, 80, k === hide ? 'pk' : ['rd', 'am', 'tr', 'gr'][k], k === hide ? '?' : t, k === hide ? 22 : 14); });
  return r4mSvg('0 0 450 200', r4mT(225, 30, 'Cara mereka bentuk makanan', 'mu', 15) + s, 'Empat cara mereka bentuk makanan');
}
/* empat faktor DSKP */
const R4MFAKTORN = ['Permintaan', 'Budaya dan sosial', 'Tempat dan situasi', 'Trend atau perubahan'];
function r4mFigFaktor() {
  let s = r4mBox(150, 95, 150, 50, 'am', 'Reka bentuk\nmakanan', 13);
  const P = [[10, 15], [300, 15], [10, 175], [300, 175]];
  R4MFAKTORN.forEach((t, k) => { s += r4mBox(P[k][0], P[k][1], 140, 50, ['pk', 'tr', 'pu', 'gr'][k], t.replace(' dan ', '\ndan ').replace(' atau ', '\natau '), 12); });
  return r4mSvg('0 0 450 240', s, 'Empat faktor yang mempengaruhi reka bentuk makanan');
}
/* jadual penilaian lakaran */
function r4mFigNilai() {
  const E = ['Rupa', 'Bentuk', 'Saiz', 'Ruang']; let s = r4mT(225, 16, 'Penilaian lakaran', 'mu', 14);
  E.forEach((e, k) => { s += r4mBox(10 + k * 110, 40, 100, 50, 'tr', e, 15) + r4mBox(10 + k * 110, 100, 100, 50, 'gr', 'Sesuai?', 13); });
  s += r4mBox(10, 165, 140, 45, 'am', 'Ubah', 15) + r4mBox(155, 165, 140, 45, 'gr', 'Kekal', 15) + r4mBox(300, 165, 140, 45, 'rd', 'Buang', 15);
  return r4mSvg('0 0 450 220', s, 'Jadual penilaian lakaran');
}
/* langkah menghasilkan produk (buku teks ms 72–73): hide = indeks '?' */
const R4MLANGKAH = ['Tekap roti menjadi bulat', 'Letak salad dan inti telur', 'Tekap pisang, potong tomato ceri', 'Tekap tembikai bentuk bintang', 'Hias dan hidang'];
function r4mFigLangkah(hide) {
  let s = '';
  R4MLANGKAH.forEach((t, k) => { const x = 8 + k * 88; s += r4mBox(x, 50, 80, 110, k === hide ? 'pk' : 'gr', k === hide ? '?' : `${k + 1}\n` + r4mWrap(t, 10), 11) + (k < 4 ? r4mArr(x + 81, 105, x + 87, 105) : ''); });
  return r4mSvg('0 0 450 200', r4mT(225, 25, 'Langkah menghasilkan produk', 'mu', 14) + s, 'Langkah menghasilkan produk');
}
function r4mWrap(s, n) { const w = String(s).split(' '), out = []; let cur = ''; w.forEach(x => { if ((cur + ' ' + x).trim().length > n && cur) { out.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }); if (cur) out.push(cur); return out.slice(0, 4).join('\n'); }
/* jadual kos */
function r4mFigKos(rows, hideTot) {
  let s = r4mT(80, 18, 'Bahan', 'mu', 13) + r4mT(205, 18, 'Harga seunit', 'mu', 13) + r4mT(310, 18, 'Kuantiti', 'mu', 13) + r4mT(395, 18, 'Kos', 'mu', 13);
  rows.forEach((r, k) => { const y = 44 + k * 36; s += r4mT(80, y, r[0], 'tx', 13) + r4mT(205, y, r4mRM(r[1]), 'tx', 13) + r4mT(310, y, r[2], 'tx', 13) + r4mT(395, y, hideTot ? '…' : r4mRM(r[1] * r[2]), 'tx', 13); });
  const y = 44 + rows.length * 36; s += `<line x1="10" y1="${y - 16}" x2="440" y2="${y - 16}" style="stroke:var(--mu)" stroke-width="2"/>` + r4mT(80, y, 'Jumlah', 'am', 14) + r4mT(395, y, hideTot ? '?' : r4mRM(rows.reduce((a, r) => a + r[1] * r[2], 0)), 'am', 15);
  return r4mSvg(`0 0 450 ${y + 22}`, s, 'Jadual kos bahan');
}

/* =================== DATA (sumber: DSKP + buku teks) =================== */
// SP 5.1.1 · DSKP catatan SK 5.1 · BT ms 72: [makanan, jenis]
const R4MJENIS = [['Roti', 'Bijirin'], ['Tembikai', 'Buah-buahan'], ['Pisang', 'Buah-buahan'], ['Daun salad', 'Sayuran'], ['Kek', 'Produk bakeri'], ['Kuih', 'Produk bakeri'], ['Aiskrim', 'Konfeksioneri'], ['Coklat', 'Konfeksioneri']];
const R4MJENISN = ['Bijirin', 'Buah-buahan', 'Sayuran', 'Produk bakeri', 'Konfeksioneri'];
// SP 5.1.1 · DSKP cadangan aktiviti, BT ms 72 nota guru: [cara, huraian]
const R4MCARA = [['Memotong', 'menggunakan pisau di atas papan pemotong'], ['Menekap', 'menekan penekap berbentuk pada makanan'], ['Membentuk', 'mengubah makanan menjadi bentuk lain'], ['Mengukir', 'membuat corak pada permukaan makanan']];
// SP 5.1.1 · BT ms 72–73 (projek buku teks): [bahan, apa dibuat, cara]
const R4MBUKU = [['roti', 'menjadi bentuk bulat', 'Menekap'], ['tembikai', 'menjadi bentuk bintang', 'Menekap'], ['tomato ceri', 'untuk dijadikan mata', 'Memotong'], ['telur rebus', 'menjadi hirisan', 'Memotong'], ['pisang', 'dengan penekap kecil', 'Menekap']];
// SP 5.1.2 · DSKP catatan SK 5.1 (faktor). Situasi = contoh rekaan
const R4MSIT = [['Ramai murid suka roti berbentuk muka. Kantin pun menjual roti bentuk muka.', 'Permintaan'],
  ['Kuih dihias mengikut cara tradisional sesuatu kaum semasa perayaan.', 'Budaya dan sosial'],
  ['Kek dihias dengan nama dan umur untuk majlis hari jadi.', 'Tempat dan situasi'],
  ['Satu hiasan makanan menjadi popular dan ramai orang menirunya.', 'Trend atau perubahan']];
// SP 5.1.1 – 5.1.2 · DSKP + BT ms 72–75
const R4MBS1 = [
  ['Reka bentuk makanan bermaksud pembentukan, hiasan atau ukiran pada makanan.', 1, 'Maksud dalam catatan DSKP SK 5.1.'],
  ['Roti ialah contoh bijirin.', 1, 'Cadangan jenis makanan DSKP: bijirin (roti).'],
  ['Aiskrim ialah contoh sayuran.', 0, 'Aiskrim ialah konfeksioneri (DSKP).'],
  ['Kek dan kuih ialah produk bakeri.', 1, 'DSKP: produk bakeri (kek, kuih).'],
  ['Tembikai bentuk bintang dihasilkan dengan cara menekap.', 1, 'Penekap bintang ditekan pada tembikai (BT ms 73).'],
  ['Kita boleh memotong makanan terus di atas meja tanpa papan pemotong.', 0, 'Gunakan papan pemotong (alatan BT ms 72).'],
  ['Kita perlu mengutamakan keselamatan dan kebersihan semasa menghasilkan reka bentuk makanan.', 1, 'Nota guru BT ms 73.'],
  ['Trend ialah salah satu faktor yang mempengaruhi reka bentuk makanan.', 1, 'Faktor DSKP: trend atau perubahan.'],
  ['Coklat ialah contoh buah-buahan.', 0, 'Coklat ialah konfeksioneri (DSKP).'],
  ['Sarung tangan plastik dipakai semasa menyediakan makanan.', 1, 'Sarung tangan plastik dalam senarai alatan (BT ms 72).']
];
// SP 5.1.3 – 5.1.6 · BT ms 28, 31, 73, 75
const R4MBS2 = [
  ['Idea yang tercetus dilakar menggunakan garisan dan gabungan bentuk asas.', 1, 'Buku teks ms 28.'],
  ['Produk boleh dihasilkan tanpa mengikut lakaran.', 0, 'Produk yang dihasilkan mesti mengikut lakaran (ms 28).'],
  ['Lakaran bermaklumat mempunyai label maklumat seperti bahan dan cara.', 1, 'Label membantu orang lain faham idea kita.'],
  ['Lakaran yang telah dibuat tidak perlu dinilai.', 0, 'Lakaran dinilai untuk ditambah baik (ms 31).'],
  ['Bahagian lakaran yang sesuai boleh dikekalkan.', 1, 'Mengubah, mengekalkan atau membuang (ms 31).'],
  ['Bahagian lakaran yang tidak sesuai boleh dibuang.', 1, 'Buku teks ms 31.'],
  ['Kita hanya perlu menjana satu idea sahaja.', 0, 'Beberapa idea dijana, kemudian satu dipilih (ms 28).'],
  ['Rupa, bentuk, saiz dan ruang ialah elemen dalam jadual penilaian lakaran.', 1, 'Jadual penilaian ms 31.'],
  ['Lakaran boleh dihasilkan dengan alat tulis atau berbantukan komputer.', 1, 'Catatan DSKP SK 2.2.'],
  ['Menghuraikan lakaran bermaksud membuang lakaran itu.', 0, 'Menghuraikan bermaksud menerangkan bahan, cara dan kedudukan.']
];
// SP 5.1.6 · BT ms 31. Situasi = contoh rekaan: [situasi, cara]
const R4MBAIK = [['Mata tomato pada lakaran terlalu kecil.', 'Mengubah'], ['Tembikai bintang sudah cantik dan sesuai.', 'Mengekalkan'], ['Ada hiasan yang tidak perlu dan menyebabkan hidangan terlalu padat.', 'Membuang'],
  ['Roti bulat bermuka disukai semua ahli kumpulan.', 'Mengekalkan'], ['Bentuk hati terlalu sukar ditekap, jadi ditukar kepada bentuk bulat.', 'Mengubah'], ['Ada hiasan yang tiada dalam senarai bahan dan tidak sesuai.', 'Membuang']];
const R4MBAIKN = ['Mengubah', 'Mengekalkan', 'Membuang'];
// SP 5.1.4: label yang sesuai pada lakaran makanan (contoh guru)
const R4MLABEL = [['Roti ditekap bulat', 'Sesuai'], ['Tomato ceri dipotong', 'Sesuai'], ['Tembikai ditekap bentuk bintang', 'Sesuai'], ['Warna merah dan hijau', 'Sesuai'], ['Daun salad sebagai alas', 'Sesuai'],
  ['Nama penjual kedai', 'Tidak berkaitan'], ['Harga kereta', 'Tidak berkaitan'], ['Lagu kegemaran', 'Tidak berkaitan']];
// SP 5.1.3 · BT ms 28: bentuk asas → bahagian idea (contoh guru berdasarkan hidangan ms 73)
const R4MASAS = [['Bulatan besar', 'roti'], ['Dua bulatan kecil', 'mata tomato ceri'], ['Garisan lengkung', 'mulut'], ['Bintang', 'tembikai']];
// SP 5.1.3 · BT ms 28, 31, 75
const R4MSEBAB = ['Idea perlu diterjemahkan dalam bentuk lakaran.', 'Produk yang dihasilkan mesti mengikut lakaran.', 'Lakaran boleh dinilai dan ditambah baik dahulu.'];
// SP 5.1.7 – 5.1.8 · BT ms 72 (bahan, alatan)
const R4MBAHAN = ['Roti', 'Tembikai', 'Pisang', 'Daun salad', 'Telur rebus', 'Tomato ceri'];
const R4MALAT = ['Pinggan', 'Mangkuk', 'Papan pemotong', 'Sudu', 'Pisau', 'Sarung tangan plastik', 'Penekap'];
// SP 5.1.7: harga rekaan dalam sen [bahan, sen, unit]
const R4MHARGA = [['roti', 30, 'keping'], ['telur rebus', 50, 'biji'], ['tomato ceri', 20, 'biji'], ['daun salad', 30, 'helai'], ['tembikai', 100, 'potong'], ['pisang', 40, 'biji']];
// SP 5.1.7 – 5.1.9 · DSKP + BT ms 72–74
const R4MBS3 = [
  ['Pengiraan kos hanya melibatkan bahan yang digunakan.', 1, 'Catatan DSKP SP 3.1.6.'],
  ['Kos pisau dan pinggan dicampur dalam kos bahan makanan.', 0, 'Kos hanya melibatkan bahan yang digunakan.'],
  ['Kos satu bahan = harga seunit × kuantiti.', 1, 'Contoh: 2 × RM 0.30 = RM 0.60 (harga rekaan).'],
  ['Langkah memotong tomato ceri perlu dibuat dengan berhati-hati.', 1, 'Tanda amaran pada langkah memotong (BT ms 73).'],
  ['Produk makanan dihasilkan berdasarkan lakaran yang disediakan.', 1, 'SP 5.1.8.'],
  ['Pembentangan hanya boleh dibuat secara lisan tanpa media.', 0, 'DSKP: pembentangan menggunakan pelbagai media.'],
  ['Murid perlu menyediakan bukti sebenar untuk pembentangan.', 1, 'Nota guru BT ms 74.'],
  ['Hanya ketua kumpulan dibenarkan membentangkan.', 0, 'Galakkan semua murid terlibat (BT ms 74).'],
  ['Langkah terakhir projek buku teks ialah menghias dan menghidang.', 1, 'Langkah 5 (BT ms 73).'],
  ['Pembentangan melatih kemahiran komunikasi murid.', 1, 'Catatan DSKP SK 3.1.']
];
const R4MPERSEMBAH = ['Nama produk', 'Bahan dan cara', 'Kos bahan', 'Penambahbaikan'];

/* =================== QV: bank cara tanya =================== */
const QV = {
  bs: [
    ({ s }) => ({ q: `Betul atau salah?<br>"${s}"` }),
    ({ s }) => ({ q: `Nyatakan sama ada pernyataan ini betul atau salah.<br>"${s}"` }),
    ({ s, ok }) => ({ q: `Tandakan (✓) jika betul atau (✗) jika salah.<br>"${s}"`, ans: ok ? '✓ Betul' : '✗ Salah' })
  ],
  jenis: [
    ({ x }) => ({ q: `<b>${x}</b> termasuk dalam jenis makanan apa?` }),
    ({ x }) => ({ q: `Nyatakan jenis makanan bagi <b>${r4mLow(x)}</b>.` }),
    ({ x }) => ({ q: `${x} ialah contoh … (bijirin / buah-buahan / sayuran / produk bakeri / konfeksioneri)` })
  ],
  cara: [
    ({ h }) => ({ q: `Cara mereka bentuk makanan dengan <i>${h}</i> dipanggil …` }),
    ({ h }) => ({ q: `Namakan cara ini: <i>${h}</i>.` }),
    ({ h }) => ({ q: `Apakah cara mereka bentuk makanan jika kita ${h}?` })
  ],
  faktor: [
    ({ s }) => ({ q: `${s}<br>Faktor apakah yang mempengaruhi reka bentuk makanan ini?` }),
    ({ s }) => ({ q: `Baca situasi ini: ${s}<br>Nyatakan faktornya.` }),
    ({ s }) => ({ q: `"${s}" Situasi ini menunjukkan faktor …` })
  ],
  baik: [
    ({ s }) => ({ q: `${s}<br>Apakah yang patut dibuat: mengubah, mengekalkan atau membuang?` }),
    ({ s }) => ({ q: `Semasa menilai lakaran: "${s}" Pilih cara menambah baik.` }),
    ({ s }) => ({ q: `Lakaran kumpulan Amir: ${r4mLow(s)} Cara menambah baik yang sesuai ialah …` })
  ],
  kos: [
    ({ b, n, h, u }) => ({ q: `Harga ${b} ialah ${r4mRM(h)} se${u}. Kamu guna ${n} ${u}. Berapakah kosnya?` }),
    ({ b, n, h, u }) => ({ q: `Kira kos bahan: ${n} ${u} ${b} × ${r4mRM(h)}.` }),
    ({ b, n, h, u }) => ({ q: `Aina guna ${n} ${u} ${b}. Harga se${u} ${r4mRM(h)}. Kira kos ${b}.` })
  ]
};

/* =================== pembina soalan (r = r4mRG atau r4mRW; i = indeks tetap untuk Lembaran) =================== */
const R4MQ = {};
R4MQ.bs = (r, bank, i) => { const [s, ok, w] = r4mAt(r, bank, i); return GEN_LQ('bs', { s, ok, ans: ok ? 'Betul' : 'Salah', work: [w] }); };
// SP 5.1.1 · DSKP catatan SK 5.1
R4MQ.defn = (r, i) => { const S = ['Apakah maksud <b>reka bentuk makanan</b>?', 'Lengkapkan: Reka bentuk makanan bermaksud …', 'Reka bentuk makanan ialah pembentukan, hiasan atau … pada makanan.']; const k = i == null ? r.i(0, 2) : i % 3;
  return { q: S[k], ans: k === 2 ? 'Ukiran' : 'Pembentukan, hiasan atau ukiran pada sesuatu jenis makanan.', work: ['Maksud dalam catatan DSKP SK 5.1.'], fig: r4mFigHidang() }; };
// SP 5.1.1 · DSKP + BT ms 72
R4MQ.jenis = (r, i) => { const [x, j] = r4mAt(r, R4MJENIS, i); return GEN_LQ('jenis', { x, ans: j, work: [`${x}: ${r4mLow(j)} (cadangan jenis makanan DSKP).`] }); };
R4MQ.contoh = (r, i) => { const j = r4mAt(r, R4MJENISN, i), ada = R4MJENIS.filter(x => x[1] === j).map(x => x[0]); return { q: `Berikan <b>satu</b> contoh makanan jenis <b>${r4mLow(j)}</b>.`, ans: ada.join(' atau ') + '.', work: ['Cadangan jenis makanan DSKP dan bahan projek buku teks ms 72.'] }; };
// SP 5.1.1 · DSKP cadangan aktiviti, BT ms 72
R4MQ.cara = (r, i) => { const k = i == null ? r.i(0, 3) : i % 4, [c, h] = R4MCARA[k]; return GEN_LQ('cara', { h, ans: c, work: [`${c}: ${h}.`] }, { fig: r4mFigCara(k), figAns: r4mFigCara(-1) }); };
// SP 5.1.1 · BT ms 72–73
R4MQ.buku = (r, i) => { const [b, a, c] = r4mAt(r, R4MBUKU, i); return { q: `Dalam projek buku teks, ${b} dibentuk ${a}. Apakah caranya?`, ans: c, work: ['Langkah projek buku teks ms 72–73.'], fig: r4mFigHidang() }; };
// SP 5.1.2 · DSKP catatan SK 5.1 (situasi rekaan)
R4MQ.faktor = (r, i) => { const [s, f] = r4mAt(r, R4MSIT, i); return GEN_LQ('faktor', { s, ans: f, work: ['Faktor DSKP: permintaan, budaya dan sosial, tempat dan situasi, trend atau perubahan. Situasi ialah contoh rekaan.'] }, { fig: r4mFigFaktor() }); };
R4MQ.k1a = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Lihat hidangan dalam rajah. Pilih <b>dua</b> bahan. Nyatakan jenis makanan dan cara ia direka bentuk.', ans: 'Contoh: roti (bijirin) ditekap menjadi bulat; tembikai (buah-buahan) ditekap bentuk bintang; tomato ceri dipotong untuk dijadikan mata.', work: ['SP 5.1.1 · BT ms 72–73.'], fig: r4mFigHidang() };
  if (j === 1) return { q: 'Bagaimanakah <b>trend</b> mempengaruhi reka bentuk makanan?', ans: 'Reka bentuk makanan berubah mengikut perkara yang popular pada masa itu. Contoh: hiasan yang popular ditiru oleh ramai orang.', work: ['SP 5.1.2 · Uji Minda BT ms 75 soalan 3. Contoh ialah contoh guru.'], fig: r4mFigFaktor() };
  return { q: 'Mengapakah kita perlu memakai sarung tangan plastik dan menggunakan papan pemotong semasa mereka bentuk makanan?', ans: 'Supaya makanan bersih dan selamat dimakan, dan supaya kerja memotong lebih selamat.', work: ['SP 5.1.1 · catatan DSKP (keselamatan dan amalan kerja baik), BT ms 72–73.'] };
};
// SP 5.1.3 – 5.1.4
R4MQ.label = (r, i) => { const [x, a] = r4mAt(r, R4MLABEL, i); return { q: `Adakah label "<b>${x}</b>" sesuai pada lakaran bermaklumat sebuah hidangan?`, ans: a, work: ['Label lakaran bermaklumat menerangkan bahan, bentuk, cara dan warna.'], fig: r4mFigHidang() }; };
R4MQ.asas = (r, i) => { const [a, b] = r4mAt(r, R4MASAS, i); return { q: `Dalam lakaran roti bermuka, <b>${r4mLow(a)}</b> mewakili bahagian apa?`, ans: vcap(b) + '.', work: ['Idea dilakar dengan gabungan bentuk asas (BT ms 28). Contoh berdasarkan hidangan ms 73.'], fig: r4mFigHidang() }; };
R4MQ.sebab = (r, i) => { const k = i == null ? r.i(0, 2) : i % 3, S = ['Berikan satu sebab mengapa idea perlu dilakar dahulu.', 'Mengapakah produk perlu dihasilkan mengikut lakaran?', 'Mengapakah lakaran perlu dinilai sebelum produk dihasilkan?'];
  return { q: S[k], ans: R4MSEBAB[k], work: ['Buku teks ms 28, 31; Uji Minda ms 75 soalan 4.'] }; };
R4MQ.baik = (r, i) => { const [s, a] = r4mAt(r, R4MBAIK, i); return GEN_LQ('baik', { s, ans: a, work: ['Penilaian lakaran: mengubah, mengekalkan atau membuang (BT ms 31). Situasi ialah contoh rekaan.'] }, { fig: r4mFigNilai() }); };
R4MQ.elemen = (r, i) => { const E = ['Rupa', 'Bentuk', 'Saiz', 'Ruang'], k = i == null ? r.i(0, 3) : i % 4, ada = E.filter((_, j) => j !== k);
  return { q: `Jadual penilaian lakaran ada empat elemen. Tiga daripadanya ialah ${ada.map(r4mLow).join(', ')}. Apakah elemen keempat?`, ans: E[k], work: ['Jadual penilaian buku teks ms 31.'], fig: r4mFigNilai() }; };
R4MQ.hurai = (r, i) => { const S = [['Saya menekap roti menjadi bulat.', 'Di mana roti diletak (contoh: di atas daun salad).'], ['Roti diletak di atas daun salad.', 'Bagaimana roti dibuat (contoh: ditekap bulat).'], ['Saya menekap dan meletakkannya di tengah pinggan.', 'Apa bahannya (contoh: roti).']], [h, a] = r4mAt(r, S, i);
  return { q: `Huraian lakaran: "${h}" Maklumat apakah yang belum ada? (apa / bagaimana / di mana)`, ans: a, work: ['Huraian lakaran: apa bahannya, bagaimana dibuat, di mana diletak (contoh guru).'] }; };
R4MQ.k1b = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  const kotak = r4mSvg('0 0 420 220', `<rect x="10" y="10" width="400" height="200" rx="14" fill="none" style="stroke:var(--mu)" stroke-width="2" stroke-dasharray="8 7"/>` + r4mT(210, 196, 'Ruang lakaran', 'mu', 13, 'middle', 600), 'Ruang lakaran');
  if (j === 0) return { q: 'Lukis satu lakaran bermaklumat roti sandwic untuk majlis hari jadi. Labelkan sekurang-kurangnya <b>tiga</b> maklumat.', ans: 'Jawapan terbuka: lakaran dengan label bahan (contoh roti, tomato ceri), bentuk (bulat, bintang), cara (tekap, potong) dan warna.', work: ['SP 5.1.3 – 5.1.4 · TP3. Nilai dengan jadual rupa, bentuk, saiz, ruang (BT ms 31).'], fig: kotak, kind: 'lukis' };
  if (j === 1) return { q: 'Lakaran Ravi: mata tomato terlalu kecil, tembikai bintang cantik, dan ada hiasan yang tidak perlu. Cadangkan penambahbaikan bagi setiap bahagian.', ans: 'Mata tomato: ubah (besarkan). Tembikai bintang: kekalkan. Hiasan yang tidak perlu: buang.', work: ['SP 5.1.6 · TP5 · BT ms 31. Situasi ialah contoh rekaan.'], fig: r4mFigNilai() };
  return { q: 'Mengapakah lakaran idea perlu disediakan sebelum menghasilkan sesuatu reka bentuk makanan? Berikan <b>dua</b> sebab.', ans: 'Idea perlu diterjemahkan dalam bentuk lakaran; produk dihasilkan mengikut lakaran; lakaran boleh dinilai dan ditambah baik dahulu (mana-mana dua).', work: ['SP 5.1.3 · Uji Minda BT ms 75 soalan 4; BT ms 28, 31.'] };
};
// SP 5.1.7 (harga rekaan)
R4MQ.kos = (r, i) => { const [b, h, u] = r4mAt(r, R4MHARGA, i), n = r.i(2, 5); return GEN_LQ('kos', { b, n, h, u, ans: r4mRM(n * h), work: [`${n} × ${r4mRM(h)} = ${r4mRM(n * h)}. Harga rekaan.`] }); };
R4MQ.jumlah = (r, i) => {
  const a = r4mAt(r, R4MHARGA, i), b = r4mAt(r, R4MHARGA, i == null ? null : i + 2), A = b === a ? R4MHARGA[(R4MHARGA.indexOf(a) + 1) % 6] : b, n1 = r.i(1, 3), n2 = r.i(1, 3), rows = [[a[0], a[1], n1], [A[0], A[1], n2]];
  return { q: `Jadual menunjukkan kos ${a[0]} dan ${A[0]}. Berapakah <b>jumlah kos bahan</b>?`, ans: r4mRM(a[1] * n1 + A[1] * n2), work: [`${n1} × ${r4mRM(a[1])} + ${n2} × ${r4mRM(A[1])} = ${r4mRM(a[1] * n1)} + ${r4mRM(A[1] * n2)} = ${r4mRM(a[1] * n1 + A[1] * n2)}. Harga rekaan.`], fig: r4mFigKos(rows, true), figAns: r4mFigKos(rows, false) };
};
// SP 5.1.7 – 5.1.8 · BT ms 72
R4MQ.bahanalat = (r, i) => { const all = R4MBAHAN.map(x => [x, 'Bahan']).concat(R4MALAT.map(x => [x, 'Alatan'])), [x, k] = r4mAt(r, all, i == null ? null : i * 5);
  return { q: `Dalam projek buku teks, <b>${r4mLow(x)}</b> ialah bahan atau alatan? Adakah ia dikira dalam kos bahan?`, ans: k === 'Bahan' ? 'Bahan; dikira dalam kos bahan.' : 'Alatan; tidak dikira dalam kos bahan.', work: ['Senarai bahan dan alatan BT ms 72. DSKP: kos hanya melibatkan bahan yang digunakan.'] }; };
// SP 5.1.8 · BT ms 72–73
R4MQ.langkah = (r, i) => { const k = i == null ? r.i(0, 4) : i % 5; return { q: `Namakan langkah ke-${k + 1} yang bertanda <b>?</b> dalam projek buku teks.`, ans: R4MLANGKAH[k] + '.', work: ['Langkah 1–5, buku teks ms 72–73.'], fig: r4mFigLangkah(k), figAns: r4mFigLangkah(-1) }; };
R4MQ.susun = r => { let o; do o = r4mShuf(r, [0, 1, 2, 3, 4]); while (o.every((v, k) => v === k));
  return { q: `Susun langkah menghasilkan produk: ${o.map((k, j) => `(${'abcde'[j]}) ${r4mLow(R4MLANGKAH[k])}`).join('; ')}.`, ans: [0, 1, 2, 3, 4].map(k => `(${'abcde'[o.indexOf(k)]})`).join(' → '), work: [R4MLANGKAH.join(' → ') + ' (buku teks ms 72–73).'] }; };
// SP 5.1.9 · BT ms 74
R4MQ.bentang = (r, i) => { const k = i == null ? r.i(0, 3) : i % 4, ada = R4MPERSEMBAH.filter((_, j) => j !== k);
  return { q: `Semasa membentangkan produk, kumpulan Mei Ling menyebut ${ada.map(r4mLow).join(', ')}. Apakah perkara yang belum disebut?`, ans: R4MPERSEMBAH[k] + '.', work: ['Templat pembentangan (cadangan guru) merangkumi Imbas Kembali BT ms 75. Nama murid ialah rekaan.'] }; };
R4MQ.k1c = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) { const rows = [['roti', 30, 2], ['telur rebus', 50, 1], ['tembikai', 100, 1]]; return { q: 'Kira jumlah kos bahan bagi hidangan dalam jadual. Tunjukkan jalan kerja.', ans: 'RM 2.10', work: ['2 × RM 0.30 = RM 0.60; 1 × RM 0.50 = RM 0.50; 1 × RM 1.00 = RM 1.00. Jumlah = RM 2.10. Harga rekaan.'], fig: r4mFigKos(rows, true), figAns: r4mFigKos(rows, false) }; }
  if (j === 1) return { q: 'Bajet kumpulan kamu RM 3.00. Kos bahan yang dirancang ialah RM 3.50. Berapakah perlu dikurangkan? Berikan satu cara.', ans: 'RM 0.50. Contoh cara: kurangkan kuantiti sesuatu bahan atau tukar kepada bahan yang lebih murah.', work: ['RM 3.50 − RM 3.00 = RM 0.50. SP 5.1.7 (situasi rekaan).'] };
  return { q: 'Kumpulan kamu akan membentangkan produk. Senaraikan <b>tiga</b> perkara yang perlu disediakan atau dilakukan.', ans: 'Contoh: sediakan bukti sebenar (gambar atau produk); guna media yang sesuai (poster, slaid, video); pastikan semua ahli terlibat; sebut bahan, cara dan kos.', work: ['SP 5.1.9 · nota guru BT ms 74, catatan DSKP.'] };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '5.1a': {
    m: [() => R4MQ.defn(r4mRG),                 // SP 5.1.1 · DSKP catatan SK 5.1
      () => R4MQ.jenis(r4mRG),                  // SP 5.1.1 · BT ms 72
      () => R4MQ.bs(r4mRG, R4MBS1),             // SP 5.1.1 – 5.1.2 · BT ms 72–75
      () => R4MQ.cara(r4mRG)],                  // SP 5.1.1 · BT ms 72
    s: [() => R4MQ.faktor(r4mRG), () => R4MQ.buku(r4mRG), () => R4MQ.contoh(r4mRG)],   // SP 5.1.2 · DSKP; SP 5.1.1 · BT ms 72–73
    k: [() => R4MQ.k1a(r4mRG)]                  // SP 5.1.1 – 5.1.2 · BT ms 72–75
  },
  '5.1b': {
    m: [() => R4MQ.bs(r4mRG, R4MBS2),           // SP 5.1.3 – 5.1.6 · BT ms 28, 31
      () => R4MQ.baik(r4mRG),                   // SP 5.1.6 · BT ms 31
      () => R4MQ.label(r4mRG)],                 // SP 5.1.4 · BT ms 73
    s: [() => R4MQ.asas(r4mRG), () => R4MQ.sebab(r4mRG), () => R4MQ.hurai(r4mRG), () => R4MQ.elemen(r4mRG)],   // SP 5.1.3 · BT ms 28; SP 5.1.5 – 5.1.6 · BT ms 31
    k: [() => R4MQ.k1b(r4mRG)]                  // SP 5.1.3 – 5.1.6 · BT ms 28, 31, 75
  },
  '5.1c': {
    m: [() => R4MQ.kos(r4mRG),                  // SP 5.1.7 · DSKP SP 3.1.6
      () => R4MQ.bahanalat(r4mRG),              // SP 5.1.7 – 5.1.8 · BT ms 72
      () => R4MQ.bs(r4mRG, R4MBS3)],            // SP 5.1.7 – 5.1.9 · BT ms 72–74
    s: [() => R4MQ.langkah(r4mRG), () => R4MQ.jumlah(r4mRG), () => R4MQ.susun(r4mRG), () => R4MQ.bentang(r4mRG)],   // SP 5.1.8 · BT ms 72–73; SP 5.1.7; SP 5.1.9 · BT ms 74
    k: [() => R4MQ.k1c(r4mRG)]                  // SP 5.1.7 – 5.1.9 · BT ms 72–75
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const r4mOff = {};
const r4mI = (g, i) => { if (r4mOff[g] == null || i === 0) r4mOff[g] = wri(0, 50); return i + r4mOff[g]; };
// 5.1a
WG.defn = i => R4MQ.defn(r4mRW, i);                              // SP 5.1.1 · DSKP catatan SK 5.1
WG.jenis = i => R4MQ.jenis(r4mRW, r4mI('jenis', i));             // SP 5.1.1 · BT ms 72
WG.bs1 = i => R4MQ.bs(r4mRW, R4MBS1, r4mI('bs1', i));            // SP 5.1.1 – 5.1.2 · BT ms 72–75
WG.cara = i => R4MQ.cara(r4mRW, i);                              // SP 5.1.1 · BT ms 72
WG.faktor = i => R4MQ.faktor(r4mRW, i);                          // SP 5.1.2 · DSKP catatan SK 5.1
WG.buku = i => R4MQ.buku(r4mRW, r4mI('buku', i));                // SP 5.1.1 · BT ms 72–73
WG.contoh = i => R4MQ.contoh(r4mRW, r4mI('contoh', i));          // SP 5.1.1 · BT ms 72
WG.k1a = i => R4MQ.k1a(r4mRW, i);                                // SP 5.1.1 – 5.1.2 · BT ms 72–75
// 5.1b
WG.bs2 = i => R4MQ.bs(r4mRW, R4MBS2, r4mI('bs2', i));            // SP 5.1.3 – 5.1.6 · BT ms 28, 31
WG.baik = i => R4MQ.baik(r4mRW, r4mI('baik', i));                // SP 5.1.6 · BT ms 31
WG.label = i => R4MQ.label(r4mRW, r4mI('label', i));             // SP 5.1.4 · BT ms 73
WG.asas = i => R4MQ.asas(r4mRW, i);                              // SP 5.1.3 · BT ms 28
WG.sebab = i => R4MQ.sebab(r4mRW, i);                            // SP 5.1.3 · BT ms 28, 31, 75
WG.hurai = i => R4MQ.hurai(r4mRW, i);                            // SP 5.1.5 · BT ms 72–73
WG.k1b = i => R4MQ.k1b(r4mRW, i);                                // SP 5.1.3 – 5.1.6 · BT ms 28, 31, 75
// 5.1c
WG.kos = i => R4MQ.kos(r4mRW, i);                                // SP 5.1.7 · DSKP SP 3.1.6
WG.bahanalat = i => R4MQ.bahanalat(r4mRW, i);                    // SP 5.1.7 – 5.1.8 · BT ms 72
WG.bs3 = i => R4MQ.bs(r4mRW, R4MBS3, r4mI('bs3', i));            // SP 5.1.7 – 5.1.9 · BT ms 72–74
WG.langkah = i => R4MQ.langkah(r4mRW, i);                        // SP 5.1.8 · BT ms 72–73
WG.jumlah = i => R4MQ.jumlah(r4mRW, i);                          // SP 5.1.7
WG.susun = () => R4MQ.susun(r4mRW);                              // SP 5.1.8 · BT ms 72–73
WG.bentang = i => R4MQ.bentang(r4mRW, i);                        // SP 5.1.9 · BT ms 74
WG.k1c = i => R4MQ.k1c(r4mRW, i);                                // SP 5.1.7 – 5.1.9 · BT ms 72–75

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '5.1a': [['m', 'defn', 2], ['m', 'jenis', 6], ['m', 'bs1', 6], ['m', 'cara', 4], ['s', 'faktor', 4], ['s', 'buku', 3], ['s', 'contoh', 2], ['k', 'k1a', 3]],
  '5.1b': [['m', 'bs2', 7], ['m', 'baik', 6], ['m', 'label', 5], ['s', 'asas', 3], ['s', 'sebab', 3], ['s', 'hurai', 3], ['k', 'k1b', 3]],
  '5.1c': [['m', 'kos', 6], ['m', 'bahanalat', 6], ['m', 'bs3', 6], ['s', 'langkah', 3], ['s', 'jumlah', 3], ['s', 'susun', 1], ['s', 'bentang', 2], ['k', 'k1c', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function r4mOpts(ans, cands) { const w = shuffle([...new Set(cands.filter(x => x !== ans))]).slice(0, 3); const opts = shuffle([ans, ...w]); return { opts, c: opts.indexOf(ans) }; }
const r4mMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const CQGEN = {
  jenis: [                                                                                           // SP 5.1.1 – 5.1.2 · DSKP, BT ms 72–75
    () => { const [x, j] = pick(R4MJENIS); return r4mMcq(`<b>${x}</b> ialah contoh …`, r4mFigHidang(), r4mOpts(j, R4MJENISN)); },
    () => { const k = ri(0, 3); return r4mMcq(`Cara mereka bentuk: <i>${R4MCARA[k][1]}</i>.`, r4mFigCara(k), r4mOpts(R4MCARA[k][0], R4MCARAN)); },
    () => { const [s, f] = pick(R4MSIT); return r4mMcq(`${s} Faktornya ialah …`, r4mFigFaktor(), r4mOpts(f, R4MFAKTORN)); }
  ],
  lakaran: [                                                                                         // SP 5.1.3 – 5.1.6 · BT ms 28, 31
    () => Math.random() < .5 ? r4mMcq('Idea dilakar menggunakan garisan dan gabungan …', r4mFigHidang(), r4mOpts('Bentuk asas', ['Bentuk asas', 'Nombor', 'Huruf', 'Warna sahaja']))
      : r4mMcq('Produk yang dihasilkan mestilah mengikut …', r4mFigHidang(), r4mOpts('Lakaran', ['Lakaran', 'Iklan', 'Kawan', 'Masa rehat'])),
    () => { const [s, a] = pick(R4MBAIK); return r4mMcq(`${s} Apa patut dibuat?`, r4mFigNilai(), r4mOpts(a, [...R4MBAIKN, 'Membiarkan'])); },
    () => { const E = ['Rupa', 'Bentuk', 'Saiz', 'Ruang'], e = pick(E); return r4mMcq('Manakah elemen dalam jadual penilaian lakaran?', r4mFigNilai(), r4mOpts(e, [e, 'Rasa', 'Bau', 'Harga'])); }
  ],
  hasil: [                                                                                           // SP 5.1.7 – 5.1.9 · DSKP, BT ms 72–74
    () => { const [b, h, u] = pick(R4MHARGA), n = ri(2, 4), a = n * h; return r4mMcq(`${n} ${u} ${b} × ${r4mRM(h)} = …`, r4mFigKos([[b, h, n]], true), r4mOpts(r4mRM(a), [r4mRM(a), r4mRM(a + h), r4mRM(h), r4mRM(n + h), r4mRM(a + 10)])); },
    () => { const k = ri(0, 4); return r4mMcq('Namakan langkah bertanda <b>?</b>.', r4mFigLangkah(k), r4mOpts(R4MLANGKAH[k], R4MLANGKAH)); },
    () => Math.random() < .5 ? r4mMcq('Pengiraan kos hanya melibatkan …', r4mFigHidang(), r4mOpts('Bahan yang digunakan', ['Bahan yang digunakan', 'Semua alatan', 'Harga meja', 'Gaji guru']))
      : r4mMcq('Semasa membentangkan produk, kita perlu …', r4mFigHidang(), r4mOpts('Menyediakan bukti sebenar', ['Menyediakan bukti sebenar', 'Menyorok produk', 'Bercakap seorang sahaja', 'Tidak menyebut kos']))
  ]
};
const CQT = { jenis: 'Maksud, jenis dan faktor', lakaran: 'Lakaran bermaklumat', hasil: 'Kos, hasilkan dan bentang' };
function r4mCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.jenis;
  const k = L === 0 ? (Math.random() < .7 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) { return r4mCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return r4mCqMake(pick(pool.length ? pool : Object.keys(CQT)), level); }
