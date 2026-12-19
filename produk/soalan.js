'use strict';
/* =================== PRODUK · SOALAN BAB 2 PEMBANGUNAN PRODUK (RBT Tingkatan 3) ===================
   Sumber: DSKP RBT T3 SK 2.1 (SP 2.1.1 – 2.1.10) dan buku teks RBT T3 (ms 38 – 121).
   Latihan Kelas guna Math.random; Lembaran Kerja guna rawak berbenih (wri/wpick/WR) supaya bank sentiasa sama.
   Soalan pengiraan (kos upah, kaedah unit, kos seunit, kos jualan, keuntungan, peratus maklum balas, carta Gantt)
   menggunakan nombor rawak; rumus ikut buku teks ms 77 – 79 dan ms 99. Nama global berawalan pd. */

/* =================== pembantu rawak =================== */
const pdRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const pdRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const pdShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pdAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);
const pdDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1]);
const pdLow = s => s[0].toLowerCase() + s.slice(1);
const pdRM = v => 'RM' + (Math.round(v * 100) / 100).toFixed(2);

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const pdT = (x, y, t, c = 'tx', z = 18, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const pdBox = (x, y, w, h, c, t, z = 16, tc = 'tx') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="2.5"/>` + (t ? String(t).split('\n').map((s, i, A) => pdT(x + w / 2, y + h / 2 + (i - (A.length - 1) / 2) * z * 1.2, s, tc, z)).join('') : '');
const pdLn = (x1, y1, x2, y2, c = 'mu', w = 3, ex = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"${ex}/>`;
const pdSvg = (vb, inner, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;

/* ikon soalan setiap subtopik */
function pdFigIkon(k) {
  const I = {
    kajian: pdBox(120, 30, 160, 190, 'tr', '') + [70, 105, 140].map(y => pdLn(145, y, 255, y, 'tr', 5)).join('') + `<path d="M150 180l16 16 32-36" fill="none" style="stroke:var(--am)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` + `<circle cx="300" cy="170" r="34" fill="none" style="stroke:var(--pa)" stroke-width="6"/>` + pdLn(324, 194, 350, 220, 'pa', 8),
    lakaran: `<path d="M120 60 L200 105 L120 150 L40 105 Z M40 105 L40 180 L120 225 L200 180 L200 105 M120 150 L120 225" transform="translate(40 -10)" style="fill:color-mix(in srgb,var(--pa) 18%,transparent);stroke:var(--pa)" stroke-width="4" stroke-linejoin="round"/>` + `<path d="M280 200 l70 -150 l20 10 l-70 150 z" style="fill:var(--am)"/><path d="M280 200 l-4 24 l24 -14 z" style="fill:var(--tx)"/>`,
    bajet: [0, 1, 2, 3].map(k => `<rect x="${90 + k * 40}" y="${200 - 30 - k * 34}" width="28" height="${30 + k * 34}" rx="4" style="fill:var(--am)"/>`).join('') + pdLn(80, 200, 250, 200, 'mu', 4) + pdT(320, 110, 'RM', 'gr', 56),
    uji: `<rect x="70" y="60" width="150" height="130" rx="14" style="fill:color-mix(in srgb,var(--tr) 18%,transparent);stroke:var(--tr)" stroke-width="4"/><circle cx="145" cy="125" r="34" fill="none" style="stroke:var(--tr)" stroke-width="5"/>` + [0, 1, 2].map(k => `<rect x="250" y="${70 + k * 44}" width="28" height="28" rx="6" fill="none" style="stroke:var(--mu)" stroke-width="3"/><path d="M256 ${84 + k * 44}l7 8 12-14" fill="none" style="stroke:var(--gr)" stroke-width="4" stroke-linecap="round"/>` + pdLn(292, 84 + k * 44, 350, 84 + k * 44, 'mu', 4)).join(''),
    dokumen: `<rect x="130" y="30" width="140" height="190" rx="10" style="fill:color-mix(in srgb,var(--pu) 18%,transparent);stroke:var(--pu)" stroke-width="4"/>` + [70, 100, 130, 160, 190].map(y => pdLn(155, y, 245, y, 'pu', 4)).join('') + pdT(200, 50, 'LAPORAN', 'pu', 14)
  };
  return pdSvg('0 0 400 240', I[k] || I.kajian, 'Ikon soalan');
}
/* carta Gantt: acts = [[nama, mula, tempoh]], W = bilangan minggu */
function pdFigGantt(acts, W) {
  const X0 = 230, CW = Math.min(36, Math.floor(360 / W)), H = 60 + acts.length * 44, cols = ['tr', 'pa', 'am', 'gr', 'pu', 'pk'];
  let s = pdT(X0 + W * CW / 2, 18, 'Minggu', 'mu', 14, 'middle', 600);
  for (let w = 1; w <= W; w++) s += pdT(X0 + (w - .5) * CW, 42, w, 'mu', 13, 'middle', 600) + pdLn(X0 + (w - 1) * CW, 54, X0 + (w - 1) * CW, H - 6, 'bd', 1);
  acts.forEach(([n, a, d], i) => {
    const y = 58 + i * 44;
    s += pdT(10, y + 20, n, 'tx', 14, 'start', 600) + `<rect x="${X0 + (a - 1) * CW + 2}" y="${y + 8}" width="${d * CW - 4}" height="26" rx="6" style="fill:var(--${cols[i % 6]})"/>` + pdLn(10, y + 42, X0 + W * CW, y + 42, 'bd', 1);
  });
  return pdSvg(`0 0 ${X0 + W * CW + 10} ${H}`, s, 'Carta Gantt');
}
/* bar masa ujian parameter */
function pdFigMasa(asp, a, b) {
  const mx = Math.max(a, b), sc = 240 / mx;
  return pdSvg('0 0 440 170', pdT(220, 18, `Ujian parameter: ${asp}`, 'tx', 16) +
    pdT(120, 65, 'Kaedah konvensional', 'mu', 13, 'end', 600) + `<rect x="130" y="50" width="${(a * sc).toFixed(1)}" height="30" rx="6" style="fill:var(--mu)"/>` + pdT(140 + a * sc, 65, a + ' min', 'tx', 14, 'start') +
    pdT(120, 120, 'Kaedah baharu', 'tr', 13, 'end', 600) + `<rect x="130" y="105" width="${(b * sc).toFixed(1)}" height="30" rx="6" style="fill:var(--tr)"/>` + pdT(140 + b * sc, 120, b + ' min', 'tx', 14, 'start'), 'Perbandingan masa ujian');
}
const pdRuang = () => pdSvg('0 0 420 260', `<rect x="10" y="10" width="400" height="240" rx="14" fill="none" style="stroke:var(--mu)" stroke-width="2" stroke-dasharray="8 7"/>` + pdT(210, 236, 'Ruang jawapan', 'mu', 14, 'middle', 600), 'Ruang jawapan');

/* =================== data (DSKP + buku teks) =================== */
const PDDEF = {                                                         // [istilah, takrif, rujukan]
  hasil: ['penghasilan produk', 'aktiviti menghasilkan produk baharu atau mengubah suai produk sedia ada bagi memenuhi keperluan dan kehendak pelanggan dengan mengaplikasikan teknologi terkini', 'SP 2.1.1 · BT ms 38'],
  brief: ['projek brief', 'proses perbincangan awal antara pengurus projek dengan pelanggan yang turut dihadiri oleh pereka bentuk', 'SP 2.1.1 · BT ms 43'],
  pmi: ['penyelesaian masalah inventif', 'kaedah penyelesaian masalah secara sistematik dengan masalah dan penyelesaiannya telah dikenal pasti terlebih dahulu, bukan berdasarkan idea spontan', 'SP 2.1.1 · BT ms 41'],
  elemen: ['elemen reka bentuk', 'unsur-unsur yang digunakan dalam lakaran bagi mempamerkan idea awal suatu rekaan', 'SP 2.1.3 · BT ms 53'],
  prinsip: ['prinsip reka bentuk', 'konsep atau peraturan yang digunakan oleh pereka bentuk ketika menggunakan elemen-elemen reka bentuk', 'SP 2.1.3 · BT ms 53'],
  ceraian: ['lakaran ceraian', 'lakaran yang menunjukkan hubungan antara setiap komponen (bahagian) pada suatu reka bentuk produk', 'SP 2.1.4 · BT ms 68'],
  kerja: ['lukisan kerja', 'lukisan yang menerangkan dengan terperinci rupa bentuk komponen suatu produk yang akan dihasilkan', 'SP 2.1.4 · BT ms 70'],
  jadual: ['jadual kerja', 'suatu perancangan aktiviti yang dipersembahkan dalam bentuk jadual berdasarkan senarai aktiviti dan tempoh masa setiap aktiviti', 'SP 2.1.5 · BT ms 73'],
  bajet: ['bajet', 'anggaran perbelanjaan yang diperlukan untuk memastikan projek yang dijalankan berjaya dan menguntungkan', 'SP 2.1.6 · BT ms 77'],
  unit: ['kaedah unit', 'bajet yang dibuat berdasarkan kuantiti barangan atau perkhidmatan (bilangan unit pengguna)', 'SP 2.1.6 · BT ms 77'],
  makmal: ['ujian makmal', 'pengujian terhadap produk berfungsi di dalam makmal atau bengkel dengan menggunakan peralatan dan kelengkapan tertentu', 'SP 2.1.8 · BT ms 95'],
  param: ['ujian parameter', 'pengujian terhadap produk berfungsi dalam situasi dan di lokasi yang sebenar bagi menentukan kefungsian, kesesuaian, keupayaan dan kebolehgunaan produk', 'SP 2.1.8 · BT ms 95'],
  dok: ['pendokumentasian', 'satu laporan bertulis yang menghuraikan perincian reka bentuk dari peringkat penjanaan idea hingga mock-up atau model produk dihasilkan', 'SP 2.1.10 · BT ms 102'],
  abstrak: ['abstrak', 'ringkasan bagi kandungan keseluruhan suatu laporan', 'SP 2.1.10 · BT ms 103']
};
// SP 2.1.1 · BT ms 38
const PDLANGKAH = ['Kajian keperluan pelanggan', 'Penyelesaian masalah inventif', 'Projek brief', 'Penjanaan idea', 'Lakaran idea', 'Penghasilan model', 'Pengujian / penambahbaikan', 'Pendokumentasian'];
// SP 2.1.1 · BT ms 41
const PDPMI = ['Kenal pasti masalah inventif', 'Bina model fungsi dengan garisan interaksi', 'Buat analisis berantai punca-kesan', 'Tentukan jenis percanggahan fizikal', 'Pilih prinsip inventif yang sesuai', 'Hasilkan cadangan penyelesaian dalam bentuk lakaran'];
// SP 2.1.1 · BT ms 39
const PDKKP = [['Jantina pelanggan', 'Maklumat pelanggan'], ['Umur pelanggan', 'Maklumat pelanggan'], ['Pekerjaan pelanggan', 'Maklumat pelanggan'], ['Latar belakang ekonomi pelanggan', 'Maklumat pelanggan'],
  ['Jenama produk yang digunakan', 'Latar belakang produk'], ['Kegunaan produk yang digunakan', 'Latar belakang produk'], ['Pengeluar produk', 'Latar belakang produk'],
  ['Perkhidmatan selepas jualan', 'Penambahbaikan'], ['Pesaing produk', 'Penambahbaikan'], ['Harapan pelanggan selepas produk ditambah baik', 'Penambahbaikan']];
const PDKKPN = ['Maklumat pelanggan', 'Latar belakang produk', 'Penambahbaikan'];
// SP 2.1.1 · BT ms 44
const PDBRIEF = [['Apakah kegunaan produk ini?', 'Fungsi'], ['Di manakah produk ini digunakan?', 'Fungsi'], ['Bagaimanakah cara produk ini dipersembahkan?', 'Persembahan'],
  ['Siapakah pesaing yang wujud?', 'Tujuan pasaran'], ['Siapakah yang akan menggunakannya?', 'Tujuan pasaran'], ['Berapakah jumlah yang diperlukan?', 'Kuantiti'],
  ['Adakah reka bentuk ini akan mendapat perhatian di pasaran?', 'Stail / gaya'], ['Adakah pelanggan mempunyai sebarang permintaan yang istimewa?', 'Kualiti'],
  ['Berapakah kos untuk menghasilkan seunit produk?', 'Anggaran kos seunit'], ['Bilakah pelanggan ingin projek ini disiapkan?', 'Jangka masa']];
const PDBRIEFN = ['Fungsi', 'Persembahan', 'Tujuan pasaran', 'Kuantiti', 'Stail / gaya', 'Kualiti', 'Anggaran kos seunit', 'Jangka masa'];
// SP 2.1.2 · BT ms 47 – 51
const PDJUST = ['Aplikasi teknologi yang dipilih', 'Tujuan penggunaan teknologi', 'Fungsi teknologi', 'Kekuatan dan kelemahan teknologi'];
const PDTEK = [['Motor AT', 'Reka bentuk elektrik', 'berputar untuk menggerakkan gear di dalam perumah'], ['Bateri', 'Reka bentuk elektrik', 'membekalkan kuasa kepada seluruh sistem'],
  ['Suis tekan tutup', 'Reka bentuk elektrik', 'menyambung dan memutuskan aliran arus'], ['Wayar lembar tunggal', 'Reka bentuk elektrik', 'mengalirkan arus ke setiap komponen di dalam litar'],
  ['Gear taji', 'Reka bentuk mekanikal', 'memindahkan kuasa dan memutarkan pad penggilap'], ['Pad penggilap', 'Reka bentuk mekanikal', 'menggilap dan membersihkan kasut']];
const PDBS1 = [                                                         // SP 2.1.1 – 2.1.2
  ['Produk boleh dihasilkan dalam bentuk barangan atau perkhidmatan.', 1, 'BT ms 38.'],
  ['Kajian keperluan pelanggan dijalankan selepas produk siap dihasilkan.', 0, 'Kajian dijalankan pada awal proses supaya idea memenuhi keperluan pelanggan (BT ms 39).'],
  ['Kandungan borang kajian keperluan pelanggan boleh diubah suai mengikut maklumat yang dikehendaki.', 1, 'BT ms 39.'],
  ['Projek brief dihadiri oleh pengurus projek, pelanggan dan pereka bentuk.', 1, 'BT ms 43.'],
  ['Maklumat projek brief yang disaring boleh ditunjukkan dalam jadual bermaklumat atau rajah bermaklumat.', 1, 'BT ms 45.'],
  ['Panggilan telefon lebih baik daripada sidang video untuk mendapatkan maklumat tambahan.', 0, 'Sidang video lebih baik berbanding panggilan telefon (BT ms 45).'],
  ['Masalah berus kasut diselesaikan dengan kaedah pemisahan masa.', 0, 'Kaedah pemisahan ruang dipilih kerana masalah berlaku pada masa yang sama (BT ms 42 – 43).'],
  ['Penggilap Kasut Magik menggabungkan reka bentuk elektrik dan reka bentuk mekanikal.', 1, 'BT ms 50.'],
  ['Kelemahan gear taji ialah sukar didapati.', 1, 'Jadual 2.5, BT ms 51.'],
  ['DSKP mencadangkan idea reka bentuk menggabungkan sekurang-kurangnya dua bidang ilmu.', 1, 'Catatan DSKP SP 2.1.1.']
];
// 2.1b · SP 2.1.3 · BT ms 53 – 57
const PDELEMEN = [['Garisan', 'cantuman satu siri titik yang mempunyai panjang dan jarak'], ['Warna', 'kesan pembalikan cahaya ke atas sesuatu objek'], ['Bentuk', 'objek yang mempunyai ruang, isi padu dan lebih daripada satu permukaan'],
  ['Rupa', 'ruang yang dikelilingi oleh garisan, dalam bentuk 2D dan mempunyai luas'], ['Nilai', 'kesan terang atau gelap sesuatu rona atau warna'], ['Ruang', 'kawasan kosong yang dikelilingi oleh elemen garisan'],
  ['Tekstur', 'impak permukaan yang boleh dilihat atau dirasai melalui sentuhan seperti kasar dan licin'], ['Saiz', 'ukuran atau dimensi bagi sesuatu objek']];
const PDPRINSIP = [['Keseimbangan', 'kesamaan, perhatian atau tumpuan pelbagai elemen yang digabungkan untuk membentuk suatu komposisi'], ['Pergerakan', 'aliran yang akan memimpin pergerakan pandangan mata terhadap sesuatu objek'],
  ['Kontras', 'perbezaan ketara pada ciri elemen yang digunakan'], ['Pengulangan', 'penyusunan elemen yang sama secara berulang'], ['Penekanan', 'tumpuan terhadap elemen yang diserlahkan'],
  ['Keringkasan', 'olahan idea yang kompleks untuk menghasilkan inti pati atau elemen yang penting sahaja'], ['Kesatuan', 'gabungan semua elemen untuk membentuk imej, konsep, tema atau idea yang sempurna'],
  ['Kepelbagaian', 'aplikasi pelbagai elemen, gaya, kualiti, nilai dan idea dalam sesuatu reka bentuk'], ['Harmoni', 'sesuatu yang dapat memberikan kedamaian dan menimbulkan emosi yang positif']];
const PDEP = PDELEMEN.map(x => [x[0], 'Elemen']).concat(PDPRINSIP.map(x => [x[0], 'Prinsip']));
// SP 2.1.3 · BT ms 52
const PDKONSEP = [['Kerusi malas direka bentuk supaya pengguna boleh duduk sambil merehatkan badan.', 'Bentuk mengikut fungsi'], ['Senduk dan penapis berbentuk raksasa "Loch Ness" mendapat permintaan kerana bentuknya menarik.', 'Fungsi mengikut bentuk'],
  ['Reka bentuk produk mesti memenuhi fungsi yang dikehendaki pelanggan sepenuhnya.', 'Bentuk mengikut fungsi'], ['Reka bentuk menentukan bagaimana produk akan berfungsi.', 'Fungsi mengikut bentuk'],
  ['Penggilap Kasut Magik direka mengikut konsep yang dipersetujui dalam projek brief.', 'Bentuk mengikut fungsi']];
const PDKONSEPN = ['Bentuk mengikut fungsi', 'Fungsi mengikut bentuk'];
// SP 2.1.4 · BT ms 64
const PDLAK3D = ['nama produk', 'saiz produk dan komponen', 'bahan yang digunakan', 'komponen atau bahagian produk', 'prinsip reka bentuk', 'elemen reka bentuk'];
// SP 2.1.4 · BT ms 70
const PDLUKIS = [['Menunjukkan bentuk objek dalam 3D dengan paksi 30°.', 'Lukisan isometrik'], ['Menunjukkan kedudukan komponen elektronik dalam bentuk simbol.', 'Lukisan skematik'],
  ['Menunjukkan bentuk objek dalam 2D melalui pandangan atas, hadapan dan sisi dengan ukuran sebenar.', 'Lukisan unjuran ortografik'], ['Menunjukkan urutan pemasangan dan hubungan antara komponen.', 'Lakaran ceraian']];
// SP 2.1.4 · BT ms 72 (Jadual 2.8, 2.9)
const PDULAS = [['Garisan digabungkan untuk menghasilkan rupa dan bentuk produk.', 'Garisan'], ['Terdapat kawasan antara pad penggilap dengan perumah.', 'Ruang'],
  ['Silinder dan kuboid digabungkan untuk menghasilkan produk.', 'Bentuk'], ['Ukuran dinyatakan pada lakaran produk.', 'Saiz'],
  ['Warna terang dan gelap menunjukkan arah cahaya dan bayang-bayang.', 'Nilai'], ['Suis berwarna hijau menonjol pada warna kayu.', 'Kontras'],
  ['Tekstur kayu dan butang tekan tutup diserlahkan pada produk.', 'Penekanan'], ['Bentuk bulatan dan kuboid yang ringkas digabungkan.', 'Keringkasan']];
// SP 2.1.4 · BT ms 64, 68
const PDCERAI = ['Menunjukkan urutan pemasangan komponen', 'Menggambarkan rupa sebenar reka bentuk produk', 'Menunjukkan kedudukan komponen', 'Menunjukkan hubungan antara komponen', 'Memudahkan proses pembuatan dan penyelenggaraan'];
const PDBS2 = [                                                         // SP 2.1.3 – 2.1.4
  ['Pereka bentuk bebas menentukan bilangan lakaran idea yang dihasilkan.', 1, 'Info Bestari, BT ms 59.'],
  ['Art marker merupakan media utama untuk menghasilkan lakaran.', 1, 'BT ms 64.'],
  ['Rupa ialah elemen dalam bentuk 3D yang mempunyai isi padu.', 0, 'Rupa ialah elemen 2D yang mempunyai luas; bentuk mempunyai isi padu (BT ms 54).'],
  ['Warna dikategorikan kepada warna panas dan warna sejuk.', 1, 'BT ms 55.'],
  ['Lukisan kerja dihasilkan selepas produk siap.', 0, 'Lukisan kerja dihasilkan sebelum model atau produk dihasilkan (BT ms 70).'],
  ['Keseimbangan boleh dibahagikan kepada simetri, asimetri dan jejari.', 1, 'Rajah 2.18, BT ms 56.'],
  ['Lakaran produk disarankan dalam bentuk 3D supaya mudah difahami.', 1, 'BT ms 64.'],
  ['DSKP menyarankan lakaran berkumpulan seramai maksimum lima orang murid.', 0, 'Saranan DSKP: maksimum 2 orang murid.'],
  ['Lakaran produk yang dipilih boleh dibuat menggunakan skala penuh atau nisbah.', 1, 'Catatan DSKP SP 2.1.3.']
];
// 2.1c · SP 2.1.5 · BT ms 73 – 74
const PDPANDU = ['Menentukan aktiviti yang perlu ada di dalam jadual', 'Menyusun aktiviti mengikut keutamaan', 'Menganggarkan sumber yang diperlukan untuk setiap aktiviti', 'Menganggarkan tempoh masa untuk melaksanakan setiap aktiviti', 'Menganggarkan kos dan menyediakan bajet bagi projek'];
const PDTUJUAN = ['Mengelakkan kerugian masa dan kos', 'Mengawal sumber tenaga pekerja', 'Mengelakkan pembaziran', 'Mengurus bahan mentah secara sistematik'];
const PDAKT = ['Kajian keperluan pelanggan', 'Projek brief', 'Melakar reka bentuk', 'Mock-up atau model', 'Mendapatkan bahan', 'Ukur, tanda dan potong', 'Kemasan', 'Pengujian dan penilaian', 'Dokumentasi'];
// SP 2.1.6 · BT ms 75 – 76
const PDALAT = [['Gergaji jig', 'memotong papan lapis, papan, MDF dan kepingan akrilik secara melengkung atau lurus'], ['Pembaris keluli', 'mengukur, menguji kerataan permukaan dan memindahkan ukuran kepada bahan kerja'],
  ['Sesiku L', 'membuat garisan bersudut tepat dan menguji kepersegian'], ['Mesin gerudi', 'menggerudi lubang dan memasang skru'], ['Mesin pelelas', 'membuat kemasan, meratakan dan melicinkan permukaan bahan kerja'],
  ['Apit G', 'mengapit bahan kerja ketika mengglu, menggerudi, memahat atau menggergaji'], ['Set memateri elektronik', 'memateri komponen-komponen elektronik'], ['Penjalur wayar', 'menjalur penebat wayar dan memotong wayar'],
  ['Pemotong styrofoam', 'memotong bahan kerja seperti span dan polistirena'], ['Ragum meja', 'memegang bahan kerja semasa memotong dan melelas']];
// SP 2.1.6 · BT ms 77
const PDSMART = [['S', 'Spesifik (Specific)', 'penetapan tujuan atau objektif projek'], ['M', 'Boleh diukur (Measurable)', 'pengukuran pengagihan kewangan dalam kos-kos yang terlibat'],
  ['A', 'Boleh dicapai (Attainable)', 'projek boleh dilaksanakan dari sudut keupayaan kewangan dan tenaga kerja'], ['R', 'Realistik (Realistic)', 'sesuai dengan kehendak pengguna'],
  ['T', 'Jangka masa ditetapkan (Time-bound)', 'tempoh masa dan sumber kewangan mencukupi untuk menyiapkan projek']];
const PDKOS = [['Bil elektrik', 'Kos overhed'], ['Bil air', 'Kos overhed'], ['Bayaran kepada pekerja yang memasang produk', 'Kos upah'], ['Kayu dan MDF', 'Kos bahan'], ['Motor AT dan bateri', 'Kos bahan'], ['Span dan glu PVA', 'Kos bahan']];
const PDKOSN = ['Kos bahan', 'Kos upah', 'Kos overhed'];
const PDBS3 = [                                                         // SP 2.1.5 – 2.1.6
  ['Jadual kerja boleh dipersembahkan dalam bentuk carta Gantt.', 1, 'BT ms 73 – 74.'],
  ['Kaedah unit sangat tepat kerana mengambil kira semua kos.', 0, 'Kaedah unit mudah dan pantas tetapi kurang tepat (BT ms 77).'],
  ['Kos yang terlibat dalam bajet ialah kos bahan, kos upah dan kos overhed.', 1, 'BT ms 77.'],
  ['Jumlah modal = kos bahan + kos upah + kos overhed.', 1, 'BT ms 79.'],
  ['Keuntungan = kos pengeluaran seunit − kos jualan.', 0, 'Keuntungan = kos jualan − kos pengeluaran seunit (BT ms 79).'],
  ['Gaji ialah wang yang dibayar dalam tempoh yang tetap.', 1, 'Info Bestari, BT ms 78.'],
  ['Jadual kerja tidak perlu menganggarkan tempoh masa setiap aktiviti.', 0, 'Garis panduan: anggarkan tempoh masa setiap aktiviti (BT ms 73).'],
  ['Huruf T dalam SMART bermaksud jangka masa ditetapkan.', 1, 'BT ms 77.']
];
// 2.1d · SP 2.1.7 · BT ms 80 – 81
const PDJENIS = [['Dihasilkan sebelum produk berfungsi sebahagian dibina.', 'Mock-up'], ['Boleh dibuat daripada kertas, gabus atau kadbod dan tidak berfungsi sepenuhnya.', 'Mock-up'],
  ['Hanya sebahagian komponen boleh berfungsi; kefungsian sebenar tidak dapat diuji.', 'Produk berfungsi sebahagian'], ['Dihasilkan selepas mock-up dan dinilai dari segi reka bentuk luaran.', 'Produk berfungsi sebahagian'],
  ['Menggunakan bahan sebenar dan mengikut saiz produk sebenar.', 'Produk berfungsi'], ['Berfungsi sepenuhnya dan diuji dalam situasi sebenar.', 'Produk berfungsi']];
const PDJENISN = ['Mock-up', 'Produk berfungsi sebahagian', 'Produk berfungsi'];
// SP 2.1.7 · BT ms 82 – 91
const PDTIGA = [['Menanda ukuran pada kayu dengan pensel tukang kayu', 'Mengukur, menanda dan memotong'], ['Memotong bahagian dalam kayu dengan gergaji jig', 'Mengukur, menanda dan memotong'],
  ['Memotong span dengan pemotong styrofoam', 'Mengukur, menanda dan memotong'], ['Meratakan glu PVA pada komponen untuk membentuk perumah', 'Membina dan mencantum'],
  ['Memateri wayar ke terminal motor AT', 'Membina dan mencantum'], ['Melekatkan penutup bateri dengan skru', 'Membina dan mencantum'],
  ['Membalut suis dengan masking tape sebelum menyapu tona kayu', 'Membuat kemasan'], ['Menyapu tona kayu pada perumah', 'Membuat kemasan']];
const PDTIGAN = ['Mengukur, menanda dan memotong', 'Membina dan mencantum', 'Membuat kemasan'];
// SP 2.1.7 · BT ms 90 – 91
const PDKEMAS = [['Cat', 'Turpentin'], ['Varnish', 'Thinner'], ['Syelek', 'Spirit bermetil'], ['Tona kayu', 'Turpentin'], ['Semburan lekar jernih', 'Thinner']];
const PDKEMASF = [['Tona kayu', 'menimbulkan warna asal dan ira kayu'], ['Cat', 'menghasilkan permukaan yang licin, berkilat dan kalis air'], ['Semburan lekar jernih', 'mengilatkan permukaan'], ['Pelekat', 'kemasan dan menutup kecacatan (paling mudah)']];
// SP 2.1.8 · BT ms 95 – 99
const PDUJI = [['Ujian beban dijalankan di bengkel dengan peralatan khas.', 'Ujian makmal'], ['Ujian kekuatan dengan suhu dan daya dikawal oleh peralatan.', 'Ujian makmal'], ['Ujian kemuluran bahan.', 'Ujian makmal'],
  ['Guru lelaki menggilap kasut menggunakan produk di sekolah.', 'Ujian parameter'], ['Masa menggilap kasut direkodkan dalam situasi sebenar.', 'Ujian parameter'], ['Produk diuji di lokasi sebenar untuk menentukan kebolehgunaan.', 'Ujian parameter']];
const PDASPEK = [['Produk boleh digunakan untuk membersihkan kasut.', 'Kefungsian'], ['Produk boleh membersihkan dan menggilap sepasang kasut dalam masa 4 minit.', 'Kefungsian'],
  ['Produk mempunyai pemegang yang selesa dipegang.', 'Ergonomik'], ['Kedudukan suis ON/OFF mudah dicapai oleh ibu jari.', 'Ergonomik'], ['Produk ringan dan boleh dikendalikan dengan sebelah tangan.', 'Ergonomik'],
  ['Kemasan tona kayu sangat sesuai dengan produk.', 'Reka bentuk dan nilai estetika'], ['Tekstur kayu sangat menyerlah dan menarik.', 'Reka bentuk dan nilai estetika'],
  ['Produk tidak mempunyai bahagian yang tajam.', 'Keselamatan'], ['Litar dalam produk terlindung dan ditutup dengan kemas.', 'Keselamatan']];
const PDASPEKN = ['Kefungsian', 'Ergonomik', 'Reka bentuk dan nilai estetika', 'Keselamatan'];
// SP 2.1.9 · BT ms 101
const PDBAIK = [['Putaran motor AT menjadi perlahan apabila pad penggilap ditekan kuat.', 'Menukar kepada motor AT yang mempunyai daya kilas yang tinggi.'],
  ['Bateri perlu diganti apabila kehabisan kuasa.', 'Menggunakan bateri yang boleh dicas semula melalui plag 3 pin atau USB.'],
  ['Perumah kayu mungkin pecah jika terjatuh atau reput selepas tempoh tertentu.', 'Menggunakan plastik atau fiber untuk perumah yang lebih tahan lasak dan ringan.']];
const PDBAIKP = ['Menambah atau menggantikan komponen yang rosak atau tidak bersesuaian', 'Membuat pengubahsuaian supaya produk lebih mantap dan efisien', 'Menambah baik kemasan seperti susunan komponen dan warna',
  'Mengubah reka bentuk produk untuk disesuaikan dengan fungsinya', 'Memberi perhatian terhadap ciri ergonomik', 'Memberi perhatian kepada ciri keselamatan'];
const PDBS4 = [                                                         // SP 2.1.7 – 2.1.9
  ['Prototaip ialah nama lain bagi produk berfungsi.', 1, 'Jadual 2.14, BT ms 80.'],
  ['Mock-up mesti dibuat daripada bahan sebenar produk.', 0, 'Mock-up bukan menggunakan bahan sebenar (BT ms 81).'],
  ['Mata gerudi bersaiz kecil digunakan dahulu supaya kayu tidak pecah.', 1, 'TIP Bestari, BT ms 87.'],
  ['Kerja kemasan cat sembur dilakukan selepas pemasangan.', 0, 'Cat sembur perlu dilakukan sebelum pemasangan (BT ms 90).'],
  ['Berus syelek dicuci dengan spirit bermetil.', 1, 'Info Bestari, BT ms 91.'],
  ['Keberkesanan produk diukur berdasarkan projek brief, kehendak pelanggan dan ketepatan rupa bentuk.', 1, 'BT ms 95.'],
  ['Penilaian produk dibuat menggunakan borang soal selidik.', 1, 'BT ms 98.'],
  ['Penambahbaikan dibuat tanpa merujuk laporan pengujian.', 0, 'Penambahbaikan berdasarkan laporan pengujian dan penilaian (BT ms 101).'],
  ['DSKP: laporan keputusan ujian disediakan dalam bentuk jadual.', 1, 'Catatan DSKP SP 2.1.8.']
];
// 2.1e · SP 2.1.10 · BT ms 103 – 105
const PDFORMAT = ['Muka hadapan', 'Penghargaan', 'Abstrak', 'Kandungan', '1.0 Pengenalan', '2.0 Penentuan gabungan teknologi', '3.0 Perancangan konsep', '4.0 Lakaran akhir',
  '5.0 Jadual kerja', '6.0 Pengurusan kewangan', '7.0 Penghasilan produk', '8.0 Pengujian dan penilaian', '9.0 Cadangan penambahbaikan', '10.0 Penutup', 'Bibliografi', 'Lampiran'];
const PDISI = [['Nama produk, nama murid, nombor kad pengenalan, penilai dan tarikh dihantar', 'Muka hadapan'], ['Ucapan terima kasih kepada pihak yang membantu', 'Penghargaan'],
  ['Ringkasan kandungan keseluruhan laporan', 'Abstrak'], ['Tajuk, subtajuk dan nombor halaman', 'Kandungan'], ['Kajian keperluan pelanggan, penyelesaian masalah inventif dan projek brief (5W + 1H)', '1.0 Pengenalan'],
  ['Teknologi yang dipilih serta tujuan, fungsi, kekuatan dan kelemahannya', '2.0 Penentuan gabungan teknologi'], ['Semua lakaran idea dalam 2D, 3D, hitam putih atau berwarna', '3.0 Perancangan konsep'],
  ['Lakaran bermaklumat dengan elemen dan prinsip reka bentuk', '4.0 Lakaran akhir'], ['Carta Gantt atau rangkaian aktiviti', '5.0 Jadual kerja'], ['Konsep SMART: kos pengeluaran dan harga jualan', '6.0 Pengurusan kewangan'],
  ['Langkah mengukur, menanda, memotong, mencantum dan kemasan', '7.0 Penghasilan produk'], ['Kaedah ujian, keputusan dan borang soal selidik', '8.0 Pengujian dan penilaian'],
  ['Harapan pereka bentuk dan kelebihan produk', '10.0 Penutup'], ['Senarai rujukan dalam format APA', 'Bibliografi'], ['Lukisan ortografik, brosur dan manual pengguna', 'Lampiran']];
const PDFORMATB = PDFORMAT.map(x => x.replace(/^\d+\.0 /, ''));   // tanpa nombor, untuk soalan susun
const PD5W = [['What', 'Apakah produk yang dihasilkan?'], ['Why', 'Mengapakah produk dihasilkan?'], ['Who', 'Siapakah pengguna sasaran bagi produk?'], ['When', 'Bilakah produk digunakan?'], ['Where', 'Di manakah produk digunakan?'], ['How', 'Bagaimanakah produk berfungsi?']];
const PDPENTING = ['Menjadi bukti rekaan seseorang pereka bentuk', 'Diperlukan untuk memfailkan permohonan paten', 'Memudahkan membuat rujukan dan penyelidikan (R&amp;D)'];
const PDBS5 = [                                                         // SP 2.1.10
  ['MyIPO bertanggungjawab membangun dan menguruskan sistem harta intelek di Malaysia.', 1, 'Info Bestari, BT ms 102.'],
  ['Abstrak diletakkan selepas bahagian penutup laporan.', 0, 'Abstrak diletakkan selepas penghargaan, sebelum kandungan (BT ms 103).'],
  ['Bibliografi ditulis mengikut format APA.', 1, 'BT ms 105.'],
  ['Pendokumentasian diperlukan untuk memfailkan permohonan paten.', 1, 'BT ms 103.'],
  ['Lampiran memuatkan bahan yang tidak diletakkan dalam bahagian penerangan laporan.', 1, 'BT ms 105.'],
  ['Persembahan produk hanya dibuat kepada guru, bukan kepada rakan sekelas.', 0, 'Persembahan di hadapan guru dan rakan-rakan sekelas (BT ms 105).'],
  ['Konsep 5W + 1H digunakan dalam bahagian pengenalan laporan.', 1, 'BT ms 104.'],
  ['Kandungan laporan tidak perlu menyatakan nombor halaman.', 0, 'Nombor halaman dinyatakan untuk memudahkan rujukan (BT ms 103).']
];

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
    ({ x, pilih }) => ({ q: `<b>${x}</b><br>Kelaskan sebagai: ${pilih}.` }),
    ({ x, pilih }) => ({ q: `Pilih kategori yang betul (${pilih}) bagi: <b>${x}</b>` }),
    ({ x, pilih }) => ({ q: `"${x}"<br>Nyatakan kategorinya (${pilih}).` })
  ],
  fungsi: [
    ({ k, ctx }) => ({ q: `Nyatakan fungsi <b>${pdLow(k)}</b>${ctx}.` }),
    ({ k, ctx }) => ({ q: `Apakah fungsi ${pdLow(k)}${ctx}?` }),
    ({ f, jenis }) => ({ q: `Namakan ${jenis} yang berfungsi untuk <i>${f}</i>.` })
  ],
  maksud: [
    ({ k, jenis }) => ({ q: `Apakah maksud ${jenis} <b>${pdLow(k)}</b>?` }),
    ({ k, jenis }) => ({ q: `Terangkan ${jenis} <b>${pdLow(k)}</b>.` }),
    ({ f, jenis }) => ({ q: `"${vcap(f)}." Namakan ${jenis} ini.` })
  ],
  upah: [
    ({ p, j, k, h }) => ({ q: `${p} orang pekerja bekerja ${j} jam sehari selama ${h} hari dengan kadar upah RM${k} sejam. Hitung kos upah.` }),
    ({ p, j, k, h }) => ({ q: `Hitung kos upah projek: bilangan pekerja = ${p}, masa = ${j} jam sehari, kadar upah = RM${k} sejam, bilangan hari = ${h}.` }),
    ({ p, j, k, h }) => ({ q: `Sebuah kumpulan ${p} orang menghasilkan produk selama ${h} hari, ${j} jam setiap hari. Kadar upah ialah RM${k} sejam. Berapakah kos upah?` })
  ],
  unit: [
    ({ kos, n, benda, siapa }) => ({ q: `Kos ${benda} bagi seorang ${siapa} ialah ${pdRM(kos)}. Gunakan kaedah unit untuk menghitung bajet bagi ${n} orang ${siapa}.` }),
    ({ kos, n, benda, siapa }) => ({ q: `Dengan kaedah unit, hitung bajet ${benda} untuk ${n} orang ${siapa} jika kos seorang ialah ${pdRM(kos)}.` }),
    ({ kos, n, benda, siapa }) => ({ q: `Bajet ${benda}: ${n} orang ${siapa} × ${pdRM(kos)} seorang. Berapakah jumlah bajet mengikut kaedah unit?` })
  ]
};

