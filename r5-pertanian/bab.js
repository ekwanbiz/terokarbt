'use strict';
/* =================== R5-PERTANIAN · KONFIGURASI UNIT =================== */
// Reka Bentuk dan Teknologi KSSR Tahun 5 · Bab 7 Teknologi Pertanian (SK 7.1 Reka Bentuk Teknologi Pertanian Bandar).
// Buku teks Tahun 5 menamakan unit ini "Unit 4"; nombor bab di sini ikut DSKP.
// Subtopik = kumpulan SP: 7.1a (SP 7.1.1–7.1.2), 7.1b (SP 7.1.3–7.1.4), 7.1c (SP 7.1.5–7.1.6).
const BAB = {
  pek: 'taman',                     // Tema (teras/tema/taman.js)
  id: 'r5-pertanian',
  nama: ['KEBUN', 'BANDAR'],
  label: 'Bab',
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 5, no: 7, tajuk: 'Teknologi Pertanian',
  slogan: [['Tanam di rumah.', 'gr'], ['Lakar takungan.', 'tr'], ['Bina dan jaga!', 'am']],
  logo: 'logo.svg',
  key: 'r5-pertanian-v1',           // storan tetapan & rekod (jangan tukar)
  ajarKey: 'r5-pertanian-ajar',     // storan pelan Mula Mengajar (jangan tukar)
  g60: {
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang pertanian bandar, sistem penanaman secara takungan, lakaran dan penilaian, alatan, bahan, medium dan langkah membina.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};
const SUBDESC = {
  '7.1a': 'Maksud dan kebaikan pertanian bandar, kaedah penanaman dan jenis sistem penanaman secara takungan (SP 7.1.1–7.1.2)',
  '7.1b': 'Menjana idea taman mini edibel, melakar sistem takungan dan menilai lakaran untuk penambahbaikan (SP 7.1.3–7.1.4)',
  '7.1c': 'Memilih alatan, bahan dan medium penanaman, langkah membina, keselamatan dan penjagaan tanaman (SP 7.1.5–7.1.6)'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '7.1a': ['dek/7-1a.html', 0, 18],
  '7.1b': ['dek/7-1b.html', 0, 16],
  '7.1c': ['dek/7-1c.html', 0, 18]
};
const SHORT = { '7.1a': 'Pertanian Bandar', '7.1b': 'Lakar & Nilai', '7.1c': 'Bina Takungan' };
/* Tab TEROKA dibuang daripada TerokaRBT: tiada simulasi */
const SUBSIM = {};
const SIMLIST = [];
