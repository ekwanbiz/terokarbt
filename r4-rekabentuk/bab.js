'use strict';
/* =================== R4-REKABENTUK · KONFIGURASI UNIT =================== */
// Reka Bentuk dan Teknologi KSSR Tahun 4 · Bab 2 Pengenalan kepada Reka Bentuk (SK 2.1 Reka Bentuk, SK 2.2 Reka Bentuk Produk Bertema).
// Subtopik = kumpulan SP: 2.1 (SP 2.1.1–2.1.5), 2.2a (SP 2.2.1–2.2.4), 2.2b (SP 2.2.5–2.2.8).
// Fail ini (bersama slides.js, soalan.js, logo.svg, muka.js dan dek/) ialah SATU-SATUNYA isi khusus unit.
const BAB = {
  pek: 'seni',                      // Tema (teras/tema/seni.js): lakaran dan reka bentuk
  id: 'r4-rekabentuk',
  nama: ['REKA', 'BENTUK'],
  label: 'Bab',
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 4, no: 2, tajuk: 'Pengenalan kepada Reka Bentuk',
  slogan: [['Kenal elemen.', 'tr'], ['Lakar idea.', 'pk'], ['Bina dan bentang!', 'pa']],
  logo: 'logo.svg',
  key: 'r4-rekabentuk-v1',          // storan tetapan & rekod (jangan tukar)
  ajarKey: 'r4-rekabentuk-ajar',    // storan pelan Mula Mengajar (jangan tukar)
  g60: {
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang maksud reka bentuk, kerjaya, elemen reka bentuk, jenis dan fungsi garisan, bentuk asas, tema, penilaian lakaran serta penghasilan dan persembahan model.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  '2.1': 'Maksud, kepentingan, kerjaya dan apresiasi reka bentuk serta lapan elemen reka bentuk (SP 2.1.1–2.1.5)',
  '2.2a': 'Jenis dan fungsi garisan, menjana idea dengan bentuk asas dan melakar produk bertema (SP 2.2.1–2.2.4)',
  '2.2b': 'Menganalisis dan menilai lakaran, menghasilkan model produk dan membuat persembahan (SP 2.2.5–2.2.8)'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '2.1': ['dek/2-1.html', 0, 17],
  '2.2a': ['dek/2-2a.html', 0, 18],
  '2.2b': ['dek/2-2b.html', 0, 19]
};
const SHORT = { '2.1': 'Reka Bentuk & Elemen', '2.2a': 'Garisan & Lakaran', '2.2b': 'Nilai, Bina & Bentang' };
/* Tab TEROKA dibuang daripada TerokaRBT: tiada simulasi */
const SUBSIM = {};
const SIMLIST = [];
