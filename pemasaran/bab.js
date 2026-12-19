'use strict';
/* =================== PEMASARAN · KONFIGURASI BAB =================== */
// Reka Bentuk dan Teknologi Tingkatan 3 · Bab 3 Reka Bentuk dalam Perniagaan (SK 3.1 Reka Bentuk sebagai Instrumen Pemasaran).
// Fail ini (bersama slides.js, soalan.js, logo.svg, muka.js dan dek/) ialah SATU-SATUNYA isi khusus bab.
// Subtopik ialah kumpulan SP (3.1a, 3.1b, 3.1c) kerana bab ini hanya ada satu standard kandungan.
const BAB = {
  pek: 'pasar',                     // Tema Bab (teras/tema/pasar.js)
  id: 'pemasaran',
  nama: ['PEMA', 'SARAN'],          // nama app: bahagian kedua berwarna
  label: 'Bab',
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 3, no: 3, tajuk: 'Reka Bentuk dalam Perniagaan',
  slogan: [['Kenali.', 'pa'], ['Iklankan.', 'tr'], ['Pasarkan!', 'pu']],
  logo: 'logo.svg',
  key: 'pemasaran-v1',              // storan tetapan & rekod (jangan tukar)
  ajarKey: 'pemasaran-ajar',        // storan pelan Mula Mengajar (jangan tukar)
  g60: {
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang pemasaran, aliran pemasaran, peranan reka bentuk, penjenamaan, kaedah dan media pengiklanan, serta ciri pengiklanan yang berkesan.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  '3.1a': 'Maksud pemasaran, aliran pemasaran dan tiga peranan reka bentuk dalam pemasaran (SP 3.1.1–3.1.2)',
  '3.1b': 'Tujuh kaedah reka bentuk pengiklanan, media pengiklanan, faktor pemilihan media dan memilih kaedah yang sesuai (SP 3.1.3–3.1.4)',
  '3.1c': 'Ciri pengiklanan yang berkesan, jadual analisis, rumusan dan menghasilkan reka bentuk pengiklanan (SP 3.1.5–3.1.7)'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '3.1a': ['dek/3-1a.html', 0, 19],
  '3.1b': ['dek/3-1b.html', 0, 19],
  '3.1c': ['dek/3-1c.html', 0, 18]
};
const SHORT = { '3.1a': 'Pemasaran', '3.1b': 'Kaedah Iklan', '3.1c': 'Analisis Iklan' };
/* TEROKA dibuang daripada TerokaRBT: tiada simulasi */
const SUBSIM = {};
const SIMLIST = [];
