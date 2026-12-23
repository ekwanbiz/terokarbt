'use strict';
/* =================== R4-TEKNOLOGI · KONFIGURASI UNIT =================== */
// Reka Bentuk dan Teknologi KSSR Tahun 4 · Bab 3 Pengenalan kepada Teknologi (SK 3.1 Aplikasi Teknologi).
// Subtopik = kumpulan SP: 3.1a (SP 3.1.1–3.1.2), 3.1b (SP 3.1.3–3.1.5), 3.1c (SP 3.1.6–3.1.8).
// Fail ini (bersama slides.js, soalan.js, logo.svg, muka.js dan dek/) ialah SATU-SATUNYA isi khusus unit.
const BAB = {
  pek: 'bandar',                    // Tema (teras/tema/bandar.js)
  id: 'r4-teknologi',
  nama: ['TEKNO', 'LOGI'],          // nama app: bahagian kedua berwarna
  label: 'Bab',
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 4, no: 3, tajuk: 'Pengenalan kepada Teknologi',
  slogan: [['Kenal.', 'tr'], ['Lakar.', 'pa'], ['Hasilkan!', 'gr']],
  logo: 'logo.svg',
  key: 'r4-teknologi-v1',           // storan tetapan & rekod (jangan tukar)
  ajarKey: 'r4-teknologi-ajar',     // storan pelan Mula Mengajar (jangan tukar)
  g60: {
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang maksud dan kepentingan teknologi, bidang teknologi, peralatan konvensional dan moden, lakaran bermaklumat, kos bahan dan pembentangan produk.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  '3.1a': 'Maksud teknologi, enam bidang teknologi, kepentingan teknologi dan peralatan konvensional serta moden (SP 3.1.1–3.1.2)',
  '3.1b': 'Menjana idea, lakaran bermaklumat dengan label dan ukuran, serta menilai dan menambah baik lakaran (SP 3.1.3–3.1.5)',
  '3.1c': 'Mengira kos bahan, menghasilkan produk dengan teknologi pilihan dan membentangkan produk (SP 3.1.6–3.1.8)'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '3.1a': ['dek/3-1a.html', 0, 16],
  '3.1b': ['dek/3-1b.html', 0, 16],
  '3.1c': ['dek/3-1c.html', 0, 16]
};
const SHORT = { '3.1a': 'Teknologi & Peralatan', '3.1b': 'Idea & Lakaran', '3.1c': 'Kos & Bentang' };
/* Tab TEROKA dibuang daripada TerokaRBT: tiada simulasi */
const SUBSIM = {};
const SIMLIST = [];
