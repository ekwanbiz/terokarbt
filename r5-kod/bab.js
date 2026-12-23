'use strict';
/* =================== R5-KOD · KONFIGURASI UNIT =================== */
// Reka Bentuk dan Teknologi KSSR Tahun 5 · Bab 6 Reka Bentuk Pengaturcaraan (SK 6.3 dan 6.4).
// Buku teks Tahun 5 menamakan unit ini "Unit 3"; nombor bab di sini ikut DSKP.
const BAB = {
  pek: 'angkasa',                   // Tema (teras/tema/angkasa.js)
  id: 'r5-kod',
  nama: ['ATUR', 'CARA'],
  label: 'Bab',
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 5, no: 6, tajuk: 'Reka Bentuk Pengaturcaraan',
  slogan: [['Fikir langkah.', 'pu'], ['Lukis carta alir.', 'tr'], ['Bina atur cara!', 'gr']],
  logo: 'logo.svg',
  key: 'r5-kod-v1',                 // storan tetapan & rekod (jangan tukar)
  ajarKey: 'r5-kod-ajar',           // storan pelan Mula Mengajar (jangan tukar)
  g60: {
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang struktur kawalan pilihan dan ulangan, simbol carta alir, ralat, fitur perisian, perkakasan dan projek pagar keselamatan.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};
const SUBDESC = {
  '6.3': 'Struktur kawalan jujukan, pilihan dan ulangan; pseudokod, carta alir, ralat dan pembentangan (SP 6.3.1–6.3.6)',
  '6.4': 'Fitur perisian, perkakasan, carta alir dan atur cara projek pagar keselamatan, sambungan, pindah dan uji (SP 6.4.1–6.4.7)'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '6.3': ['dek/6-3.html', 0, 20],
  '6.4': ['dek/6-4.html', 0, 20]
};
const SHORT = { '6.3': 'Asas Pengaturcaraan', '6.4': 'Mikropengawal' };
/* Tab TEROKA dibuang daripada TerokaRBT: tiada simulasi */
const SUBSIM = {};
const SIMLIST = [];
