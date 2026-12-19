'use strict';
/* =================== PRODUK · KONFIGURASI BAB =================== */
// Reka Bentuk dan Teknologi Tingkatan 3 · Bab 2 Pembangunan Produk (SK 2.1 Penghasilan Produk).
// Fail ini (bersama slides.js, soalan.js, muka.js, logo.svg dan dek/) ialah SATU-SATUNYA isi khusus bab.
// Enjin (Mula Mengajar, NOTA, LATIHAN, GAMES ...) ada dalam ../teras/.
const BAB = {
  pek: 'pembinaan',                 // Tema Bab (teras/tema/pembinaan.js)
  id: 'produk',
  nama: ['PRO', 'DUK'],             // nama app: bahagian kedua berwarna
  label: 'Bab',                     // TerokaRBT: label kad (Bab / Projek)
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 3, no: 2, tajuk: 'Pembangunan Produk',
  slogan: [['Rancang.', 'tr'], ['Bina.', 'pa'], ['Uji!', 'gr']],
  logo: 'logo.svg',
  key: 'produk-v1',                 // storan tetapan & rekod (jangan tukar)
  ajarKey: 'produk-ajar',           // storan pelan Mula Mengajar (jangan tukar)
  g60: {                            // teks peraturan Cabaran 60 Saat
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang kajian keperluan pelanggan, projek brief, asas teknologi, elemen dan prinsip reka bentuk, lakaran, jadual kerja, bajet, pengujian, penambahbaikan dan dokumentasi.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
// Setiap bab T3 hanya ada satu SK (2.1); subtopik = kumpulan SP: 2.1a – 2.1e.
const SUBDESC = {
  '2.1a': 'Penghasilan produk, kajian keperluan pelanggan, penyelesaian masalah inventif, projek brief dan justifikasi memilih teknologi',
  '2.1b': 'Konsep penghasilan idea, elemen dan prinsip reka bentuk, lakaran perkembangan idea, lakaran 3D, lakaran ceraian dan lukisan kerja',
  '2.1c': 'Jadual kerja dan carta Gantt, senarai bahan dan peralatan, bajet, kaedah unit dan konsep SMART',
  '2.1d': 'Mock-up, model dan prototaip, langkah menghasilkan produk, kemasan, pengujian, penilaian dan cadangan penambahbaikan',
  '2.1e': 'Pendokumentasian, kepentingannya dan format laporan penghasilan produk'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '2.1a': ['dek/2-1a.html', 0, 19],
  '2.1b': ['dek/2-1b.html', 0, 20],
  '2.1c': ['dek/2-1c.html', 0, 19],
  '2.1d': ['dek/2-1d.html', 0, 20],
  '2.1e': ['dek/2-1e.html', 0, 18]
};
const SHORT = { '2.1a': 'Kajian Keperluan', '2.1b': 'Lakaran', '2.1c': 'Jadual & Bajet', '2.1d': 'Hasil & Uji', '2.1e': 'Dokumentasi' };
/* Tab TEROKA dibuang (arahan guru): tiada simulasi. */
const SUBSIM = {};
const SIMLIST = [];