/* =================== pembina soalan (r = pdRG atau pdRW; i = indeks tetap untuk Lembaran) =================== */
const PD = {};
PD.defn = (r, keys, i) => { const [ist, df, rj] = PDDEF[pdAt(r, keys, i)]; return GEN_LQ('defn', { istilah: ist, ans: vcap(df) + '.', work: [`Rujukan: ${rj}.`] }); };
PD.bs = (r, bank, i) => { const [s, ok, w] = pdAt(r, bank, i); return GEN_LQ('bs', { s, ok, ans: ok ? 'Betul' : 'Salah', work: [ok ? `Pernyataan ini betul. Rujukan: ${w}` : `Pernyataan ini salah. ${w}`] }); };
PD.kelas = (r, bank, pilih, i, fig, why) => { const [x, k] = pdAt(r, bank, i); return GEN_LQ('kelas', { x, pilih, ans: k, work: [why ? why(x, k) : `${x}: ${pdLow(k)}.`] }, fig ? { fig } : {}); };
PD.fungsi = (r, bank, ctx, i, fig, rj, jenis = 'peralatan', key = 'fungsi') => {
  const [k, f] = pdAt(r, bank, i), v = vq(key, { k, f, ctx, jenis, ans: '', work: [] }), tanya = /Namakan/.test(v.q);
  return Object.assign({ q: v.q, ans: tanya ? k : vcap(f) + '.', work: [`${k}: ${f}${rj ? ' (' + rj + ')' : ''}.`] }, fig ? { fig } : {});
};
/* susun langkah: K = senarai betul; pilih n langkah berturutan */
PD.susun = (r, K, tajuk, rj, n) => {
  n = Math.min(n || K.length, K.length); const s0 = r.i(0, K.length - n), L = K.slice(s0, s0 + n);
  let o; do o = pdShuf(r, L.map((_, k) => k)); while (o.every((v, k) => v === k));
  const H = 'abcdefgh';
  return { q: `${tajuk}<br>${o.map((k, j) => `(${H[j]}) ${L[k]}`).join('<br>')}`, ans: L.map((_, k) => `(${H[o.indexOf(k)]})`).join(' → '), work: [L.join(' → ') + '.', `Rujukan: ${rj}.`] };
};
/* senarai dengan satu tempat kosong */
PD.kosong = (r, K, tajuk, rj, i) => { const j = i == null ? r.i(0, K.length - 1) : i % K.length; return { q: `${tajuk}<br>${K.map((x, k) => k === j ? '________' : x).join('; ')}.`, ans: vcap(K[j]) + '.', work: [`Rujukan: ${rj}.`] }; };

