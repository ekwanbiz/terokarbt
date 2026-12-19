'use strict';
/* =================== MEKATRONIK · SOALAN BAB 1 APLIKASI TEKNOLOGI (RBT Tingkatan 3, SK 1.1) ===================
   Soalan konsep: bank tetap dipilih secara rawak. Latihan Kelas guna Math.random, Lembaran Kerja guna rawak
   berbenih (wri/wpick/WR) supaya bank sentiasa sama. Semua fakta ikut DSKP RBT T3 (SP 1.1.1 – 1.1.7) dan
   buku teks RBT T3 (BT ms 2 – 35). Isi bertanda "contoh guru" bukan daripada sumber. Nama global berawalan mk. */

/* =================== pembantu rawak =================== */
const mkRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const mkRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const mkShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mkAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);
const mkDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1]);
const mkLow = s => s[0].toLowerCase() + s.slice(1);

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const mkT = (x, y, t, c = 'tx', z = 17, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const mkBox = (x, y, w, h, c, t, z = 15, tc = 'tx') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="2.5"/>` + (t ? String(t).split('\n').map((s, i, A) => mkT(x + w / 2, y + h / 2 + (i - (A.length - 1) / 2) * z * 1.2, s, tc, z)).join('') : '');
const mkLn = (x1, y1, x2, y2, c = 'mu', w = 3) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"/>`;
const mkArr = (x1, y1, x2, y2, c = 'mu') => { const a = Math.atan2(y2 - y1, x2 - x1), s = 11, p = k => `${(x2 + s * Math.cos(a + Math.PI + k)).toFixed(1)} ${(y2 + s * Math.sin(a + Math.PI + k)).toFixed(1)}`; return mkLn(x1, y1, x2 - 6 * Math.cos(a), y2 - 6 * Math.sin(a), c, 3) + `<path d="M${p(-.45)} L${x2} ${y2} L${p(.45)} Z" style="fill:var(--${c})"/>`; };
const mkSvg = (vb, inner, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;

/* rajah blok I-P-O; hide = [lajur, indeks] blok yang ditanya (dipapar '?') */
function mkFigBlok(b, hide) {
  const cs = ['tr', 'am', 'gr'], xs = [10, 160, 310], w = 130, H = ['INPUT', 'PROSES', 'OUTPUT'];
  let s = H.map((h, j) => mkT(xs[j] + w / 2, 14, h, cs[j], 13, 'middle', 800)).join('');
  [b.i, b.p, b.o].forEach((col, j) => {
    const n = col.length, bh = 40, g = 8, y0 = 150 - (n * bh + (n - 1) * g) / 2;
    col.forEach((t, k) => { const ask = hide && hide[0] === j && hide[1] === k; s += mkBox(xs[j], y0 + k * (bh + g), w, bh, ask ? 'pk' : cs[j], ask ? '?' : mkWrap(t, 16), ask ? 20 : 12); });
  });
  s += mkArr(xs[0] + w + 2, 150, xs[1] - 2, 150) + mkArr(xs[1] + w + 2, 150, xs[2] - 2, 150);
  return mkSvg('0 0 450 290', s, 'Gambar rajah blok ' + b.nama);
}
function mkWrap(s, n) { const w = String(s).split(' '), out = []; let cur = ''; w.forEach(x => { if ((cur + ' ' + x).trim().length > n && cur) { out.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }); if (cur) out.push(cur); return out.slice(0, 2).join('\n'); }
/* empat elemen mekatronik mengelilingi produk */
function mkFigElemen(prod) {
  const E = [['Elektrik', 'tr'], ['Mekanikal', 'pa'], ['Elektronik', 'pu'], ['Kawalan +\npengaturcaraan', 'gr']], P = [[20, 20], [290, 20], [20, 170], [290, 170]];
  let s = mkBox(150, 95, 150, 50, 'am', mkWrap(prod, 16), 14);
  E.forEach(([t, c], k) => { s += mkBox(P[k][0], P[k][1], 140, 50, c, t, 13) + mkLn(P[k][0] + (k % 2 ? 0 : 140), P[k][1] + 25, k % 2 ? 300 : 150, 120, 'mu', 2); });
  return mkSvg('0 0 450 240', s, 'Empat elemen mekatronik pada ' + prod);
}
/* aliran langkah (1.1c): hide = indeks kotak '?' */
function mkFigLangkah(hide) {
  let s = '';
  MKLANGKAH.forEach((t, k) => { const x = 10 + (k % 3) * 148, y = 14 + Math.floor(k / 3) * 104; s += mkBox(x, y, 134, 70, k === hide ? 'pk' : (k < 3 ? 'pa' : 'gr'), k === hide ? '?' : `${k + 1}. ` + mkWrap(t, 14).replace('\n', '\n'), 12) + (k % 3 < 2 ? mkArr(x + 136, y + 35, x + 146, y + 35) : ''); });
  return mkSvg('0 0 450 200', s, 'Langkah proses penambahbaikan');
}
/* ikon ringkas untuk games */
function mkFigIkon(k) {
  if (k === 'blok') return mkFigBlok({ nama: 'umum', i: ['Peranti masukan'], p: ['Pengawal'], o: ['Peranti keluaran'] });
  if (k === 'nilai') return mkSvg('0 0 450 200', mkBox(20, 30, 190, 140, 'gr', 'Ujian\nparameter', 18) + mkArr(214, 100, 236, 100) + mkBox(240, 30, 190, 140, 'pa', 'Keputusan\nLulus / Gagal', 17), 'Penilaian kefungsian');
  return mkFigElemen('Produk mekatronik');
}

/* =================== DATA (sumber: DSKP + buku teks) =================== */
// [istilah, takrif, SP, ms]
const MKDEF = {
  rbm: ['reka bentuk mekatronik', 'reka bentuk produk atau sistem yang menggabungkan disiplin ilmu elektrik, mekanikal, elektronik, kawalan dan pengaturcaraan untuk mencapai tujuan yang dikehendaki', '1.1.1', 3],
  el: ['sistem elektrik', 'sistem yang menggunakan arus elektrik, sama ada arus terus (AT) atau arus ulang-alik (AU), sebagai sumber bekalan kuasa', '1.1.2', 7],
  mek: ['sistem mekanikal', 'gabungan beberapa komponen mekanikal yang berfungsi sebagai penghantar untuk memindahkan suatu sumber gerakan (motor) kepada bentuk yang lain', '1.1.2', 8],
  eln: ['sistem elektronik', 'susunan dan sambungan fizikal komponen elektronik dalam suatu litar bagi menjalankan operasi sesuatu sistem', '1.1.2', 9],
  kaw: ['sistem kawalan', 'satu kaedah kawalan sistem untuk mengurus, mengarah atau mengawal atur tindakan bagi memastikan reka bentuk mekatronik berfungsi secara automatik dengan sempurna', '1.1.2', 9],
  prog: ['pengaturcaraan komputer', 'proses untuk membangunkan atur cara komputer dengan menggunakan bahasa pengaturcaraan', '1.1.2', 10],
  sint: ['sintaks', 'peraturan yang menguasai struktur sesuatu bahasa dan ungkapannya', '1.1.2', 10],
  sem: ['semantik', 'proses yang dilalui oleh komputer semasa melaksanakan atur cara mengikut bahasa pengaturcaraan tertentu', '1.1.2', 10],
  grb: ['gambar rajah blok', 'suatu lukisan yang mewakili litar atau elemen yang dilukis dalam bentuk blok', '1.1.4', 18],
  uji: ['ujian parameter', 'ujian yang digunakan bagi menilai kefungsian produk mengikut objektif yang telah ditetapkan', '1.1.7', 30]
};
// SP 1.1.2 · BT ms 7–10, 14–17: [komponen, elemen]
const MKKOMP = [['Bateri', 'Sistem elektrik'], ['Panel solar', 'Sistem elektrik'], ['Pengawal pengecas solar', 'Sistem elektrik'], ['Pengubah', 'Sistem elektrik'],
  ['Gear', 'Sistem mekanikal'], ['Takal', 'Sistem mekanikal'], ['Tali sawat', 'Sistem mekanikal'], ['Gear rak dan pinan', 'Sistem mekanikal'], ['Galas bebola', 'Sistem mekanikal'],
  ['Perintang', 'Sistem elektronik'], ['Diod', 'Sistem elektronik'], ['Kapasitor', 'Sistem elektronik'], ['Transistor', 'Sistem elektronik'], ['Lampu LED', 'Sistem elektronik'], ['Penderia gerakan', 'Sistem elektronik'],
  ['Mikropengawal', 'Sistem kawalan dan pengaturcaraan']];
const MKELEMEN = ['Sistem elektrik', 'Sistem mekanikal', 'Sistem elektronik', 'Sistem kawalan dan pengaturcaraan'];
// SP 1.1.3 · BT ms 12–17: [produk, komponen, elemen, fungsi, ms]
const MKFUNGSI = [
  ['kereta kawalan jauh', 'Gear', 'Sistem mekanikal', 'mengurangkan atau meningkatkan halaju dan menambah daya kilas (torque) motor', 12],
  ['kereta kawalan jauh', 'Pemacu motor', 'Sistem elektronik', 'menerima dan menukarkan isyarat input dari alat kawalan jauh kepada isyarat elektrik bagi memacu motor AT', 12],
  ['kereta kawalan jauh', 'Mikropengawal', 'Sistem kawalan dan pengaturcaraan', 'mengawal halaju dan arah putaran motor AT', 13],
  ['kereta kawalan jauh', 'Bateri', 'Sistem elektrik', 'menjadi sumber tenaga elektrik', 13],
  ['pintu gelangsar automatik', 'Takal dan tali sawat', 'Sistem mekanikal', 'membuka dan menutup pintu', 14],
  ['pintu gelangsar automatik', 'Penderia gerakan', 'Sistem elektronik', 'mengesan sebarang pergerakan dan memberikan isyarat kepada sistem kawalan', 14],
  ['pintu gelangsar automatik', 'Motor AT dan pengubah', 'Sistem elektrik', 'membekalkan tenaga elektrik pada keseluruhan sistem', 15],
  ['pintu gelangsar automatik', 'Sistem kawalan yang diatur cara', 'Sistem kawalan dan pengaturcaraan', 'memproses isyarat input dari penderia gerakan dan menghantar isyarat output kepada pemacu motor AT', 15],
  ['mesin basuh automatik', 'Takal, tali sawat, gear, dram dan galas bebola', 'Sistem mekanikal', 'menghasilkan putaran pada dram ketika mencuci pakaian', 16],
  ['mesin basuh automatik', 'Butang pada panel kawalan', 'Sistem elektronik', 'memberikan arahan seperti ON/OFF, START dan PAUSE', 16],
  ['mesin basuh automatik', 'Pengubah dan motor AU', 'Sistem elektrik', 'membekalkan tenaga elektrik kepada sistem kawalan motor dan motor AU', 17],
  ['mesin basuh automatik', 'Mikropengawal', 'Sistem kawalan dan pengaturcaraan', 'menghasilkan tindakan kawalan terhadap sistem elektrik, elektronik dan mekanikal', 17]
];
// SP 1.1.1 · BT ms 4–5
const MKREV = [['1.0', 'penggunaan reka bentuk mekanikal bagi menggantikan tenaga manusia'], ['2.0', 'penemuan tenaga elektrik yang membolehkan produk dihasilkan dalam kuantiti lebih besar dan cepat'],
  ['3.0', 'penggunaan meluas reka bentuk elektronik dan penggabungan reka bentuk bagi menghasilkan reka bentuk mekatronik'], ['4.0', 'penggabungan reka bentuk mekatronik bersama Internet benda, data raya dan pengkomputeran awan bagi membentuk sistem pengeluaran pintar']];
const MKBAHASA = [['Java', 'teks'], ['Python', 'teks'], ['Visual Basic', 'teks'], ['C++', 'teks'], ['Scratch', 'blok'], ['mBlock', 'blok'], ['JavaScript Block', 'blok'], ['Ardublock', 'blok']];
// SP 1.1.4 · BT ms 19–21, 24
const MKBLOK = [
  { nama: 'kereta kawalan jauh', i: ['Panel kawalan tanpa wayar'], p: ['Mikropengawal'], o: ['Pemacu motor', 'Motor AT', 'Roda berputar'], ms: 19 },
  { nama: 'pintu gelangsar automatik', i: ['Penderia gerakan'], p: ['Mikropengawal'], o: ['Pemacu motor', 'Motor AT', 'Takal dan tali sawat'], ms: 20 },
  { nama: 'mesin basuh automatik', i: ['Mod pilihan', 'Penderia'], p: ['Mikropengawal'], o: ['Pemacu motor', 'Motor AU', 'Takal dan tali sawat'], ms: 21 },
  { nama: 'kereta kawalan jauh yang diubah suai', i: ['Panel kawalan tanpa wayar', 'Penderia inframerah', 'Perintang peka cahaya (LDR)'], p: ['Mikropengawal'], o: ['Pemacu motor', 'Motor AT', 'Roda berputar', 'Pembaz', 'Lampu LED'], ms: 24 }
];
const MKBHG = ['Input', 'Proses', 'Output'];
const MKBHGF = { Input: 'menerima dan menghantar isyarat daripada peranti masukan kepada bahagian pengawal untuk diproses', Proses: 'memproses isyarat mengikut pengaturcaraan yang telah ditetapkan', Output: 'menjalankan tindakan melalui peranti keluaran setelah menerima isyarat daripada bahagian pengawal' };
// SP 1.1.5 – 1.1.6 · BT ms 24, 27: [komponen, bahagian, justifikasi]
const MKBAIK = [['Perintang peka cahaya (LDR)', 'hadapan kereta', 'mengesan tahap pencahayaan dan menghantar isyarat input kepada mikropengawal'],
  ['Lampu LED', 'hadapan kereta', 'menyala apabila tahap pencahayaan berada di luar julat yang ditetapkan'],
  ['Penderia inframerah', 'hadapan kereta', 'mengesan halangan pada jarak yang ditetapkan dan menghantar isyarat input kepada mikropengawal'],
  ['Pembaz', 'atas bumbung kereta', 'berbunyi apabila jarak antara kereta dengan halangan berada dalam julat yang ditetapkan']];
// SP 1.1.6 · BT ms 28–29
const MKLANGKAH = ['Membuat lakaran', 'Memilih bahan', 'Membuat pengaturcaraan', 'Membina dan memasang', 'Membuat kemasan', 'Produk akhir'];
const MKLANGKAHF = ['lakaran mengambil kira elemen dan prinsip reka bentuk supaya memenuhi keperluan pengguna', 'bahan: penderia inframerah, pembaz, LDR, lampu LED dan wayar',
  'membangunkan atur cara dan memuat naik ke papan litar elektronik mikropengawal', 'membina dan memasang komponen dengan mengutamakan faktor keselamatan',
  'menambah daya tarikan, melindungi komponen elektrik daripada sentuhan dan mengurangkan risiko kecederaan', 'kereta kawalan jauh yang telah ditambah baik'];
// SP 1.1.7 · BT ms 31: [perkara, jawapan]
const MKSEMAK = [['Adakah reka bentuk produk dapat menyelesaikan masalah yang dihadapi?', 'Ya'], ['Adakah reka bentuk produk mempunyai kualiti yang baik?', 'Ya'], ['Adakah reka bentuk produk selamat digunakan?', 'Ya'],
  ['Adakah reka bentuk produk mempunyai bahagian yang tajam?', 'Tidak'], ['Adakah bahagian elektronik pada produk boleh membahayakan pengguna?', 'Tidak'], ['Adakah reka bentuk produk boleh dihasilkan dengan kos yang efektif?', 'Ya']];
// SP 1.1.7 · BT ms 31: [ujian, ujian parameter, keputusan]
const MKUJI = [['ujian kefungsian LDR dan lampu LED', 'kereta digerakkan ke kawasan yang gelap', 'lampu LED menyala apabila kereta melalui kawasan yang gelap'],
  ['ujian kefungsian penderia inframerah dan pembaz', 'kereta digerakkan ke kawasan yang mempunyai halangan (3 kali)', 'kereta berhenti secara automatik dan mengeluarkan isyarat bunyi apabila ada halangan di hadapan']];
// SP 1.1.7 · BT ms 32
const MKCADANG = ['Kereta dikawal dengan pergerakan isyarat tangan', 'Kelajuan kereta boleh dikawal', 'Span di bahagian hadapan sebagai penyerap hentakan'];

/* =================== QV: bank cara tanya =================== */
const QV = {
  defn: [
    ({ istilah }) => ({ q: `Apakah maksud <b>${istilah}</b>?` }),
    ({ istilah }) => ({ q: `Takrifkan <b>${istilah}</b>.` }),
    ({ istilah }) => ({ q: `Lengkapkan ayat: ${vcap(istilah)} ialah …` })
  ],
  bs: [
    ({ s, ok }) => ({ q: `Nyatakan sama ada pernyataan berikut betul atau salah.<br>"${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Betul atau salah? "${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Tandakan (✓) jika betul atau (✗) jika salah: "${s}"`, ans: ok ? '✓ Betul' : '✗ Salah' })
  ],
  kelas: [
    ({ x, pilih }) => ({ q: `Komponen <b>${x}</b> tergolong dalam elemen mekatronik yang mana? (${pilih})` }),
    ({ x }) => ({ q: `Kenal pasti elemen mekatronik bagi komponen <b>${mkLow(x)}</b>.` }),
    ({ x }) => ({ q: `<b>${x}</b> ialah komponen bagi sistem …` })
  ],
  fungsi: [
    ({ k, prod }) => ({ q: `Nyatakan fungsi <b>${mkLow(k)}</b> pada ${prod}.` }),
    ({ k, prod }) => ({ q: `Terangkan fungsi ${mkLow(k)} dalam ${prod}.` }),
    ({ f, prod }) => ({ q: `Pada ${prod}, komponen manakah yang berfungsi untuk <i>${f}</i>?`, tanya: 1 })
  ],
  bahagian: [
    ({ x, nama }) => ({ q: `Dalam gambar rajah blok ${nama}, <b>${mkLow(x)}</b> berada di bahagian input, proses atau output?` }),
    ({ x, nama }) => ({ q: `Nyatakan bahagian (input / proses / output) bagi blok <b>${mkLow(x)}</b> dalam gambar rajah blok ${nama}.` }),
    ({ x, nama }) => ({ q: `<b>${x}</b> ialah blok … dalam gambar rajah blok ${nama}.` })
  ]
};

/* =================== pembina soalan (r = mkRG atau mkRW; i = indeks tetap untuk Lembaran) =================== */
const MKQ = {};
MKQ.defn = (r, keys, i) => { const [ist, df, sp, ms] = MKDEF[mkAt(r, keys, i)]; return GEN_LQ('defn', { istilah: ist, ans: vcap(df) + '.', work: [`Rujukan: DSKP SP ${sp}, buku teks ms ${ms}.`] }); };
MKQ.bs = (r, bank, i) => { const [s, ok, w] = mkAt(r, bank, i); return GEN_LQ('bs', { s, ok, ans: ok ? 'Betul' : 'Salah', work: [w] }); };
MKQ.kelas = (r, i) => { const [x, k] = mkAt(r, MKKOMP, i); return GEN_LQ('kelas', { x, pilih: 'elektrik, mekanikal, elektronik atau kawalan dan pengaturcaraan', ans: k, work: [`${x}: ${mkLow(k)} (buku teks ms 7–17).`] }, { fig: mkFigElemen('Produk mekatronik') }); };
MKQ.fungsi = (r, i) => {
  const [prod, k, el, f, ms] = mkAt(r, MKFUNGSI, i), v = vq('fungsi', { k, f, prod, ans: '', work: [] }), tanya = /manakah/.test(v.q);
  return { q: v.q, ans: tanya ? k : vcap(f) + '.', work: [`${k} (${mkLow(el)}): ${f}. Buku teks ms ${ms}.`], fig: mkFigElemen(vcap(prod)) };
};
MKQ.bahagian = (r, i) => {
  const all = []; MKBLOK.forEach(b => ['i', 'p', 'o'].forEach((c, j) => b[c].forEach((x, k) => all.push([b, j, k, x]))));
  const [b, j, k, x] = mkAt(r, all, i);
  return GEN_LQ('bahagian', { x, nama: b.nama, ans: MKBHG[j], work: [`${MKBHG[j]}: ${MKBHGF[MKBHG[j]]}. Rajah blok ${b.nama} (buku teks ms ${b.ms}).`] }, { fig: mkFigBlok(b, [j, k]), figAns: mkFigBlok(b) });
};

/* ---------- 1.1a Konsep dan Elemen Mekatronik ---------- */
// SP 1.1.1 – 1.1.3 · BT ms 2 – 17
const MKBS1 = [
  ['Istilah mekatronik terhasil daripada gabungan perkataan mekanikal dan elektronik.', 1, 'Info Bestari: "meka" daripada mekanikal, "tronik" daripada elektronik (ms 3).'],
  ['Konsep mekatronik diperkenalkan oleh Tetsuro Mori pada tahun 1969.', 1, 'Tetsuro Mori, jurutera kanan sebuah syarikat di Jepun (ms 3).'],
  ['Produk mekatronik hanya boleh berfungsi secara manual sepenuhnya.', 0, 'Integrasi elemen membolehkan produk berfungsi secara automatik atau separa automatik (ms 3).'],
  ['Revolusi Industri 2.0 bermula dengan penemuan tenaga elektrik.', 1, 'Tenaga elektrik membolehkan produk dihasilkan lebih banyak dan cepat (ms 4).'],
  ['Gear dan tali sawat dalam pemain DVD ialah contoh sistem elektronik.', 0, 'Gear dan tali sawat ialah sistem mekanikal (ms 8).'],
  ['Scratch dan mBlock ialah bahasa pengaturcaraan berasaskan blok.', 1, 'Bahasa blok: Scratch, mBlock, JavaScript Block, Ardublock (ms 10).'],
  ['Mesin basuh automatik dalam buku teks menggunakan motor AU.', 1, 'Komponen elektrik mesin basuh: pengubah dan motor AU (ms 17).'],
  ['Pengubah berfungsi untuk menaikkan atau menurunkan voltan bekalan arus ulang-alik.', 1, 'Info Bestari ms 15.'],
  ['Sistem elektrik hanya menggunakan arus ulang-alik (AU).', 0, 'Sistem elektrik menggunakan arus terus (AT) atau arus ulang-alik (AU) (ms 7).'],
  ['Kereta kawalan jauh menggunakan bateri sebagai sumber tenaga elektrik.', 1, 'Sistem elektrik kereta kawalan jauh: bateri (ms 13).']
];
// SP 1.1.1 · BT ms 4–5
MKQ.rev = (r, i) => { const [n, t] = mkAt(r, MKREV, i); return { q: `Revolusi Industri ${n} bermula dengan apa?`, ans: vcap(t) + '.', work: ['Info Bestari: sejarah perkembangan revolusi industri (buku teks ms 4–5).'] }; };
// SP 1.1.2 · BT ms 10
MKQ.bahasa = (r, i) => { const [b, j] = mkAt(r, MKBAHASA, i); return { q: `Adakah bahasa pengaturcaraan <b>${b}</b> menggunakan kod berbentuk teks atau blok arahan?`, ans: j === 'teks' ? 'Kod berbentuk teks' : 'Blok arahan', work: ['Teks: Java, Python, Visual Basic, C++. Blok: Scratch, mBlock, JavaScript Block, Ardublock (buku teks ms 10).'] }; };
// SP 1.1.2 · BT ms 7
MKQ.empat = (r, i) => { const j = i == null ? r.i(0, 3) : i % 4, ada = MKELEMEN.filter((_, k) => k !== j).map(mkLow); return { q: `Mekatronik menggabungkan empat elemen asas kejuruteraan. Tiga daripadanya ialah ${mkDan(ada)}. Nyatakan elemen yang keempat.`, ans: MKELEMEN[j] + '.', work: ['Elemen mekatronik: sistem elektrik, sistem mekanikal, sistem elektronik, sistem kawalan dan pengaturcaraan (DSKP SP 1.1.2, ms 7).'], fig: mkFigElemen('Mekatronik') }; };
// SP 1.1.3 · BT ms 12–17
MKQ.motor = (r, i) => {
  const S = [['kereta kawalan jauh', 'motor AT', 'bateri'], ['pintu gelangsar automatik', 'motor AT', 'pengubah'], ['mesin basuh automatik', 'motor AU', 'pengubah']], [p, m, s] = mkAt(r, S, i);
  return { q: `Nyatakan jenis motor dan komponen sistem elektrik pada <b>${p}</b> seperti dalam buku teks.`, ans: `${vcap(m)}; ${s}.`, work: [`${vcap(p)}: ${m}, ${s} (buku teks ms 13–17).`] };
};
MKQ.k1a = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Terangkan fungsi <b>empat elemen mekatronik</b> pada pintu gelangsar automatik.', ans: 'Mekanikal: takal dan tali sawat membuka dan menutup pintu · Elektronik: penderia gerakan mengesan pergerakan dan memberi isyarat kepada sistem kawalan · Elektrik: motor AT dan pengubah membekalkan tenaga elektrik · Kawalan dan pengaturcaraan: memproses isyarat penderia dan menghantar isyarat output kepada pemacu motor AT.', work: ['SP 1.1.3 · buku teks ms 14–15.'], fig: mkFigElemen('Pintu gelangsar automatik') };
  if (j === 1) return { q: 'Bandingkan kereta kawalan jauh dengan mesin basuh automatik dari segi <b>sistem elektrik</b> dan <b>sistem kawalan</b>.', ans: 'Sistem elektrik: kereta guna bateri dan motor AT; mesin basuh guna pengubah dan motor AU. Sistem kawalan: kedua-duanya guna mikropengawal yang diatur cara; kereta mengawal halaju dan arah motor, mesin basuh mengawal sistem elektrik, elektronik dan mekanikal mengikut pilihan panel.', work: ['SP 1.1.3 · buku teks ms 12–17.'] };
  return { q: 'Seorang murid berkata kalkulator saintifik ialah produk mekatronik. Analisis pernyataan ini menggunakan maksud reka bentuk mekatronik.', ans: 'Kurang tepat. Kalkulator mempunyai sistem elektrik, elektronik dan pengaturcaraan, tetapi tiada sistem mekanikal yang memindahkan gerakan (tiada bahagian bergerak). Reka bentuk mekatronik menggabungkan elektrik, mekanikal, elektronik, kawalan dan pengaturcaraan.', work: ['SP 1.1.1 – 1.1.2 · buku teks ms 3, 6–8. Analisis contoh guru berdasarkan kriteria Jadual 1.1.'] };
};

/* ---------- 1.1b Gambar Rajah Blok dan Lakaran ---------- */
// SP 1.1.4 – 1.1.5 · BT ms 18 – 26
const MKBS2 = [
  ['Tanda anak panah dalam gambar rajah blok menunjukkan urutan blok.', 1, 'Anak panah menunjukkan urutan blok (ms 18).'],
  ['Semua produk mekatronik mempunyai gambar rajah blok yang sama.', 0, 'Setiap produk mempunyai gambar rajah blok berbeza mengikut fungsi dan komponen (ms 18).'],
  ['Pengawal dalam gambar rajah blok memproses isyarat mengikut pengaturcaraan.', 1, 'Isyarat diproses mengikut pengaturcaraan yang ditetapkan (ms 18).'],
  ['Panel kawalan telefon pintar menghantar isyarat kepada kereta kawalan jauh melalui Bluetooth.', 1, 'Rajah 1.8 (ms 19).'],
  ['Pintu gelangsar automatik sentiasa terbuka jika tiada pergerakan dikesan.', 0, 'Pintu sentiasa tertutup jika tiada pergerakan dikesan (ms 20).'],
  ['Kaedah pemisahan masa digunakan kerana masalah kereta berlaku pada waktu tertentu sahaja.', 1, 'Masalah pencahayaan dan perlanggaran berlaku pada waktu tertentu (ms 24).'],
  ['Penderia inframerah digunakan untuk mengesan tahap pencahayaan.', 0, 'LDR mengesan tahap pencahayaan; penderia inframerah mengesan jarak halangan (ms 24).'],
  ['Lakaran idea 3 dipilih kerana memenuhi kriteria pemilihan lakaran dan mampu dibangunkan.', 1, 'Buku teks ms 26.'],
  ['Gambar rajah blok bahagian yang diubah suai memfokuskan bahagian yang diubah suai sahaja.', 1, 'Buku teks ms 24.']
];
// SP 1.1.4 · BT ms 18
MKQ.bhgf = (r, i) => { const b = mkAt(r, MKBHG, i); return { q: `Apakah fungsi bahagian <b>${mkLow(b)}</b> dalam gambar rajah blok produk mekatronik?`, ans: vcap(MKBHGF[b]) + '.', work: ['Buku teks ms 18 (Rajah 1.7).'], fig: mkFigIkon('blok') }; };
// SP 1.1.4 · BT ms 19–21, 24
MKQ.lengkap = (r, i) => {
  const b = mkAt(r, MKBLOK, i), cols = [b.i, b.p, b.o], opts = []; cols.forEach((c, j) => c.forEach((x, k) => opts.push([j, k, x])));
  const [j, k, x] = mkAt(r, opts, i == null ? null : Math.floor(i / MKBLOK.length) * 3 + 1);
  return { q: `Lengkapkan gambar rajah blok <b>${b.nama}</b>. Namakan blok bertanda <b>?</b>.`, ans: x, work: [`Blok ${MKBHG[j].toLowerCase()}: ${x} (buku teks ms ${b.ms}).`], fig: mkFigBlok(b, [j, k]), figAns: mkFigBlok(b) };
};
// SP 1.1.5 · BT ms 24
MKQ.komp = (r, i) => {
  const S = [['mengesan tahap pencahayaan untuk menghidupkan lampu LED', 'Perintang peka cahaya (LDR)'], ['mengesan jarak selamat antara kereta dengan halangan', 'Penderia inframerah'], ['memberitahu pengendali tentang kehadiran halangan pada laluan kereta', 'Pembaz']], [f, k] = mkAt(r, S, i);
  return { q: `Kereta kawalan jauh akan diubah suai. Cadangkan komponen yang sesuai untuk <i>${f}</i>.`, ans: k, work: ['Jadual 1.2 cadangan penyelesaian masalah inventif (buku teks ms 24).'] };
};
// SP 1.1.5 · BT ms 23
MKQ.punca = r => {
  const K = ['Kereta kawalan jauh rosak apabila berlanggar dengan halangan', 'Gerak balas pengendali perlahan untuk memberhentikan kereta yang bergerak laju', 'Tiada gerak balas secukupnya untuk mengelakkan perlanggaran'];
  let o; do o = mkShuf(r, [0, 1, 2]); while (o.every((v, k) => v === k));
  return { q: `Susun analisis berantai punca-kesan daripada masalah kepada punca: ${o.map((k, j) => `(${'abc'[j]}) ${K[k]}`).join('; ')}.`, ans: [0, 1, 2].map(k => `(${'abc'[o.indexOf(k)]})`).join(' → '), work: [K.join(' → mengapa? → ') + ' (buku teks ms 23).'] };
};
// SP 1.1.5 · BT ms 25–26
MKQ.lakar = (r, i) => {
  const S = [['Apakah perbezaan lakaran idea 1 dan lakaran idea 2 bagi kereta kawalan jauh?', 'Idea 1 menambah penderia inframerah di hadapan; idea 2 menambah penderia inframerah di hadapan dan pembaz di atas bumbung.'],
    ['Nyatakan dua kriteria pemilihan lakaran bagi reka bentuk produk.', 'Contoh: menarik perhatian pengguna; warna seimbang dan sesuai; bentuk mudah dihasilkan; mempunyai nilai estetika; maklumat lakaran lengkap.'],
    ['Nyatakan tiga perkara yang perlu diambil kira semasa melakar bahagian reka bentuk produk yang akan diubah suai (DSKP).', 'Kesesuaian kedudukan komponen; faktor keselamatan; prinsip penyelesaian masalah inventif.'],
    ['Nyatakan prinsip reka bentuk yang terdapat pada lakaran 3D bermaklumat kereta kawalan jauh.', 'Keseimbangan, harmoni dan kesatuan.']], [q, a] = mkAt(r, S, i);
  return { q, ans: a, work: ['SP 1.1.5 · buku teks ms 25–26, catatan DSKP.'] };
};
MKQ.k1b = (r, i) => {
  const kotak = mkSvg('0 0 420 220', `<rect x="10" y="10" width="400" height="200" rx="14" fill="none" style="stroke:var(--mu)" stroke-width="2" stroke-dasharray="8 7"/>` + mkT(210, 196, 'Ruang lukisan', 'mu', 13, 'middle', 600), 'Ruang lukisan');
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Palang automatik ialah produk mekatronik. Lukis gambar rajah blok bagi sistem kawalan palang automatik dan labelkan bahagian input, proses dan output.', ans: 'Rajah tiga bahagian dengan anak panah: input (peranti masukan, contoh penderia) → proses (mikropengawal yang diatur cara) → output (pemacu motor, motor, palang naik atau turun). Contoh komponen ialah cadangan guru; buku teks tidak memberi jawapan.', work: ['SP 1.1.4 · Aktiviti buku teks ms 21, Latihan Pengukuhan ms 35. TP3: melakar dan melabel gambar rajah blok.'], fig: kotak, kind: 'lukis' };
  if (j === 1) return { q: 'Kereta kawalan jauh sukar dikawal di kawasan gelap dan mudah berlanggar. Terangkan kaedah penyelesaian masalah inventif dan prinsip inventif yang sesuai, serta komponen yang dicadangkan.', ans: 'Kaedah pemisahan masa kerana masalah hanya berlaku pada waktu tertentu. Prinsip tindakan awal: LDR mengesan tahap pencahayaan untuk menghidupkan lampu LED; penderia inframerah mengesan jarak selamat untuk memberhentikan kereta, dengan pembaz memberi amaran.', work: ['SP 1.1.5 · buku teks ms 23–24.'] };
  return { q: 'Bandingkan gambar rajah blok kereta kawalan jauh asal dengan gambar rajah blok bahagian yang diubah suai. Nyatakan blok input dan output yang ditambah.', ans: 'Input ditambah: penderia inframerah dan LDR. Output ditambah: pembaz dan lampu LED. Proses kekal mikropengawal.', work: ['SP 1.1.4 – 1.1.5 · Rajah 1.8 dan 1.14 (buku teks ms 19, 24).'], fig: mkFigBlok(MKBLOK[3]) };
};

/* ---------- 1.1c Penambahbaikan dan Penilaian Produk ---------- */
// SP 1.1.6 – 1.1.7 · BT ms 27 – 32
const MKBS3 = [
  ['Lakaran perkembangan idea yang dipilih perlu dianalisis keberkesanannya.', 1, 'Buku teks ms 27.'],
  ['Faktor keselamatan perlu diutamakan semasa proses pemasangan komponen.', 1, 'Langkah 4 (ms 29).'],
  ['Kemasan hanya berfungsi untuk menambah daya tarikan produk.', 0, 'Kemasan juga melindungi komponen elektrik dan mengurangkan risiko kecederaan (ms 29).'],
  ['Ujian parameter dijalankan dalam situasi sebenar.', 1, 'Buku teks ms 30.'],
  ['Kefungsian kereta ditambah baik dengan mengubah fungsi asal kereta.', 0, 'Kefungsian ditambah baik tanpa mengubah fungsi asal (ms 30).'],
  ['Kita perlu jujur dan tepat semasa merekod keputusan ujian.', 1, 'Nilai murni (ms 30).'],
  ['Ujian penderia inframerah dan pembaz dilaksanakan sebanyak 3 kali.', 1, 'Jadual 1.4 (ms 31).'],
  ['Penilaian kefungsian juga mengambil kira nilai estetika dan keselamatan reka bentuk.', 1, 'Buku teks ms 31.'],
  ['Membuat pengaturcaraan dilakukan selepas membuat kemasan.', 0, 'Urutan: lakaran, bahan, pengaturcaraan, bina dan pasang, kemasan, produk akhir (ms 28–29).']
];
// SP 1.1.6 · BT ms 28–29
MKQ.langkah = (r, i) => { const j = i == null ? r.i(0, 5) : i % 6; return { q: `Rajah menunjukkan proses penambahbaikan kereta kawalan jauh. Namakan langkah ke-${j + 1} yang bertanda <b>?</b>.`, ans: MKLANGKAH[j], work: [`Langkah ${j + 1}: ${MKLANGKAHF[j]} (buku teks ms 28–29).`], fig: mkFigLangkah(j), figAns: mkFigLangkah(-1) }; };
MKQ.langkahf = (r, i) => { const j = i == null ? r.i(0, 4) : i % 5; return { q: `Terangkan apa yang dilakukan dalam langkah <b>${mkLow(MKLANGKAH[j])}</b>.`, ans: vcap(MKLANGKAHF[j]) + '.', work: ['Buku teks ms 28–29.'] }; };
MKQ.susun = r => {
  let o; do o = mkShuf(r, [0, 1, 2, 3, 4]); while (o.every((v, k) => v === k));
  return { q: `Susun langkah proses penambahbaikan mengikut urutan: ${o.map((k, j) => `(${'abcde'[j]}) ${mkLow(MKLANGKAH[k])}`).join('; ')}.`, ans: [0, 1, 2, 3, 4].map(k => `(${'abcde'[o.indexOf(k)]})`).join(' → '), work: [MKLANGKAH.slice(0, 5).join(' → ') + ' (buku teks ms 28–29).'] };
};
// SP 1.1.7 · BT ms 31
MKQ.semak = (r, i) => { const [p, a] = mkAt(r, MKSEMAK, i); return { q: `Dalam senarai semak pengujian kereta kawalan jauh yang telah diubah suai, apakah skor (Ya / Tidak) yang sepatutnya bagi perkara berikut?<br>"${p}"`, ans: a, work: [`Jadual 1.5 (buku teks ms 31). ${a === 'Tidak' ? 'Produk yang baik tidak berbahaya kepada pengguna.' : ''}`.trim()] }; };
// SP 1.1.6 · BT ms 27
MKQ.justi = (r, i) => { const [k, b, j] = mkAt(r, MKBAIK, i); return { q: `Berikan justifikasi menambah <b>${mkLow(k)}</b> pada ${b}.`, ans: vcap(j) + '.', work: ['Jadual 1.3 cadangan penambahbaikan (buku teks ms 27).'] }; };
// SP 1.1.7 · BT ms 31
MKQ.ujian = (r, i) => { const [u, p, k] = mkAt(r, MKUJI, i); return { q: `Bagi <b>${u}</b>, nyatakan ujian parameter yang dijalankan dan keputusan yang dijangka.`, ans: `${vcap(p)}; ${k}.`, work: ['Jadual 1.4 (buku teks ms 31).'], fig: mkFigIkon('nilai') }; };
// SP 1.1.7 · BT ms 32
MKQ.cadang = (r, i) => { const n = i == null ? r.i(0, 2) : i % 3; return { q: 'Kereta kawalan jauh yang diubah suai telah lulus ujian kefungsian. Nyatakan <b>satu</b> cadangan penambahbaikan lanjut bagi meningkatkan kualiti dan keupayaannya.', ans: MKCADANG[n] + ' (atau cadangan lain dalam buku teks).', work: ['Cadangan buku teks: ' + MKCADANG.join('; ') + ' (ms 32).'] }; };
MKQ.k1c = (r, i) => {
  const kotak = mkSvg('0 0 420 220', `<rect x="10" y="10" width="400" height="200" rx="14" fill="none" style="stroke:var(--mu)" stroke-width="2" stroke-dasharray="8 7"/>` + mkT(210, 196, 'Ruang lakaran', 'mu', 13, 'middle', 600), 'Ruang lakaran');
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Nilai kekuatan kereta kawalan jauh yang telah diubah suai berdasarkan keputusan pengujian, kemudian beri <b>dua</b> cadangan penambahbaikan.', ans: 'Kekuatan: berhenti dan mengeluarkan bunyi secara automatik apabila ada halangan; lampu LED menyala di kawasan gelap. Cadangan: kawalan pergerakan isyarat tangan; kelajuan boleh dikawal; span penyerap hentakan di hadapan.', work: ['SP 1.1.7 · TP5 · buku teks ms 31–32.'] };
  if (j === 1) return { q: 'Seorang murid mendapati kereta tidak berhenti apabila ada halangan semasa ujian kedua daripada tiga. Apakah yang patut dia rekod, dan apakah tindakan seterusnya?', ans: 'Rekod dengan jujur bahawa ujian itu gagal (jujur dan tepat). Semak sambungan penderia inframerah dan pengaturcaraan, baiki, kemudian uji semula.', work: ['SP 1.1.7 · nilai murni buku teks ms 30; situasi ialah contoh guru.'] };
  return { q: 'Cadangkan satu lakaran penambahbaikan pada kipas siling automatik untuk menambah baik fungsinya. Labelkan komponen baharu dan berikan justifikasi.', ans: 'Jawapan terbuka: lakaran berlabel dengan komponen baharu, kedudukan komponen yang sesuai, faktor keselamatan dan justifikasi fungsi.', work: ['SP 1.1.6 · Praktis Formatif buku teks ms 29. Nilai mengikut kriteria lakaran (ms 26) dan catatan DSKP.'], fig: kotak, kind: 'lukis' };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '1.1a': {
    m: [() => MKQ.defn(mkRG, ['rbm', 'el', 'mek', 'eln', 'kaw', 'prog']),         // SP 1.1.1 – 1.1.2 · BT ms 3, 7–10
      () => MKQ.kelas(mkRG),                                                     // SP 1.1.2 · BT ms 7–17
      () => MKQ.bs(mkRG, MKBS1),                                                 // SP 1.1.1 – 1.1.3 · BT ms 3–17
      () => MKQ.bahasa(mkRG)],                                                   // SP 1.1.2 · BT ms 10
    s: [() => MKQ.fungsi(mkRG), () => MKQ.rev(mkRG), () => MKQ.motor(mkRG), () => MKQ.empat(mkRG)],   // SP 1.1.3 · BT ms 12–17; SP 1.1.1 · BT ms 4–5; SP 1.1.2 · BT ms 7
    k: [() => MKQ.k1a(mkRG)]                                                     // SP 1.1.1 – 1.1.3 · BT ms 3–17
  },
  '1.1b': {
    m: [() => MKQ.defn(mkRG, ['grb']),                                           // SP 1.1.4 · BT ms 18
      () => MKQ.bahagian(mkRG),                                                  // SP 1.1.4 · BT ms 19–21, 24
      () => MKQ.bs(mkRG, MKBS2),                                                 // SP 1.1.4 – 1.1.5 · BT ms 18–26
      () => MKQ.bhgf(mkRG)],                                                     // SP 1.1.4 · BT ms 18
    s: [() => MKQ.lengkap(mkRG), () => MKQ.komp(mkRG), () => MKQ.punca(mkRG), () => MKQ.lakar(mkRG)],   // SP 1.1.4 · BT ms 19–24; SP 1.1.5 · BT ms 23–26
    k: [() => MKQ.k1b(mkRG)]                                                     // SP 1.1.4 – 1.1.5 · BT ms 19–24
  },
  '1.1c': {
    m: [() => MKQ.defn(mkRG, ['uji']),                                           // SP 1.1.7 · BT ms 30
      () => MKQ.langkah(mkRG),                                                   // SP 1.1.6 · BT ms 28–29
      () => MKQ.bs(mkRG, MKBS3),                                                 // SP 1.1.6 – 1.1.7 · BT ms 27–32
      () => MKQ.semak(mkRG)],                                                    // SP 1.1.7 · BT ms 31
    s: [() => MKQ.justi(mkRG), () => MKQ.ujian(mkRG), () => MKQ.susun(mkRG), () => MKQ.langkahf(mkRG), () => MKQ.cadang(mkRG)],   // SP 1.1.6 · BT ms 27–29; SP 1.1.7 · BT ms 31–32
    k: [() => MKQ.k1c(mkRG)]                                                     // SP 1.1.6 – 1.1.7 · BT ms 29–32
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const mkOff = {};
const mkI = (g, i) => { if (mkOff[g] == null || i === 0) mkOff[g] = wri(0, 50); return i + mkOff[g]; };
// 1.1a
WG.defn1a = i => MKQ.defn(mkRW, ['rbm', 'el', 'mek', 'eln', 'kaw', 'sint'], i);                // SP 1.1.1 – 1.1.2 · BT ms 3, 7–10
WG.kelas = i => MKQ.kelas(mkRW, mkI('kelas', i));                                            // SP 1.1.2 · BT ms 7–17
WG.bs1 = i => MKQ.bs(mkRW, MKBS1, mkI('bs1', i));                                            // SP 1.1.1 – 1.1.3 · BT ms 3–17
WG.bahasa = i => MKQ.bahasa(mkRW, mkI('bahasa', i));                                         // SP 1.1.2 · BT ms 10
WG.fungsi = i => MKQ.fungsi(mkRW, mkI('fungsi', i));                                         // SP 1.1.3 · BT ms 12–17
WG.rev = i => MKQ.rev(mkRW, i);                                                              // SP 1.1.1 · BT ms 4–5
WG.empat = i => MKQ.empat(mkRW, i);                                                          // SP 1.1.2 · BT ms 7
WG.k1a = i => MKQ.k1a(mkRW, i);                                                              // SP 1.1.1 – 1.1.3 · BT ms 3–17
// 1.1b
WG.defn1b = () => MKQ.defn(mkRW, ['grb'], 0);                                                // SP 1.1.4 · BT ms 18
WG.bahagian = i => MKQ.bahagian(mkRW, mkI('bahagian', i));                                   // SP 1.1.4 · BT ms 19–24
WG.bs2 = i => MKQ.bs(mkRW, MKBS2, mkI('bs2', i));                                            // SP 1.1.4 – 1.1.5 · BT ms 18–26
WG.bhgf = i => MKQ.bhgf(mkRW, i);                                                            // SP 1.1.4 · BT ms 18
WG.lengkap = i => MKQ.lengkap(mkRW, i);                                                      // SP 1.1.4 · BT ms 19–24
WG.komp = i => MKQ.komp(mkRW, i);                                                            // SP 1.1.5 · BT ms 24
WG.punca = () => MKQ.punca(mkRW);                                                            // SP 1.1.5 · BT ms 23
WG.lakar = i => MKQ.lakar(mkRW, i);                                                          // SP 1.1.5 · BT ms 25–26
WG.k1b = i => MKQ.k1b(mkRW, i);                                                              // SP 1.1.4 – 1.1.5 · BT ms 19–24
// 1.1c
WG.defn1c = () => MKQ.defn(mkRW, ['uji'], 0);                                                // SP 1.1.7 · BT ms 30
WG.langkah = i => MKQ.langkah(mkRW, i);                                                      // SP 1.1.6 · BT ms 28–29
WG.bs3 = i => MKQ.bs(mkRW, MKBS3, mkI('bs3', i));                                            // SP 1.1.6 – 1.1.7 · BT ms 27–32
WG.semak = i => MKQ.semak(mkRW, i);                                                          // SP 1.1.7 · BT ms 31
WG.justi = i => MKQ.justi(mkRW, i);                                                          // SP 1.1.6 · BT ms 27
WG.ujian = i => MKQ.ujian(mkRW, i);                                                          // SP 1.1.7 · BT ms 31
WG.susun = () => MKQ.susun(mkRW);                                                            // SP 1.1.6 · BT ms 28–29
WG.langkahf = i => MKQ.langkahf(mkRW, i);                                                    // SP 1.1.6 · BT ms 28–29
WG.k1c = i => MKQ.k1c(mkRW, i);                                                              // SP 1.1.6 – 1.1.7 · BT ms 29–32

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '1.1a': [['m', 'defn1a', 4], ['m', 'kelas', 6], ['m', 'bs1', 5], ['m', 'bahasa', 3], ['s', 'fungsi', 5], ['s', 'rev', 2], ['s', 'empat', 2], ['k', 'k1a', 3]],
  '1.1b': [['m', 'defn1b', 1], ['m', 'bahagian', 8], ['m', 'bs2', 6], ['m', 'bhgf', 3], ['s', 'lengkap', 3], ['s', 'komp', 2], ['s', 'punca', 1], ['s', 'lakar', 3], ['k', 'k1b', 3]],
  '1.1c': [['m', 'defn1c', 1], ['m', 'langkah', 6], ['m', 'bs3', 6], ['m', 'semak', 5], ['s', 'justi', 4], ['s', 'ujian', 2], ['s', 'susun', 1], ['s', 'langkahf', 2], ['k', 'k1c', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function mkOpts(ans, cands) { const w = shuffle([...new Set(cands.filter(x => x !== ans))]).slice(0, 3); const opts = shuffle([ans, ...w]); return { opts, c: opts.indexOf(ans) }; }
const mkMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const CQGEN = {
  konsep: [                                                                                        // SP 1.1.1 – 1.1.3 · BT ms 3–17
    () => Math.random() < .5 ? mkMcq('Istilah mekatronik terhasil daripada gabungan perkataan …', mkFigIkon('konsep'), mkOpts('Mekanikal dan elektronik', ['Mekanikal dan elektronik', 'Mekanik dan elektrik', 'Mesin dan robotik', 'Media dan teknologi']))
      : mkMcq('Konsep mekatronik diperkenalkan oleh …', mkFigIkon('konsep'), mkOpts('Tetsuro Mori', ['Tetsuro Mori', 'Thomas Edison', 'Isaac Newton', 'Alan Turing'])),
    () => { const [x, k] = pick(MKKOMP); return mkMcq(`<b>${x}</b> ialah komponen bagi …`, mkFigIkon('konsep'), mkOpts(k, MKELEMEN)); },
    () => { const [p, k, el, f] = pick(MKFUNGSI); return mkMcq(`Pada ${p}, komponen yang berfungsi untuk <i>${f}</i> ialah …`, mkFigElemen(vcap(p)), mkOpts(k, MKFUNGSI.filter(x => x[0] === p).map(x => x[1]))); }
  ],
  blok: [                                                                                          // SP 1.1.4 – 1.1.5 · BT ms 18–26
    () => Math.random() < .5 ? mkMcq('Dalam gambar rajah blok, mikropengawal berada di bahagian …', mkFigIkon('blok'), mkOpts('Proses', ['Input', 'Proses', 'Output', 'Bekalan kuasa']))
      : mkMcq('Tanda anak panah dalam gambar rajah blok menunjukkan …', mkFigIkon('blok'), mkOpts('Urutan blok', ['Urutan blok', 'Saiz komponen', 'Warna wayar', 'Harga produk'])),
    () => { const b = pick(MKBLOK), j = pick([0, 2]), col = j ? b.o : b.i, k = ri(0, col.length - 1); return mkMcq(`Blok bertanda <b>?</b> dalam gambar rajah blok ${b.nama} ialah …`, mkFigBlok(b, [j, k]), mkOpts(col[k], [...new Set(MKBLOK.flatMap(x => [...x.i, ...x.o]))].filter(x => (!b.i.includes(x) && !b.o.includes(x) && x !== 'Penderia') || x === col[k]))); },
    () => Math.random() < .5 ? mkMcq('Komponen yang sesuai untuk mengesan tahap pencahayaan ialah …', mkFigBlok(MKBLOK[3]), mkOpts('Perintang peka cahaya (LDR)', ['Perintang peka cahaya (LDR)', 'Penderia inframerah', 'Pembaz', 'Motor AT']))
      : mkMcq('Prinsip inventif untuk kereta kawalan jauh yang diubah suai ialah …', mkFigBlok(MKBLOK[3]), mkOpts('Tindakan awal', ['Tindakan awal', 'Segmentasi', 'Gabungan', 'Universal']))
  ],
  nilai: [                                                                                         // SP 1.1.6 – 1.1.7 · BT ms 27–32
    () => { const j = ri(0, 5); return mkMcq('Namakan langkah bertanda <b>?</b> dalam proses penambahbaikan.', mkFigLangkah(j), mkOpts(MKLANGKAH[j], MKLANGKAH)); },
    () => { const [p, a] = pick(MKSEMAK); return mkMcq(`Senarai semak produk yang baik: "${p}"`, mkFigIkon('nilai'), mkOpts(a, ['Ya', 'Tidak', 'Tidak pasti', 'Tidak berkaitan'])); },
    () => Math.random() < .5 ? mkMcq('Ujian untuk menilai kefungsian produk mengikut objektif dalam situasi sebenar ialah …', mkFigIkon('nilai'), mkOpts('Ujian parameter', ['Ujian parameter', 'Ujian bertulis', 'Ujian lisan', 'Ujian rasa']))
      : mkMcq('Nilai murni ketika merekod keputusan ujian ialah …', mkFigIkon('nilai'), mkOpts('Jujur dan tepat', ['Jujur dan tepat', 'Cepat dan ringkas', 'Senyap dan sabar', 'Berani dan tegas']))
  ]
};
const CQT = { konsep: 'Konsep dan elemen mekatronik', blok: 'Gambar rajah blok dan lakaran', nilai: 'Penambahbaikan dan penilaian' };
function mkCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.konsep;
  const k = L === 0 ? (Math.random() < .7 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) { return mkCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return mkCqMake(pick(pool.length ? pool : Object.keys(CQT)), level); }
