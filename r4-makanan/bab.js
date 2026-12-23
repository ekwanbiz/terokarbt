'use strict';
/* =================== R4-MAKANAN · KONFIGURASI UNIT =================== */
// Reka Bentuk dan Teknologi KSSR Tahun 4 · Bab 5 Reka Bentuk Makanan (SK 5.1).
// Subtopik = kumpulan SP: 5.1a (SP 5.1.1–5.1.2), 5.1b (SP 5.1.3–5.1.6), 5.1c (SP 5.1.7–5.1.9).
// Fail ini (bersama slides.js, soalan.js, logo.svg, muka.js dan dek/) ialah SATU-SATUNYA isi khusus unit.
const BAB = {
  pek: 'pasar',                     // Tema (teras/tema/pasar.js)
  id: 'r4-makanan',
  nama: ['REKA', 'MAKANAN'],
  label: 'Bab',
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 4, no: 5, tajuk: 'Reka Bentuk Makanan',
  slogan: [['Potong.', 'pk'], ['Tekap.', 'am'], ['Hias!', 'gr']],
  logo: 'logo.svg',
  key: 'r4-makanan-v1',             // storan tetapan & rekod (jangan tukar)
  ajarKey: 'r4-makanan-ajar',       // storan pelan Mula Mengajar (jangan tukar)
  g60: {
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang maksud dan jenis reka bentuk makanan, faktor yang mempengaruhi, lakaran bermaklumat, kos bahan dan langkah menghasilkan produk.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  '5.1a': 'Maksud reka bentuk makanan, jenis makanan yang sesuai, cara mereka bentuk dan faktor yang mempengaruhi (SP 5.1.1–5.1.2)',
  '5.1b': 'Menjana idea, menghasilkan dan menghuraikan lakaran bermaklumat, menilai dan menambah baik lakaran (SP 5.1.3–5.1.6)',
  '5.1c': 'Mengira kos bahan, menghasilkan reka bentuk makanan dengan selamat dan membentangkan produk (SP 5.1.7–5.1.9)'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '5.1a': ['dek/5-1a.html', 0, 17],
  '5.1b': ['dek/5-1b.html', 0, 17],
  '5.1c': ['dek/5-1c.html', 0, 17]
};
const SHORT = { '5.1a': 'Maksud & Jenis', '5.1b': 'Lakaran', '5.1c': 'Kos & Hasilkan' };
/* Tab TEROKA dimatikan untuk sekolah rendah: tiada simulasi */
const SUBSIM = {};
const SIMLIST = [];
