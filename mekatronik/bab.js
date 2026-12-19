'use strict';
/* =================== MEKATRONIK · KONFIGURASI BAB =================== */
// Reka Bentuk dan Teknologi Tingkatan 3 · Bab 1 Aplikasi Teknologi (SK 1.1 Reka Bentuk Mekatronik).
// Subtopik = kumpulan SP: 1.1a (SP 1.1.1–1.1.3), 1.1b (SP 1.1.4–1.1.5), 1.1c (SP 1.1.6–1.1.7).
// Fail ini (bersama slides.js, soalan.js, logo.svg, muka.js dan dek/) ialah SATU-SATUNYA isi khusus bab.
const BAB = {
  pek: 'mesin',                     // Tema Bab (teras/tema/mesin.js)
  id: 'mekatronik',
  nama: ['MEKA', 'TRONIK'],         // nama app: bahagian kedua berwarna
  label: 'Bab',
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 3, no: 1, tajuk: 'Aplikasi Teknologi',
  slogan: [['Kenal elemen.', 'tr'], ['Lukis blok.', 'pa'], ['Tambah baik!', 'gr']],
  logo: 'logo.svg',
  key: 'mekatronik-v1',             // storan tetapan & rekod (jangan tukar)
  ajarKey: 'mekatronik-ajar',       // storan pelan Mula Mengajar (jangan tukar)
  g60: {
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang maksud reka bentuk mekatronik, empat elemen mekatronik, gambar rajah blok, lakaran, proses penambahbaikan dan ujian kefungsian.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  '1.1a': 'Maksud reka bentuk mekatronik, empat elemen mekatronik dan fungsinya pada produk sedia ada (SP 1.1.1–1.1.3)',
  '1.1b': 'Gambar rajah blok input-proses-output dan lakaran bahagian produk yang akan diubah suai (SP 1.1.4–1.1.5)',
  '1.1c': 'Proses penambahbaikan produk berdasarkan lakaran dan penilaian kefungsian dengan ujian parameter (SP 1.1.6–1.1.7)'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '1.1a': ['dek/1-1a.html', 0, 19],
  '1.1b': ['dek/1-1b.html', 0, 19],
  '1.1c': ['dek/1-1c.html', 0, 17]
};
const SHORT = { '1.1a': 'Konsep & Elemen', '1.1b': 'Rajah Blok', '1.1c': 'Tambah Baik & Nilai' };
/* Tab TEROKA dibuang daripada TerokaRBT: tiada simulasi */
const SUBSIM = {};
const SIMLIST = [];
