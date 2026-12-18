'use strict';
/* =================== PROMOSAJI · SOALAN PROJEK 2 PROMO SAJI (Teknologi dan Digital Tingkatan 1) ===================
   Soalan konsep daripada bank tetap (fakta DSKP + buku teks), ditambah soalan kiraan kos bahan (SP 2.2.4).
   Latihan Kelas guna Math.random, Lembaran Kerja guna rawak berbenih (wri/wpick/WR) supaya bank sentiasa sama.
   Rujukan: setiap templat diberi komen // SP x.x.x · BT ms N (ms = halaman bercetak buku teks TnD T1).
   Nama global berawalan pz supaya tidak bertembung dengan teras. */

/* =================== pembantu rawak =================== */
const pzRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const pzRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const pzShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pzAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);       // indeks tetap (Lembaran) atau rawak
const pzDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1]);
const pzRM = v => 'RM' + v.toFixed(2);

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const pzT = (x, y, t, c = 'tx', z = 18, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const pzBox = (x, y, w, h, c, t, z = 17, tc = 'tx') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="2.5"/>` + (t ? String(t).split('\n').map((s, i, A) => pzT(x + w / 2, y + h / 2 + (i - (A.length - 1) / 2) * z * 1.2, s, tc, z)).join('') : '');
const pzSvg = (vb, inner, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;
const pzP = (d, c, f = 14, w = 3) => `<path d="${d}" style="fill:${f ? `color-mix(in srgb,var(--${c}) ${f}%,transparent)` : 'none'};stroke:var(--${c})" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const pzC = (cx, cy, r, c, f = 14, w = 3) => `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:color-mix(in srgb,var(--${c}) ${f}%,transparent);stroke:var(--${c})" stroke-width="${w}"/>`;

/* Pinggan Suku-Suku Separuh; tanya = bahagian yang ditanda ? (0 separuh, 1 suku atas, 2 suku bawah) */
function pzFigPinggan(tanya = -1) {
  const cx = 200, cy = 150, r = 110, L = ['Sayur &amp; buah', 'Karbohidrat', 'Protein'], F = ['½', '¼', '¼'];
  let s = pzC(cx, cy, r + 14, 'mu', 6) + pzP(`M${cx} ${cy}V${cy - r}A${r} ${r} 0 0 0 ${cx} ${cy + r}Z`, 'gr', 30) + pzP(`M${cx} ${cy}H${cx + r}A${r} ${r} 0 0 0 ${cx} ${cy - r}Z`, 'am', 30) + pzP(`M${cx} ${cy}V${cy + r}A${r} ${r} 0 0 0 ${cx + r} ${cy}Z`, 'pk', 30);
  const P = [[cx - 55, cy], [cx + 52, cy - 52], [cx + 52, cy + 48]];
  P.forEach(([x, y], k) => { s += pzT(x, y - 12, F[k], 'tx', 24) + pzT(x, y + 14, tanya === k ? '?' : L[k], tanya === k ? 'am' : 'tx', tanya === k ? 24 : 13); });
  return pzSvg('0 0 400 300', s, 'Pinggan Suku-Suku Separuh');
}
/* ikon ringkas untuk kad soalan */
function pzIkon(k) {
  const lab = { nutrien: 'Nutrien', ciri: 'Ciri makanan sihat', selamat: 'Keselamatan makanan', sanitasi: 'Sanitasi makanan', menu: 'Menu makanan sihat', alat: 'Peralatan dapur', kos: 'Kos bahan', etika: 'Etika digital', media: 'Media kreatif digital', sedia: 'Kit Dapur Sihat', sandwic: 'Sandwic telur', hidang: 'Hidangan kreatif', promosi: 'Bahan promosi', ai: 'Kecerdasan buatan', prompt: 'Prompt', maklum: 'Maklum balas', analisis: 'Analisis maklum balas' }[k] || '';
  let g = '';
  if (k === 'nutrien' || k === 'ciri' || k === 'menu') g = pzC(200, 100, 70, 'mu', 6) + pzP('M200 100V30A70 70 0 0 0 200 170Z', 'gr', 30) + pzP('M200 100H270A70 70 0 0 0 200 30Z', 'am', 30) + pzP('M200 100V170A70 70 0 0 0 270 100Z', 'pk', 30);
  else if (k === 'selamat') g = pzP('M200 30 L260 52 L260 112 Q260 158 200 180 Q140 158 140 112 L140 52Z', 'tr', 20, 4) + pzP('M176 106 L194 124 L226 88', 'gr', 0, 6);
  else if (k === 'sanitasi' || k === 'sedia') g = `<rect x="140" y="80" width="120" height="80" rx="26" style="fill:color-mix(in srgb,var(--gr) 20%,transparent);stroke:var(--gr)" stroke-width="4"/>` + pzC(165, 60, 12, 'tr', 0) + pzC(200, 44, 9, 'tr', 0) + pzC(236, 58, 15, 'tr', 0);
  else if (k === 'sandwic' || k === 'hidang') g = pzP('M110 90 Q200 30 290 90 L290 104 L110 104Z', 'am', 35) + pzP('M104 114 Q140 98 176 114 Q212 130 248 114 Q280 100 296 114', 'gr', 0, 7) + `<rect x="112" y="122" width="176" height="18" rx="8" style="fill:color-mix(in srgb,var(--am) 25%,transparent);stroke:var(--am)" stroke-width="3"/>` + pzC(150, 152, 11, 'rd', 40) + pzC(200, 152, 11, 'rd', 40) + pzC(250, 152, 11, 'rd', 40) + `<rect x="110" y="166" width="180" height="20" rx="8" style="fill:color-mix(in srgb,var(--am) 35%,transparent);stroke:var(--am)" stroke-width="3"/>`;
  else if (k === 'alat') g = pzP('M160 40 V170 M146 40 V80 Q160 96 174 80 V40', 'tr', 0, 6) + pzP('M240 170 V100 M240 100 Q214 70 240 36 Q266 70 240 100', 'pa', 18, 5);
  else if (k === 'kos') g = pzC(200, 105, 70, 'am', 20, 5) + pzT(200, 105, 'RM', 'am', 40, 'middle', 800);
  else if (k === 'etika') g = pzC(200, 105, 70, 'pa', 14, 5) + pzT(200, 108, '©', 'pa', 80, 'middle', 800);
  else if (k === 'media' || k === 'promosi') g = `<rect x="160" y="24" width="80" height="150" rx="14" style="fill:color-mix(in srgb,var(--tr) 12%,transparent);stroke:var(--tr)" stroke-width="4"/>` + pzP('M188 76 V122 L222 99Z', 'am', 80, 2);
  else if (k === 'ai' || k === 'prompt') g = `<rect x="140" y="45" width="120" height="120" rx="16" style="fill:color-mix(in srgb,var(--pu) 16%,transparent);stroke:var(--pu)" stroke-width="4"/>` + [0, 1, 2].map(j => pzP(`M${165 + j * 35} 30V45M${165 + j * 35} 165V180M125 ${70 + j * 35}H140M260 ${70 + j * 35}H275`, 'pu', 0, 4)).join('') + pzT(200, 105, k === 'ai' ? 'AI' : '&gt;_', 'pu', 36, 'middle', 800);
  else if (k === 'maklum') g = `<rect x="110" y="30" width="150" height="60" rx="16" style="fill:color-mix(in srgb,var(--gr) 16%,transparent);stroke:var(--gr)" stroke-width="3"/><rect x="150" y="110" width="150" height="60" rx="16" style="fill:color-mix(in srgb,var(--am) 16%,transparent);stroke:var(--am)" stroke-width="3"/>` + pzT(185, 60, '★★★★', 'gr', 22) + pzT(225, 140, '…', 'am', 30);
  else g = [[130, 90], [180, 50], [230, 120], [280, 70]].map(([x, h]) => `<rect x="${x - 18}" y="${180 - h}" width="36" height="${h}" rx="5" style="fill:color-mix(in srgb,var(--tr) 30%,transparent);stroke:var(--tr)" stroke-width="3"/>`).join('') + pzP('M100 180 H310', 'mu', 0, 3);
  return pzSvg('0 0 400 240', g + pzT(200, 218, lab, 'mu', 17, 'middle', 700), lab);
}
/* jadual kiraan kos satu bahan; show = tunjuk jawapan */
function pzFigKos(b, show) {
  const R = [['Harga runcit', pzRM(b.harga) + ' / ' + b.pek + ' ' + b.u], ['Harga seunit', show ? pzRM(b.seunit) + ' / ' + b.u : '?'], ['Kuantiti resipi', b.q + ' ' + b.u], ['Kos bahan', show ? pzRM(b.kos) : '?']];
  let s = pzT(200, 22, b.nama, 'pa', 20);
  R.forEach(([a, v], k) => { const y = 44 + k * 50; s += pzBox(20, y, 170, 42, 'mu', a, 15) + pzBox(200, y, 180, 42, v === '?' ? 'am' : 'pa', v, 16); });
  return pzSvg('0 0 400 250', s, 'Jadual kiraan kos bahan');
}
/* langkah sandwic: hide = indeks langkah ditanda ? */
function pzFigLangkah(L, hide = -1, col = 'pk') {
  let s = '';
  L.forEach((v, k) => { const y = 8 + k * 46; s += pzBox(40, y, 330, 38, k === hide ? 'am' : col, k === hide ? '?' : v, 15) + pzT(22, y + 19, k + 1, 'mu', 16); });
  return pzSvg(`0 0 400 ${16 + L.length * 46}`, s, 'Urutan langkah');
}

/* =================== DATA (DSKP + buku teks) =================== */
// SP 2.1.1 · BT ms 65
const PZNUT = [
  ['Karbohidrat', 'sumber tenaga utama kepada badan', ['nasi', 'roti', 'mi', 'ubi', 'bijirin']],
  ['Protein', 'menyokong pertumbuhan dan membaiki tisu badan yang rosak', ['ikan', 'ayam', 'telur', 'daging']],
  ['Lemak', 'membekalkan tenaga dan melindungi organ dalaman', ['minyak', 'kacang tanah', 'mentega']],
  ['Vitamin', 'mengekalkan kesihatan yang baik', ['buah-buahan', 'sayur-sayuran']],
  ['Mineral', 'mengawal atur proses-proses badan', ['susu', 'ikan', 'sayur-sayuran', 'kekacang']],
  ['Serat', 'membantu sistem pencernaan dan mencegah sembelit', ['buah-buahan', 'sayur-sayuran', 'bijirin']],
  ['Air', 'membantu pencernaan dan mengekalkan hidrasi', ['air kosong']]
];
const PZNUTN = PZNUT.map(x => x[0]);
// makanan → nutrien utama (pilihan jawapan hanya Karbohidrat/Protein/Lemak/Air supaya tiada jawapan bertindih) · BT ms 65
const PZMAK = [['Nasi', 'Karbohidrat'], ['Roti', 'Karbohidrat'], ['Mi', 'Karbohidrat'], ['Ubi', 'Karbohidrat'], ['Ayam', 'Protein'], ['Telur', 'Protein'], ['Daging', 'Protein'], ['Minyak', 'Lemak'], ['Mentega', 'Lemak'], ['Kacang tanah', 'Lemak'], ['Air kosong', 'Air']];
const PZMAKO = ['Karbohidrat', 'Protein', 'Lemak', 'Air'];
// SP 2.1.3 · BT ms 66 (contoh situasi daripada dek guru 2.1)
const PZCIRI = [
  ['Pelbagai', 'pengambilan pelbagai jenis makanan setiap hari', 'Amir menukar lauk setiap hari: ikan, ayam, telur dan tauhu.'],
  ['Mencukupi', 'membekalkan tenaga, nutrien dan serat yang lengkap mengikut keperluan setiap individu', 'Atlet sekolah makan lebih banyak kerana memerlukan lebih tenaga.'],
  ['Seimbang', 'gabungan makanan yang membekalkan keseimbangan nutrien yang sesuai', 'Siti mengisi pinggannya mengikut konsep Suku-Suku Separuh.'],
  ['Sederhana', 'pengambilan makanan dalam kuantiti yang betul untuk mengekalkan berat badan yang ideal', 'Ravi mengambil nasi secukupnya dan tidak menambah berulang kali.']
];
// SP 2.1.4 · BT ms 68
const PZCEMAR = [['Serpihan kaca dalam sup', 'Fizikal'], ['Rambut dalam nasi', 'Fizikal'], ['Kuku dalam makanan', 'Fizikal'], ['Cebisan plastik dalam kuih', 'Fizikal'],
  ['Racun perosak pada sayur', 'Kimia'], ['Sisa bahan pencuci pada pinggan', 'Kimia'], ['Logam berat dalam makanan', 'Kimia'],
  ['Bakteria daripada tangan yang kotor', 'Biologi'], ['Virus dalam makanan', 'Biologi'], ['Parasit dalam daging', 'Biologi']];
const PZCEMARN = ['Fizikal', 'Kimia', 'Biologi'];
// SP 2.1.4 · BT ms 69
const PZSANI = [
  ['Kebersihan diri pengendali makanan', 'penjagaan kebersihan tubuh badan, kekemasan pakaian dan tahap kesihatan yang baik'],
  ['Kebersihan premis dan peralatan', 'menjaga kebersihan dapur dan peralatan, pengasingan alat dan pengendalian sisa yang betul'],
  ['Kawalan serangga dan perosak', 'mencegah kehadiran serangga dan perosak untuk mengekalkan persekitaran yang bersih'],
  ['Kaedah pengendalian makanan', 'memasak dengan sempurna, mengelakkan pencemaran silang, suhu penyimpanan yang betul, bahan mentah segar dan air bersih']
];
const PZDEF = {
  sihat: 'makanan yang segar dan lengkap yang diperoleh daripada semua nutrien makanan tanpa mengandungi lemak, kolesterol, gula dan garam yang berlebihan',   // SP 2.1.1 · BT ms 64
  selamat: 'makanan yang bebas daripada semua bahaya, sama ada kronik atau akut, yang boleh memudaratkan kesihatan pengguna',                                 // SP 2.1.2 · BT ms 68
  sanitasi: 'semua langkah yang diperlukan untuk memastikan keselamatan, kebersihan dan kualiti makanan pada setiap peringkat, daripada pengeluaran sehingga dimakan oleh pengguna', // SP 2.1.2 · BT ms 69
  hakcipta: 'tanggungjawab moral dan perundangan untuk menghormati hak eksklusif pencipta terhadap karya digital mereka',                                    // SP 2.2.5 · BT ms 79
  ai: 'teknologi yang membolehkan komputer melakukan tugas yang biasanya memerlukan kebijaksanaan manusia, seperti mengenal pasti corak, memahami maklumat, membuat ramalan dan memberikan cadangan', // SP 2.4.1 · BT ms 162
  prompt: 'arahan atau soalan yang diberikan oleh pengguna kepada sistem AI untuk melaksanakan sesuatu tugas',                                                // SP 2.4.1 · BT ms 164
  maklum: 'proses mendapatkan pandangan, komen atau penilaian daripada sasaran pengguna'                                                                   // SP 2.5.1 · BT ms 96
};
const PZDEFN = { sihat: 'Makanan sihat', selamat: 'Keselamatan makanan', sanitasi: 'Sanitasi makanan', hakcipta: 'Hak cipta', ai: 'Kecerdasan buatan', prompt: 'Prompt', maklum: 'Mengumpul maklum balas pengguna' };
const PZDEFK = { sihat: 'nutrien', selamat: 'selamat', sanitasi: 'sanitasi', hakcipta: 'etika', ai: 'ai', prompt: 'prompt', maklum: 'maklum' };
const PZDEFSP = { sihat: '2.1.1', selamat: '2.1.2', sanitasi: '2.1.2', hakcipta: '2.2.5', ai: '2.4.1', prompt: '2.4.1', maklum: '2.5.1' };

// SP 2.2.1 · BT ms 71: menu sihat sehari
const PZMENU = [['Sandwic telur (sarapan)', 'Roti', 'Telur', 'Salad, timun dan tomato'], ['Nasi ayam dengan sayur kukus (tengah hari)', 'Nasi', 'Ayam', 'Sayur kukus'], ['Nasi dengan ikan bakar dan ulam-ulaman (malam)', 'Nasi', 'Ikan bakar', 'Ulam-ulaman']];
// SP 2.2.1 · BT ms 72 (contoh situasi daripada dek guru 2.2)
const PZFAKTOR = [
  ['Sensitiviti agama', 'menghormati kepercayaan dan peraturan makanan setiap agama', 'Kumpulan memastikan semua bahan halal untuk rakan Muslim.'],
  ['Sensitiviti budaya', 'menghormati adat dan amalan masyarakat dalam pemilihan makanan', 'Kumpulan menghormati adat makan masyarakat rakan sekelas.'],
  ['Lokaliti', 'pemilihan bahan mengikut lokaliti supaya makanan lebih segar dan mudah diperoleh', 'Kumpulan membeli ikan segar dari pasar berhampiran sekolah.'],
  ['Kegemaran atau cita rasa individu', 'meningkatkan kenikmatan semasa makan dan membantu amalan pemakanan sihat secara tekal', 'Kumpulan memilih menu yang disukai oleh ahli kumpulan.'],
  ['Keperluan nutrisi', 'memastikan menu mengandungi nutrien yang mencukupi dan seimbang', 'Kumpulan memastikan menu ada karbohidrat, protein dan sayur.'],
  ['Kos makanan', 'memilih bahan yang bersesuaian dengan peruntukan kewangan', 'Bajet kumpulan untuk membeli bahan hanya RM20.']
];
const PZFAKN = PZFAKTOR.map(x => x[0]);
// SP 2.2.3 · BT ms 75
const PZALAT = [['Pisau dapur', 'memotong bahan mentah seperti tomato dan timun'], ['Landas cincang', 'permukaan khas untuk memotong bahan'], ['Periuk kecil', 'merebus telur'], ['Garpu', 'menghancurkan telur rebus kepada cebisan kecil'],
  ['Sudu', 'menggaul campuran telur dan mayonis serta menyendukkan inti ke atas roti'], ['Mangkuk', 'mengisi dan mencampurkan telur yang dihancurkan dengan mayonis, garam dan lada sulah'], ['Pisau mentega', 'menyapu mentega pada permukaan roti'],
  ['Penyepit', 'mengambil dan menyusun salad, hirisan timun dan tomato dengan kemas'], ['Pinggan', 'meletakkan dan menghidangkan sandwic yang telah siap']];
const PZALATN = PZALAT.map(x => x[0]);
// SP 2.2.4 · BT ms 78 (data jadual buku teks)
const PZKOSBT = [
  { nama: 'Roti', harga: 5, pek: 14, u: 'keping', q: 2, seunit: 0.36, kos: 0.72 },
  { nama: 'Telur', harga: 10, pek: 30, u: 'biji', q: 2, seunit: 0.33, kos: 0.66 },
  { nama: 'Salad', harga: 4, pek: 10, u: 'helai', q: 2, seunit: 0.40, kos: 0.80 },
  { nama: 'Timun', harga: 4, pek: 1000, u: 'g', q: 20, seunit: 0.004, kos: 0.08 },
  { nama: 'Tomato', harga: 6, pek: 1000, u: 'g', q: 60, seunit: 0.006, kos: 0.36 },
  { nama: 'Mayonis', harga: 10, pek: 1000, u: 'g', q: 30, seunit: 0.01, kos: 0.30 },
  { nama: 'Mentega', harga: 8.5, pek: 250, u: 'g', q: 5, seunit: 0.034, kos: 0.17 }
];
// kiraan kos baharu (contoh rekaan, nombor bulat supaya harga seunit tepat) · SP 2.2.4 · BT ms 77–78
const PZKOSB = [['Roti gandum', 'keping', [10, 12, 15, 20]], ['Telur', 'biji', [10, 20, 30]], ['Tortila', 'keping', [5, 8, 10]], ['Salad', 'helai', [10, 20]], ['Pisang', 'biji', [5, 10, 12]], ['Tauhu', 'keping', [4, 5, 10]]];
function pzKosBaru(r) {
  const [nama, u, P] = r.p(PZKOSB), pek = r.p(P), sen = r.i(2, 9) * 5, q = r.i(2, 4);
  const seunit = sen / 100, harga = Math.round(sen * pek) / 100;
  return { nama, harga, pek, u, q, seunit, kos: Math.round(sen * q) / 100, rekaan: true };
}
// SP 2.2.5 · BT ms 79
const PZETIKA = ['Menghormati hak cipta dan harta intelek', 'Menyatakan sumber', 'Memastikan ketepatan dan kesahihan maklumat', 'Menghormati privasi', 'Menghasilkan kandungan yang sesuai dan tidak memudaratkan orang lain'];
const PZHAKCIPTA = ['Mengelakkan plagiat', 'Menghormati usaha dan kreativiti pencipta asal', 'Menghasilkan kandungan yang jujur dan berkualiti', 'Memupuk integriti dalam dunia digital', 'Mewujudkan budaya penggunaan media yang bertanggungjawab'];
// tindakan beretika / tidak (contoh daripada dek guru 2.2 dan 2.3) · SP 2.2.5, 2.3.4 · BT ms 79, 89
const PZTIND = [['Menggunakan gambar sandwic yang diambil sendiri oleh kumpulan', 1], ['Menyalin gambar makanan dari internet tanpa kredit', 0], ['Menyatakan sumber resipi yang dirujuk', 1], ['Menulis "sandwic ini menyembuhkan semua penyakit"', 0],
  ['Menggunakan audio bebas hak cipta dalam video promosi', 1], ['Menggunakan lagu artis popular dari internet tanpa izin', 0], ['Menyalin kapsyen orang lain bulat-bulat', 0], ['Meminta izin sebelum merakam wajah rakan', 1]];
// SP 2.2.6 · BT ms 80–81
const PZMEDIA = [
  ['Video', 'medium digital yang menggabungkan imej bergerak dan audio', 'demonstrasi penyediaan makanan atau ulasan hidangan'],
  ['Animasi 2D/3D', 'grafik komputer yang menghasilkan ilusi pergerakan melalui imej dua dimensi atau model tiga dimensi', 'infografik bergerak tentang kandungan nutrien'],
  ['Realiti Terimbuh (AR)', 'teknologi yang memaparkan objek maya dalam persekitaran sebenar melalui skrin peranti', 'memaparkan model makanan 3D atau menu interaktif melalui pengecaman imej'],
  ['Realiti Maya (VR)', 'teknologi yang membolehkan pengguna mengalami persekitaran maya tiga dimensi menggunakan set kepala khusus', 'simulasi atau ruang maya dapur interaktif'],
  ['Podcast', 'media berasaskan audio melalui perbualan, temu bual atau penceritaan', 'berkongsi tip penyediaan menu sihat'],
  ['Poster digital', 'bahan visual statik yang menggunakan teks, imej dan grafik', 'mesej ringkas tentang khasiat makanan'],
  ['Persembahan multimedia', 'persembahan digital yang menggabungkan teks, grafik, audio, video dan animasi', 'slaid pembentangan produk makanan atau katalog menu digital']
];
const PZMEDIAN = PZMEDIA.map(x => x[0]);
// SP 2.3.1 · BT ms 83–85
const PZSEDIA = [['Bahan', 'Disukat dengan tepat menggunakan alat penyukat yang sesuai.'], ['Bahan', 'Dicuci bersih untuk memastikan tahap kebersihan yang tinggi.'], ['Bahan', 'Diasingkan mengikut urutan memasak.'], ['Bahan', 'Bahan mudah rosak seperti ikan dan ayam disimpan di dalam peti sejuk sebelum dimasak.'],
  ['Peralatan', 'Jenis peralatan yang diperlukan dikenal pasti terlebih dahulu.'], ['Peralatan', 'Arahan pengendalian diperiksa.'], ['Peralatan', 'Semua peralatan disahkan bersih dan berfungsi dengan baik.'], ['Peralatan', 'Peralatan disusun mengikut urutan penggunaan.']];
// amalan sanitasi sandwic telur: [amalan, betul?, sebab] · SP 2.3.1 · BT ms 84–85 (amalan salah daripada dek guru 2.3)
const PZAMAL = [
  ['Basuh tangan sebelum dan selepas mengendalikan bahan mentah', 1, 'Tangan bersih mengelakkan pencemaran biologi.'],
  ['Pilih telur yang bersih dan tidak retak', 1, 'Telur retak mudah dicemari.'],
  ['Ambil mayonis dengan sudu yang bersih dan kering', 1, 'Sudu basah atau kotor boleh mencemari mayonis.'],
  ['Basuh salad, tomato dan timun dengan air mengalir sebelum dipotong', 1, 'Membuang kotoran dan sisa racun pada sayur.'],
  ['Gunakan penyepit yang bersih untuk mengambil hirisan timun', 1, 'Mengurangkan sentuhan tangan dengan makanan.'],
  ['Potong salad di atas landas cincang yang digunakan untuk ayam mentah', 0, 'Ini menyebabkan pencemaran silang. Gunakan landas cincang hijau untuk sayur.'],
  ['Guna roti yang sudah tamat tempoh asalkan tidak nampak kulat', 0, 'Roti mesti tidak berkulat dan belum tamat tempoh.'],
  ['Potong tomato tanpa membasuhnya terlebih dahulu', 0, 'Sayur dan buah mesti dibasuh dengan air mengalir sebelum dipotong.']
];
// SP 2.3.2 · BT ms 86
const PZLANGKAH = ['Rebus telur selama 8–10 minit', 'Kupas telur dan lenyekkan isinya', 'Gaul inti dengan mayonis, garam dan lada sulah', 'Sapu mentega pada roti', 'Letak inti telur, hirisan timun dan tomato', 'Tutup dengan sekeping lagi roti dan potong'];
// SP 2.3.3 · BT ms 87
const PZHIDANG = [['Pinggan "Variasi Warna"', 'buah atau sayur disusun mengikut variasi warna'], ['Bento Sihat', 'hidangan lengkap dalam bekas makanan yang dihias mengikut tema'], ['Gubahan Buah Potong', 'buah-buahan dipotong dalam pelbagai bentuk kreatif'],
  ['Sandwic Bentuk Kreatif', 'sandwic dibentuk, dipotong atau dihias dalam bentuk yang menarik'], ['Salad dalam Balang', 'salad berlapis di dalam balang jernih yang menonjolkan warna sayur dan buah']];
const PZHIDANGN = PZHIDANG.map(x => x[0]);
const PZHIDANGK = ['Menjadikan pengalaman makan lebih menyeronokkan', 'Merangsang selera makan', 'Membantu memupuk tabiat pemakanan sihat'];
// SP 2.3.4 · BT ms 89
const PZPROMO = [['Perancangan', 'menentukan menu, mesej utama dan sasaran penonton serta menyediakan papan cerita dan draf'], ['Penghasilan', 'merakam video proses penghasilan atau mengambil gambar makanan secara kreatif'],
  ['Penyuntingan', 'menyunting rakaman serta menambah teks, audio atau grafik'], ['Penilaian etika', 'menyemak hak cipta teks, audio dan grafik serta memastikan tiada unsur plagiat'], ['Penerbitan', 'menyediakan format akhir (video/gambar) dan memilih pelantar promosi yang sesuai']];
const PZPROMON = PZPROMO.map(x => x[0]);
// SP 2.3.5 · BT ms 90
const PZPELANTAR = ['Media sosial', 'Laman sesawang rasmi', 'Paparan digital'];
// SP 2.4.1 · BT ms 92: [tugas, 'AI' / 'Murid']
const PZPERANAN = [['Menjana cadangan resipi inovatif berdasarkan prompt', 'AI'], ['Menganalisis maklumat nutrisi sesuatu bahan atau hidangan', 'AI'], ['Mencipta visual penyajian dan draf promosi hidangan', 'AI'],
  ['Menapis cadangan dengan memilih idea yang realistik, selamat, halal dan sesuai', 'Murid'], ['Mengubah suai rasa dan bahan mengikut lokaliti', 'Murid'], ['Melaksanakan uji cuba dan memastikan keselamatan makanan', 'Murid']];
// SP 2.4.1 · BT ms 93
const PZINOV = ['Menjana idea dan resipi menu sihat baharu menggunakan prompt kreatif', 'Menyemak khasiat menu dan mengubah suai mengikut selera tempatan', 'Menyenaraikan bahan, peralatan dan langkah penyediaan', 'Menilai perbezaan cadangan asal AI dengan sentuhan kreatif murid'];
// SP 2.4.1 · BT ms 94
const PZCAPATI = [['Capati', 'sumber karbohidrat yang lebih sihat'], ['Ayam', 'sumber protein'], ['Kerabu mangga', 'membekalkan vitamin dan mineral']];
// SP 2.4.1 · BT ms 162
const PZAIBANTU = [['Menjana idea', 'menghasilkan idea baharu untuk mencipta atau menambah baik produk'], ['Mengumpul maklumat saintifik', 'mencari, menapis, menyusun dan meringkaskan maklumat daripada pelbagai sumber'], ['Simulasi dan ujian maya', 'menguji idea inovasi sebelum produk sebenar dihasilkan']];
// SP 2.4.1 · BT ms 164 (contoh 'menu' daripada dek guru 2.4)
const PZEL = [
  ['Peranan (Role)', 'menyatakan peranan yang perlu dimainkan oleh AI', ['"Anda ialah seorang guru mata pelajaran Teknologi dan Digital Tingkatan 1."', '"Anda ialah pakar pemakanan."']],
  ['Tugasan (Task)', 'menyatakan dengan jelas perkara yang perlu dilakukan', ['"Sediakan nota tentang teknologi Internet Benda (IoT)"', '"Cadangkan satu menu sarapan sihat"']],
  ['Konteks (Context)', 'memberikan maklumat latar belakang yang berkaitan dengan tugasan', ['"untuk membantu murid Tingkatan 1 memahami topik ini."', '"untuk murid Tingkatan 1 yang aktif bersukan."']],
  ['Format (Format)', 'menentukan bentuk atau susunan jawapan yang dikehendaki', ['"Susunkan nota mengikut tajuk dan subtajuk dalam bentuk jadual."', '"Paparkan bahan dalam bentuk senarai bernombor."']],
  ['Batasan (Constraint)', 'menetapkan had atau syarat yang perlu dipatuhi', ['"Guna Bahasa Melayu dan tidak melebihi 300 patah perkataan."', '"Guna bahan halal sahaja."']]
];
const PZELN = PZEL.map(x => x[0]);
const PZELAK = [['Prompt terlalu ringkas dan tidak jelas', 'AI tidak memahami tugasan dengan baik'], ['Tidak menyatakan format output', 'AI mungkin menghasilkan jawapan yang tidak dikehendaki'], ['Tidak menyatakan tahap atau sasaran pembaca', 'maklumat tidak sesuai dengan tahap pembaca'], ['Menggabungkan terlalu banyak tugasan dalam satu prompt', 'jawapan AI kurang teratur']];
// SP 2.4.1 · BT ms 163 (situasi daripada dek guru 2.4)
const PZETAI = [['Menyemak maklumat', 'Murid menyemak khasiat menu cadangan AI dengan sumber yang sahih.'], ['Menjaga privasi', 'Murid tidak menaip nombor kad pengenalan ke dalam prompt.'], ['Menilai hasil AI', 'Murid memastikan cadangan AI munasabah, selamat dan sesuai sebelum digunakan.'],
  ['Menghormati kepelbagaian', 'Murid memastikan menu cadangan AI sesuai dengan budaya dan keperluan masyarakat.'], ['Kekal kreatif', 'Murid menggunakan AI sebagai alat bantu, bukan pengganti pemikiran sendiri.'], ['Bertanggungjawab', 'Murid bertanggungjawab terhadap hasil kerja yang dihasilkan dengan bantuan AI.']];
const PZETAIN = PZETAI.map(x => x[0]);
// SP 2.5.1 · BT ms 96–97
const PZKAEDAH = [['Temu bual ringkas', 'dijalankan terhadap individu yang berpengalaman dalam bidang yang dikaji'], ['Maklum balas dalam talian', 'menjangkau responden yang ramai, menjimatkan kos dan mesra alam'], ['Borang soal selidik digital', 'alat untuk mengumpul, menyimpan dan menganalisis maklum balas secara cepat, mudah dan sistematik']];
const PZKAEDAHN = PZKAEDAH.map(x => x[0]);
const PZPENTING = ['Menilai tahap keberkesanan bahan promosi dalam menyampaikan mesej', 'Mengetahui sama ada inovasi makanan sihat mudah difahami dan relevan kepada pengguna', 'Meningkatkan kualiti bahan atau idea berdasarkan cadangan pengguna', 'Membantu memastikan inovasi memenuhi keperluan sasaran pengguna'];
// SP 2.5.2 · BT ms 98
const PZANALISIS = ['Mengumpul semua maklum balas yang diterima', 'Mengkategorikan komen kepada aspek positif dan aspek penambahbaikan', 'Menilai komen berdasarkan keperluan pengguna sebenar', 'Membuat penambahbaikan pada bahan promosi atau inovasi'];
// komen: [komen, kategori, tindakan]; 4 pertama daripada BT ms 95, selebihnya contoh rekaan (dek guru 2.5)
const PZKOMEN = [['Maklumat yang dipaparkan ringkas dan mudah difahami.', 'Positif', 'Kekalkan maklumat yang ringkas.'], ['Poster ini mempunyai susun atur yang kemas dan menarik.', 'Positif', 'Kekalkan susun atur.'],
  ['Kuantiti bahan tidak dinyatakan dengan jelas.', 'Penambahbaikan', 'Nyatakan kuantiti setiap bahan.'], ['Teks poster agak kecil.', 'Penambahbaikan', 'Besarkan saiz teks poster.'],
  ['Video terlalu panjang.', 'Penambahbaikan', 'Pendekkan video.'], ['Sistem penilaian nutrisi ini sangat berguna.', 'Positif', 'Kekalkan idea sistem penilaian nutrisi.'], ['Tambah kiraan kalori bagi setiap menu.', 'Penambahbaikan', 'Tambah kiraan kalori pada setiap menu.']];

/* =================== QV: kepelbagaian ayat =================== */
const QV = {
  defn: [
    ({ n }) => ({ q: `Apakah maksud <b>${n.toLowerCase()}</b>?` }),
    ({ n }) => ({ q: `Nyatakan maksud ${n.toLowerCase()}.` }),
    ({ n }) => ({ q: `Lengkapkan ayat: ${n} ialah …` })
  ],
  istilah: [
    ({ d }) => ({ q: `Namakan istilah bagi maksud berikut:<br><i>${d}</i>` }),
    ({ d }) => ({ q: `"${vcap(d)}." Apakah istilah ini?` }),
    ({ d }) => ({ q: `Istilah apakah yang diterangkan oleh pernyataan ini?<br><i>${vcap(d)}.</i>` })
  ],
  bs: [
    ({ s, ok }) => ({ q: `Nyatakan sama ada pernyataan berikut betul atau salah.<br>"${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Betul atau salah? "${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Tandakan (✓) jika betul atau (✗) jika salah: "${s}"`, ans: ok ? '✓ Betul' : '✗ Salah' })
  ],
  nutF: [
    ({ f }) => ({ q: `Nutrien manakah yang berfungsi untuk ${f}?` }),
    ({ f }) => ({ q: `Namakan nutrien yang ${f}.` }),
    ({ f }) => ({ q: `"Saya ${f}." Siapakah saya? Namakan nutrien itu.` })
  ],
  nutM: [
    ({ m }) => ({ q: `Nyatakan nutrien utama dalam <b>${m.toLowerCase()}</b>.` }),
    ({ m }) => ({ q: `${m} ialah sumber utama nutrien apa?` }),
    ({ m, ans }) => { const N = vnama(), w = ans === 'Protein' ? 'Karbohidrat' : 'Protein'; return Object.assign({ q: `${N} berkata ${m.toLowerCase()} ialah sumber utama ${w.toLowerCase()}. Adakah ${N} betul?` }, salah(N, ans, `${m} ialah sumber ${ans.toLowerCase()}.`)); }
  ],
  nutC: [
    ({ n }) => ({ q: `Berikan dua contoh makanan yang membekalkan <b>${n.toLowerCase()}</b>.` }),
    ({ n }) => ({ q: `Senaraikan dua contoh sumber ${n.toLowerCase()}.` }),
    ({ n }) => ({ q: `Seorang murid mahu menambah ${n.toLowerCase()} dalam menunya. Cadangkan dua makanan.` })
  ],
  ciri: [
    ({ s }) => ({ q: `Kenal pasti ciri makanan sihat yang ditunjukkan dalam situasi ini:<br><i>${s}</i>` }),
    ({ s }) => ({ q: `<i>${s}</i><br>Ciri makanan sihat yang manakah diamalkan?` }),
    ({ s }) => ({ q: `Baca situasi berikut. Namakan ciri makanan sihatnya.<br><i>${s}</i>` })
  ],
  cemar: [
    ({ s }) => ({ q: `<i>${s}.</i> Apakah jenis pencemaran ini?` }),
    ({ s }) => ({ q: `Kelaskan pencemaran berikut sebagai fizikal, kimia atau biologi: <i>${s.toLowerCase()}</i>.` }),
    ({ s }) => ({ q: `Makanan yang selamat bebas daripada tiga jenis pencemaran. Apakah jenis pencemaran bagi: <i>${s.toLowerCase()}</i>?` })
  ],
  faktor: [
    ({ s }) => ({ q: `<i>${s}</i><br>Faktor pemilihan menu manakah yang dipertimbangkan?` }),
    ({ s }) => ({ q: `Nyatakan faktor yang diambil kira dalam situasi ini: <i>${s}</i>` }),
    ({ s }) => ({ q: `Semasa merancang menu: <i>${s}</i> Apakah faktor ini?` })
  ],
  alat: [
    ({ f }) => ({ q: `Namakan peralatan yang digunakan untuk ${f}.` }),
    ({ f }) => ({ q: `Dalam resipi sandwic telur, alat apakah yang digunakan untuk ${f}?` }),
    ({ f }) => ({ q: `Pilih alat yang sesuai: <i>${f}</i>.` })
  ],
  alatF: [
    ({ a }) => ({ q: `Nyatakan fungsi <b>${a.toLowerCase()}</b> dalam penyediaan sandwic telur.` }),
    ({ a }) => ({ q: `Apakah kegunaan ${a.toLowerCase()} semasa menyediakan sandwic telur?` }),
    ({ a }) => ({ q: `${a} digunakan untuk …` })
  ],
  seunit: [
    ({ b }) => ({ q: `${b.nama} dijual pada harga ${pzRM(b.harga)} untuk ${b.pek} ${b.u}. Hitung harga seunit (satu ${b.u}).` }),
    ({ b }) => ({ q: `Harga runcit ${b.nama.toLowerCase()} ialah ${pzRM(b.harga)} bagi ${b.pek} ${b.u}. Berapakah harga bagi satu ${b.u}?` }),
    ({ b }) => ({ q: `Satu pek ${b.nama.toLowerCase()} (${b.pek} ${b.u}) berharga ${pzRM(b.harga)}. Cari harga seunit.` })
  ],
  kos: [
    ({ b }) => ({ q: `${b.nama} berharga ${pzRM(b.harga)} untuk ${b.pek} ${b.u}. Resipi memerlukan ${b.q} ${b.u}. Hitung kos bahan ini untuk satu hidangan.` }),
    ({ b }) => ({ q: `Hitung kos ${b.q} ${b.u} ${b.nama.toLowerCase()} jika harga runcitnya ${pzRM(b.harga)} bagi ${b.pek} ${b.u}.` }),
    ({ b }) => ({ q: `Kumpulan memerlukan ${b.q} ${b.u} ${b.nama.toLowerCase()}. Satu pek ${b.pek} ${b.u} berharga ${pzRM(b.harga)}. Berapakah kos bahan yang digunakan?` })
  ],
  media: [
    ({ s }) => ({ q: `Kumpulan mahu menghasilkan <i>${s}</i>. Media kreatif digital manakah paling sesuai?` }),
    ({ s }) => ({ q: `Cadangkan media kreatif digital yang sesuai untuk ${s}.` }),
    ({ s }) => ({ q: `Media kreatif digital apakah yang sesuai digunakan bagi ${s}?` })
  ],
  etik: [
    ({ s }) => ({ q: `Adakah tindakan ini beretika? Berikan sebab.<br><i>${s}.</i>` }),
    ({ s }) => ({ q: `<i>${s}.</i> Beretika atau tidak beretika? Terangkan.` }),
    ({ s }) => ({ q: `Semasa menghasilkan bahan promosi, kumpulan: <i>${s.toLowerCase()}</i>. Nilaikan tindakan ini dari segi etika digital.` })
  ],
  amal: [
    ({ s }) => ({ q: `Adakah amalan ini selamat dan bersih? <i>${s}.</i> Berikan sebab.` }),
    ({ s }) => ({ q: `Semasa menyediakan sandwic telur: <i>${s.toLowerCase()}</i>. Amalan betul atau salah? Terangkan.` }),
    ({ s }) => ({ q: `Nilaikan amalan sanitasi berikut: <i>${s}.</i>` })
  ],
  hidang: [
    ({ d }) => ({ q: `Namakan cara hidangan kreatif ini: <i>${d}</i>.` }),
    ({ d }) => ({ q: `Hidangan kreatif apakah yang dimaksudkan: <i>${d}</i>?` }),
    ({ d }) => ({ q: `"${vcap(d)}." Apakah nama idea hidangan ini?` })
  ],
  promo: [
    ({ d }) => ({ q: `Dalam langkah menghasilkan bahan promosi, kumpulan sedang <i>${d}</i>. Apakah langkah ini?` }),
    ({ d }) => ({ q: `Namakan langkah penghasilan bahan promosi bagi tindakan ini: <i>${d}</i>.` }),
    ({ d }) => ({ q: `Langkah manakah yang melibatkan <i>${d}</i>?` })
  ],
  peranan: [
    ({ s }) => ({ q: `Siapakah yang melakukan tugas ini: aplikasi AI atau murid?<br><i>${s}.</i>` }),
    ({ s }) => ({ q: `<i>${s}.</i> Ini peranan aplikasi kecerdasan buatan atau peranan murid?` }),
    ({ s }) => ({ q: `Kelaskan tugas berikut kepada peranan AI atau peranan murid: <i>${s.toLowerCase()}</i>.` })
  ],
  elemen: [
    ({ e }) => ({ q: `Namakan elemen prompt bagi bahagian ini: <i>${e}</i>` }),
    ({ e }) => ({ q: `Bahagian prompt <i>${e}</i> ialah elemen …` }),
    ({ e }) => ({ q: `Kenal pasti elemen prompt: <i>${e}</i>` })
  ],
  etai: [
    ({ s }) => ({ q: `<i>${s}</i><br>Etika penggunaan AI manakah yang diamalkan?` }),
    ({ s }) => ({ q: `Namakan etika penggunaan AI dalam situasi ini: <i>${s}</i>` }),
    ({ s }) => ({ q: `Situasi: <i>${s}</i> Apakah etika AI yang ditunjukkan?` })
  ],
  kaedah: [
    ({ d }) => ({ q: `Kaedah mengumpul maklum balas manakah yang <i>${d}</i>?` }),
    ({ d }) => ({ q: `Namakan kaedah mengumpul maklum balas ini: <i>${d}</i>.` }),
    ({ d }) => ({ q: `"${vcap(d)}." Ini ciri kaedah …` })
  ],
  komen: [
    ({ k }) => ({ q: `Kategorikan maklum balas ini sebagai positif atau penambahbaikan: <i>"${k}"</i>` }),
    ({ k }) => ({ q: `Maklum balas pengguna: <i>"${k}"</i> Apakah kategori komen ini?` }),
    ({ k }) => ({ q: `Dalam langkah mengkategorikan komen, <i>"${k}"</i> diletakkan dalam kategori …` })
  ]
};

/* =================== pembina soalan (r = pzRG atau pzRW; i = indeks tetap untuk Lembaran) =================== */
const PZ = {};
PZ.bs = (r, bank, i) => { const [s, ok, w] = pzAt(r, bank, i); return GEN_LQ('bs', { s, ok, ans: ok ? 'Betul' : 'Salah', work: [w] }); };
PZ.defn = (r, keys, i) => { const k = pzAt(r, keys, i); return GEN_LQ('defn', { n: PZDEFN[k], ans: `${PZDEFN[k]} ialah ${PZDEF[k]}.`, work: [`Rujukan: SP ${PZDEFSP[k]}.`] }, { fig: pzIkon(PZDEFK[k]) }); };
PZ.istilah = (r, keys, i) => { const k = pzAt(r, keys, i); return GEN_LQ('istilah', { d: PZDEF[k], ans: PZDEFN[k], work: [`${PZDEFN[k]} ialah ${PZDEF[k]}.`] }); };
/* ---------- 2.1 ---------- */
// SP 2.1.1 · BT ms 65
PZ.nutF = (r, i) => { const [n, f, c] = pzAt(r, PZNUT, i); return GEN_LQ('nutF', { f, ans: n, work: [`${n}: ${f}.`, `Contoh: ${pzDan(c)}.`] }, { fig: pzIkon('nutrien') }); };
// SP 2.1.1 · BT ms 65
PZ.nutM = (r, i) => { const [m, n] = pzAt(r, PZMAK, i); return GEN_LQ('nutM', { m, ans: n, work: [`${m} ialah sumber ${n.toLowerCase()}.`, `${n}: ${PZNUT.find(x => x[0] === n)[1]}.`] }); };
// SP 2.1.1 · BT ms 65
PZ.nutC = (r, i) => { const [n, f, c] = pzAt(r, PZNUT.filter(x => x[2].length > 1), i); return GEN_LQ('nutC', { n, ans: `Contoh: ${pzDan(c)} (mana-mana dua).`, work: [`${n}: ${f}.`] }); };
// SP 2.1.1 · BT ms 65
PZ.pinggan = (r, i) => {
  const k = i == null ? r.i(0, 3) : i % 4;
  if (k === 3) return { q: 'Berapakah gelas air kosong yang disarankan untuk diminum sehari?', ans: '6 hingga 8 gelas', work: ['Malaysian Dietary Guidelines (2020): minum enam hingga lapan gelas air kosong sehari.'], fig: pzFigPinggan(-1) };
  const tanya = ['separuh pinggan', 'suku pinggan (atas)', 'suku pinggan (bawah)'][k], a = ['Sayur-sayuran dan buah-buahan', 'Karbohidrat', 'Protein'][k];
  return { q: `Berdasarkan konsep Pinggan Suku-Suku Separuh, apakah yang diisi pada bahagian bertanda ? (${tanya})?`, ans: a, work: ['Pinggan Suku-Suku Separuh: ½ sayur-sayuran dan buah-buahan, ¼ karbohidrat, ¼ protein.'], fig: pzFigPinggan(k), figAns: pzFigPinggan(-1) };
};
// SP 2.1.3 · BT ms 66
PZ.ciri = (r, i) => { const [n, d, s] = pzAt(r, PZCIRI, i); return GEN_LQ('ciri', { s, ans: n, work: [`${n}: ${d}.`] }, { fig: pzIkon('ciri') }); };
// SP 2.1.3 · BT ms 66
PZ.ciriD = (r, i) => { const [n, d] = pzAt(r, PZCIRI, i); return { q: `Terangkan ciri makanan sihat <b>${n.toLowerCase()}</b>.`, ans: vcap(d) + '.', work: ['Empat ciri makanan sihat: pelbagai, mencukupi, seimbang dan sederhana.'] }; };
// SP 2.1.4 · BT ms 68
PZ.cemar = (r, i) => { const [s, j] = pzAt(r, PZCEMAR, i); return GEN_LQ('cemar', { s, ans: `Pencemaran ${j.toLowerCase()}`, work: [{ Fizikal: 'Fizikal: objek asing seperti serpihan kaca, rambut, kuku atau plastik.', Kimia: 'Kimia: bahan kimia toksik seperti racun perosak, bahan pencuci atau logam berat.', Biologi: 'Biologi: mikroorganisma seperti bakteria, virus atau parasit.' }[j]] }, { fig: pzIkon('selamat') }); };
// SP 2.1.4 · BT ms 69
PZ.sani = (r, i) => { const [n, d] = pzAt(r, PZSANI, i); return { q: `Ciri sanitasi makanan manakah yang merangkumi <i>${d}</i>?`, ans: n, work: ['Ciri sanitasi: kebersihan diri pengendali, kebersihan premis dan peralatan, kawalan serangga dan perosak, kaedah pengendalian makanan.'], fig: pzIkon('sanitasi') }; };
const PZBS1 = [ // SP 2.1.1–2.1.4 · BT ms 64–69
  ['Makanan sihat tidak mengandungi gula dan garam yang berlebihan.', 1, 'Makanan sihat tanpa lemak, kolesterol, gula dan garam yang berlebihan.'],
  ['Separuh Pinggan Suku-Suku Separuh diisi dengan karbohidrat.', 0, 'Separuh pinggan ialah sayur-sayuran dan buah-buahan.'],
  ['Serat membantu sistem pencernaan dan mencegah sembelit.', 1, 'Fungsi serat dalam buku teks.'],
  ['Satu jenis makanan sahaja sudah membekalkan semua nutrien yang diperlukan badan.', 0, 'Menurut KKM, tiada satu jenis makanan yang dapat membekalkan semua nutrien.'],
  ['Rambut dalam makanan ialah pencemaran biologi.', 0, 'Rambut ialah objek asing: pencemaran fizikal.'],
  ['Bakteria daripada tangan yang kotor boleh menyebabkan keracunan makanan.', 1, 'Bakteria ialah pencemaran biologi.'],
  ['Kawalan serangga dan perosak ialah salah satu ciri sanitasi makanan.', 1, 'Mencegah serangga dan perosak mengekalkan persekitaran bersih.'],
  ['Kesederhanaan bermaksud makan sebanyak mungkin supaya bertenaga.', 0, 'Sederhana bermaksud kuantiti yang betul untuk berat badan ideal.'],
  ['Protein membantu membaiki tisu badan yang rosak.', 1, 'Protein menyokong pertumbuhan dan membaiki tisu.']
];
// SP 2.1.2, 2.1.4 · BT ms 68–69
PZ.beza = () => ({ q: 'Bezakan keselamatan makanan dengan sanitasi makanan.', ans: 'Keselamatan makanan: makanan bebas daripada semua bahaya yang memudaratkan kesihatan. Sanitasi makanan: semua langkah untuk memastikan keselamatan, kebersihan dan kualiti makanan dari pengeluaran hingga dimakan.', work: ['Keselamatan = keadaan makanan (bebas bahaya). Sanitasi = langkah-langkah yang diambil.'] });
// SP 2.1.1, 2.1.3 · BT ms 65–66
PZ.k21 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Rancang satu hidangan tengah hari mengikut konsep Pinggan Suku-Suku Separuh. Namakan makanan bagi setiap bahagian dan nutrien utamanya.', ans: 'Contoh: ½ sayur kukus dan buah tembikai (vitamin, mineral, serat); ¼ nasi (karbohidrat); ¼ ikan bakar (protein); minum air kosong.', work: ['Pastikan separuh pinggan sayur dan buah, suku karbohidrat dan suku protein.', 'Terima jawapan lain yang memenuhi konsep.'], fig: pzFigPinggan(-1) };
  if (j === 1) return { q: 'Seorang murid makan nasi lemak dengan ayam goreng dan minum air manis setiap hari. Nilaikan amalan ini berdasarkan empat ciri makanan sihat dan cadangkan dua penambahbaikan.', ans: 'Tidak pelbagai (menu sama setiap hari), tidak seimbang (kurang sayur dan buah), air manis menambah gula berlebihan. Cadangan: tukar menu setiap hari; isi separuh pinggan dengan sayur dan buah; minum air kosong.', work: ['Ciri: pelbagai, mencukupi, seimbang, sederhana.'] };
  return { q: 'Sebuah kantin sekolah mahu memastikan makanannya selamat. Terangkan TIGA jenis pencemaran yang perlu dielakkan dan beri satu contoh setiap satu.', ans: 'Fizikal: objek asing seperti serpihan kaca atau rambut. Kimia: bahan kimia toksik seperti racun perosak atau bahan pencuci. Biologi: mikroorganisma seperti bakteria, virus atau parasit.', work: ['Makanan selamat bebas daripada pencemaran fizikal, kimia dan biologi (WHO, 2025).'], fig: pzIkon('selamat') };
};
/* ---------- 2.2 ---------- */
// SP 2.2.1 · BT ms 71
PZ.menu = (r, i) => { const j = i == null ? r.i(0, 8) : i % 9, M = PZMENU[j % 3], k = Math.floor(j / 3) % 3, nm = ['karbohidrat', 'protein', 'vitamin, mineral dan serat'][k]; return { q: `Menu: <b>${M[0]}</b>. Namakan bahan yang menjadi sumber ${nm}.`, ans: M[k + 1], work: [`${M[0]}: ${M[1].toLowerCase()} (karbohidrat), ${M[2].toLowerCase()} (protein), ${M[3].toLowerCase()} (vitamin, mineral dan serat).`], fig: pzIkon('menu') }; };
// SP 2.2.1 · BT ms 72
PZ.faktor = (r, i) => { const [n, d, s] = pzAt(r, PZFAKTOR, i); return GEN_LQ('faktor', { s, ans: n, work: [`${n}: ${d}.`] }, { fig: pzIkon('menu') }); };
// SP 2.2.1 · BT ms 72–73
PZ.langkahMenu = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Senaraikan tiga langkah memilih menu makanan sihat.', ans: 'Langkah 1: kenal pasti objektif menu. Langkah 2: pertimbangkan faktor (agama, budaya, lokaliti, kegemaran, keperluan nutrisi, kos). Langkah 3: pilih menu yang sihat.', work: ['Buku teks ms 72–73.'] };
  if (j === 1) return { q: 'Nyatakan tiga ciri menu sihat yang dipilih pada Langkah 3.', ans: 'Nutrien lengkap; seimbang (konsep Pinggan Suku-Suku Separuh); menarik dan menyelerakan.', work: ['Menu sihat lengkap dengan semua nutrien tanpa gula, garam dan lemak berlebihan.'] };
  return { q: 'Berikan tiga soalan yang boleh dibincangkan untuk mengenal pasti objektif menu.', ans: 'Contoh: Apakah jenis makanan yang anda suka? Apakah sasaran kesihatan anda? Berapakah anggaran perbelanjaan? (Juga: masa memasak, bilangan hidangan, bahan mudah didapati, sekatan diet atau alahan.)', work: ['Langkah 1 dalam buku teks ms 72.'] };
};
// SP 2.2.3 · BT ms 75
PZ.alat = (r, i) => { const [a, f] = pzAt(r, PZALAT, i); return GEN_LQ('alat', { f, ans: a, work: [`${a}: ${f}.`] }, { fig: pzIkon('alat') }); };
PZ.alatF = (r, i) => { const [a, f] = pzAt(r, PZALAT, i); return GEN_LQ('alatF', { a, ans: vcap(f) + '.', work: ['Peralatan dikenal pasti berdasarkan resipi sandwic telur.'] }, { fig: pzIkon('alat') }); };
// SP 2.2.3 · BT ms 75
PZ.landas = () => ({ q: 'Dalam resipi sandwic telur, landas cincang berwarna apakah digunakan untuk memotong sayur-sayuran dan untuk memotong roti?', ans: 'Hijau untuk sayur-sayuran; putih untuk roti.', work: ['Landas cincang berasingan mengelakkan pencemaran silang.'], fig: pzIkon('alat') });
// SP 2.2.4 · BT ms 77–78
PZ.seunit = (r, i) => { const b = i == null && r.f() < .5 ? pzAt(r, PZKOSBT.slice(0, 3)) : pzKosBaru(r); return GEN_LQ('seunit', { b, ans: `${pzRM(b.harga)} ÷ ${b.pek} = ${pzRM(b.seunit)} se${b.u}`, work: ['Harga seunit = harga runcit ÷ bilangan unit dalam pek.' + (b.rekaan ? ' (Harga contoh rekaan.)' : ' (Data buku teks; dibundarkan.)')] }, { fig: pzFigKos(b, false), figAns: pzFigKos(b, true) }); };
PZ.kos = (r, i) => { const b = i == null && r.f() < .4 ? pzAt(r, PZKOSBT.slice(0, 3)) : pzKosBaru(r); return GEN_LQ('kos', { b, ans: pzRM(b.kos), work: [`Harga seunit = ${pzRM(b.harga)} ÷ ${b.pek} = ${pzRM(b.seunit)}.`, `Kos = ${b.q} × ${pzRM(b.seunit)} = ${pzRM(b.kos)}.` + (b.rekaan ? ' (Harga contoh rekaan.)' : '')] }, { fig: pzFigKos(b, false), figAns: pzFigKos(b, true) }); };
// SP 2.2.4 · BT ms 78
PZ.jumlah = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) { const b = PZKOSBT; return { q: `Kos bahan sandwic telur: roti RM0.72, telur RM0.66, salad RM0.80, timun RM0.08, tomato RM0.36, mayonis RM0.30, mentega RM0.17. Hitung jumlah kos satu hidangan.`, ans: 'RM3.09', work: ['0.72 + 0.66 + 0.80 + 0.08 + 0.36 + 0.30 + 0.17 = 3.09.', 'Jumlah kos menentukan sama ada menu menjimatkan, menepati anggaran atau perlu diubah suai.'], fig: pzIkon('kos') }; }
  if (j === 1) return { q: 'Kos satu hidangan sandwic telur ialah RM3.09. Hitung kos untuk 5 hidangan.', ans: 'RM15.45', work: ['5 × RM3.09 = RM15.45.'], fig: pzIkon('kos') };
  return { q: 'Selepas jumlah kos bahan dikira, nyatakan tiga kemungkinan keputusan tentang menu yang dipilih.', ans: 'Menu itu menjimatkan, menepati anggaran perbelanjaan atau perlu diubah suai.', work: ['Buku teks ms 78.'], fig: pzIkon('kos') };
};
// SP 2.2.5 · BT ms 79
PZ.etika = (r, i) => { const j = i == null ? r.i(0, 1) : i % 2; return j ? { q: 'Senaraikan tiga kepentingan menjaga hak cipta.', ans: PZHAKCIPTA.slice(0, 3).join('; ') + ' (atau: ' + PZHAKCIPTA.slice(3).join('; ').toLowerCase() + ').', work: ['Akta Hak Cipta 1987 (pindaan 2022).'], fig: pzIkon('etika') } : { q: 'Nyatakan tiga etika dalam penghasilan kandungan digital.', ans: PZETIKA.slice(0, 3).join('; ') + ' (atau: ' + PZETIKA.slice(3).join('; ').toLowerCase() + ').', work: ['ISTE (2024), buku teks ms 79.'], fig: pzIkon('etika') }; };
PZ.etik = (r, i) => { const [s, ok] = pzAt(r, PZTIND, i); return GEN_LQ('etik', { s, ans: ok ? 'Beretika.' : 'Tidak beretika.', work: [ok ? 'Tindakan ini menghormati hak cipta, privasi atau ketepatan maklumat.' : 'Tindakan ini melanggar hak cipta atau memberi maklumat yang tidak tepat.'] }, { fig: pzIkon('etika') }); };
// SP 2.2.6 · BT ms 80–81
PZ.media = (r, i) => { const [n, d, s] = pzAt(r, PZMEDIA, i); return GEN_LQ('media', { s, ans: n, work: [`${n}: ${d}.`] }, { fig: pzIkon('media') }); };
PZ.mediaD = (r, i) => { const [n, d] = pzAt(r, PZMEDIA, i); return GEN_LQ('istilah', { d, ans: n, work: ['Media kreatif digital: video, animasi 2D/3D, AR, VR, podcast, poster digital, persembahan multimedia.'] }, { fig: pzIkon('media') }); };
const PZBS2 = [ // SP 2.2.1–2.2.6 · BT ms 71–81
  ['Lokaliti bermaksud memilih bahan tempatan yang lebih segar dan mudah diperoleh.', 1, 'Faktor lokaliti.'],
  ['Pisau mentega digunakan untuk merebus telur.', 0, 'Periuk kecil untuk merebus telur; pisau mentega untuk menyapu mentega.'],
  ['Kos bahan = kuantiti resipi × harga seunit.', 1, 'Harga seunit = harga runcit ÷ saiz pek.'],
  ['Podcast ialah media berasaskan audio.', 1, 'Podcast menyampaikan maklumat melalui perbualan, temu bual atau penceritaan.'],
  ['Realiti Maya memaparkan objek maya dalam persekitaran sebenar.', 0, 'Itu Realiti Terimbuh (AR). VR membawa pengguna ke persekitaran maya 3D.'],
  ['Menyatakan sumber ialah salah satu etika penghasilan kandungan digital.', 1, 'Etika digital (ISTE, 2024).'],
  ['Poster digital lebih bersifat statik dan mudah dilihat sepintas lalu.', 1, 'Ciri poster digital.'],
  ['Hak cipta tidak penting kerana karya digital mudah disalin.', 0, 'Kerana karya mudah disalin, hak cipta sangat kritikal.']
];
// SP 2.2.1–2.2.6 · BT ms 71–82
PZ.k22 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Kumpulan kamu merancang menu sandwic telur untuk 4 orang. Senaraikan bahan (1 hidangan), tiga peralatan dengan fungsinya, dan anggarkan kos untuk 4 hidangan jika kos sehidangan RM3.09.', ans: 'Bahan: 2 keping roti, 2 biji telur, 2 sudu besar mayonis, ¼ sudu kecil garam, ⅛ sudu kecil lada sulah, 1 sudu kecil mentega, salad, tomato, timun (pilihan). Contoh alat: periuk kecil (rebus telur), garpu (hancurkan telur), pisau mentega (sapu mentega). Kos: 4 × RM3.09 = RM12.36.', work: ['Buku teks ms 74, 75, 78.'], fig: pzIkon('sandwic') };
  if (j === 1) return { q: 'Kantin mahu mempromosikan salad buah kepada murid. Pilih dua media kreatif digital yang sesuai dan justifikasikan. Nyatakan dua etika digital yang perlu diamalkan.', ans: 'Contoh: video (tunjuk cara menyediakan salad buah) dan poster digital (mesej ringkas khasiat, mudah dilihat sepintas lalu). Etika: guna gambar sendiri/hormati hak cipta, nyatakan sumber, maklumat tepat.', work: ['Terima media lain yang dijustifikasikan dengan betul.'], fig: pzIkon('media') };
  return { q: 'Sebuah kumpulan mempunyai rakan Muslim, rakan vegetarian dan bajet RM20. Terangkan tiga faktor yang perlu dipertimbangkan semasa memilih menu mereka.', ans: 'Sensitiviti agama: semua bahan halal. Kegemaran/sekatan diet: sediakan pilihan tanpa daging untuk rakan vegetarian. Kos makanan: pilih bahan dalam peruntukan RM20. (Juga: keperluan nutrisi, lokaliti.)', work: ['Faktor buku teks ms 72. (Situasi contoh rekaan.)'], fig: pzIkon('menu') };
};
/* ---------- 2.3 ---------- */
// SP 2.3.1 · BT ms 83
PZ.sedia = (r, i) => { const [k, s] = pzAt(r, PZSEDIA, i); return { q: `Amalan berikut berkaitan penyediaan bahan atau penyediaan peralatan?<br><i>${s}</i>`, ans: `Penyediaan ${k.toLowerCase()}`, work: ['Bahan: disukat, dicuci, dipotong, diasingkan, disimpan dengan betul. Peralatan: dikenal pasti, diperiksa, bersih dan berfungsi, disusun.'], fig: pzIkon('sedia') }; };
// SP 2.3.1 · BT ms 84–85
PZ.amal = (r, i) => { const [s, ok, w] = pzAt(r, PZAMAL, i); return GEN_LQ('amal', { s, ans: ok ? 'Betul (amalan selamat).' : 'Salah (tidak selamat).', work: [w] }, { fig: pzIkon('sedia') }); };
// SP 2.3.2 · BT ms 86
PZ.langkah = (r, i) => { const k = i == null ? r.i(1, 5) : (i % 5) + 1; return { q: `Dalam resipi sandwic telur, apakah langkah selepas "${PZLANGKAH[k - 1].toLowerCase()}"?`, ans: PZLANGKAH[k], work: [PZLANGKAH.map((x, j) => `${j + 1}. ${x}`).join(' · ')], fig: pzFigLangkah(PZLANGKAH, k), figAns: pzFigLangkah(PZLANGKAH) }; };
PZ.susun = r => {
  let o; do o = pzShuf(r, [0, 1, 2, 3, 4, 5]); while (o.every((v, k) => v === k));
  const ls = o.map((k, j) => `(${'abcdef'[j]}) ${PZLANGKAH[k].toLowerCase()}`).join('; ');
  return { q: `Susun langkah menyediakan sandwic telur mengikut urutan yang betul: ${ls}.`, ans: [0, 1, 2, 3, 4, 5].map(k => `(${'abcdef'[o.indexOf(k)]})`).join(' → '), work: [PZLANGKAH.join(' → ') + '.'], figAns: pzFigLangkah(PZLANGKAH) };
};
// SP 2.3.2 · BT ms 86
PZ.rebus = () => ({ q: 'Berapa lamakah telur direbus dalam resipi sandwic telur?', ans: '8 hingga 10 minit', work: ['Langkah 1 resipi buku teks ms 86.'], fig: pzIkon('sandwic') });
// SP 2.3.3 · BT ms 87
PZ.hidang = (r, i) => { const [n, d] = pzAt(r, PZHIDANG, i); return GEN_LQ('hidang', { d, ans: n, work: [`${n}: ${d}.`] }, { fig: pzIkon('hidang') }); };
PZ.hidangK = () => ({ q: 'Nyatakan tiga kebaikan menghidang makanan sihat secara kreatif.', ans: PZHIDANGK.join('; ') + '.', work: ['Buku teks ms 87.'], fig: pzIkon('hidang') });
// SP 2.3.4 · BT ms 89
PZ.promo = (r, i) => { const [n, d] = pzAt(r, PZPROMO, i); return GEN_LQ('promo', { d, ans: n, work: ['Langkah: ' + PZPROMON.join(' → ') + '.'] }, { fig: pzIkon('promosi') }); };
PZ.vg = (r, i) => { const j = i == null ? r.i(0, 1) : i % 2; return j ? { q: 'Apakah maksud <b>gambar</b> sebagai bahan promosi? Beri satu contoh.', ans: 'Tiruan sesuatu benda yang dibuat menggunakan kamera atau peralatan lain. Contoh: foto hidangan yang siap dengan susunan kemas dan pencahayaan jelas.', work: ['Buku teks ms 89.'], fig: pzIkon('promosi') } : { q: 'Apakah maksud <b>video</b> sebagai bahan promosi? Beri satu contoh.', ans: 'Rakaman sesuatu aksi atau kejadian yang boleh ditayangkan menerusi televisyen, telefon atau komputer. Contoh: video langkah menyediakan sandwic sihat.', work: ['Buku teks ms 89.'], fig: pzIkon('promosi') }; };
// SP 2.3.5 · BT ms 90
PZ.pelantar = (r, i) => { const j = i == null ? r.i(0, 1) : i % 2; return j ? { q: 'Nyatakan dua perkara yang menentukan pilihan pelantar digital untuk promosi.', ans: 'Jenis bahan (video atau gambar) dan sasaran penonton.', work: ['Buku teks ms 90.'], fig: pzIkon('promosi') } : { q: 'Namakan tiga contoh pelantar digital untuk mempersembahkan bahan promosi.', ans: 'Media sosial, laman sesawang rasmi dan paparan digital.', work: ['Gunakan juga kapsyen yang ringkas dan kreatif.'], fig: pzIkon('promosi') }; };
const PZBS3 = [ // SP 2.3.1–2.3.5 · BT ms 83–90
  ['Bahan mudah rosak seperti ikan dan ayam disimpan di dalam peti sejuk sebelum dimasak.', 1, 'Buku teks ms 83.'],
  ['Peralatan disusun mengikut urutan penggunaan supaya mudah diambil.', 1, 'Buku teks ms 83.'],
  ['Mentega disapu pada roti sebelum telur direbus.', 0, 'Telur direbus dahulu (langkah 1); mentega disapu pada langkah 4.'],
  ['Penilaian etika dilakukan untuk menyemak hak cipta teks, audio dan grafik.', 1, 'Langkah keempat penghasilan bahan promosi.'],
  ['Kapsyen promosi sebaiknya panjang dan rumit.', 0, 'Kapsyen perlu ringkas dan kreatif.'],
  ['Salad dalam balang menonjolkan warna sayur dan buah-buahan.', 1, 'Buku teks ms 87.'],
  ['Penyepit digunakan untuk mengurangkan sentuhan tangan dengan makanan.', 1, 'Buku teks ms 85.']
];
// SP 2.3.1–2.3.5 · BT ms 83–91
PZ.k23 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Terangkan lima langkah menghasilkan bahan promosi digital untuk sandwic telur kumpulan kamu.', ans: 'Perancangan: tentukan menu, mesej dan sasaran, sediakan papan cerita. Penghasilan: rakam video atau ambil gambar. Penyuntingan: tambah teks, audio, grafik. Penilaian etika: semak hak cipta, tiada plagiat. Penerbitan: format akhir dan pilih pelantar.', work: ['Buku teks ms 89.'], fig: pzIkon('promosi') };
  if (j === 1) return { q: 'Semasa menyediakan sandwic telur, seorang murid memotong tomato di atas landas cincang yang digunakan untuk ayam mentah dan mengambil mayonis dengan sudu basah. Kenal pasti dua kesalahan dan cadangkan amalan yang betul.', ans: 'Pencemaran silang: gunakan landas cincang hijau untuk sayur. Sudu basah: gunakan sudu yang bersih dan kering untuk mengambil mayonis.', work: ['Buku teks ms 84–85.'], fig: pzIkon('sedia') };
  return { q: 'Kumpulan kamu mahu menarik minat murid sekolah rendah makan buah. Cadangkan satu cara hidangan kreatif dan satu pelantar promosi. Justifikasikan.', ans: 'Contoh: gubahan buah potong dalam bentuk kreatif (merangsang selera, memupuk tabiat sihat); dipromosikan melalui paparan digital di kantin atau media sosial sekolah kerana sesuai dengan sasaran murid.', work: ['Terima jawapan lain yang dijustifikasikan.'], fig: pzIkon('hidang') };
};
/* ---------- 2.4 ---------- */
// SP 2.4.1 · BT ms 162
PZ.aibantu = (r, i) => { const [n, d] = pzAt(r, PZAIBANTU, i); return { q: `Bagaimanakah AI membantu inovasi melalui <b>${n.toLowerCase()}</b>?`, ans: `AI ${d}.`, work: ['Tiga cara AI membantu: menjana idea, mengumpul maklumat saintifik, simulasi dan ujian maya.'], fig: pzIkon('ai') }; };
// SP 2.4.1 · BT ms 92
PZ.peranan = (r, i) => { const [s, w] = pzAt(r, PZPERANAN, i); return GEN_LQ('peranan', { s, ans: w === 'AI' ? 'Peranan aplikasi AI' : 'Peranan murid', work: ['AI hanya memberi idea asas; hasil akhir memerlukan penilaian murid.'] }, { fig: pzIkon('ai') }); };
// SP 2.4.1 · BT ms 93
PZ.inov = (r, i) => { const k = i == null ? r.i(1, 3) : (i % 3) + 1; return { q: `Dalam langkah inovasi menu dengan AI, apakah langkah selepas "${PZINOV[k - 1].toLowerCase()}"?`, ans: PZINOV[k], work: [PZINOV.map((x, j) => `${j + 1}. ${x}`).join(' · ')], fig: pzFigLangkah(PZINOV.map(x => x.split(' ').slice(0, 4).join(' ') + ' …'), k, 'pu'), figAns: pzFigLangkah(PZINOV.map(x => x.split(' ').slice(0, 4).join(' ') + ' …'), -1, 'pu') }; };
// SP 2.4.1 · BT ms 94
PZ.capati = (r, i) => { const [b, f] = pzAt(r, PZCAPATI, i); return { q: `Dalam menu inovasi <i>Capati Kerabu Mangga Ayam</i>, apakah peranan <b>${b.toLowerCase()}</b>?`, ans: vcap(f) + '.', work: ['Menu ini menggabungkan unsur tradisional dan moden dalam satu hidangan.'], fig: pzIkon('menu') }; };
// SP 2.4.1 · BT ms 164
PZ.elemen = (r, i) => { const j = i == null ? r.i(0, 9) : i % 10, [n, d, ex] = PZEL[j % 5]; return GEN_LQ('elemen', { e: ex[Math.floor(j / 5) % 2], ans: n, work: [`${n}: ${d}.`] }, { fig: pzIkon('prompt') }); };
PZ.elemenD = (r, i) => { const [n, d] = pzAt(r, PZEL, i); return { q: `Elemen prompt manakah yang ${d}?`, ans: n, work: ['Lima elemen prompt: peranan, tugasan, konteks, format, batasan.'], fig: pzIkon('prompt') }; };
// SP 2.4.1 · BT ms 164
PZ.elak = (r, i) => { const [n, d] = pzAt(r, PZELAK, i); return { q: `Mengapakah kita perlu mengelakkan kesilapan ini semasa menulis prompt: <i>${n.toLowerCase()}</i>?`, ans: vcap(d) + '.', work: ['Prompt yang baik: jelas, khusus dan mudah difahami.'], fig: pzIkon('prompt') }; };
// SP 2.4.1 · BT ms 163
PZ.etai = (r, i) => { const [n, s] = pzAt(r, PZETAI, i); return GEN_LQ('etai', { s, ans: n, work: ['Enam etika: menyemak maklumat, menjaga privasi, menilai hasil AI, menghormati kepelbagaian, kekal kreatif, bertanggungjawab.'] }, { fig: pzIkon('ai') }); };
const PZBS4 = [ // SP 2.4.1 · BT ms 92–94, 162–164
  ['Hasil cadangan aplikasi AI boleh terus digunakan tanpa dinilai.', 0, 'AI hanya memberi idea asas; hasil akhir perlu dinilai sendiri.'],
  ['Prompt ialah arahan atau soalan kepada sistem AI.', 1, 'Buku teks ms 164.'],
  ['Murid boleh memasukkan nombor kad pengenalan ke dalam prompt.', 0, 'Etika menjaga privasi melarangnya.'],
  ['Menggabungkan terlalu banyak tugasan dalam satu prompt menjadikan jawapan AI kurang teratur.', 1, 'Perkara yang perlu dielakkan.'],
  ['Melaksanakan uji cuba dan memastikan keselamatan makanan ialah peranan murid.', 1, 'Buku teks ms 92.'],
  ['AI boleh membantu menguji idea inovasi melalui simulasi dan ujian maya.', 1, 'Buku teks ms 162.'],
  ['"Susun jawapan dalam bentuk jadual" ialah elemen batasan.', 0, 'Itu elemen format.']
];
// SP 2.4.1 · BT ms 92–94, 163–164
PZ.k24 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Tulis satu prompt lengkap untuk meminta AI mencadangkan menu sarapan sihat bagi murid Tingkatan 1. Labelkan kelima-lima elemen prompt.', ans: 'Contoh: [Peranan] Anda ialah pakar pemakanan. [Tugasan] Cadangkan satu menu sarapan sihat [Konteks] untuk murid Tingkatan 1 yang aktif bersukan. [Format] Paparkan bahan dalam senarai bernombor. [Batasan] Guna bahan halal dan tidak melebihi 80 patah perkataan.', work: ['Lima elemen: peranan, tugasan, konteks, format, batasan (buku teks ms 164).', 'Terima prompt lain yang lengkap.'], fig: pzIkon('prompt') };
  if (j === 1) return { q: 'AI mencadangkan satu resipi baharu kepada kumpulan kamu. Terangkan tiga perkara yang perlu kamu lakukan sebelum menggunakannya.', ans: 'Semak maklumat dan khasiat dengan sumber sahih; tapis supaya idea realistik, selamat, halal dan sesuai; ubah suai rasa ikut lokaliti; lakukan uji cuba untuk memastikan keselamatan makanan.', work: ['Peranan murid (ms 92) dan etika AI (ms 163).'], fig: pzIkon('ai') };
  return { q: 'Prompt seorang murid: "Bagi resipi." Kenal pasti dua kelemahan prompt ini dan tulis semula prompt yang lebih baik.', ans: 'Kelemahan: terlalu ringkas dan tidak jelas; tiada format, sasaran pembaca atau batasan. Contoh prompt baharu: "Anda ialah pakar pemakanan. Cadangkan satu resipi makan tengah hari sihat untuk murid Tingkatan 1. Susun dalam bentuk jadual bahan dan langkah. Guna bahan halal."', work: ['Perkara yang perlu dielakkan: buku teks ms 164.'], fig: pzIkon('prompt') };
};
/* ---------- 2.5 ---------- */
// SP 2.5.1 · BT ms 96–97
PZ.kaedah = (r, i) => { const [n, d] = pzAt(r, PZKAEDAH, i); return GEN_LQ('kaedah', { d, ans: n, work: ['Tiga kaedah: temu bual ringkas, maklum balas dalam talian, borang soal selidik digital.'] }, { fig: pzIkon('maklum') }); };
// SP 2.5.1 · BT ms 97
PZ.penting = (r, i) => { const s = pzAt(r, PZPENTING, i), w = s.split(' '), a = w.slice(0, 3).join(' '); return { q: `Lengkapkan kepentingan mengumpul maklum balas pengguna ini: <i>${a} …</i>`, ans: s + '.', work: ['Kepentingan lain: ' + PZPENTING.filter(x => x !== s).join('; ').toLowerCase() + '.'], fig: pzIkon('maklum') }; };
// SP 2.5.1 · BT ms 96
PZ.apa = (r, i) => { const j = i == null ? r.i(0, 1) : i % 2; return j ? { q: 'Berikan dua contoh cadangan inovasi bidang pemakanan sihat yang boleh dinilai melalui maklum balas pengguna.', ans: 'Produk makanan dan sistem penilaian nutrisi.', work: ['Buku teks ms 96.'], fig: pzIkon('maklum') } : { q: 'Berikan tiga contoh bahan promosi makanan sihat yang boleh dinilai melalui maklum balas pengguna.', ans: 'Poster, video, infografik, brosur digital (mana-mana tiga).', work: ['Buku teks ms 96.'], fig: pzIkon('maklum') }; };
// SP 2.5.2 · BT ms 98
PZ.analisis = (r, i) => { const k = i == null ? r.i(1, 3) : (i % 3) + 1; return { q: `Apakah langkah analisis maklum balas selepas "${PZANALISIS[k - 1].toLowerCase()}"?`, ans: PZANALISIS[k], work: [PZANALISIS.map((x, j) => `${j + 1}. ${x}`).join(' · ')], fig: pzIkon('analisis') }; };
// SP 2.5.2 · BT ms 95, 98 (komen 5–7 contoh rekaan)
PZ.komen = (r, i) => { const [k, c, t] = pzAt(r, PZKOMEN, i); return GEN_LQ('komen', { k, ans: c, work: [`Tindakan: ${t}`] }, { fig: pzIkon('maklum') }); };
PZ.tindakan = (r, i) => { const [k, , t] = pzAt(r, PZKOMEN.filter(x => x[1] === 'Penambahbaikan'), i); return { q: `Maklum balas: <i>"${k}"</i> Cadangkan satu tindakan penambahbaikan.`, ans: t, work: ['Penambahbaikan mesti berdasarkan maklum balas, bukan andaian.'], fig: pzIkon('analisis') }; };
// SP 2.5.2 · BT ms 98
PZ.hamparan = () => ({ q: 'Aplikasi apakah yang boleh digunakan untuk menganalisis maklum balas, dan dalam bentuk apakah data dipaparkan?', ans: 'Aplikasi hamparan elektronik; data dipaparkan dalam bentuk jadual atau graf.', work: ['Analisis mengenal pasti kekuatan, kelemahan dan penambahbaikan.'], fig: pzIkon('analisis') });
const PZBS5 = [ // SP 2.5.1–2.5.2 · BT ms 95–98
  ['Maklum balas dalam talian dapat menjangkau responden yang ramai dan menjimatkan kos.', 1, 'Buku teks ms 96.'],
  ['Temu bual ringkas sesuai dijalankan terhadap individu yang berpengalaman.', 1, 'Buku teks ms 96.'],
  ['Semua komen negatif perlu diabaikan.', 0, 'Komen penambahbaikan digunakan untuk memperbaiki bahan.'],
  ['Langkah pertama analisis ialah membuat penambahbaikan.', 0, 'Langkah pertama: kumpul semua maklum balas.'],
  ['Borang soal selidik digital membantu menganalisis maklum balas secara sistematik.', 1, 'Buku teks ms 97.'],
  ['Analisis maklum balas mengenal pasti kekuatan, kelemahan dan penambahbaikan.', 1, 'Buku teks ms 98.']
];
// SP 2.5.1–2.5.2 · BT ms 95–98
PZ.k25 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Empat maklum balas poster: (1) "Warna poster menarik tetapi teksnya agak kecil." (2) "Maklumat ringkas dan mudah difahami." (3) "Susun atur kemas dan menarik." (4) "Kuantiti bahan tidak dinyatakan dengan jelas." Kategorikan setiap komen dan cadangkan penambahbaikan poster.', ans: 'Positif: warna menarik (1), maklumat ringkas (2), susun atur kemas (3). Penambahbaikan: teks kecil (1), kuantiti tidak jelas (4). Tindakan: besarkan teks dan nyatakan kuantiti setiap bahan; kekalkan warna dan susun atur.', work: ['Buku teks ms 95, 98.'], fig: pzIkon('maklum') };
  if (j === 1) return { q: 'Kumpulan kamu mahu mengumpul maklum balas daripada 100 murid tentang video promosi. Pilih kaedah yang paling sesuai dan justifikasikan. Bagaimana data itu dianalisis?', ans: 'Borang soal selidik digital / maklum balas dalam talian: capai ramai responden, jimat kos, cepat dan sistematik. Data dianalisis dengan hamparan elektronik dalam bentuk jadual atau graf.', work: ['Buku teks ms 96–98.'], fig: pzIkon('analisis') };
  return { q: 'Bina dua soalan soal selidik untuk menilai poster promosi makanan sihat kumpulan kamu. Satu soalan mesti menggunakan skala.', ans: 'Contoh: (1) "Nilai kejelasan teks poster: 1 (sukar dibaca) hingga 5 (sangat jelas)." (2) "Apakah cadangan anda untuk menambah baik poster ini?"', work: ['Soalan mesti fokus pada satu aspek bahan promosi. (Contoh skala: Sangat Tidak Faham hingga Sangat Faham, buku teks ms 97.)'], fig: pzIkon('maklum') };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '2.1': {
    m: [() => PZ.nutF(pzRG), () => PZ.nutM(pzRG), () => PZ.pinggan(pzRG), () => PZ.cemar(pzRG), () => PZ.bs(pzRG, PZBS1), () => PZ.defn(pzRG, ['sihat', 'selamat', 'sanitasi'])],
    s: [() => PZ.ciri(pzRG), () => PZ.sani(pzRG), () => PZ.nutC(pzRG), () => PZ.beza(pzRG)],
    k: [() => PZ.k21(pzRG)]
  },
  '2.2': {
    m: [() => PZ.menu(pzRG), () => PZ.alat(pzRG), () => PZ.media(pzRG), () => PZ.bs(pzRG, PZBS2), () => PZ.seunit(pzRG)],
    s: [() => PZ.faktor(pzRG), () => PZ.kos(pzRG), () => PZ.etik(pzRG), () => PZ.langkahMenu(pzRG), () => PZ.jumlah(pzRG)],
    k: [() => PZ.k22(pzRG)]
  },
  '2.3': {
    m: [() => PZ.sedia(pzRG), () => PZ.langkah(pzRG), () => PZ.hidang(pzRG), () => PZ.bs(pzRG, PZBS3), () => PZ.rebus(pzRG)],
    s: [() => PZ.amal(pzRG), () => PZ.susun(pzRG), () => PZ.promo(pzRG), () => PZ.pelantar(pzRG), () => PZ.vg(pzRG)],
    k: [() => PZ.k23(pzRG)]
  },
  '2.4': {
    m: [() => PZ.peranan(pzRG), () => PZ.elemen(pzRG), () => PZ.bs(pzRG, PZBS4), () => PZ.defn(pzRG, ['ai', 'prompt']), () => PZ.capati(pzRG)],
    s: [() => PZ.etai(pzRG), () => PZ.inov(pzRG), () => PZ.elak(pzRG), () => PZ.aibantu(pzRG)],
    k: [() => PZ.k24(pzRG)]
  },
  '2.5': {
    m: [() => PZ.kaedah(pzRG), () => PZ.komen(pzRG), () => PZ.bs(pzRG, PZBS5), () => PZ.apa(pzRG)],
    s: [() => PZ.analisis(pzRG), () => PZ.tindakan(pzRG), () => PZ.penting(pzRG), () => PZ.hamparan(pzRG)],
    k: [() => PZ.k25(pzRG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const pzOff = {};
const pzI = (g, i) => { if (pzOff[g] == null || i === 0) pzOff[g] = wri(0, 50); return i + pzOff[g]; };
// 2.1
WG.nutF = i => PZ.nutF(pzRW, pzI('nutF', i));             // SP 2.1.1 · BT ms 65
WG.nutM = i => PZ.nutM(pzRW, pzI('nutM', i));             // SP 2.1.1 · BT ms 65
WG.pinggan = i => PZ.pinggan(pzRW, i);                    // SP 2.1.1 · BT ms 65
WG.def21 = i => PZ.defn(pzRW, ['sihat', 'selamat', 'sanitasi'], i); // SP 2.1.1, 2.1.2 · BT ms 64, 68–69
WG.cemar = i => PZ.cemar(pzRW, pzI('cemar', i));          // SP 2.1.4 · BT ms 68
WG.bs1 = i => PZ.bs(pzRW, PZBS1, pzI('bs1', i));          // SP 2.1.1–2.1.4 · BT ms 64–69
WG.ciri = i => PZ.ciri(pzRW, i);                          // SP 2.1.3 · BT ms 66
WG.ciriD = i => PZ.ciriD(pzRW, i);                        // SP 2.1.3 · BT ms 66
WG.sani = i => PZ.sani(pzRW, i);                          // SP 2.1.4 · BT ms 69
WG.beza = () => PZ.beza(pzRW);                            // SP 2.1.2 · BT ms 68–69
WG.k21 = i => PZ.k21(pzRW, i);                            // SP 2.1.1–2.1.4 · BT ms 64–69
// 2.2
WG.menu = i => PZ.menu(pzRW, pzI('menu', i));             // SP 2.2.1 · BT ms 71
WG.alat = i => PZ.alat(pzRW, pzI('alat', i));             // SP 2.2.3 · BT ms 75
WG.alatF = i => PZ.alatF(pzRW, pzI('alatF', i) + 4);      // SP 2.2.3 · BT ms 75
WG.media = i => PZ.media(pzRW, pzI('media', i));          // SP 2.2.6 · BT ms 80–81
WG.mediaD = i => PZ.mediaD(pzRW, pzI('mediaD', i) + 3);   // SP 2.2.6 · BT ms 80–81
WG.bs2 = i => PZ.bs(pzRW, PZBS2, pzI('bs2', i));          // SP 2.2.1–2.2.6 · BT ms 71–81
WG.faktor = i => PZ.faktor(pzRW, pzI('faktor', i));       // SP 2.2.1 · BT ms 72
WG.kos = i => PZ.kos(pzRW, i);                            // SP 2.2.4 · BT ms 77–78
WG.seunit = i => PZ.seunit(pzRW, i);                      // SP 2.2.4 · BT ms 77–78
WG.etik = i => PZ.etik(pzRW, pzI('etik', i));             // SP 2.2.5 · BT ms 79
WG.jumlah = i => PZ.jumlah(pzRW, i);                      // SP 2.2.4 · BT ms 78
WG.k22 = i => PZ.k22(pzRW, i);                            // SP 2.2.1–2.2.6 · BT ms 71–82
// 2.3
WG.sedia = i => PZ.sedia(pzRW, pzI('sedia', i));          // SP 2.3.1 · BT ms 83
WG.langkah = i => PZ.langkah(pzRW, i);                    // SP 2.3.2 · BT ms 86
WG.hidang = i => PZ.hidang(pzRW, pzI('hidang', i));       // SP 2.3.3 · BT ms 87
WG.bs3 = i => PZ.bs(pzRW, PZBS3, pzI('bs3', i));          // SP 2.3.1–2.3.5 · BT ms 83–90
WG.rebus = () => PZ.rebus(pzRW);                          // SP 2.3.2 · BT ms 86
WG.amal = i => PZ.amal(pzRW, pzI('amal', i));             // SP 2.3.1 · BT ms 84–85
WG.susun = () => PZ.susun(pzRW);                          // SP 2.3.2 · BT ms 86
WG.promo = i => PZ.promo(pzRW, pzI('promo', i));          // SP 2.3.4 · BT ms 89
WG.vg = i => PZ.vg(pzRW, i);                              // SP 2.3.4 · BT ms 89
WG.pelantar = i => PZ.pelantar(pzRW, i);                  // SP 2.3.5 · BT ms 90
WG.hidangK = () => PZ.hidangK(pzRW);                      // SP 2.3.3 · BT ms 87
WG.k23 = i => PZ.k23(pzRW, i);                            // SP 2.3.1–2.3.5 · BT ms 83–91
// 2.4
WG.peranan = i => PZ.peranan(pzRW, pzI('peranan', i));    // SP 2.4.1 · BT ms 92
WG.elemen = i => PZ.elemen(pzRW, i);                      // SP 2.4.1 · BT ms 164
WG.bs4 = i => PZ.bs(pzRW, PZBS4, pzI('bs4', i));          // SP 2.4.1 · BT ms 92–164
WG.def24 = i => PZ.defn(pzRW, ['ai', 'prompt'], i);       // SP 2.4.1 · BT ms 162, 164
WG.capati = i => PZ.capati(pzRW, i);                      // SP 2.4.1 · BT ms 94
WG.etai = i => PZ.etai(pzRW, pzI('etai', i));             // SP 2.4.1 · BT ms 163
WG.inov = i => PZ.inov(pzRW, i);                          // SP 2.4.1 · BT ms 93
WG.elak = i => PZ.elak(pzRW, i);                          // SP 2.4.1 · BT ms 164
WG.elemenD = i => PZ.elemenD(pzRW, i);                    // SP 2.4.1 · BT ms 164
WG.aibantu = i => PZ.aibantu(pzRW, i);                    // SP 2.4.1 · BT ms 162
WG.k24 = i => PZ.k24(pzRW, i);                            // SP 2.4.1 · BT ms 92–94, 163–164
// 2.5
WG.kaedah = i => PZ.kaedah(pzRW, pzI('kaedah', i));       // SP 2.5.1 · BT ms 96–97
WG.komen = i => PZ.komen(pzRW, pzI('komen', i));          // SP 2.5.2 · BT ms 95, 98
WG.bs5 = i => PZ.bs(pzRW, PZBS5, pzI('bs5', i));          // SP 2.5.1–2.5.2 · BT ms 95–98
WG.apa = i => PZ.apa(pzRW, i);                            // SP 2.5.1 · BT ms 96
WG.def25 = () => PZ.defn(pzRW, ['maklum']);               // SP 2.5.1 · BT ms 96
WG.analisis = i => PZ.analisis(pzRW, i);                  // SP 2.5.2 · BT ms 98
WG.tindakan = i => PZ.tindakan(pzRW, i);                  // SP 2.5.2 · BT ms 95, 98
WG.penting = i => PZ.penting(pzRW, pzI('penting', i));                    // SP 2.5.1 · BT ms 97
WG.hamparan = () => PZ.hamparan(pzRW);                    // SP 2.5.2 · BT ms 98
WG.k25 = i => PZ.k25(pzRW, i);                            // SP 2.5.1–2.5.2 · BT ms 95–98

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '2.1': [['m', 'nutF', 5], ['m', 'nutM', 4], ['m', 'pinggan', 3], ['m', 'def21', 2], ['m', 'bs1', 4], ['s', 'cemar', 3], ['s', 'ciri', 2], ['s', 'ciriD', 1], ['s', 'sani', 2], ['s', 'beza', 1], ['k', 'k21', 3]],
  '2.2': [['m', 'menu', 4], ['m', 'alat', 4], ['m', 'alatF', 2], ['m', 'media', 3], ['m', 'mediaD', 2], ['m', 'bs2', 3], ['s', 'faktor', 3], ['s', 'seunit', 1], ['s', 'kos', 2], ['s', 'etik', 2], ['s', 'jumlah', 1], ['k', 'k22', 3]],
  '2.3': [['m', 'sedia', 5], ['m', 'langkah', 4], ['m', 'hidang', 4], ['m', 'bs3', 4], ['m', 'rebus', 1], ['s', 'amal', 3], ['s', 'susun', 1], ['s', 'promo', 2], ['s', 'vg', 1], ['s', 'pelantar', 1], ['s', 'hidangK', 1], ['k', 'k23', 3]],
  '2.4': [['m', 'peranan', 5], ['m', 'elemen', 5], ['m', 'bs4', 4], ['m', 'def24', 2], ['m', 'capati', 2], ['s', 'etai', 3], ['s', 'inov', 2], ['s', 'elak', 2], ['s', 'elemenD', 1], ['s', 'aibantu', 1], ['k', 'k24', 3]],
  '2.5': [['m', 'kaedah', 3], ['m', 'komen', 6], ['m', 'bs5', 5], ['m', 'apa', 2], ['m', 'def25', 1], ['m', 'penting', 1], ['s', 'analisis', 3], ['s', 'tindakan', 3], ['s', 'penting', 2], ['s', 'hamparan', 1], ['k', 'k25', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function pzOpts(ans, cands) {
  const w = shuffle([...new Set(cands.filter(x => x !== ans))]).slice(0, 3);
  const opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const pzMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const CQGEN = {
  nutrien: [ // SP 2.1.1 · BT ms 65
    () => { const [m, n] = pick(PZMAK); return pzMcq(`Apakah nutrien utama dalam <b>${m.toLowerCase()}</b>?`, pzIkon('nutrien'), pzOpts(n, PZMAKO)); },
    () => { const [n, f] = pick(PZNUT); return pzMcq(`Nutrien manakah yang berfungsi: <i>${f}</i>?`, pzIkon('nutrien'), pzOpts(n, PZNUTN)); },
    () => { const k = ri(0, 2); return pzMcq('Dalam Pinggan Suku-Suku Separuh, apakah yang diisi pada bahagian bertanda ?', pzFigPinggan(k), pzOpts(['Sayur-sayuran dan buah-buahan', 'Karbohidrat', 'Protein'][k], ['Sayur-sayuran dan buah-buahan', 'Karbohidrat', 'Protein', 'Kuih-muih', 'Air manis'])); }
  ],
  selamat: [ // SP 2.1.2–2.1.4 · BT ms 66–69
    () => { const [s, j] = pick(PZCEMAR); return pzMcq(`<i>${s}</i> ialah pencemaran …`, pzIkon('selamat'), pzOpts(j, PZCEMARN.concat(['Digital']))); },
    () => { const [n, , s] = pick(PZCIRI); return pzMcq(`<i>${s}</i> Ciri makanan sihat manakah ini?`, pzIkon('ciri'), pzOpts(n, PZCIRI.map(x => x[0]))); },
    () => { const [n, d] = pick(PZSANI); return pzMcq(`Ciri sanitasi makanan yang merangkumi <i>${d}</i> ialah …`, pzIkon('sanitasi'), pzOpts(n, PZSANI.map(x => x[0]))); }
  ],
  menu: [ // SP 2.2.1–2.2.3 · BT ms 71–75
    () => { const [a, f] = pick(PZALAT); return pzMcq(`Alat yang digunakan untuk <i>${f}</i> ialah …`, pzIkon('alat'), pzOpts(a, PZALATN)); },
    () => { const [n, , s] = pick(PZFAKTOR); return pzMcq(`<i>${s}</i> Faktor pemilihan menu manakah ini?`, pzIkon('menu'), pzOpts(n, PZFAKN)); },
    () => { const [n, d] = pick(PZFAKTOR); return pzMcq(`Faktor yang bermaksud <i>${d}</i> ialah …`, pzIkon('menu'), pzOpts(n, PZFAKN)); }
  ],
  kos: [ // SP 2.2.4 · BT ms 77–78
    () => { const b = pzKosBaru(pzRG); return pzMcq(`${b.nama}: ${pzRM(b.harga)} untuk ${b.pek} ${b.u}. Berapakah harga seunit?`, pzFigKos(b, false), pzOpts(pzRM(b.seunit), [pzRM(b.seunit * 10), pzRM(b.harga), pzRM(b.seunit + 0.05), pzRM(Math.max(0.05, b.seunit - 0.05)), pzRM(b.harga / 2)])); },
    () => { const b = pzKosBaru(pzRG); return pzMcq(`${b.nama}: ${pzRM(b.harga)} untuk ${b.pek} ${b.u}. Resipi perlukan ${b.q} ${b.u}. Berapakah kosnya?`, pzFigKos(b, false), pzOpts(pzRM(b.kos), [pzRM(b.seunit), pzRM(b.kos + b.seunit), pzRM(b.harga), pzRM(b.kos * 2), pzRM(Math.max(0.05, b.kos - b.seunit))])); },
    () => pzMcq('Rumus yang betul untuk kos bahan ialah …', pzIkon('kos'), pzOpts('Kuantiti resipi × harga seunit', ['Kuantiti resipi × harga seunit', 'Harga runcit × saiz pek', 'Harga runcit + kuantiti resipi', 'Saiz pek ÷ harga runcit']))
  ],
  media: [ // SP 2.2.5–2.2.6, 2.3.4 · BT ms 79–81, 89
    () => { const [n, , s] = pick(PZMEDIA); return pzMcq(`Media kreatif digital paling sesuai untuk <i>${s}</i>:`, pzIkon('media'), pzOpts(n, PZMEDIAN)); },
    () => { const [n, d] = pick(PZMEDIA); return pzMcq(`<i>${vcap(d)}.</i> Media ini ialah …`, pzIkon('media'), pzOpts(n, PZMEDIAN)); },
    () => { const [s, ok] = pick(PZTIND); return pzMcq(`<i>${s}.</i> Tindakan ini …`, pzIkon('etika'), pzOpts(ok ? 'Beretika' : 'Tidak beretika', ['Beretika', 'Tidak beretika', 'Tiada kaitan dengan etika', 'Wajib dalam semua promosi'])); }
  ],
  dapur: [ // SP 2.3.1–2.3.3 · BT ms 83–87
    () => { const k = ri(1, 5); return pzMcq(`Langkah selepas "<i>${PZLANGKAH[k - 1].toLowerCase()}</i>" ialah …`, pzFigLangkah(PZLANGKAH, k), pzOpts(PZLANGKAH[k], PZLANGKAH)); },
    () => { const [s, ok] = pick(PZAMAL); return pzMcq(`<i>${s}.</i> Amalan ini …`, pzIkon('sedia'), pzOpts(ok ? 'Selamat dan bersih' : 'Tidak selamat', ['Selamat dan bersih', 'Tidak selamat', 'Tidak perlu dalam resipi', 'Hanya untuk makanan panas'])); },
    () => { const [n, d] = pick(PZHIDANG); return pzMcq(`Hidangan kreatif: <i>${d}</i>.`, pzIkon('hidang'), pzOpts(n, PZHIDANGN)); }
  ],
  promosi: [ // SP 2.3.4–2.3.5 · BT ms 89–90
    () => { const [n, d] = pick(PZPROMO); return pzMcq(`Langkah promosi yang melibatkan <i>${d}</i> ialah …`, pzIkon('promosi'), pzOpts(n, PZPROMON)); },
    () => pzMcq('Langkah pertama menghasilkan bahan promosi digital ialah …', pzIkon('promosi'), pzOpts('Perancangan', PZPROMON)),
    () => pzMcq('Pilihan pelantar digital bergantung kepada …', pzIkon('promosi'), pzOpts('Jenis bahan dan sasaran penonton', ['Jenis bahan dan sasaran penonton', 'Warna kegemaran pencipta', 'Harga telefon pintar', 'Bilangan bahan masakan']))
  ],
  ai: [ // SP 2.4.1 · BT ms 92–94, 162–164
    () => { const [s, w] = pick(PZPERANAN); return pzMcq(`<i>${s}.</i> Ini peranan …`, pzIkon('ai'), pzOpts(w === 'AI' ? 'Aplikasi AI' : 'Murid', ['Aplikasi AI', 'Murid', 'Pembekal bahan', 'Pengguna kantin'])); },
    () => { const j = ri(0, 9), [n, , ex] = PZEL[j % 5]; return pzMcq(`<i>${ex[Math.floor(j / 5)]}</i> ialah elemen prompt …`, pzIkon('prompt'), pzOpts(n, PZELN)); },
    () => { const [n, s] = pick(PZETAI); return pzMcq(`<i>${s}</i> Etika AI ini ialah …`, pzIkon('ai'), pzOpts(n, PZETAIN)); }
  ],
  nilai: [ // SP 2.5.1–2.5.2 · BT ms 95–98
    () => { const [n, d] = pick(PZKAEDAH); return pzMcq(`Kaedah yang <i>${d}</i>:`, pzIkon('maklum'), pzOpts(n, PZKAEDAHN.concat(['Iklan televisyen']))); },
    () => { const [k, c] = pick(PZKOMEN); return pzMcq(`Komen <i>"${k}"</i> dikategorikan sebagai …`, pzIkon('maklum'), pzOpts(c, ['Positif', 'Penambahbaikan', 'Tidak berkaitan', 'Etika digital'])); },
    () => { const k = ri(1, 3); return pzMcq(`Langkah analisis selepas "<i>${PZANALISIS[k - 1].toLowerCase()}</i>":`, pzIkon('analisis'), pzOpts(PZANALISIS[k], PZANALISIS)); }
  ]
};
const CQT = { nutrien: 'Nutrien & pinggan', selamat: 'Ciri & keselamatan', menu: 'Menu & peralatan', kos: 'Kos bahan', media: 'Media & etika', dapur: 'Dapur sandwic', promosi: 'Promosi digital', ai: 'AI & prompt', nilai: 'Maklum balas' };
function pzCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.nutrien;
  const k = L === 0 ? (Math.random() < .7 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) { return pzCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return pzCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
