'use strict';
/* =================== R4-KESELAMATAN · KONFIGURASI UNIT =================== */
// Reka Bentuk dan Teknologi KSSR Tahun 4 · Bab 1 Keselamatan Bengkel (SK 1.1 Amalan Keselamatan).
// Subtopik = kumpulan SP: 1.1a (SP 1.1.1–1.1.2), 1.1b (SP 1.1.3–1.1.5).
// Fail ini (bersama slides.js, soalan.js, logo.svg, muka.js dan dek/) ialah SATU-SATUNYA isi khusus unit.
const BAB = {
  pek: 'pembinaan',                 // Tema (teras/tema/pembinaan.js): kuning-hitam keselamatan
  id: 'r4-keselamatan',
  nama: ['SELAMAT', 'BENGKEL'],
  label: 'Bab',
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 4, no: 1, tajuk: 'Keselamatan Bengkel',
  slogan: [['Patuhi peraturan.', 'am'], ['Kenali tanda.', 'pa'], ['Selamat bersama!', 'gr']],
  logo: 'logo.svg',
  key: 'r4-keselamatan-v1',         // storan tetapan & rekod (jangan tukar)
  ajarKey: 'r4-keselamatan-ajar',   // storan pelan Mula Mengajar (jangan tukar)
  g60: {
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang peraturan keselamatan diri, bengkel, alatan dan bahan, tanda keselamatan, langkah jika berlaku kemalangan serta kesan mengabaikan amalan keselamatan.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  '1.1a': 'Peraturan keselamatan diri, bengkel, alatan dan bahan serta maksud simbol dan tanda keselamatan (SP 1.1.1–1.1.2)',
  '1.1b': 'Langkah jika berlaku kemalangan, kebersihan bengkel, penjagaan alatan dan kesan mengabaikan amalan keselamatan (SP 1.1.3–1.1.5)'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '1.1a': ['dek/1-1a.html', 0, 16],
  '1.1b': ['dek/1-1b.html', 0, 17]
};
const SHORT = { '1.1a': 'Peraturan & Tanda', '1.1b': 'Kemalangan & Amalan' };
/* Tab TEROKA dibuang daripada TerokaRBT: tiada simulasi */
const SUBSIM = {};
const SIMLIST = [];