/* ---------- 2.1a ---------- */
// SP 2.1.2 · BT ms 50 – 51
PD.tek = (r, i) => { const [k, t, f] = pdAt(r, PDTEK, i); return { q: `Dalam Penggilap Kasut Magik, komponen <b>${pdLow(k)}</b> tergolong dalam teknologi apakah? Nyatakan fungsinya.`, ans: `${t}. Fungsi: ${f}.`, work: ['Gabungan reka bentuk elektrik dan mekanikal (BT ms 50 – 51).'] }; };
// SP 2.1.1 · BT ms 42 – 43
PD.k1a = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Pengguna berus kasut tidak dapat memberikan tekanan yang sekata dan tangan menjadi lenguh ketika menggilap. Masalah ini berlaku pada masa yang sama. (a) Nyatakan jenis pemisahan yang dipilih. (b) Namakan dua prinsip inventif yang sesuai dan terangkan konsepnya.', ans: '(a) Pemisahan ruang. (b) Pengantara: memperkenalkan komponen baharu, iaitu motor elektrik yang memutar berus dengan laju seragam. Tidak simetri: mengubah bentuk kepada simetri, iaitu berus bulat dan simetri supaya berputar dengan stabil.', work: ['BT ms 42 – 43, Jadual 2.1.'] };
  if (j === 1) return { q: 'Seorang pereka bentuk mahu menghasilkan produk baharu. Terangkan empat justifikasi yang perlu dipertimbangkan semasa memilih teknologi, dan berikan contoh bagi Penggilap Kasut Magik.', ans: 'Aplikasi teknologi: gabungan reka bentuk elektrik dan mekanikal. Tujuan: mengatasi kelemahan berus kasut konvensional. Fungsi: motor AT memutar gear, gear taji memutar pad penggilap. Kekuatan dan kelemahan: lebih banyak kekuatan (contoh: motor AT kecil dan tahan lama) berbanding kelemahan (gear taji sukar didapati).', work: ['SP 2.1.2 · BT ms 47 – 51.'] };
  return { q: 'Anda ingin menghasilkan sebuah produk untuk kelas anda (contoh rekaan: bekas alat tulis). Sediakan borang projek brief ringkas yang mengandungi lapan kriteria pertimbangan utama dan catatan bagi setiap kriteria.', ans: 'Fungsi, persembahan, tujuan pasaran, kuantiti, stail/gaya, kualiti, anggaran kos seunit dan jangka masa, setiap satu dengan catatan yang sesuai.', work: ['Borang projek brief, Jadual 2.2, BT ms 44.'], fig: pdRuang(), kind: 'lukis' };
};
/* ---------- 2.1b ---------- */
// SP 2.1.4 · BT ms 64
PD.lak3d = (r, i) => { const j = i == null ? r.i(0, 5) : i % 6, ada = PDLAK3D.filter((_, k) => k !== j); return { q: `Sebuah lakaran 3D hanya menyatakan ${pdDan(ada)}. Maklumat apakah yang masih tiada untuk menjadikannya lakaran 3D bermaklumat?`, ans: vcap(PDLAK3D[j]) + '.', work: ['Rajah 2.24: enam maklumat pada lakaran 3D (BT ms 64).'] }; };
// SP 2.1.4 · BT ms 72
PD.ulas = (r, i) => { const [s, k] = pdAt(r, PDULAS, i), el = PDELEMEN.some(x => x[0] === k); return { q: `Analisis lakaran Penggilap Kasut Magik: "<i>${s}</i>" Ulasan ini menunjukkan ${el ? 'elemen' : 'prinsip'} reka bentuk yang manakah?`, ans: k + '.', work: [`${k}: ${(el ? PDELEMEN : PDPRINSIP).find(x => x[0] === k)[1]} (BT ms 72).`] }; };
PD.k1b = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Bezakan konsep bentuk mengikut fungsi (<i>form follow function</i>) dengan fungsi mengikut bentuk (<i>function follow form</i>). Berikan satu contoh produk bagi setiap konsep.', ans: 'Bentuk mengikut fungsi: reka bentuk mengikut fungsi yang dikehendaki pelanggan dan mesti memenuhi fungsi sepenuhnya (contoh: kerusi malas). Fungsi mengikut bentuk: reka bentuk mewujudkan fungsi produk dan lazimnya menarik (contoh: senduk "Loch Ness").', work: ['Jadual 2.6, BT ms 52.'] };
  if (j === 1) return { q: 'Hasilkan lakaran 3D bermaklumat bagi satu produk pilihan anda. Nyatakan nama produk, saiz, bahan, komponen, elemen dan prinsip reka bentuk.', ans: 'Lakaran 3D lengkap dengan nama produk, saiz produk dan komponen, bahan, komponen, elemen dan prinsip reka bentuk.', work: ['Rajah 2.24 – 2.25, BT ms 64 – 65.'], fig: pdRuang(), kind: 'lukis' };
  return { q: 'Seorang murid menganalisis lakaran produknya dan mendapati prinsip pergerakan, pengulangan, kepelbagaian dan harmoni tiada. Adakah lakaran itu gagal? Justifikasikan dan cadangkan satu penambahbaikan.', ans: 'Tidak semestinya gagal. Prinsip dipilih mengikut kesesuaian dan kehendak pelanggan (contoh Penggilap Kasut Magik juga tiada prinsip ini). Cadangan: tambah pengulangan corak pada pemegang jika sesuai dengan kehendak pelanggan.', work: ['Jadual 2.9, BT ms 72; TP5: menjustifikasi penambahbaikan berdasarkan analisis lakaran.'] };
};
/* ---------- 2.1c ---------- */
// SP 2.1.6 · BT ms 78: kos upah = bilangan pekerja × masa × kadar upah sejam × bilangan hari
PD.upah = (r, i) => { const p = r.i(2, 5), j = r.i(3, 8), k = r.i(4, 12), h = r.i(5, 20), v = p * j * k * h; return GEN_LQ('upah', { p, j, k, h, ans: pdRM(v), work: ['Kos upah = bilangan pekerja × masa × kadar upah sejam × bilangan hari', `= ${p} × ${j} × RM${k} × ${h} = ${pdRM(v)}`] }); };
// SP 2.1.6 · BT ms 77
const PDUNITS = [['makanan', 'murid'], ['cenderamata', 'peserta'], ['minuman', 'pelanggan'], ['buku nota', 'murid'], ['baju program', 'peserta']];
PD.unit = (r, i) => { const [benda, siapa] = pdAt(r, PDUNITS, i), kos = r.i(4, 30) / 2, n = r.i(2, 40) * 25, v = kos * n; return GEN_LQ('unit', { kos, n, benda, siapa, ans: pdRM(v), work: ['Kaedah unit: kos seunit × bilangan unit', `= ${pdRM(kos)} × ${n} = ${pdRM(v)}`] }); };
// SP 2.1.6 · BT ms 79
PD.modal = (r, i) => {
  const n = pdAt(r, [50, 100, 200], i == null ? null : i), b = r.i(30, 90) * 20, u = r.i(10, 40) * 20, ov = r.i(5, 30) * 2, m = b + u + ov, sx = m / n;
  const j = i == null ? r.i(0, 1) : i % 2;
  if (j === 0) return { q: `Kos bahan ${pdRM(b)}, kos upah ${pdRM(u)} dan kos overhed ${pdRM(ov)}. Hitung jumlah modal.`, ans: pdRM(m), work: ['Jumlah modal = kos bahan + kos upah + kos overhed', `= ${pdRM(b)} + ${pdRM(u)} + ${pdRM(ov)} = ${pdRM(m)}`] };
  return { q: `Jumlah modal untuk ${n} unit produk ialah ${pdRM(m)}. Hitung kos pengeluaran seunit produk.`, ans: pdRM(sx), work: ['Kos pengeluaran seunit = jumlah modal ÷ bilangan unit', `= ${pdRM(m)} ÷ ${n} = ${pdRM(sx)}`] };
};
// SP 2.1.6 · BT ms 79: kos jualan = kos seunit + peratus keuntungan; keuntungan = kos jualan − kos seunit
PD.jual = (r, i) => {
  const s = r.i(40, 200) * 20 / 100, pc = pdAt(r, [20, 25, 50, 100], i), u = s * pc / 100, kj = s + u;
  return { q: `Kos pengeluaran seunit produk ialah ${pdRM(s)}. Pereka bentuk menetapkan ${pc}% keuntungan. Hitung kos jualan dan keuntungan seunit.`, ans: `Kos jualan ${pdRM(kj)}; keuntungan ${pdRM(u)}`, work: [`Keuntungan = ${pc}% × ${pdRM(s)} = ${pdRM(u)}`, `Kos jualan = ${pdRM(s)} + ${pdRM(u)} = ${pdRM(kj)}`, `Semak: keuntungan = ${pdRM(kj)} − ${pdRM(s)} = ${pdRM(u)}`] };
};
/* Gantt rawak: aktiviti berturutan */
function pdGanttData(r) {
  const s0 = r.i(0, PDAKT.length - 5), names = PDAKT.slice(s0, s0 + 5); let w = 1; const acts = names.map(n => { const d = r.i(1, 3), a = [n, w, d]; w += d; return a; });
  return { acts, W: w - 1 };
}
// SP 2.1.5 · BT ms 74
PD.gantt = (r, i) => {
  const { acts, W } = pdGanttData(r), j = i == null ? r.i(0, 2) : i % 3, fig = pdFigGantt(acts, W), A = pdAt(r, acts);
  if (j === 0) return { q: `Berdasarkan carta Gantt, berapa minggukah tempoh aktiviti <b>${pdLow(A[0])}</b>? Pada minggu ke berapakah ia bermula?`, ans: `${A[2]} minggu; bermula minggu ${A[1]}`, work: [`Palang ${pdLow(A[0])} meliputi minggu ${A[1]}${A[2] > 1 ? ' hingga ' + (A[1] + A[2] - 1) : ''}.`], fig };
  if (j === 1) { const wk = r.i(1, W), B = acts.find(a => wk >= a[1] && wk < a[1] + a[2]); return { q: `Berdasarkan carta Gantt, aktiviti apakah yang dijalankan pada minggu ${wk}?`, ans: B[0] + '.', work: [`Palang ${pdLow(B[0])} meliputi minggu ${B[1]} hingga ${B[1] + B[2] - 1}.`], fig }; }
  return { q: 'Berdasarkan carta Gantt, berapa minggukah tempoh keseluruhan projek ini?', ans: `${W} minggu`, work: [acts.map(a => a[2]).join(' + ') + ` = ${W} minggu (aktiviti dijalankan berturutan).`], fig };
};
PD.k1c = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) {
    const n = 100, b = r.i(60, 120) * 20, p = r.i(2, 3), jm = r.i(4, 6), k = r.i(5, 8), h = r.i(8, 12), u = p * jm * k * h, ov = r.i(2, 4) * h, m = b + u + ov, sx = m / n, kj = sx * 2;
    return { q: `Bajet 100 unit produk: kos bahan ${pdRM(b)}; ${p} orang pekerja, ${jm} jam sehari, RM${k} sejam, ${h} hari; kos overhed RM${(ov / h).toFixed(2)} sehari. Keuntungan 100%. Hitung (a) kos upah, (b) jumlah modal, (c) kos pengeluaran seunit, (d) kos jualan seunit.`, ans: `(a) ${pdRM(u)} (b) ${pdRM(m)} (c) ${pdRM(sx)} (d) ${pdRM(kj)}`, work: [`Kos upah = ${p} × ${jm} × RM${k} × ${h} = ${pdRM(u)}`, `Kos overhed = RM${(ov / h).toFixed(2)} × ${h} = ${pdRM(ov)}`, `Jumlah modal = ${pdRM(b)} + ${pdRM(u)} + ${pdRM(ov)} = ${pdRM(m)}`, `Kos seunit = ${pdRM(m)} ÷ 100 = ${pdRM(sx)}`, `Kos jualan = ${pdRM(sx)} + ${pdRM(sx)} = ${pdRM(kj)}`] };
  }
  if (j === 1) return { q: 'Sediakan jadual kerja dalam bentuk carta Gantt bagi projek 10 minggu anda. Senaraikan sekurang-kurangnya enam aktiviti dari kajian keperluan pelanggan hingga dokumentasi.', ans: 'Carta Gantt dengan aktiviti (contoh: kajian keperluan pelanggan, projek brief, melakar, mock-up atau model, ukur-tanda-potong-pasang dan kemasan, pengujian dan penilaian, dokumentasi) dan palang tempoh setiap minggu.', work: ['Templat jadual kerja, BT ms 113; garis panduan BT ms 73.'], fig: pdRuang(), kind: 'lukis' };
  return { q: 'Terangkan bagaimana konsep SMART digunakan untuk menentukan bajet sebuah projek.', ans: 'S: nyatakan tujuan projek (nama, tujuan, bilangan, sasaran). M: agihkan kewangan kepada kos bahan, upah dan overhed. A: hitung jumlah modal, kos jualan dan keuntungan untuk pastikan boleh dicapai. R: bahan mudah diperoleh dan kemahiran mencukupi. T: siap dalam tempoh tanpa melebihi kos.', work: ['BT ms 77 – 79.'] };
};
/* ---------- 2.1d ---------- */
// SP 2.1.8 · BT ms 98 – 99
PD.peratus = (r, i) => { const n = pdAt(r, [10, 20, 25, 50], i), y = r.i(Math.ceil(n * .5), n), py = y / n * 100, [s, k] = pdAt(r, PDASPEK, i == null ? null : i + 1); return { q: `Borang soal selidik diedarkan kepada ${n} orang pengguna. Bagi item "<i>${s}</i>", ${y} orang menjawab Ya. Hitung peratus Ya dan peratus Tidak. Item ini menilai aspek apa?`, ans: `Ya ${fmt(+py.toFixed(1))}%, Tidak ${fmt(+(100 - py).toFixed(1))}%; aspek ${pdLow(k)}`, work: [`Peratus Ya = ${y} ÷ ${n} × 100% = ${fmt(+py.toFixed(1))}%`, `Peratus Tidak = 100% − ${fmt(+py.toFixed(1))}% = ${fmt(+(100 - py).toFixed(1))}%`, 'Jadual 2.19, BT ms 99.'] }; };
// SP 2.1.8 · BT ms 96
PD.masa = (r, i) => { const asp = pdAt(r, ['kebersihan', 'kegemerlapan'], i), a = r.i(4, 9), b = r.i(1, a - 2), d = a - b; return { q: `Rajah menunjukkan keputusan ujian parameter bagi aspek ${asp}. Berapa minit lebih cepat kaedah baharu? Nyatakan rumusan.`, ans: `${d} minit lebih cepat; produk baharu membersihkan dan menggilap dengan lebih cepat dan mudah`, work: [`${a} − ${b} = ${d} minit.`, 'Jadual 2.17, BT ms 96 (nilai dalam soalan ialah contoh rekaan).'], fig: pdFigMasa(asp, a, b) }; };
// SP 2.1.9 · BT ms 101
PD.baik = (r, i) => { const [k, c] = pdAt(r, PDBAIK, i); return { q: `Laporan ujian menunjukkan kelemahan: "<i>${k}</i>" Cadangkan satu penambahbaikan.`, ans: c, work: ['Jadual 2.20, BT ms 101.'] }; };
PD.k1d = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Bezakan mock-up, produk berfungsi sebahagian dan produk berfungsi dari segi bahan, skala dan kefungsian.', ans: 'Mock-up: bukan bahan sebenar (kertas, gabus, kadbod), tidak semestinya saiz sebenar, tidak berfungsi sepenuhnya. Produk berfungsi sebahagian: tidak semestinya bahan sebenar (MDF, paip PVC), sebahagian komponen sahaja berfungsi. Produk berfungsi: bahan sebenar, saiz sebenar, berfungsi sepenuhnya dan diuji dalam situasi sebenar.', work: ['Jadual 2.15, BT ms 81.'] };
  if (j === 1) return { q: 'Rancang pengujian bagi produk anda: pilih kaedah ujian (makmal atau parameter), nyatakan dua aspek ujian, cara merekod keputusan dan empat aspek borang soal selidik.', ans: 'Contoh: ujian parameter di lokasi sebenar; aspek: masa membersihkan dan masa menggilap; rekod dalam jadual perbandingan; soal selidik: kefungsian, ergonomik, reka bentuk dan nilai estetika, keselamatan.', work: ['BT ms 95 – 98; DSKP: laporan keputusan ujian dalam bentuk jadual.'] };
  return { q: 'Hasil soal selidik: 30% pengguna tidak setuju produk dibuat daripada kayu berkualiti tinggi dan tahan lasak. Analisis maklum balas ini dan cadangkan penambahbaikan dalam bentuk laporan ringkas.', ans: 'Bahan perumah perlu ditambah baik. Cadangan: gunakan plastik atau fiber yang lebih tahan lasak, ringan dan moden. Laporan: kelemahan, bukti (30% tidak setuju), cadangan dan jangkaan kesan.', work: ['Jadual 2.19 dan 2.20, BT ms 99 – 101; DSKP: cadangan dalam bentuk laporan bertulis.'] };
};
/* ---------- 2.1e ---------- */
PD.k1e = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Terangkan tiga kepentingan pendokumentasian kepada seorang pereka bentuk.', ans: 'Menjadi bukti reka bentuk ialah hasil rekaan sendiri; diperlukan untuk memfailkan permohonan paten bersama mock-up atau model; memudahkan rujukan dan penyelidikan (R&amp;D) pada masa akan datang.', work: ['BT ms 103.'] };
  if (j === 1) return { q: 'Tuliskan bahagian 1.0 Pengenalan bagi produk anda menggunakan konsep 5W + 1H.', ans: 'What: produk yang dihasilkan. Why: sebab dihasilkan. Who: pengguna sasaran. When: bila digunakan. Where: di mana digunakan. How: cara produk berfungsi.', work: ['BT ms 104.'], fig: pdRuang(), kind: 'lukis' };
  return { q: 'Sebuah laporan disusun begini: Kandungan, Abstrak, 7.0 Penghasilan produk, 5.0 Jadual kerja, Lampiran, Bibliografi. Kenal pasti kesilapan susunan dan tuliskan susunan yang betul.', ans: 'Abstrak sebelum Kandungan; 5.0 Jadual kerja sebelum 7.0 Penghasilan produk; Bibliografi sebelum Lampiran. Susunan betul: Abstrak, Kandungan, 5.0 Jadual kerja, 7.0 Penghasilan produk, Bibliografi, Lampiran.', work: ['Format laporan, BT ms 103 – 105.'] };
};

