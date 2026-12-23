'use strict';
/* =================== R4-TEKNOLOGI · SOALAN BAB 3 PENGENALAN KEPADA TEKNOLOGI (RBT KSSR Tahun 4, SK 3.1) ===================
   Soalan konsep: bank tetap dipilih secara rawak. Latihan Kelas guna Math.random, Lembaran Kerja guna rawak
   berbenih (wri/wpick/WR) supaya bank sentiasa sama. Fakta ikut DSKP RBT Tahun 4 (SP 3.1.1 – 3.1.8) dan
   buku teks RBT Tahun 4 (BT ms 38 – 53). Harga bahan ialah contoh rekaan. Nama global berawalan r4t. */

/* =================== pembantu rawak =================== */
const r4tRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const r4tRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const r4tShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const r4tAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);
const r4tLow = s => s[0].toLowerCase() + s.slice(1);
const r4tRM = sen => 'RM' + (sen / 100).toFixed(2);

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const r4tT = (x, y, t, c = 'tx', z = 17, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const r4tBox = (x, y, w, h, c, t, z = 15, tc = 'tx') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="2.5"/>` + (t ? String(t).split('\n').map((s, i, A) => r4tT(x + w / 2, y + h / 2 + (i - (A.length - 1) / 2) * z * 1.2, s, tc, z)).join('') : '');
const r4tLn = (x1, y1, x2, y2, c = 'mu', w = 3) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"/>`;
const r4tArr = (x1, y1, x2, y2, c = 'mu') => { const a = Math.atan2(y2 - y1, x2 - x1), s = 11, p = k => `${(x2 + s * Math.cos(a + Math.PI + k)).toFixed(1)} ${(y2 + s * Math.sin(a + Math.PI + k)).toFixed(1)}`; return r4tLn(x1, y1, x2 - 6 * Math.cos(a), y2 - 6 * Math.sin(a), c, 3) + `<path d="M${p(-.45)} L${x2} ${y2} L${p(.45)} Z" style="fill:var(--${c})"/>`; };
const r4tSvg = (vb, inner, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;
/* enam langkah menghasilkan produk (BT ms 53); hide = indeks kotak '?' */
function r4tFigLangkah(hide) {
  let s = '';
  R4TLANGKAH.forEach((t, k) => { const x = 10 + (k % 3) * 148, y = 14 + Math.floor(k / 3) * 104; s += r4tBox(x, y, 134, 70, k === hide ? 'pk' : (k < 3 ? 'pu' : 'gr'), k === hide ? '?' : `${k + 1}. ` + r4tWrap(t, 13), 12) + (k % 3 < 2 ? r4tArr(x + 136, y + 35, x + 146, y + 35) : ''); });
  return r4tSvg('0 0 450 200', s, 'Langkah menghasilkan produk');
}
function r4tWrap(s, n) { const w = String(s).split(' '), out = []; let cur = ''; w.forEach(x => { if ((cur + ' ' + x).trim().length > n && cur) { out.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }); if (cur) out.push(cur); return out.slice(0, 2).join('\n'); }
/* lakaran terbaik kapal terbang mini (BT ms 45); ask = nama bahagian yang ditanya ('badan'/'sayap'/'ekor') atau ukuran ('L','S','E','B') */
function r4tFigPlane(ask) {
  let s = `<path d="M50 120 Q60 92 110 92 L300 92 Q362 96 370 118 Q362 140 300 142 L110 142 Q60 142 50 120 Z" style="fill:none;stroke:var(--tx)" stroke-width="3"/>`;
  s += `<path d="M76 96 L42 54 L70 54 L118 94" style="fill:none;stroke:var(--tx)" stroke-width="3"/><path d="M180 142 L150 206 L196 206 L246 142" style="fill:none;stroke:var(--tx)" stroke-width="3"/>`;
  const lab = { badan: [210, 76], sayap: [222, 222], ekor: [40, 36] };
  Object.entries(lab).forEach(([k, [x, y]]) => { s += r4tT(x, y, ask === k ? '?' : vcap(k), ask === k ? 'pk' : 'pu', ask === k ? 20 : 15); });
  const D = (k, t) => (ask === k ? '?' : t), dc = k => (ask === k ? 'pk' : 'am');
  s += r4tLn(50, 246, 370, 246, 'am', 2) + r4tT(210, 262, D('L', '15 cm'), dc('L'), 15);
  s += r4tLn(390, 92, 390, 142, 'am', 2) + r4tT(416, 117, D('B', '6 cm'), dc('B'), 14);
  s += r4tLn(20, 54, 20, 96, 'am', 2) + r4tT(20, 110, D('E', '6 cm'), dc('E'), 13);
  s += r4tLn(150, 200, 246, 146, 'am', 2) + r4tT(262, 182, D('S', '8 cm'), dc('S'), 14, 'start');
  return r4tSvg('0 0 450 275', s, 'Lakaran terbaik kapal terbang mini');
}
/* konvensional vs moden */
function r4tFigJenis(x) {
  return r4tSvg('0 0 450 200', r4tBox(10, 20, 200, 160, 'am', 'Konvensional\n(mesin ringkas)', 16) + r4tBox(240, 20, 200, 160, 'tr', 'Moden\n(mesin kompleks)', 16) + (x ? r4tT(225, 196, x, 'mu', 13, 'middle', 600) : ''), 'Peralatan konvensional dan moden');
}
/* jadual kos bahan; rows = [[nama, sen]], hideTotal */
function r4tFigKos(rows, extra) {
  let s = r4tT(20, 18, 'BAHAN', 'mu', 13, 'start', 800) + r4tT(300, 18, 'HARGA', 'mu', 13, 'end', 800);
  rows.forEach(([n, sen], k) => { s += r4tT(20, 50 + k * 30, n, 'tx', 15, 'start', 600) + r4tT(300, 50 + k * 30, r4tRM(sen), 'tx', 15, 'end'); });
  const y = 50 + rows.length * 30;
  s += r4tLn(20, y - 12, 300, y - 12, 'mu', 2) + r4tT(20, y + 6, 'Jumlah', 'gr', 15, 'start') + r4tT(300, y + 6, '?', 'pk', 18, 'end');
  if (extra) s += r4tT(330, 50, extra, 'rd', 13, 'start', 600);
  return r4tSvg(`0 0 450 ${y + 26}`, s, 'Jadual kos bahan');
}
function r4tFigIkon(k) {
  if (k === 'lakar') return r4tFigPlane('');
  if (k === 'kos') return r4tFigKos([['Kain', 300], ['Zip', 150], ['Benang', 100]]);
  return r4tFigJenis('');
}

/* =================== DATA (sumber: DSKP + buku teks) =================== */
// [istilah, takrif, SP, ms]
const R4TDEF = {
  tek: ['teknologi', 'penggunaan pengetahuan sains dalam mereka cipta alat yang dapat memudahkan urusan harian manusia', '3.1.1', 40],
  konv: ['teknologi peralatan secara konvensional', 'teknologi yang menggunakan mesin ringkas seperti pisau, tukul dan gergaji tangan', '3.1.2', 43],
  mod: ['teknologi peralatan secara moden', 'teknologi yang menggunakan mesin kompleks, iaitu gabungan lebih daripada satu mesin ringkas, seperti pengisar', '3.1.2', 43]
};
// SP 3.1.1 · BT ms 40: [contoh, bidang]
const R4TBIDANG = [['Tren yang membawa ramai penumpang', 'pengangkutan'], ['Bas', 'pengangkutan'], ['Komputer riba dan fon kepala', 'komunikasi'], ['Telefon', 'komunikasi'],
  ['Sayur yang ditanam dalam rak bertingkat', 'pertanian'], ['Mesin pemotong logam di kilang', 'pembuatan'], ['Gergaji elektrik', 'peralatan'], ['Mesin yang menghasilkan makanan dengan banyak', 'makanan'], ['Internet', 'komunikasi']];
const R4TBIDANGN = ['peralatan', 'pengangkutan', 'pertanian', 'pembuatan', 'komunikasi', 'makanan'];
// SP 3.1.2 · BT ms 42–43 + catatan DSKP: [alat, jenis]
const R4TALAT = [['Pisau', 'konvensional'], ['Tukul', 'konvensional'], ['Gergaji tangan', 'konvensional'], ['Lesung batu', 'konvensional'], ['Pemutar skru', 'konvensional'],
  ['Pengisar', 'moden'], ['Mesin jahit', 'moden'], ['Pembersih vakum', 'moden'], ['Pengisar ais elektrik', 'moden'], ['Gergaji elektrik', 'moden']];
// SP 3.1.2 · BT ms 42–43: [konvensional, moden, kegunaan]
const R4TPASANG = [['lesung batu', 'pengisar', 'menghancurkan bahan masakan'], ['pengisar ais tangan', 'pengisar ais elektrik', 'menghancurkan ais'],
  ['pemutar skru', 'pemutar skru elektrik', 'melonggarkan dan mengetatkan skru'], ['gergaji tangan', 'gergaji elektrik', 'kerja memotong']];
// SP 3.1.1 · BT ms 41: kepentingan + situasi contoh guru
const R4TKEP = ['Menjimatkan masa, tenaga dan kos', 'Memberikan peluang kerjaya', 'Memudahkan urusan', 'Memupuk nilai kreatif dan inovatif', 'Menjamin komunikasi yang cepat dan berkesan', 'Menjamin kehidupan yang lebih berkualiti'];
const R4TSIT = [['Ibu menggunakan pengisar. Sambal siap dalam masa yang singkat.', 0], ['Kilang baharu yang menggunakan mesin moden memerlukan ramai pekerja.', 1],
  ['Ayah membayar bil elektrik melalui telefon tanpa pergi ke pejabat pos.', 2], ['Pereka menghasilkan bekas makanan dengan reka bentuk yang menarik dan baharu.', 3],
  ['Siti berhubung dengan sepupunya di luar negara melalui Internet.', 4], ['Taraf hidup penduduk kampung meningkat kerana kemudahan teknologi.', 5]];

/* =================== QV: bank cara tanya =================== */
const QV = {
  defn: [
    ({ istilah }) => ({ q: `Apakah maksud <b>${istilah}</b>?` }),
    ({ istilah }) => ({ q: `Terangkan maksud <b>${istilah}</b>.` }),
    ({ istilah }) => ({ q: `Lengkapkan ayat: ${vcap(istilah)} ialah …` })
  ],
  bs: [
    ({ s, ok }) => ({ q: `Betul atau salah?<br>"${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Nyatakan sama ada pernyataan ini betul atau salah: "${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Tandakan (✓) jika betul atau (✗) jika salah: "${s}"`, ans: ok ? '✓ Betul' : '✗ Salah' })
  ],
  bidang: [
    ({ x }) => ({ q: `<b>${x}</b> ialah contoh teknologi bidang apa?` }),
    ({ x }) => ({ q: `Namakan bidang teknologi bagi contoh ini: <b>${r4tLow(x)}</b>.` }),
    ({ x }) => ({ q: `${x} tergolong dalam teknologi …` })
  ],
  jenis: [
    ({ x }) => ({ q: `Adakah <b>${r4tLow(x)}</b> peralatan konvensional atau moden?` }),
    ({ x }) => ({ q: `${x} ialah peralatan … (konvensional / moden)` }),
    ({ x }) => ({ q: `Kelaskan <b>${r4tLow(x)}</b>: konvensional atau moden?` })
  ]
};

/* =================== pembina soalan (r = r4tRG atau r4tRW; i = indeks tetap untuk Lembaran) =================== */
const R4TQ = {};
R4TQ.defn = (r, keys, i) => { const [ist, df, sp, ms] = R4TDEF[r4tAt(r, keys, i)]; return GEN_LQ('defn', { istilah: ist, ans: vcap(df) + '.', work: [`Rujukan: DSKP SP ${sp}, buku teks ms ${ms}.`] }); };
R4TQ.bs = (r, bank, i) => { const [s, ok, w] = r4tAt(r, bank, i); return GEN_LQ('bs', { s, ok, ans: ok ? 'Betul' : 'Salah', work: [w] }); };

/* ---------- 3.1a Teknologi dan Peralatan ---------- */
// SP 3.1.1 – 3.1.2 · BT ms 38 – 43
const R4TBS1 = [
  ['Teknologi ialah penggunaan pengetahuan sains dalam mereka cipta alat.', 1, 'Maksud teknologi (ms 40).'],
  ['Teknologi menyusahkan urusan harian manusia.', 0, 'Teknologi memudahkan urusan harian manusia (ms 40).'],
  ['Teknologi membolehkan tugas dilaksanakan dengan cepat.', 1, 'Menjimatkan masa, tenaga dan kos (ms 41).'],
  ['Pisau ialah contoh peralatan moden.', 0, 'Pisau menggunakan mesin ringkas, jadi peralatan konvensional (ms 43).'],
  ['Pengisar ialah mesin kompleks.', 1, 'Mesin kompleks ialah gabungan lebih daripada satu mesin ringkas, contohnya pengisar (DSKP).'],
  ['Lesung batu dan pengisar digunakan untuk menghancurkan bahan masakan.', 1, 'Buku teks ms 42.'],
  ['Kepesatan teknologi mengurangkan peluang pekerjaan.', 0, 'Kepesatan teknologi menyediakan peluang pekerjaan dalam pelbagai bidang (ms 41).'],
  ['Komunikasi boleh dilaksanakan di seluruh dunia melalui Internet dan telefon.', 1, 'Buku teks ms 41.'],
  ['Gergaji digunakan untuk kerja memotong.', 1, 'Buku teks ms 43.'],
  ['Mesin jahit ialah peralatan konvensional.', 0, 'Mesin jahit ialah peralatan moden kerana menggunakan mesin kompleks (ms 43).']
];
// SP 3.1.1 · BT ms 40
R4TQ.bidang = (r, i) => { const [x, b] = r4tAt(r, R4TBIDANG, i); return GEN_LQ('bidang', { x, ans: 'Teknologi ' + b, work: ['Enam bidang: peralatan, pengangkutan, pertanian, pembuatan, komunikasi, makanan (buku teks ms 40).'] }); };
// SP 3.1.2 · BT ms 42–43
R4TQ.jenis = (r, i) => { const [x, j] = r4tAt(r, R4TALAT, i); return GEN_LQ('jenis', { x, ans: vcap(j), work: [j === 'moden' ? `${x}: mesin kompleks (gabungan lebih daripada satu mesin ringkas).` : `${x}: mesin ringkas.`, 'DSKP SP 3.1.2, buku teks ms 43.'] }, { fig: r4tFigJenis(x) }); };
// SP 3.1.1 · BT ms 41
R4TQ.kep = (r, i) => { const [s, k] = r4tAt(r, R4TSIT, i); return { q: `${s}<br>Nyatakan kepentingan teknologi dalam situasi ini.`, ans: R4TKEP[k] + '.', work: ['Enam kepentingan teknologi (buku teks ms 41). Situasi ialah contoh guru.'] }; };
// SP 3.1.2 · BT ms 42–43
R4TQ.pasang = (r, i) => {
  const n = i == null ? r.i(0, 7) : i % 8, [k, m] = R4TPASANG[n % 4];
  return n < 4 ? { q: `Namakan peralatan <b>moden</b> yang boleh menggantikan <b>${k}</b>.`, ans: vcap(m), work: [`${vcap(k)} (konvensional) → ${m} (moden). Buku teks ms 42–43.`], fig: r4tFigJenis(vcap(k) + ' → ?') }
    : { q: `<b>${vcap(m)}</b> ialah alat moden. Apakah alat konvensional yang melakukan kerja yang sama?`, ans: vcap(k), work: [`${vcap(k)} (konvensional) → ${m} (moden). Buku teks ms 42–43.`], fig: r4tFigJenis('? → ' + vcap(m)) };
};
R4TQ.guna = (r, i) => { const [k, m, g] = r4tAt(r, R4TPASANG, i); return { q: `Apakah kegunaan <b>${k}</b> dan <b>${m}</b>?`, ans: vcap(g) + '.', work: ['Buku teks ms 42–43.'] }; };
R4TQ.k3a = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Bandingkan teknologi peralatan secara <b>konvensional</b> dengan teknologi peralatan secara <b>moden</b>. Beri satu contoh bagi setiap satu.', ans: 'Konvensional menggunakan mesin ringkas (contoh: lesung batu, pisau). Moden menggunakan mesin kompleks, iaitu gabungan lebih daripada satu mesin ringkas (contoh: pengisar). Kedua-duanya boleh digunakan untuk kerja yang sama.', work: ['Uji Minda buku teks ms 53 soalan 4 · DSKP SP 3.1.2.'], fig: r4tFigJenis('') };
  if (j === 1) return { q: 'Apakah kesan jika teknologi peralatan tidak berubah dan manusia kekal menggunakan peralatan konvensional?', ans: 'Contoh jawapan: kerja mengambil masa lebih lama dan memerlukan lebih banyak tenaga; produk dihasilkan dengan lebih perlahan; urusan harian kurang mudah.', work: ['Uji Minda buku teks ms 53 soalan 3. Jawapan berdasarkan kepentingan teknologi ms 41 (jawapan terbuka).'] };
  return { q: 'Nyatakan kepentingan teknologi bagi <b>pembuatan kereta</b>, <b>pembiakan tumbuhan</b> dan <b>komunikasi</b>.', ans: 'Contoh: pembuatan kereta lebih cepat dan menjimatkan tenaga (menjimatkan masa, tenaga dan kos); pembiakan tumbuhan memudahkan urusan dan meningkatkan hasil (kehidupan lebih berkualiti); komunikasi cepat dan berkesan di seluruh dunia.', work: ['Uji Minda buku teks ms 53 soalan 1. Padankan dengan kepentingan teknologi ms 41 (jawapan terbuka).'] };
};

/* ---------- 3.1b Idea, Lakaran dan Penilaian ---------- */
// SP 3.1.3 – 3.1.5 · BT ms 45, 53 (dan Bab 2 ms 28, 31)
const R4TLANGKAH = ['Jana idea', 'Lakaran bermaklumat', 'Nilai dan tambah baik', 'Kira kos bahan', 'Hasilkan produk', 'Bentangkan produk'];
const R4TBS2 = [
  ['Idea yang tercetus boleh dilakar menggunakan garisan dan gabungan bentuk asas.', 1, 'Buku teks Bab 2 ms 28.'],
  ['Lakaran terbaik kapal terbang mini dihasilkan dengan menggabungkan idea lakaran 1 dan lakaran 2.', 1, 'Buku teks ms 45.'],
  ['Lakaran bermaklumat tidak perlu ada ukuran.', 0, 'Lakaran terbaik ms 45 ada ukuran seperti 15 cm dan 6 cm.'],
  ['Murid yang bekerja secara individu perlu menghasilkan sekurang-kurangnya dua lakaran.', 1, 'Nota Guru buku teks ms 45.'],
  ['Lakaran 1 kapal terbang mini mempunyai sayap berlapis.', 0, 'Lakaran 2 yang mempunyai sayap berlapis; lakaran 1 ada roda (ms 45).'],
  ['Penilaian lakaran dibuat untuk menambah baik lakaran.', 1, 'Buku teks Bab 2 ms 31.'],
  ['Bahagian lakaran yang sesuai perlu dibuang.', 0, 'Bahagian yang sesuai dikekalkan; yang tidak sesuai dibuang (Bab 2 ms 31).'],
  ['Kita perlu membuat lakaran sebelum menghasilkan produk.', 1, 'Langkah menghasilkan produk (ms 53).'],
  ['Panjang keseluruhan lakaran terbaik kapal terbang mini ialah 15 cm.', 1, 'Buku teks ms 45.']
];
// SP 3.1.3 – 3.1.8 · BT ms 53
R4TQ.langkah = (r, i) => { const j = i == null ? r.i(0, 5) : i % 6; return { q: `Rajah menunjukkan langkah menghasilkan produk. Namakan langkah ke-${j + 1} yang bertanda <b>?</b>.`, ans: R4TLANGKAH[j], work: ['Imbas Kembali buku teks ms 53.'], fig: r4tFigLangkah(j), figAns: r4tFigLangkah(-1) }; };
// SP 3.1.4 · BT ms 45
const R4TUKUR = [['L', 'panjang keseluruhan kapal terbang', '15 cm'], ['S', 'panjang sayap', '8 cm'], ['E', 'tinggi ekor', '6 cm'], ['B', 'tinggi badan', '6 cm']];
R4TQ.ukur = (r, i) => { const [k, n, a] = r4tAt(r, R4TUKUR, i); return { q: `Berdasarkan lakaran bermaklumat, nyatakan <b>${n}</b> yang bertanda <b>?</b>.`, ans: a, work: ['Lakaran terbaik kapal terbang mini (buku teks ms 45).'], fig: r4tFigPlane(k), figAns: r4tFigPlane('') }; };
R4TQ.label = (r, i) => { const j = i == null ? r.i(0, 2) : i % 3, k = ['badan', 'sayap', 'ekor'][j]; return { q: ['Namakan bahagian kapal terbang mini yang bertanda <b>?</b> pada lakaran.', 'Lakaran bermaklumat perlu ada label. Apakah label bagi bahagian bertanda <b>?</b>?', 'Bahagian bertanda <b>?</b> pada lakaran kapal terbang mini ialah …'][j], ans: vcap(k), work: ['Label pada lakaran terbaik: badan, sayap, ekor (buku teks ms 45).'], fig: r4tFigPlane(k), figAns: r4tFigPlane('') }; };
// SP 3.1.5 · BT Bab 2 ms 31 (situasi contoh guru)
const R4TTIND = [['Bentuk badan kapal terbang sudah sesuai.', 'Kekalkan'], ['Roda tidak diperlukan dan tidak sesuai.', 'Buang'], ['Sayap terlalu kecil tetapi masih diperlukan.', 'Ubah'],
  ['Saiz bekas pensel sesuai dengan panjang pensel.', 'Kekalkan'], ['Hiasan pada magnet terlalu banyak dan tidak sesuai.', 'Buang'], ['Ukuran ekor kurang sesuai dengan badan.', 'Ubah']];
R4TQ.tind = (r, i) => { const [s, a] = r4tAt(r, R4TTIND, i); return { q: `Semasa menilai lakaran: "${s}"<br>Apakah tindakan yang sesuai: ubah, kekalkan atau buang?`, ans: a, work: ['Penilaian: mengubah, mengekalkan bahagian yang sesuai atau membuang bahagian yang tidak sesuai (buku teks Bab 2 ms 31). Situasi ialah contoh guru.'] }; };
R4TQ.beza = (r, i) => { const j = i == null ? r.i(0, 1) : i % 2; return j ? { q: 'Apakah ciri yang ada pada lakaran 2 kapal terbang mini tetapi tiada pada lakaran 1?', ans: 'Sayap berlapis', work: ['Buku teks ms 45.'] } : { q: 'Apakah bahagian yang ada pada lakaran 1 kapal terbang mini tetapi tiada pada lakaran 2?', ans: 'Roda', work: ['Buku teks ms 45.'] }; };
R4TQ.bil = (r, i) => { const j = i == null ? r.i(0, 1) : i % 2; return j ? { q: 'Jika aktiviti melakar dibuat secara <b>berkumpulan</b>, berapakah bilangan lakaran minimum bagi setiap murid?', ans: 'Sekurang-kurangnya satu lakaran', work: ['Nota Guru buku teks ms 45.'] } : { q: 'Jika aktiviti melakar dibuat secara <b>individu</b>, berapakah bilangan lakaran minimum yang perlu dihasilkan?', ans: 'Sekurang-kurangnya dua lakaran', work: ['Nota Guru buku teks ms 45.'] }; };
R4TQ.k3b = (r, i) => {
  const kotak = r4tSvg('0 0 420 200', `<rect x="10" y="10" width="400" height="180" rx="14" fill="none" style="stroke:var(--mu)" stroke-width="2" stroke-dasharray="8 7"/>` + r4tT(210, 176, 'Ruang lakaran', 'mu', 13, 'middle', 600), 'Ruang lakaran');
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Mengapakah kita perlu menghasilkan lakaran bermaklumat sebelum membuat produk?', ans: 'Contoh jawapan: supaya produk dibuat mengikut bentuk dan ukuran yang betul; mudah merancang bahan; boleh dinilai dan ditambah baik sebelum dibuat.', work: ['Uji Minda buku teks ms 53 soalan 2 (jawapan terbuka).'] };
  if (j === 1) return { q: 'Lukis lakaran bermaklumat sebuah <b>freeze magnet</b>. Labelkan dua bahagian dan tulis dua ukuran.', ans: 'Lakaran dengan sekurang-kurangnya dua label bahagian dan dua ukuran (cm). Nilai mengikut kejelasan label dan ukuran.', work: ['SP 3.1.4 · contoh produk DSKP · TP3.'], fig: kotak, kind: 'lukis' };
  return { q: 'Seorang murid melukis bekas pensel tanpa ukuran. Nilai lakaran itu dan cadangkan satu penambahbaikan.', ans: 'Lakaran kurang bermaklumat kerana tiada ukuran. Cadangan: tambah ukuran panjang dan lebar (cm) serta label bahagian seperti zip.', work: ['SP 3.1.5 · TP5: menilai kesesuaian maklumat pada lakaran. Situasi ialah contoh guru.'] };
};

/* ---------- 3.1c Kos, Penghasilan dan Pembentangan ---------- */
// SP 3.1.6 · DSKP (harga contoh rekaan, dalam sen)
const R4TKOS = [
  ['bekas pensel', [['kain', 300], ['zip', 150], ['benang', 100]]],
  ['freeze magnet', [['kertas tebal', 80], ['magnet kecil', 120], ['gam', 50]]],
  ['kerongsang', [['manik', 160], ['pin kerongsang', 90], ['benang', 50]]],
  ['kapal terbang mini', [['kadbod', 120], ['kertas warna', 60], ['gam', 50]]],
  ['hiasan pelbagai bentuk', [['filamen pen 3D', 250], ['reben', 70], ['gam', 50]]],
  ['penanda buku', [['kertas tebal', 80], ['reben', 70], ['pelekat', 40]]]
];
const R4TALATAN = [['gunting', 500], ['pembaris', 300], ['pen 3D', 4500], ['mesin jahit tangan', 2500]];
R4TQ.kosm = (r, i) => {
  const [p, b] = r4tAt(r, R4TKOS, i), two = b.slice(0, 2), sum = two[0][1] + two[1][1];
  return { q: `Kos bahan untuk membuat ${p}: ${two[0][0]} <b>${r4tRM(two[0][1])}</b> dan ${two[1][0]} <b>${r4tRM(two[1][1])}</b>. Hitung jumlah kos bahan.`, ans: r4tRM(sum), work: [`${r4tRM(two[0][1])} + ${r4tRM(two[1][1])} = ${r4tRM(sum)}`, 'Harga ialah contoh rekaan.'], fig: r4tFigKos(two.map(([n, s]) => [vcap(n), s])) };
};
R4TQ.koss = (r, i) => {
  const n = i == null ? r.i(0, 5) : i % 6, [p, b] = R4TKOS[n], [al, alp] = R4TALATAN[n % 4], sum = b.reduce((a, x) => a + x[1], 0);
  return { q: `Senarai untuk membuat ${p}: ${b.map(([x, s]) => `${x} ${r4tRM(s)}`).join(', ')} dan ${al} ${r4tRM(alp)}. Hitung <b>kos bahan</b>.`, ans: r4tRM(sum), work: [`${vcap(al)} ialah alatan, tidak dikira (DSKP: kos hanya bahan yang digunakan).`, b.map(x => r4tRM(x[1])).join(' + ') + ` = ${r4tRM(sum)}`, 'Harga ialah contoh rekaan.'], fig: r4tFigKos(b.map(([x, s]) => [vcap(x), s]), `${vcap(al)}: alatan`) };
};
R4TQ.darab = (r, i) => {
  const n = i == null ? r.i(0, 5) : i % 6, [p, b] = R4TKOS[n], one = b.reduce((a, x) => a + x[1], 0), k = 2 + (n % 3);
  return { q: `Kos bahan untuk sebuah ${p} ialah <b>${r4tRM(one)}</b>. Berapakah kos bahan untuk <b>${k}</b> buah ${p}?`, ans: r4tRM(one * k), work: [`${r4tRM(one)} × ${k} = ${r4tRM(one * k)}`, 'Harga ialah contoh rekaan.'] };
};
// SP 3.1.6 · BT ms 51
const R4TBA = [['Kain', 'Bahan'], ['Zip', 'Bahan'], ['Benang', 'Bahan'], ['Gam', 'Bahan'], ['Kertas tebal', 'Bahan'], ['Gunting', 'Alatan'], ['Pembaris', 'Alatan'], ['Mesin jahit tangan', 'Alatan'], ['Pen 3D', 'Alatan']];
R4TQ.ba = (r, i) => { const [x, k] = r4tAt(r, R4TBA, i); return { q: `Adakah <b>${r4tLow(x)}</b> dikira dalam kos bahan? Nyatakan sama ada ia bahan atau alatan.`, ans: k === 'Bahan' ? 'Ya, ia bahan' : 'Tidak, ia alatan', work: ['DSKP SP 3.1.6: pengiraan kos hanya melibatkan bahan yang digunakan. Bahan dan alatan bekas pensel: buku teks ms 51.'] }; };
const R4TBS3 = [
  ['Pengiraan kos hanya melibatkan bahan yang digunakan.', 1, 'Catatan DSKP SP 3.1.6.'],
  ['Harga gunting perlu dimasukkan dalam kos bahan.', 0, 'Gunting ialah alatan (DSKP SP 3.1.6).'],
  ['Pen 3D ialah contoh teknologi moden untuk menghasilkan produk.', 1, 'Cadangan aktiviti DSKP SP 3.1.7.'],
  ['Pembentangan produk hanya boleh dibuat secara lisan tanpa media.', 0, 'Pembentangan boleh menggunakan pelbagai media (DSKP SP 3.1.8).'],
  ['Pembentangan dilakukan untuk melatih kemahiran komunikasi murid.', 1, 'Catatan DSKP SP 3.1.8.'],
  ['Freeze magnet dan kerongsang ialah contoh produk yang boleh dihasilkan.', 1, 'Contoh produk DSKP SP 3.1.7.'],
  ['Langkah memotong kain tidak memerlukan langkah keselamatan.', 0, 'Langkah ini bertanda amaran kerana gunting alat tajam (ms 51).'],
  ['Murid digalakkan bersoal jawab semasa pembentangan.', 1, 'Nota Guru buku teks ms 52.']
];
// SP 3.1.7 · BT ms 51 (huraian langkah ialah tafsiran gambar)
const R4TPENSEL = ['Ukur dan tanda kain', 'Potong kain', 'Pin zip pada kain', 'Jahit zip', 'Jahit tepi kain', 'Terbalikkan kain'];
R4TQ.pensel = (r, i) => {
  const j = i == null ? r.i(1, 4) : 1 + (i % 4);
  return { q: `Dalam membuat bekas pensel, apakah langkah selepas <b>${r4tLow(R4TPENSEL[j - 1])}</b>?`, ans: R4TPENSEL[j], work: ['Urutan: ' + R4TPENSEL.join(' → ') + ' (gambar langkah buku teks ms 51).'] };
};
const R4TBENTANG = [['Apakah tujuan pembentangan produk dalam DSKP?', 'Melatih kemahiran komunikasi murid.', 'Catatan DSKP SP 3.1.8.'],
  ['Namakan dua media yang boleh digunakan semasa membentangkan produk.', 'Contoh: slaid, poster, lakaran, produk sebenar.', 'DSKP SP 3.1.8: pelbagai media; buku teks ms 52 menunjukkan slaid.'],
  ['Apakah yang perlu dilakukan oleh rakan selepas seseorang membentangkan produk?', 'Bertanya soalan supaya berlaku komunikasi dua hala.', 'Nota Guru buku teks ms 52.']];
R4TQ.bentang = (r, i) => { const [q, a, w] = r4tAt(r, R4TBENTANG, i); return { q, ans: a, work: [w] }; };
R4TQ.k3c = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Aina mahu membuat 2 buah freeze magnet. Bahan sebuah: kertas tebal RM0.80, magnet kecil RM1.20, gam RM0.50. Dia juga membeli gunting RM5.00. Hitung kos bahan untuk 2 buah.', ans: 'RM5.00', work: ['Kos bahan sebuah: RM0.80 + RM1.20 + RM0.50 = RM2.50', 'Dua buah: RM2.50 × 2 = RM5.00', 'Gunting ialah alatan, tidak dikira. Harga contoh rekaan.'] };
  if (j === 1) return { q: 'Cadangkan teknologi (konvensional atau moden) untuk menghasilkan <b>hiasan pelbagai bentuk</b>. Berikan satu sebab.', ans: 'Contoh: pen 3D (moden) kerana dapat membentuk hiasan dengan cepat dan kemas; atau gunting dan kertas (konvensional) kerana mudah didapati di sekolah.', work: ['Cadangan aktiviti DSKP SP 3.1.7 (jawapan terbuka).'] };
  return { q: 'Rancang pembentangan 2 minit untuk produk kamu. Senaraikan tiga perkara yang akan kamu bentangkan dan satu media yang digunakan.', ans: 'Contoh: nama produk, lakaran bermaklumat, kos bahan, cara membuat; media: slaid atau poster.', work: ['DSKP SP 3.1.8 · TP6: persembahan secara kreatif (jawapan terbuka).'] };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '3.1a': {
    m: [() => R4TQ.defn(r4tRG, ['tek', 'konv', 'mod']),                        // SP 3.1.1 – 3.1.2 · BT ms 40, 43
      () => R4TQ.bidang(r4tRG),                                                  // SP 3.1.1 · BT ms 40
      () => R4TQ.jenis(r4tRG),                                                   // SP 3.1.2 · BT ms 42–43
      () => R4TQ.bs(r4tRG, R4TBS1)],                                             // SP 3.1.1 – 3.1.2 · BT ms 40–43
    s: [() => R4TQ.kep(r4tRG), () => R4TQ.pasang(r4tRG), () => R4TQ.guna(r4tRG)],   // SP 3.1.1 · BT ms 41; SP 3.1.2 · BT ms 42–43
    k: [() => R4TQ.k3a(r4tRG)]                                                   // SP 3.1.1 – 3.1.2 · BT ms 53
  },
  '3.1b': {
    m: [() => R4TQ.langkah(r4tRG),                                               // SP 3.1.3 – 3.1.5 · BT ms 53
      () => R4TQ.bs(r4tRG, R4TBS2),                                              // SP 3.1.3 – 3.1.5 · BT ms 45
      () => R4TQ.ukur(r4tRG),                                                    // SP 3.1.4 · BT ms 45
      () => R4TQ.label(r4tRG)],                                                  // SP 3.1.4 · BT ms 45
    s: [() => R4TQ.tind(r4tRG), () => R4TQ.beza(r4tRG), () => R4TQ.bil(r4tRG)],   // SP 3.1.5 · BT ms 31 (Bab 2); SP 3.1.3 · BT ms 45
    k: [() => R4TQ.k3b(r4tRG)]                                                   // SP 3.1.4 – 3.1.5 · BT ms 45, 53
  },
  '3.1c': {
    m: [() => R4TQ.kosm(r4tRG),                                                  // SP 3.1.6 · DSKP
      () => R4TQ.ba(r4tRG),                                                      // SP 3.1.6 · BT ms 51
      () => R4TQ.bs(r4tRG, R4TBS3),                                              // SP 3.1.6 – 3.1.8 · BT ms 51–52
      () => R4TQ.pensel(r4tRG)],                                                 // SP 3.1.7 · BT ms 51
    s: [() => R4TQ.koss(r4tRG), () => R4TQ.darab(r4tRG), () => R4TQ.bentang(r4tRG)],   // SP 3.1.6 · DSKP; SP 3.1.8 · BT ms 52
    k: [() => R4TQ.k3c(r4tRG)]                                                   // SP 3.1.6 – 3.1.8 · BT ms 51–52
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const r4tOff = {};
const r4tI = (g, i) => { if (r4tOff[g] == null || i === 0) r4tOff[g] = wri(0, 50); return i + r4tOff[g]; };
// 3.1a
WG.defn3a = i => R4TQ.defn(r4tRW, ['tek', 'konv', 'mod'], i);              // SP 3.1.1 – 3.1.2 · BT ms 40, 43
WG.bidang = i => R4TQ.bidang(r4tRW, r4tI('bidang', i));                    // SP 3.1.1 · BT ms 40
WG.jenis = i => R4TQ.jenis(r4tRW, r4tI('jenis', i));                       // SP 3.1.2 · BT ms 42–43
WG.bs1 = i => R4TQ.bs(r4tRW, R4TBS1, r4tI('bs1', i));                      // SP 3.1.1 – 3.1.2 · BT ms 40–43
WG.kep = i => R4TQ.kep(r4tRW, r4tI('kep', i));                             // SP 3.1.1 · BT ms 41
WG.pasang = i => R4TQ.pasang(r4tRW, r4tI('pasang', i));                    // SP 3.1.2 · BT ms 42–43
WG.guna = i => R4TQ.guna(r4tRW, r4tI('guna', i));                          // SP 3.1.2 · BT ms 42–43
WG.k3a = i => R4TQ.k3a(r4tRW, i);                                          // SP 3.1.1 – 3.1.2 · BT ms 53
// 3.1b
WG.langkah = i => R4TQ.langkah(r4tRW, r4tI('langkah', i));                 // SP 3.1.3 – 3.1.8 · BT ms 53
WG.bs2 = i => R4TQ.bs(r4tRW, R4TBS2, r4tI('bs2', i));                      // SP 3.1.3 – 3.1.5 · BT ms 45
WG.ukur = i => R4TQ.ukur(r4tRW, r4tI('ukur', i));                          // SP 3.1.4 · BT ms 45
WG.label = i => R4TQ.label(r4tRW, r4tI('label', i));                       // SP 3.1.4 · BT ms 45
WG.tind = i => R4TQ.tind(r4tRW, r4tI('tind', i));                          // SP 3.1.5 · BT ms 31 (Bab 2)
WG.beza = i => R4TQ.beza(r4tRW, i);                                        // SP 3.1.3 · BT ms 45
WG.bil = i => R4TQ.bil(r4tRW, i);                                          // SP 3.1.3 · BT ms 45
WG.k3b = i => R4TQ.k3b(r4tRW, i);                                          // SP 3.1.4 – 3.1.5 · BT ms 45, 53
// 3.1c
WG.kosm = i => R4TQ.kosm(r4tRW, r4tI('kosm', i));                          // SP 3.1.6 · DSKP
WG.ba = i => R4TQ.ba(r4tRW, r4tI('ba', i));                                // SP 3.1.6 · BT ms 51
WG.bs3 = i => R4TQ.bs(r4tRW, R4TBS3, r4tI('bs3', i));                      // SP 3.1.6 – 3.1.8 · BT ms 51–52
WG.pensel = i => R4TQ.pensel(r4tRW, i);                                    // SP 3.1.7 · BT ms 51
WG.koss = i => R4TQ.koss(r4tRW, r4tI('koss', i));                          // SP 3.1.6 · DSKP
WG.darab = i => R4TQ.darab(r4tRW, r4tI('darab', i));                       // SP 3.1.6 · DSKP
WG.bentang = i => R4TQ.bentang(r4tRW, i);                                  // SP 3.1.8 · BT ms 52
WG.k3c = i => R4TQ.k3c(r4tRW, i);                                          // SP 3.1.6 – 3.1.8 · BT ms 51–52

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '3.1a': [['m', 'defn3a', 3], ['m', 'bidang', 5], ['m', 'jenis', 6], ['m', 'bs1', 4], ['s', 'kep', 4], ['s', 'pasang', 3], ['s', 'guna', 2], ['k', 'k3a', 3]],
  '3.1b': [['m', 'langkah', 6], ['m', 'bs2', 5], ['m', 'ukur', 4], ['m', 'label', 3], ['s', 'tind', 5], ['s', 'beza', 2], ['s', 'bil', 2], ['k', 'k3b', 3]],
  '3.1c': [['m', 'kosm', 6], ['m', 'ba', 5], ['m', 'bs3', 4], ['m', 'pensel', 3], ['s', 'koss', 4], ['s', 'darab', 3], ['s', 'bentang', 2], ['k', 'k3c', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function r4tOpts(ans, cands) { const w = shuffle([...new Set(cands.filter(x => x !== ans))]).slice(0, 3); const opts = shuffle([ans, ...w]); return { opts, c: opts.indexOf(ans) }; }
const r4tMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const CQGEN = {
  tek: [                                                                                           // SP 3.1.1 – 3.1.2 · BT ms 40–43
    () => { const [x, b] = pick(R4TBIDANG); return r4tMcq(`${x} ialah contoh teknologi …`, r4tFigIkon('tek'), r4tOpts(vcap(b), R4TBIDANGN.map(vcap))); },
    () => { const [x, j] = pick(R4TALAT); return r4tMcq(`<b>${x}</b> ialah peralatan …`, r4tFigJenis(x), r4tOpts(vcap(j), ['Konvensional', 'Moden', 'Pertanian', 'Komunikasi'])); },
    () => { const [s, k] = pick(R4TSIT); return r4tMcq(`${s} Kepentingan teknologi ialah …`, r4tFigIkon('tek'), r4tOpts(R4TKEP[k], R4TKEP)); }
  ],
  lakar: [                                                                                         // SP 3.1.3 – 3.1.5 · BT ms 45, 53
    () => { const j = ri(0, 5); return r4tMcq('Namakan langkah bertanda <b>?</b>.', r4tFigLangkah(j), r4tOpts(R4TLANGKAH[j], R4TLANGKAH)); },
    () => { const [k, n, a] = pick(R4TUKUR); return r4tMcq(`Pada lakaran, ${n} ialah …`, r4tFigPlane(k), r4tOpts(a, ['15 cm', '8 cm', '6 cm', '10 cm', '12 cm'])); },
    () => { const [s, a] = pick(R4TTIND); return r4tMcq(`Menilai lakaran: "${s}" Tindakan yang sesuai ialah …`, r4tFigPlane(''), r4tOpts(a, ['Ubah', 'Kekalkan', 'Buang', 'Warnakan'])); }
  ],
  kos: [                                                                                           // SP 3.1.6 – 3.1.8 · DSKP, BT ms 51–52
    () => { const [x, k] = pick(R4TBA); return r4tMcq(`<b>${x}</b> ialah …`, r4tFigIkon('kos'), r4tOpts(k === 'Bahan' ? 'Bahan (dikira dalam kos)' : 'Alatan (tidak dikira)', ['Bahan (dikira dalam kos)', 'Alatan (tidak dikira)', 'Produk siap', 'Media pembentangan'])); },
    () => { const [p, b] = pick(R4TKOS), sum = b.reduce((a, x) => a + x[1], 0); return r4tMcq(`Jumlah kos bahan ${p} ialah …`, r4tFigKos(b.map(([x, s]) => [vcap(x), s])), r4tOpts(r4tRM(sum), [r4tRM(sum), r4tRM(sum + 50), r4tRM(sum - 50), r4tRM(sum + 100), r4tRM(sum - b[2][1])])); },
    () => Math.random() < .5 ? r4tMcq('Pembentangan produk melatih kemahiran …', r4tFigIkon('kos'), r4tOpts('Komunikasi', ['Komunikasi', 'Berlari', 'Menyanyi', 'Berenang']))
      : r4tMcq('Contoh teknologi moden untuk menghasilkan produk ialah …', r4tFigIkon('tek'), r4tOpts('Pen 3D', ['Pen 3D', 'Lesung batu', 'Tukul', 'Pisau']))
  ]
};
const CQT = { tek: 'Teknologi dan peralatan', lakar: 'Idea, lakaran dan penilaian', kos: 'Kos, hasil dan bentang' };
function r4tCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.tek;
  const k = L === 0 ? (Math.random() < .7 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) { return r4tCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return r4tCqMake(pick(pool.length ? pool : Object.keys(CQT)), level); }
