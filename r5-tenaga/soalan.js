'use strict';
/* =================== R5-TENAGA · SOALAN BAB 5 APLIKASI REKA BENTUK TEKNOLOGI KEJURUTERAAN (RBT Tahun 5, SK 5.1) ===================
   Latihan Kelas guna Math.random; Lembaran Kerja guna rawak berbenih (wri/wpick/WR) supaya bank sentiasa sama.
   Semua fakta ikut DSKP RBT KSSR Tahun 5 (SP 5.1.1 – 5.1.8) dan buku teks RBT Tahun 5 (BT ms 20 – 37).
   Soalan untuk murid 10–11 tahun: ayat pendek, satu idea setiap soalan. Nama global berawalan rt. */

/* =================== pembantu rawak =================== */
const rtRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const rtRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const rtShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rtAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);
const rtLow = s => s[0].toLowerCase() + s.slice(1);
const rtRM = v => 'RM' + v.toFixed(2);

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const rtT = (x, y, t, c = 'tx', z = 17, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const rtBox = (x, y, w, h, c, t, z = 15, tc = 'tx') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="2.5"/>` + (t ? String(t).split('\n').map((s, i, A) => rtT(x + w / 2, y + h / 2 + (i - (A.length - 1) / 2) * z * 1.2, s, tc, z)).join('') : '');
const rtLn = (x1, y1, x2, y2, c = 'mu', w = 3) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"/>`;
const rtArr = (x1, y1, x2, y2, c = 'mu') => { const a = Math.atan2(y2 - y1, x2 - x1), s = 10, p = k => `${(x2 + s * Math.cos(a + Math.PI + k)).toFixed(1)} ${(y2 + s * Math.sin(a + Math.PI + k)).toFixed(1)}`; return rtLn(x1, y1, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), c, 3) + `<path d="M${p(-.45)} L${x2} ${y2} L${p(.45)} Z" style="fill:var(--${c})"/>`; };
const rtSvg = (vb, inner, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;
function rtWrap(s, n) { const w = String(s).split(' '), out = []; let cur = ''; w.forEach(x => { if ((cur + ' ' + x).trim().length > n && cur) { out.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }); if (cur) out.push(cur); return out.slice(0, 3).join('\n'); }
const rtSun = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:color-mix(in srgb,var(--am) 25%,transparent);stroke:var(--am)" stroke-width="3"/>` + Array.from({ length: 8 }, (_, k) => { const t = k * Math.PI / 4; return rtLn((cx + (r + 6) * Math.cos(t)).toFixed(1), (cy + (r + 6) * Math.sin(t)).toFixed(1), (cx + (r + 16) * Math.cos(t)).toFixed(1), (cy + (r + 16) * Math.sin(t)).toFixed(1), 'am', 3); }).join('');
/* aliran / rajah blok; hide = indeks kotak '?' */
function rtFigAlir(list, hide, cols) {
  cols = cols || 3; const n = list.length, rows = Math.ceil(n / cols), bw = (430 - (cols - 1) * 16) / cols; let s = '';
  list.forEach((t, k) => { const x = 10 + (k % cols) * (bw + 16), y = 10 + Math.floor(k / cols) * 92; s += rtBox(x, y, bw, 70, k === hide ? 'pk' : ['am', 'tr', 'gr'][Math.floor(k / cols) % 3], k === hide ? '?' : rtWrap(t, cols > 3 ? 10 : 15), 12) + (k % cols < cols - 1 && k < n - 1 ? rtArr(x + bw + 2, y + 35, x + bw + 14, y + 35) : ''); });
  return rtSvg(`0 0 450 ${rows * 92 + 10}`, s, 'Aliran');
}
function rtFigIkon(k) {
  if (k === 'kipas') { let s = rtBox(60, 170, 330, 22, 'mu', '') + rtBox(250, 70, 40, 100, 'pu', '') + rtBox(220, 30, 100, 40, 'tr', '') + `<circle cx="170" cy="110" r="52" style="fill:color-mix(in srgb,var(--gr) 18%,transparent);stroke:var(--gr)" stroke-width="3"/>` + rtBox(200, 96, 50, 30, 'mu', '') + rtBox(330, 142, 40, 26, 'am', ''); return rtSvg('0 0 450 200', s + rtSun(410, 40, 20), 'Kipas solar'); }
  if (k === 'kos') return rtSvg('0 0 450 200', rtBox(20, 40, 190, 120, 'am', 'Harga seunit\n× kuantiti', 17) + rtArr(214, 100, 236, 100) + rtBox(240, 40, 190, 120, 'gr', 'Jumlah\n(RM)', 18), 'Anggaran kos');
  if (k === 'alat') return rtSvg('0 0 450 200', rtLn(110, 60, 280, 110, 'tx', 7) + rtLn(110, 150, 280, 100, 'tx', 7) + `<ellipse cx="320" cy="62" rx="38" ry="24" fill="none" style="stroke:var(--gr)" stroke-width="7"/><ellipse cx="320" cy="148" rx="38" ry="24" fill="none" style="stroke:var(--gr)" stroke-width="7"/>` + rtT(110, 186, 'Alatan', 'mu', 15), 'Alatan');
  if (k === 'fosil') return rtSvg('0 0 450 200', rtBox(40, 90, 170, 90, 'mu', 'Kilang', 16) + `<circle cx="90" cy="60" r="20" style="fill:var(--mu);opacity:.35"/><circle cx="130" cy="40" r="24" style="fill:var(--mu);opacity:.35"/>` + rtBox(250, 90, 170, 90, 'gr', 'Panel solar', 16) + rtSun(380, 45, 22), 'Bahan api fosil dan solar');
  return rtSvg('0 0 450 200', rtSun(80, 90, 40) + rtArr(150, 90, 200, 90) + rtBox(210, 50, 210, 80, 'tr', 'Tenaga boleh\nbaharu', 18), 'Tenaga boleh baharu');
}

/* =================== DATA (sumber: DSKP + buku teks) =================== */
// SP 5.1.1 · BT ms 22–23: [sumber, keterangan, cara]
const RTSUMBER = [
  ['Matahari', 'sumber tenaga utama; tenaganya dikenali sebagai tenaga solar', 'ditukarkan kepada tenaga elektrik dan tenaga haba'],
  ['Air', 'sumber yang berterusan membolehkan empangan dibina; tenaganya dikenali sebagai tenaga hidro', 'menjanakan tenaga elektrik melalui stesen jana kuasa hidroelektrik'],
  ['Angin', 'sumber alam yang tidak terhad dan sentiasa ada', 'tiupan angin yang kuat memutarkan kincir angin untuk menjana tenaga elektrik'],
  ['Geoterma', 'tenaga haba yang diperoleh daripada perut bumi', 'haba menghasilkan stim yang menggerakkan turbin untuk menjana tenaga elektrik'],
  ['Biojisim', 'bahan daripada reputan benda hidup seperti tumbuhan dan najis haiwan', 'digunakan untuk menghasilkan bahan api'],
  ['Ombak', 'ombak laut yang kuat', 'menjana tenaga elektrik melalui turbin di stesen jana kuasa']
];
// SP 5.1.1 – 5.1.2 · BT ms 22–24: [nama, jenis]
const RTJENIS = [['Cahaya matahari', 'Boleh baharu'], ['Angin', 'Boleh baharu'], ['Air', 'Boleh baharu'], ['Ombak', 'Boleh baharu'], ['Geoterma', 'Boleh baharu'], ['Biojisim', 'Boleh baharu'],
  ['Petroleum', 'Tidak boleh baharu'], ['Gas asli', 'Tidak boleh baharu'], ['Arang batu', 'Tidak boleh baharu']];
// SP 5.1.2 · BT ms 24–25: [kepentingan, huraian]
const RTPENTING = [['Mengurangkan penggunaan tenaga tidak boleh baharu', 'kurang menggunakan petroleum, gas asli dan arang batu'], ['Memberikan udara yang lebih bersih', 'tiada bahan tercemar dibebaskan seperti bahan api fosil'],
  ['Mengurangkan kesan rumah hijau', 'tenaga solar menggantikan bahan api fosil yang menyebabkan kesan rumah hijau'], ['Menjanakan peluang pekerjaan', 'contohnya jurutera solar dan jurutera elektrik']];
// SP 5.1.3 · BT ms 26
const RTBLOK = ['Cahaya matahari', 'Panel solar', 'Suis', 'Motor', 'Bilah kipas berpusing'];
// SP 5.1.4 · BT ms 29
const RTNILAI = [['Rupa', 'reka bentuk dan kedudukan bilah kipas, suis dan panel solar'], ['Ruang', 'ruang tapak, ruang panel solar dan ruang motor'], ['Saiz', 'saiz bilah kipas dan saiz panel solar'], ['Nilai', 'nilai warna dan gabungan bentuk']];
// SP 5.1.5 · BT ms 30–31
const RTALAT = [['Gunting serba guna', 'memotong bod lekap'], ['Pisau boleh laras', 'memotong bod impra'], ['Pensel', 'menanda'], ['Alas pemotong', 'melapik bahan yang dipotong dengan pisau'],
  ['Pelucut wayar', 'melucutkan penebat daripada wayar'], ['Pemutar skru Phillip', 'mengetatkan dan melonggarkan skru Phillip pada bongkah penyambung'], ['Pembaris keluli', 'mengukur dan memindahkan tanda jarak pada bahan projek']];
const RTBAHAN = [['Bod lekap', 'membuat bahagian tapak projek'], ['Bod impra', 'membuat bahagian badan projek'], ['Panel solar', 'menyerap cahaya matahari bagi menghasilkan tenaga elektrik atau haba'],
  ['Wayar', 'menghubungkan komponen elektrik dan mengalirkan arus elektrik'], ['Batang aiskrim', 'mengukuhkan bahagian tapak'], ['Suis', 'memutuskan dan menyambungkan litar elektrik'], ['Glu sentuh', 'mencantumkan kepingan bahan yang dipotong'],
  ['Bilah kipas', 'menggerakkan udara apabila disambungkan dengan motor'], ['Motor', 'menukarkan tenaga elektrik kepada tenaga kinetik'], ['Bongkah penyambung', 'menyambungkan dua wayar atau kaki komponen']];
// SP 5.1.6 · BT ms 32: [bahan, harga, kuantiti, unit]
const RTKOS = [['motor', 2.00, 1, 'unit'], ['bilah kipas lembut', 1.20, 1, 'unit'], ['panel solar', 5.80, 1, 'unit'], ['suis', 0.70, 1, 'unit']];
// SP 5.1.7 · BT ms 33–35
const RTLANGKAH = ['Mengukur dan menanda', 'Memotong', 'Memasang tapak', 'Memasang badan', 'Memasang komponen elektrik', 'Menyambungkan wayar', 'Melengkapkan projek', 'Menguji projek'];
// SP 5.1.8 · BT ms 36
const RTSEMAK = ['Perkenalkan ahli kumpulan', 'Perkenalkan produk', 'Tenaga boleh baharu yang dipilih', 'Alatan dan bahan yang digunakan', 'Lakaran yang dihasilkan', 'Cara menghasilkan produk', 'Kelebihan produk', 'Masalah semasa menghasilkan produk', 'Cara menyelesaikan masalah', 'Sesi soal jawab'];

/* =================== QV: bank cara tanya =================== */
const QV = {
  bs: [
    ({ s }) => ({ q: `Betul atau salah?<br>"${s}"` }),
    ({ s }) => ({ q: `Nyatakan sama ada pernyataan ini betul atau salah.<br>"${s}"` }),
    ({ s, ok }) => ({ q: `Tandakan (✓) jika betul atau (✗) jika salah.<br>"${s}"`, ans: ok ? '✓ Betul' : '✗ Salah' })
  ],
  fungsi: [
    ({ x }) => ({ q: `Apakah kegunaan <b>${rtLow(x)}</b> semasa membina kipas solar?` }),
    ({ x }) => ({ q: `Nyatakan kegunaan <b>${rtLow(x)}</b> dalam projek kipas solar.` }),
    ({ x }) => ({ q: `Dalam projek kipas solar, <b>${rtLow(x)}</b> digunakan untuk …` })
  ]
};

/* =================== pembina soalan =================== */
const RTQ = {};
RTQ.bs = (r, bank, i) => { const [s, ok, w] = rtAt(r, bank, i); return GEN_LQ('bs', { s, ok, ans: ok ? 'Betul' : 'Salah', work: [w] }); };
// ---------- 5.1a · SP 5.1.1 – 5.1.2 · BT ms 20 – 25
RTQ.defn = () => ({ q: 'Apakah maksud <b>tenaga boleh baharu</b>?', ans: 'Tenaga yang boleh dijanakan daripada sumber semula jadi secara berterusan.', work: ['Buku teks ms 22.'], fig: rtFigIkon('tbb') });
RTQ.sumber = (r, i) => { const [n, k] = rtAt(r, RTSUMBER, i); return { q: `Namakan sumber tenaga boleh baharu ini: <i>${k}</i>.`, ans: n, work: [`${n}: ${k} (buku teks ms 22–23).`], fig: rtFigIkon('tbb') }; };
RTQ.jenis = (r, i) => { const [n, j] = rtAt(r, RTJENIS, i); return { q: `Adakah <b>${rtLow(n)}</b> sumber tenaga boleh baharu atau tidak boleh baharu?`, ans: j, work: [j === 'Boleh baharu' ? `${n} ialah sumber semula jadi yang berterusan (buku teks ms 22–23).` : `${n} ialah tenaga tidak boleh baharu (buku teks ms 24).`] }; };
RTQ.cara = (r, i) => { const [n, , c] = rtAt(r, RTSUMBER, i); return { q: `Bagaimanakah tenaga dihasilkan daripada <b>${rtLow(n)}</b>?`, ans: vcap(c) + '.', work: [`Buku teks ms 22–23.`], fig: rtFigIkon('tbb') }; };
RTQ.penting = (r, i) => { const [p, h] = rtAt(r, RTPENTING, i); return { q: `Huraian: <i>${h}</i>. Apakah kepentingan tenaga boleh baharu yang dihuraikan?`, ans: p + '.', work: ['Empat kepentingan tenaga boleh baharu (buku teks ms 24–25).'], fig: rtFigIkon('fosil') }; };
const RTBS1 = [
  ['Cahaya matahari ialah sumber tenaga utama.', 1, 'Buku teks ms 22.'],
  ['Arang batu ialah sumber tenaga boleh baharu.', 0, 'Arang batu ialah tenaga tidak boleh baharu (ms 24).'],
  ['Tenaga daripada air di empangan dikenali sebagai tenaga hidro.', 1, 'Buku teks ms 22.'],
  ['Geoterma ialah tenaga haba daripada perut bumi.', 1, 'Buku teks ms 22.'],
  ['Biojisim berasal daripada reputan benda hidup.', 1, 'Buku teks ms 23.'],
  ['Penggunaan bahan api fosil menjadikan udara lebih bersih.', 0, 'Bahan api fosil menyebabkan pencemaran dan kesan rumah hijau (ms 24–25).'],
  ['Lampu solar menyimpan tenaga elektrik dalam bateri.', 1, 'Situasi buku teks ms 20.'],
  ['Angin ialah sumber alam yang terhad.', 0, 'Angin ialah sumber alam yang tidak terhad dan sentiasa ada (ms 23).']
];
RTQ.k1 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Bandingkan tenaga boleh baharu dengan tenaga tidak boleh baharu. Berikan <b>satu</b> contoh bagi setiap satu.', ans: 'Tenaga boleh baharu dijana daripada sumber semula jadi secara berterusan, contohnya cahaya matahari. Tenaga tidak boleh baharu akan habis, contohnya petroleum.', work: ['SP 5.1.1 · buku teks ms 22–24.'], fig: rtFigIkon('fosil') };
  if (j === 1) return { q: 'Sekolah kamu mahu memasang panel solar. Terangkan <b>dua</b> kebaikannya kepada alam sekitar.', ans: 'Udara lebih bersih kerana tiada bahan tercemar dibebaskan; mengurangkan kesan rumah hijau (dan mengurangkan penggunaan tenaga tidak boleh baharu).', work: ['SP 5.1.2 · buku teks ms 24–25. Situasi sekolah ialah contoh rekaan.'], fig: rtFigIkon('fosil') };
  return { q: 'Arif tinggal di tepi pantai yang sentiasa ada angin kuat dan ombak. Cadangkan <b>dua</b> sumber tenaga boleh baharu yang sesuai dan terangkan satu daripadanya.', ans: 'Angin dan ombak. Contoh: tiupan angin yang kuat memutarkan kincir angin untuk menjana tenaga elektrik.', work: ['SP 5.1.1 · buku teks ms 23, 37.'], fig: rtFigIkon('tbb') };
};
// ---------- 5.1b · SP 5.1.3 – 5.1.5 · BT ms 26 – 31
RTQ.blok = (r, i) => { const j = i == null ? r.i(0, 4) : i % 5; return { q: `Rajah blok kipas solar: namakan blok ke-${j + 1} yang bertanda <b>?</b>.`, ans: RTBLOK[j], work: ['Rajah blok: ' + RTBLOK.join(' → ') + ' (buku teks ms 26).'], fig: rtFigAlir(RTBLOK, j, 3), figAns: rtFigAlir(RTBLOK, -1, 3) }; };
RTQ.alat = (r, i) => { const [x, f] = rtAt(r, RTALAT, i); return GEN_LQ('fungsi', { x, ans: vcap(f) + '.', work: [`${x}: ${f} (buku teks ms 30).`] }, { fig: rtFigIkon('alat') }); };
RTQ.alatFor = (r, i) => { const [x, f] = rtAt(r, RTALAT, i); return { q: `Alatan manakah digunakan untuk <i>${f}</i>?`, ans: x, work: ['Buku teks ms 30.'], fig: rtFigIkon('alat') }; };
RTQ.bahan = (r, i) => { const [x, f] = rtAt(r, RTBAHAN, i); return { q: `Bahan manakah berfungsi untuk <i>${f}</i>?`, ans: x, work: [`${x}: ${f} (buku teks ms 31).`], fig: rtFigIkon('kipas') }; };
RTQ.nilai = (r, i) => { const [e, h] = rtAt(r, RTNILAI, i); return { q: `Semasa menilai lakaran kipas solar, <i>${h}</i> dinilai di bawah elemen apa?`, ans: e, work: ['Elemen penilaian: rupa, ruang, saiz, nilai (buku teks ms 29).'], fig: rtFigIkon('kipas') }; };
const RTBS2 = [
  ['Lakaran idea projek individu sekurang-kurangnya dua.', 1, 'Buku teks ms 27.'],
  ['Kipas solar ini boleh berfungsi di tempat gelap tanpa bateri.', 0, 'Kipas solar ini hanya berfungsi di bawah cahaya matahari (nota guru ms 29).'],
  ['Keluasan permukaan panel solar mempengaruhi jumlah tenaga elektrik yang dikeluarkan.', 1, 'Tahukah Kamu ms 26.'],
  ['Pisau boleh laras digunakan untuk memotong bod impra.', 1, 'Buku teks ms 30.']
];
RTQ.k2 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Lukis rajah blok kipas solar dan terangkan tugas <b>panel solar</b> dan <b>motor</b>.', ans: 'Cahaya matahari → panel solar → suis → motor → bilah kipas berpusing. Panel solar menukar cahaya matahari kepada tenaga elektrik; motor menukar tenaga elektrik kepada tenaga kinetik.', work: ['SP 5.1.3, 5.1.5 · buku teks ms 26, 31.'], fig: rtFigAlir(RTBLOK, -1, 3) };
  if (j === 1) return { q: 'Selepas dinilai, suis kipas solar dipindah ke tepi dan bilah kipas dibesarkan. Namakan elemen penilaian bagi <b>setiap</b> perubahan ini.', ans: 'Kedudukan suis: elemen rupa. Saiz bilah kipas: elemen saiz.', work: ['SP 5.1.4 · jadual penilaian buku teks ms 29.'], fig: rtFigIkon('kipas') };
  return { q: 'Kamu mahu melucutkan penebat wayar, kemudian menyambungkan dua wayar. Namakan alatan dan bahan yang diperlukan.', ans: 'Alatan: pelucut wayar (dan pemutar skru Phillip). Bahan: bongkah penyambung (dan wayar).', work: ['SP 5.1.5 · buku teks ms 30–31.'], fig: rtFigIkon('alat') };
};
// ---------- 5.1c · SP 5.1.6 – 5.1.8 · BT ms 32 – 36
RTQ.langkah = (r, i) => { const j = i == null ? r.i(0, 7) : i % 8; return { q: `Langkah membina kipas solar: namakan langkah ${'ABCDEFGH'[j]} yang bertanda <b>?</b>.`, ans: RTLANGKAH[j], work: ['Langkah A–H: ' + RTLANGKAH.join(' → ') + ' (buku teks ms 33–35).'], fig: rtFigAlir(RTLANGKAH, j, 4), figAns: rtFigAlir(RTLANGKAH, -1, 4) }; };
RTQ.semak = (r, i) => { const x = rtAt(r, RTSEMAK, i); return { q: `Betul atau salah? "<i>${x}</i>" ialah satu perkara dalam senarai semak pembentangan produk.`, ans: 'Betul', work: ['Senarai semak pembentangan (buku teks ms 36).'] }; };
const RTBS3 = [
  ['Jumlah anggaran kos kipas solar dalam buku teks ialah RM13.90.', 1, 'Jadual kos ms 32.'],
  ['Kutub positif dan negatif motor dan panel solar mesti sama.', 1, 'Amaran ms 34.'],
  ['Bilah kipas yang selamat diperbuat daripada logam tajam.', 0, 'Bilah kipas daripada plastik atau bahan lembut (ms 34).'],
  ['Kipas solar tidak berpusing di kawasan lindung cahaya matahari.', 1, 'Ujian projek ms 35.'],
  ['Semasa membentang, kita perlu bertutur dengan sederhana dan suara jelas.', 1, 'Buku teks ms 36.'],
  ['Menguji projek ialah langkah pertama membina kipas solar.', 0, 'Menguji projek ialah langkah H, langkah terakhir (ms 35).']
];
RTQ.kos = (r, i) => {
  const S = [...RTKOS.map(([b, h, k, u]) => [`Harga ${b} ialah ${rtRM(h)} se${u}. Projek guna <b>${k} ${u}</b>. Berapakah kosnya?`, h * k, `${rtRM(h)} × ${k} = ${rtRM(h * k)}`]),
    ['Bongkah penyambung RM1.20 untuk 12 slot. Projek guna <b>3 slot</b>. Berapakah kosnya?', 0.30, 'RM1.20 ÷ 12 = RM0.10 seslot; RM0.10 × 3 = RM0.30'],
    ['Panel solar RM5.80 seunit. Kelas mahu membina <b>5</b> kipas solar. Berapakah kos panel solar?', 29.00, 'RM5.80 × 5 = RM29.00 (contoh rekaan)'],
    ['Kos sebuah kipas solar ialah RM13.90. Berapakah kos untuk <b>2</b> buah kipas solar?', 27.80, 'RM13.90 × 2 = RM27.80 (contoh rekaan)']];
  const [q, v, w] = rtAt(r, S, i); return { q, ans: rtRM(Math.round(v * 100) / 100), work: [w, 'Jadual kos buku teks ms 32.'], fig: rtFigIkon('kos') };
};
RTQ.sebab = (r, i) => {
  const S = [['Mengapakah kos glu sentuh hanya RM0.20 walaupun harganya RM3.80 seunit?', 'Kerana hanya sebahagian glu sentuh digunakan untuk satu projek.', 'Soalan STEM ms 32.'],
    ['Mengapakah pisau boleh laras perlu digunakan di atas alas pemotong?', 'Alas pemotong melapik bahan yang dipotong supaya kerja lebih selamat.', 'Buku teks ms 30.'],
    ['Mengapakah bilah kipas solar tidak berpusing di kawasan lindung?', 'Panel solar tidak menerima cahaya matahari, jadi tiada tenaga elektrik untuk motor.', 'Ujian projek ms 35.'],
    ['Apakah satu cara menjimatkan kos bahan kipas solar?', 'Contoh: guna bahan kitar semula atau bandingkan harga melalui katalog dan pembelian dalam talian.', 'Nota guru ms 31–32.']];
  const [q, a, w] = rtAt(r, S, i); return { q, ans: a, work: [w] };
};
RTQ.k3 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Kira kos: motor RM2.00, bilah kipas RM1.20, panel solar RM5.80 dan suis RM0.70 (1 unit setiap satu).', ans: 'RM2.00 + RM1.20 + RM5.80 + RM0.70 = RM9.70', work: ['SP 5.1.6 · jadual kos buku teks ms 32.'], fig: rtFigIkon('kos') };
  if (j === 1) return { q: 'Kipas solar Mei Ling tidak berpusing walaupun di bawah cahaya matahari. Cadangkan <b>dua</b> perkara yang perlu disemak.', ans: 'Sambungan wayar; kutub positif dan negatif motor dan panel solar (mesti sama); suis dihidupkan.', work: ['SP 5.1.7 · buku teks ms 34–35. Nama Mei Ling ialah contoh rekaan; jawapan cadangan guru.'], fig: rtFigIkon('kipas') };
  return { q: 'Susun langkah membina kipas solar: (a) memasang badan; (b) memotong; (c) menguji projek; (d) mengukur dan menanda; (e) menyambungkan wayar.', ans: '(d) → (b) → (a) → (e) → (c)', work: ['SP 5.1.7 · langkah A–H buku teks ms 33–35.'], fig: rtFigAlir(RTLANGKAH, -1, 4) };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '5.1a': {
    m: [() => RTQ.sumber(rtRG), () => RTQ.jenis(rtRG), () => RTQ.defn(), () => RTQ.bs(rtRG, RTBS1)],     // SP 5.1.1 · BT ms 22–24
    s: [() => RTQ.penting(rtRG), () => RTQ.cara(rtRG)],                                                // SP 5.1.1 – 5.1.2 · BT ms 22–25
    k: [() => RTQ.k1(rtRG)]                                                                         // SP 5.1.1 – 5.1.2 · BT ms 22–25, 37
  },
  '5.1b': {
    m: [() => RTQ.blok(rtRG), () => RTQ.alat(rtRG), () => RTQ.nilai(rtRG), () => RTQ.bs(rtRG, RTBS2)],    // SP 5.1.3 – 5.1.5 · BT ms 26–31
    s: [() => RTQ.bahan(rtRG), () => RTQ.alatFor(rtRG)],                                               // SP 5.1.5 · BT ms 30–31
    k: [() => RTQ.k2(rtRG)]                                                                         // SP 5.1.3 – 5.1.5 · BT ms 26–31
  },
  '5.1c': {
    m: [() => RTQ.langkah(rtRG), () => RTQ.semak(rtRG), () => RTQ.bs(rtRG, RTBS3)],                     // SP 5.1.6 – 5.1.8 · BT ms 32–36
    s: [() => RTQ.kos(rtRG), () => RTQ.sebab(rtRG)],                                                   // SP 5.1.6 – 5.1.7 · BT ms 30–35
    k: [() => RTQ.k3(rtRG)]                                                                         // SP 5.1.6 – 5.1.7 · BT ms 32–35
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const rtOff = {};
const rtI = (g, i) => { if (rtOff[g] == null || i === 0) rtOff[g] = wri(0, 50); return i + rtOff[g]; };
// 5.1a
WG.sumber = i => RTQ.sumber(rtRW, rtI('sumber', i));       // SP 5.1.1 · BT ms 22–23
WG.jenis = i => RTQ.jenis(rtRW, rtI('jenis', i));          // SP 5.1.1 · BT ms 22–24
WG.defn = () => RTQ.defn();                                // SP 5.1.1 · BT ms 22
WG.bs1 = i => RTQ.bs(rtRW, RTBS1, rtI('bs1', i));          // SP 5.1.1 – 5.1.2 · BT ms 20–25
WG.penting = i => RTQ.penting(rtRW, i);                    // SP 5.1.2 · BT ms 24–25
WG.cara = i => RTQ.cara(rtRW, rtI('cara', i));             // SP 5.1.1 · BT ms 22–23
WG.k1 = i => RTQ.k1(rtRW, i);                              // SP 5.1.1 – 5.1.2 · BT ms 22–25, 37
// 5.1b
WG.blok = i => RTQ.blok(rtRW, i);                          // SP 5.1.3 · BT ms 26
WG.alat = i => RTQ.alat(rtRW, rtI('alat', i));             // SP 5.1.5 · BT ms 30
WG.nilai = i => RTQ.nilai(rtRW, i);                        // SP 5.1.4 · BT ms 29
WG.bs2 = i => RTQ.bs(rtRW, RTBS2, rtI('bs2', i));          // SP 5.1.3 – 5.1.5 · BT ms 26–30
WG.bahan = i => RTQ.bahan(rtRW, rtI('bahan', i));          // SP 5.1.5 · BT ms 31
WG.alatFor = i => RTQ.alatFor(rtRW, rtI('alatFor', i));    // SP 5.1.5 · BT ms 30
WG.k2 = i => RTQ.k2(rtRW, i);                              // SP 5.1.3 – 5.1.5 · BT ms 26–31
// 5.1c
WG.langkah = i => RTQ.langkah(rtRW, i);                    // SP 5.1.7 · BT ms 33–35
WG.semak = i => RTQ.semak(rtRW, rtI('semak', i));          // SP 5.1.8 · BT ms 36
WG.bs3 = i => RTQ.bs(rtRW, RTBS3, rtI('bs3', i));          // SP 5.1.6 – 5.1.8 · BT ms 32–36
WG.kos = i => RTQ.kos(rtRW, rtI('kos', i));                // SP 5.1.6 · BT ms 32
WG.sebab = i => RTQ.sebab(rtRW, i);                        // SP 5.1.6 – 5.1.7 · BT ms 30–35
WG.k3 = i => RTQ.k3(rtRW, i);                              // SP 5.1.6 – 5.1.7 · BT ms 32–35

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '5.1a': [['m', 'sumber', 6], ['m', 'jenis', 6], ['m', 'defn', 1], ['m', 'bs1', 5], ['s', 'penting', 4], ['s', 'cara', 5], ['k', 'k1', 3]],
  '5.1b': [['m', 'blok', 5], ['m', 'alat', 7], ['m', 'nilai', 4], ['m', 'bs2', 2], ['s', 'bahan', 6], ['s', 'alatFor', 3], ['k', 'k2', 3]],
  '5.1c': [['m', 'langkah', 8], ['m', 'semak', 6], ['m', 'bs3', 4], ['s', 'kos', 6], ['s', 'sebab', 3], ['k', 'k3', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function rtOpts(ans, cands) { const w = shuffle([...new Set(cands.filter(x => x !== ans))]).slice(0, 3); const opts = shuffle([ans, ...w]); return { opts, c: opts.indexOf(ans) }; }
const rtMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const CQGEN = {
  sumber: [                                                                                    // SP 5.1.1 · BT ms 22–24
    () => { const [n, j] = pick(RTJENIS); return rtMcq(`<b>${n}</b> ialah sumber tenaga …`, rtFigIkon('tbb'), rtOpts(j, ['Boleh baharu', 'Tidak boleh baharu', 'Tiruan', 'Buatan kilang'])); },
    () => { const [n, k] = pick(RTSUMBER); return rtMcq(`Sumber tenaga boleh baharu: <i>${k}</i>.`, rtFigIkon('tbb'), rtOpts(n, RTSUMBER.map(x => x[0]))); },
    () => Math.random() < .5 ? rtMcq('Tenaga boleh baharu dijanakan daripada sumber semula jadi secara …', rtFigIkon('tbb'), rtOpts('Berterusan', ['Berterusan', 'Sekali sahaja', 'Terhad', 'Tiruan']))
      : rtMcq('Stesen jana kuasa di empangan dikenali sebagai stesen …', rtFigIkon('tbb'), rtOpts('Hidroelektrik', ['Hidroelektrik', 'Geoterma', 'Biojisim', 'Arang batu']))
  ],
  penting: [                                                                                   // SP 5.1.2 · BT ms 24–25
    () => rtMcq('Tenaga boleh baharu mengurangkan penggunaan …', rtFigIkon('fosil'), rtOpts(pick(['Petroleum', 'Gas asli', 'Arang batu']), ['Cahaya matahari', 'Angin', 'Ombak', 'Air'])),
    () => { const [p, h] = pick(RTPENTING); return rtMcq(`<i>${vcap(h)}</i>. Ini menunjukkan kepentingan …`, rtFigIkon('fosil'), rtOpts(p, RTPENTING.map(x => x[0]))); },
    () => Math.random() < .5 ? rtMcq('Contoh peluang pekerjaan dalam bidang tenaga boleh baharu ialah …', rtFigIkon('fosil'), rtOpts('Jurutera solar', ['Jurutera solar', 'Tukang masak', 'Pemandu teksi', 'Penjual buku']))
      : rtMcq('Penggunaan bahan api fosil menyebabkan …', rtFigIkon('fosil'), rtOpts('Kesan rumah hijau', ['Kesan rumah hijau', 'Udara lebih bersih', 'Hujan berhenti', 'Air laut bertambah tawar']))
  ],
  kipas: [                                                                                     // SP 5.1.3 – 5.1.5 · BT ms 26–31
    () => { const j = ri(0, 4); return rtMcq('Rajah blok kipas solar: blok bertanda <b>?</b> ialah …', rtFigAlir(RTBLOK, j, 3), rtOpts(RTBLOK[j], RTBLOK)); },
    () => { const [x, f] = pick(RTBAHAN); return rtMcq(`Bahan untuk <i>${f}</i> ialah …`, rtFigIkon('kipas'), rtOpts(x, RTBAHAN.map(b => b[0]))); },
    () => { const [x, f] = pick(RTALAT); return rtMcq(`Alatan untuk <i>${f}</i> ialah …`, rtFigIkon('alat'), rtOpts(x, RTALAT.map(a => a[0]))); }
  ],
  bina: [                                                                                      // SP 5.1.6 – 5.1.8 · BT ms 32–36
    () => { const j = ri(0, 7); return rtMcq(`Langkah ${'ABCDEFGH'[j]} membina kipas solar ialah …`, rtFigAlir(RTLANGKAH, j, 4), rtOpts(RTLANGKAH[j], RTLANGKAH)); },
    () => Math.random() < .5 ? rtMcq('Jumlah anggaran kos kipas solar dalam buku teks ialah …', rtFigIkon('kos'), rtOpts('RM13.90', ['RM13.90', 'RM3.55', 'RM5.80', 'RM20.00']))
      : rtMcq('Bongkah penyambung RM1.20 untuk 12 slot. Kos 3 slot ialah …', rtFigIkon('kos'), rtOpts('RM0.30', ['RM0.30', 'RM3.60', 'RM1.20', 'RM0.10'])),
    () => Math.random() < .5 ? rtMcq('Di kawasan lindung cahaya matahari, bilah kipas solar …', rtFigIkon('kipas'), rtOpts('Tidak berpusing', ['Tidak berpusing', 'Berpusing laju', 'Berbunyi', 'Menyala']))
      : rtMcq('Kutub positif dan negatif motor dan panel solar mesti …', rtFigIkon('kipas'), rtOpts('Sama', ['Sama', 'Terbalik', 'Dipotong', 'Dibiarkan']))
  ]
};
const CQT = { sumber: 'Sumber tenaga boleh baharu', penting: 'Kepentingan tenaga boleh baharu', kipas: 'Kipas solar: lakar, alatan dan bahan', bina: 'Kos, bina dan bentang' };
function rtCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.sumber;
  const k = L === 0 ? (Math.random() < .7 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) { return rtCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return rtCqMake(pick(pool.length ? pool : Object.keys(CQT)), level); }