/* =================== GEN: Latihan Kelas =================== */
const PDK = ['kajian', 'lakaran', 'bajet', 'uji', 'dokumen'];
const GEN = {
  '2.1a': {
    m: [() => PD.defn(pdRG, ['hasil', 'brief', 'pmi']),                                               // SP 2.1.1 · BT ms 38, 41, 43
      () => PD.kelas(pdRG, PDKKP, 'maklumat pelanggan, latar belakang produk atau penambahbaikan', null, pdFigIkon('kajian'), (x, k) => `${x} ialah kriteria ${pdLow(k)} (BT ms 39).`),   // SP 2.1.1 · BT ms 39
      () => PD.kelas(pdRG, PDBRIEF, 'kriteria borang projek brief', null, pdFigIkon('kajian'), (x, k) => `Soalan ini di bawah kriteria ${pdLow(k)} (Jadual 2.2, BT ms 44).`),   // SP 2.1.1 · BT ms 44
      () => PD.bs(pdRG, PDBS1)],                                                                       // SP 2.1.1 – 2.1.2 · BT ms 38 – 51
    s: [() => PD.susun(pdRG, PDLANGKAH, 'Susun langkah proses penghasilan produk mengikut urutan yang betul.', 'Rajah 2.1, BT ms 38', 5),   // SP 2.1.1 · BT ms 38
      () => PD.susun(pdRG, PDPMI, 'Susun proses penyelesaian masalah inventif mengikut urutan yang betul.', 'Rajah 2.3, BT ms 41', 5),        // SP 2.1.1 · BT ms 41
      () => PD.tek(pdRG)],                                                                             // SP 2.1.2 · BT ms 50 – 51
    k: [() => PD.k1a(pdRG)]                                                                            // SP 2.1.1 – 2.1.2 · BT ms 42 – 51
  },
  '2.1b': {
    m: [() => PD.defn(pdRG, ['elemen', 'prinsip', 'ceraian', 'kerja']),                                // SP 2.1.3 – 2.1.4 · BT ms 53, 68, 70
      () => PD.kelas(pdRG, PDEP, 'elemen reka bentuk atau prinsip reka bentuk', null, pdFigIkon('lakaran'), (x, k) => `${x} ialah ${pdLow(k)} reka bentuk (Rajah 2.10 – 2.11, BT ms 53).`),   // SP 2.1.3 · BT ms 53
      () => PD.kelas(pdRG, PDKONSEP, 'bentuk mengikut fungsi atau fungsi mengikut bentuk', null, pdFigIkon('lakaran'), (x, k) => `${k} (Jadual 2.6, BT ms 52).`),   // SP 2.1.3 · BT ms 52
      () => PD.bs(pdRG, PDBS2)],                                                                       // SP 2.1.3 – 2.1.4 · BT ms 52 – 72
    s: [() => PD.lak3d(pdRG), () => PD.ulas(pdRG),                                                     // SP 2.1.4 · BT ms 64, 72
      () => PD.kelas(pdRG, PDLUKIS, 'lukisan isometrik, skematik, unjuran ortografik atau lakaran ceraian', null, pdFigIkon('lakaran'), (x, k) => `${k} (BT ms 68 – 70).`)],   // SP 2.1.4 · BT ms 68 – 70
    k: [() => PD.k1b(pdRG)]                                                                            // SP 2.1.3 – 2.1.4 · BT ms 52 – 72
  },
  '2.1c': {
    m: [() => PD.defn(pdRG, ['jadual', 'bajet', 'unit']),                                              // SP 2.1.5 – 2.1.6 · BT ms 73, 77
      () => PD.fungsi(pdRG, PDALAT, '', null, pdFigIkon('bajet'), 'BT ms 75 – 76'),                     // SP 2.1.6 · BT ms 75 – 76
      () => PD.kelas(pdRG, PDKOS, 'kos bahan, kos upah atau kos overhed', null, pdFigIkon('bajet'), (x, k) => `${x}: ${pdLow(k)} (BT ms 77 – 79).`),   // SP 2.1.6 · BT ms 77 – 79
      () => PD.bs(pdRG, PDBS3)],                                                                       // SP 2.1.5 – 2.1.6 · BT ms 73 – 79
    s: [() => PD.upah(pdRG), () => PD.unit(pdRG), () => PD.modal(pdRG), () => PD.jual(pdRG), () => PD.gantt(pdRG)],   // SP 2.1.5 – 2.1.6 · BT ms 74, 77 – 79
    k: [() => PD.k1c(pdRG)]                                                                            // SP 2.1.5 – 2.1.6 · BT ms 73 – 79, 113
  },
  '2.1d': {
    m: [() => PD.kelas(pdRG, PDJENIS, 'mock-up, produk berfungsi sebahagian atau produk berfungsi', null, pdFigIkon('uji'), (x, k) => `${k} (Jadual 2.14 – 2.15, BT ms 80 – 81).`),   // SP 2.1.7 · BT ms 80 – 81
      () => PD.kelas(pdRG, PDTIGA, 'langkah utama menghasilkan produk', null, pdFigIkon('uji'), (x, k) => `Langkah: ${pdLow(k)} (BT ms 82 – 91).`),   // SP 2.1.7 · BT ms 82 – 91
      () => PD.kelas(pdRG, PDUJI, 'ujian makmal atau ujian parameter', null, pdFigIkon('uji'), (x, k) => `${k} (BT ms 95).`),   // SP 2.1.8 · BT ms 95
      () => PD.kelas(pdRG, PDASPEK, 'kefungsian, ergonomik, reka bentuk dan nilai estetika, atau keselamatan', null, pdFigIkon('uji'), (x, k) => `Aspek ${pdLow(k)} (Rajah 2.37, BT ms 98).`),   // SP 2.1.8 · BT ms 98
      () => PD.bs(pdRG, PDBS4)],                                                                       // SP 2.1.7 – 2.1.9 · BT ms 80 – 101
    s: [() => PD.peratus(pdRG), () => PD.masa(pdRG), () => PD.baik(pdRG)],                              // SP 2.1.8 – 2.1.9 · BT ms 96 – 101
    k: [() => PD.k1d(pdRG)]                                                                            // SP 2.1.7 – 2.1.9 · BT ms 80 – 101
  },
  '2.1e': {
    m: [() => PD.defn(pdRG, ['dok', 'abstrak']),                                                       // SP 2.1.10 · BT ms 102 – 103
      () => PD.kelas(pdRG, PDISI, 'bahagian laporan penghasilan produk', null, pdFigIkon('dokumen'), (x, k) => `Bahagian ${k} (BT ms 103 – 105).`),   // SP 2.1.10 · BT ms 103 – 105
      () => PD.kelas(pdRG, PD5W.map(x => [x[1], x[0]]), 'What, Why, Who, When, Where atau How', null, pdFigIkon('dokumen'), (x, k) => `${k} (konsep 5W + 1H, BT ms 104).`),   // SP 2.1.10 · BT ms 104
      () => PD.bs(pdRG, PDBS5)],                                                                       // SP 2.1.10 · BT ms 102 – 105
    s: [() => PD.susun(pdRG, PDFORMATB, 'Susun bahagian laporan penghasilan produk mengikut format yang betul.', 'BT ms 103 – 105', 5),   // SP 2.1.10 · BT ms 103 – 105
      () => PD.kosong(pdRG, PDPENTING, 'Lengkapkan kepentingan pendokumentasian:', 'BT ms 103'),        // SP 2.1.10 · BT ms 103
      () => PD.kosong(pdRG, PDFORMAT.slice(4, 14), 'Lengkapkan susunan bahagian isi laporan:', 'BT ms 104 – 105')],   // SP 2.1.10 · BT ms 104 – 105
    k: [() => PD.k1e(pdRG)]                                                                            // SP 2.1.10 · BT ms 103 – 105
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const pdOff = {};
const pdI = (g, i) => { if (pdOff[g] == null || i === 0) pdOff[g] = wri(0, 50); return i + pdOff[g]; };
// 2.1a
WG.defn1a = i => PD.defn(pdRW, ['hasil', 'brief', 'pmi'], i);                                         // SP 2.1.1 · BT ms 38, 41, 43
WG.kkp = i => PD.kelas(pdRW, PDKKP, 'maklumat pelanggan, latar belakang produk atau penambahbaikan', pdI('kkp', i), null, (x, k) => `${x} ialah kriteria ${pdLow(k)} (BT ms 39).`);   // SP 2.1.1 · BT ms 39
WG.brief = i => PD.kelas(pdRW, PDBRIEF, 'kriteria borang projek brief', pdI('brief', i), null, (x, k) => `Kriteria ${pdLow(k)} (Jadual 2.2, BT ms 44).`);   // SP 2.1.1 · BT ms 44
WG.bs1 = i => PD.bs(pdRW, PDBS1, pdI('bs1', i));                                                        // SP 2.1.1 – 2.1.2 · BT ms 38 – 51
WG.just = i => PD.kosong(pdRW, PDJUST, 'Lengkapkan justifikasi pereka bentuk semasa memilih teknologi:', 'Rajah 2.8, BT ms 47', i);   // SP 2.1.2 · BT ms 47
WG.langkah = () => PD.susun(pdRW, PDLANGKAH, 'Susun langkah proses penghasilan produk mengikut urutan yang betul.', 'Rajah 2.1, BT ms 38', 5);   // SP 2.1.1 · BT ms 38
WG.pmi = () => PD.susun(pdRW, PDPMI, 'Susun proses penyelesaian masalah inventif mengikut urutan yang betul.', 'Rajah 2.3, BT ms 41', 5);   // SP 2.1.1 · BT ms 41
WG.tek = i => PD.tek(pdRW, pdI('tek', i));                                                              // SP 2.1.2 · BT ms 50 – 51
WG.k1a = i => PD.k1a(pdRW, i);                                                                          // SP 2.1.1 – 2.1.2 · BT ms 42 – 51
// 2.1b
WG.defn1b = i => PD.defn(pdRW, ['elemen', 'prinsip', 'ceraian', 'kerja'], i);                           // SP 2.1.3 – 2.1.4 · BT ms 53, 68, 70
WG.elemen = i => PD.fungsi(pdRW, PDELEMEN, '', pdI('elemen', i), null, 'BT ms 54 – 55', 'elemen reka bentuk', 'maksud');                 // SP 2.1.3 · BT ms 54 – 55 (maksud elemen)
WG.prinsip = i => PD.fungsi(pdRW, PDPRINSIP, '', pdI('prinsip', i), null, 'BT ms 56 – 57', 'prinsip reka bentuk', 'maksud');              // SP 2.1.3 · BT ms 56 – 57 (maksud prinsip)
WG.konsep = i => PD.kelas(pdRW, PDKONSEP, 'bentuk mengikut fungsi atau fungsi mengikut bentuk', pdI('konsep', i), null, (x, k) => `${k} (Jadual 2.6, BT ms 52).`);   // SP 2.1.3 · BT ms 52
WG.bs2 = i => PD.bs(pdRW, PDBS2, pdI('bs2', i));                                                        // SP 2.1.3 – 2.1.4 · BT ms 52 – 72
WG.lak3d = i => PD.lak3d(pdRW, pdI('lak3d', i));                                                        // SP 2.1.4 · BT ms 64
WG.ulas = i => PD.ulas(pdRW, pdI('ulas', i));                                                           // SP 2.1.4 · BT ms 72
WG.lukis = i => PD.kelas(pdRW, PDLUKIS, 'lukisan isometrik, skematik, unjuran ortografik atau lakaran ceraian', pdI('lukis', i), null, (x, k) => `${k} (BT ms 68 – 70).`);   // SP 2.1.4 · BT ms 68 – 70
WG.cerai = i => PD.kosong(pdRW, PDCERAI, 'Lengkapkan fungsi lakaran ceraian:', 'BT ms 68', i);          // SP 2.1.4 · BT ms 68
WG.k1b = i => PD.k1b(pdRW, i);                                                                          // SP 2.1.3 – 2.1.4 · BT ms 52 – 72
// 2.1c
WG.defn1c = i => PD.defn(pdRW, ['jadual', 'bajet', 'unit'], i);                                         // SP 2.1.5 – 2.1.6 · BT ms 73, 77
WG.alat = i => PD.fungsi(pdRW, PDALAT, '', pdI('alat', i), null, 'BT ms 75 – 76');                       // SP 2.1.6 · BT ms 75 – 76
WG.kos = i => PD.kelas(pdRW, PDKOS, 'kos bahan, kos upah atau kos overhed', pdI('kos', i), null, (x, k) => `${x}: ${pdLow(k)} (BT ms 77 – 79).`);   // SP 2.1.6 · BT ms 77 – 79
WG.smart = i => { const [L, n, d] = PDSMART[i % 5]; return { q: `Dalam konsep SMART, apakah maksud huruf <b>${L}</b>? Terangkan.`, ans: `${n}: ${d}.`, work: ['Rajah 2.33, BT ms 77.'] }; };   // SP 2.1.6 · BT ms 77
WG.panduan = i => PD.kosong(pdRW, PDPANDU, 'Lengkapkan garis panduan menyediakan jadual kerja:', 'Rajah 2.32, BT ms 73', i);   // SP 2.1.5 · BT ms 73
WG.bs3 = i => PD.bs(pdRW, PDBS3, pdI('bs3', i));                                                        // SP 2.1.5 – 2.1.6 · BT ms 73 – 79
WG.upah = i => PD.upah(pdRW, i);                                                                        // SP 2.1.6 · BT ms 78
WG.unit = i => PD.unit(pdRW, i);                                                                        // SP 2.1.6 · BT ms 77
WG.modal = i => PD.modal(pdRW, i);                                                                      // SP 2.1.6 · BT ms 79
WG.jual = i => PD.jual(pdRW, i);                                                                        // SP 2.1.6 · BT ms 79
WG.gantt = i => PD.gantt(pdRW, i);                                                                      // SP 2.1.5 · BT ms 74
WG.k1c = i => PD.k1c(pdRW, i);                                                                          // SP 2.1.5 – 2.1.6 · BT ms 73 – 79, 113
// 2.1d
WG.jenis = i => PD.kelas(pdRW, PDJENIS, 'mock-up, produk berfungsi sebahagian atau produk berfungsi', pdI('jenis', i), null, (x, k) => `${k} (Jadual 2.14 – 2.15, BT ms 80 – 81).`);   // SP 2.1.7 · BT ms 80 – 81
WG.tiga = i => PD.kelas(pdRW, PDTIGA, 'langkah utama menghasilkan produk', pdI('tiga', i), null, (x, k) => `Langkah: ${pdLow(k)} (BT ms 82 – 91).`);   // SP 2.1.7 · BT ms 82 – 91
WG.pelarut = i => { const [b, p] = PDKEMAS[pdI('pelarut', i) % 5]; return { q: `Apakah pelarut bagi bahan kemasan <b>${pdLow(b)}</b>?`, ans: p + '.', work: ['Jadual 2.16, BT ms 90.'] }; };   // SP 2.1.7 · BT ms 90
WG.kemasf = i => PD.fungsi(pdRW, PDKEMASF, ' sebagai bahan kemasan', pdI('kemasf', i), null, 'Jadual 2.16, BT ms 90', 'bahan kemasan');   // SP 2.1.7 · BT ms 90
WG.uji = i => PD.kelas(pdRW, PDUJI, 'ujian makmal atau ujian parameter', pdI('uji', i), null, (x, k) => `${k} (BT ms 95).`);   // SP 2.1.8 · BT ms 95
WG.aspek = i => PD.kelas(pdRW, PDASPEK, 'kefungsian, ergonomik, reka bentuk dan nilai estetika, atau keselamatan', pdI('aspek', i), null, (x, k) => `Aspek ${pdLow(k)} (Rajah 2.37, BT ms 98).`);   // SP 2.1.8 · BT ms 98
WG.bs4 = i => PD.bs(pdRW, PDBS4, pdI('bs4', i));                                                        // SP 2.1.7 – 2.1.9 · BT ms 80 – 101
WG.peratus = i => PD.peratus(pdRW, i);                                                                  // SP 2.1.8 · BT ms 99
WG.masa = i => PD.masa(pdRW, i);                                                                        // SP 2.1.8 · BT ms 96
WG.baik = i => PD.baik(pdRW, i);                                                                        // SP 2.1.9 · BT ms 101
WG.baikp = i => PD.kosong(pdRW, PDBAIKP, 'Lengkapkan perkara yang diambil kira semasa membuat penambahbaikan produk:', 'BT ms 101', i);   // SP 2.1.9 · BT ms 101
WG.k1d = i => PD.k1d(pdRW, i);                                                                          // SP 2.1.7 – 2.1.9 · BT ms 80 – 101
// 2.1e
WG.defn1e = i => PD.defn(pdRW, ['dok', 'abstrak'], i);                                                  // SP 2.1.10 · BT ms 102 – 103
WG.isi = i => PD.kelas(pdRW, PDISI, 'bahagian laporan penghasilan produk', pdI('isi', i), null, (x, k) => `Bahagian ${k} (BT ms 103 – 105).`);   // SP 2.1.10 · BT ms 103 – 105
WG.w5 = i => { const [k, s] = PD5W[i % 6]; return { q: `Dalam konsep 5W + 1H bagi bahagian pengenalan, apakah soalan bagi <b>${k}</b>?`, ans: s, work: ['BT ms 104.'] }; };   // SP 2.1.10 · BT ms 104
WG.bs5 = i => PD.bs(pdRW, PDBS5, pdI('bs5', i));                                                        // SP 2.1.10 · BT ms 102 – 105
WG.format = () => PD.susun(pdRW, PDFORMATB, 'Susun bahagian laporan penghasilan produk mengikut format yang betul.', 'BT ms 103 – 105', 5);   // SP 2.1.10 · BT ms 103 – 105
WG.penting = i => PD.kosong(pdRW, PDPENTING, 'Lengkapkan kepentingan pendokumentasian:', 'BT ms 103', i);   // SP 2.1.10 · BT ms 103
WG.k1e = i => PD.k1e(pdRW, i);                                                                          // SP 2.1.10 · BT ms 103 – 105

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '2.1a': [['m', 'defn1a', 3], ['m', 'kkp', 6], ['m', 'brief', 5], ['m', 'bs1', 4], ['s', 'just', 2], ['s', 'langkah', 2], ['s', 'pmi', 2], ['s', 'tek', 3], ['k', 'k1a', 3]],
  '2.1b': [['m', 'defn1b', 4], ['m', 'elemen', 5], ['m', 'prinsip', 5], ['m', 'konsep', 4], ['s', 'lak3d', 3], ['s', 'ulas', 3], ['s', 'lukis', 2], ['s', 'cerai', 1], ['k', 'k1b', 3]],
  '2.1c': [['m', 'defn1c', 3], ['m', 'alat', 5], ['m', 'kos', 3], ['m', 'smart', 3], ['m', 'panduan', 2], ['m', 'bs3', 2], ['s', 'upah', 2], ['s', 'unit', 2], ['s', 'modal', 2], ['s', 'jual', 1], ['s', 'gantt', 2], ['k', 'k1c', 3]],
  '2.1d': [['m', 'jenis', 4], ['m', 'tiga', 4], ['m', 'pelarut', 2], ['m', 'uji', 3], ['m', 'aspek', 3], ['m', 'bs4', 2], ['s', 'peratus', 3], ['s', 'masa', 2], ['s', 'baik', 2], ['s', 'baikp', 2], ['k', 'k1d', 3]],
  '2.1e': [['m', 'defn1e', 2], ['m', 'isi', 7], ['m', 'w5', 5], ['m', 'bs5', 4], ['s', 'format', 4], ['s', 'penting', 3], ['s', 'kosong', 2], ['k', 'k1e', 3]]
};
WG.kosong = i => PD.kosong(pdRW, PDFORMAT.slice(4, 14), 'Lengkapkan susunan bahagian isi laporan:', 'BT ms 104 – 105', pdI('kosong', i));   // SP 2.1.10 · BT ms 104 – 105

/* =================== GAMES: soalan pilih jawapan =================== */
function pdOpts(ans, cands) { const w = shuffle([...new Set(cands.filter(x => x !== ans))]).slice(0, 3); const opts = shuffle([ans, ...w]); return { opts, c: opts.indexOf(ans) }; }
const pdMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const pdNum = (v, d) => { const s = new Set([pdRM(v)]); for (const x of d) { if (s.size >= 4) break; if (x > 0) s.add(pdRM(x)); } let k = 2; while (s.size < 4) s.add(pdRM(v * k++)); return [...s]; };
const CQGEN = {
  kajian: [                                                                                        // SP 2.1.1 – 2.1.2 · BT ms 38 – 51
    () => { const [x, k] = pick(PDKKP); return pdMcq(`Dalam borang kajian keperluan pelanggan, <i>${pdLow(x)}</i> termasuk dalam bahagian …`, pdFigIkon('kajian'), pdOpts(k, PDKKPN.concat(['Projek brief']))); },
    () => { const [x, k] = pick(PDBRIEF); return pdMcq(`Soalan borang projek brief "<i>${x}</i>" berada di bawah kriteria …`, pdFigIkon('kajian'), pdOpts(k, PDBRIEFN)); },
    () => Math.random() < .5 ? pdMcq('Masalah tekanan berus tidak sekata dan tangan lenguh berlaku pada masa yang sama. Kaedah yang dipilih ialah …', pdFigIkon('kajian'), pdOpts('Pemisahan ruang', ['Pemisahan ruang', 'Pemisahan masa', 'Kaedah unit', 'Konsep SMART']))
      : (() => { const [k, t] = pick(PDTEK); return pdMcq(`${k} dalam Penggilap Kasut Magik tergolong dalam …`, pdFigIkon('kajian'), pdOpts(t, ['Reka bentuk elektrik', 'Reka bentuk mekanikal', 'Reka bentuk fesyen', 'Reka bentuk akuaponik'])); })()
  ],
  lakaran: [                                                                                       // SP 2.1.3 – 2.1.4 · BT ms 52 – 72
    () => { const [x, k] = pick(PDEP); return pdMcq(`<b>${x}</b> ialah …`, pdFigIkon('lakaran'), pdOpts(k === 'Elemen' ? 'Elemen reka bentuk' : 'Prinsip reka bentuk', ['Elemen reka bentuk', 'Prinsip reka bentuk', 'Konsep penghasilan idea', 'Lukisan kerja'])); },
    () => { const L = Math.random() < .5, B = L ? PDELEMEN : PDPRINSIP, [n, d] = pick(B); return pdMcq(`${vcap(d)}. ${L ? 'Elemen' : 'Prinsip'} reka bentuk manakah ini?`, pdFigIkon('lakaran'), pdOpts(n, B.map(x => x[0]))); },
    () => { const [x, k] = pick(PDLUKIS); return pdMcq(`${x} Ini ialah …`, pdFigIkon('lakaran'), pdOpts(k, PDLUKIS.map(y => y[1]))); }
  ],
  bajet: [                                                                                         // SP 2.1.5 – 2.1.6 · BT ms 73 – 79
    () => { const [L, n] = pick(PDSMART); return pdMcq(`Dalam konsep SMART, huruf <b>${L}</b> bermaksud …`, pdFigIkon('bajet'), pdOpts(n, PDSMART.map(x => x[1]))); },
    () => { const p = ri(2, 4), j = ri(4, 6), k = ri(5, 8), h = pick([5, 10]), v = p * j * k * h; return pdMcq(`Kos upah: ${p} pekerja × ${j} jam × RM${k} sejam × ${h} hari = ?`, pdFigIkon('bajet'), pdOpts(pdRM(v), pdNum(v, [p * j * k, p * j * k * h / 2, v + p * j * k, v - p * k * h]))); },
    () => { const s = ri(10, 40), pc = pick([50, 100]), kj = s * (1 + pc / 100); return pdMcq(`Kos seunit ${pdRM(s)} dengan ${pc}% keuntungan. Kos jualan ialah …`, pdFigIkon('bajet'), pdOpts(pdRM(kj), pdNum(kj, [s * pc / 100, s + pc, s * 3, kj + 5]))); }
  ],
  uji: [                                                                                           // SP 2.1.7 – 2.1.9 · BT ms 80 – 101
    () => { const [x, k] = pick(PDJENIS); return pdMcq(`${x} Ciri ini merujuk kepada …`, pdFigIkon('uji'), pdOpts(k, PDJENISN.concat(['Lakaran ceraian']))); },
    () => { const [x, k] = pick(PDUJI); return pdMcq(`<i>${x}</i> Ini contoh …`, pdFigIkon('uji'), pdOpts(k, ['Ujian makmal', 'Ujian parameter', 'Projek brief', 'Kaedah unit'])); },
    () => Math.random() < .5 ? (() => { const [s, k] = pick(PDASPEK); return pdMcq(`Item soal selidik "<i>${s}</i>" menilai aspek …`, pdFigIkon('uji'), pdOpts(k, PDASPEKN)); })()
      : (() => { const [b, p] = pick(PDKEMAS); return pdMcq(`Pelarut bagi ${pdLow(b)} ialah …`, pdFigIkon('uji'), pdOpts(p, ['Turpentin', 'Thinner', 'Spirit bermetil', 'Air sabun'])); })()
  ],
  dokumen: [                                                                                       // SP 2.1.10 · BT ms 102 – 105
    () => Math.random() < .5 ? pdMcq('Badan yang menguruskan sistem harta intelek di Malaysia ialah …', pdFigIkon('dokumen'), pdOpts('MyIPO', ['MyIPO', 'SIRIM', 'MARA', 'KKM']))
      : pdMcq('Ringkasan bagi kandungan keseluruhan laporan dipanggil …', pdFigIkon('dokumen'), pdOpts('Abstrak', ['Abstrak', 'Penghargaan', 'Lampiran', 'Bibliografi'])),
    () => { const [x, k] = pick(PDISI); return pdMcq(`<i>${x}</i> dimuatkan dalam bahagian …`, pdFigIkon('dokumen'), pdOpts(k, PDISI.map(y => y[1]))); },
    () => { const j = ri(0, PDFORMAT.length - 2); return pdMcq(`Dalam format laporan, bahagian selepas <b>${PDFORMAT[j]}</b> ialah …`, pdFigIkon('dokumen'), pdOpts(PDFORMAT[j + 1], PDFORMAT.filter((_, k) => k !== j))); }
  ]
};
const CQT = { kajian: 'Kajian keperluan & teknologi', lakaran: 'Konsep & lakaran', bajet: 'Jadual kerja & bajet', uji: 'Hasil, uji & tambah baik', dokumen: 'Dokumentasi' };
function pdCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.kajian;
  const k = L === 0 ? (Math.random() < .7 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) { return pdCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return pdCqMake(pick(pool.length ? pool : Object.keys(CQT)), level); }
