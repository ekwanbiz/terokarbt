'use strict';
/* =================== R4-KOD · KONFIGURASI UNIT =================== */
// Reka Bentuk dan Teknologi KSSR Tahun 4 · Bab 6 Reka Bentuk Pengaturcaraan.
// Subtopik = SK DSKP: 6.1 Asas Pengaturcaraan (SP 6.1.1–6.1.6), 6.2 Pembangunan Kod Arahan (SP 6.2.1–6.2.6).
// Fail ini (bersama slides.js, soalan.js, logo.svg, muka.js dan dek/) ialah SATU-SATUNYA isi khusus unit.
const BAB = {
  pek: 'permainan',                 // Tema (teras/tema/permainan.js)
  id: 'r4-kod',
  nama: ['KOD', 'CILIK'],
  label: 'Bab',
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 4, no: 6, tajuk: 'Reka Bentuk Pengaturcaraan',
  slogan: [['Fikir.', 'tr'], ['Susun blok.', 'am'], ['Uji lari!', 'gr']],
  logo: 'logo.svg',
  key: 'r4-kod-v1',                 // storan tetapan & rekod (jangan tukar)
  ajarKey: 'r4-kod-ajar',           // storan pelan Mula Mengajar (jangan tukar)
  g60: {
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang atur cara, algoritma, pseudokod, simbol carta alir, fitur Scratch, blok Events, Motion, Looks dan Sound, serta uji lari.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  '6.1': 'Maksud pengaturcaraan dan atur cara, algoritma, pseudokod dan carta alir struktur kawalan jujukan, menilai dan merumus (SP 6.1.1–6.1.6)',
  '6.2': 'Fitur antara muka Scratch, menggerakkan objek, dialog, bunyi dan objek baharu, membina, menguji dan membentangkan atur cara (SP 6.2.1–6.2.6)'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '6.1': ['dek/6-1.html', 0, 20],
  '6.2': ['dek/6-2.html', 0, 20]
};
const SHORT = { '6.1': 'Asas Kod', '6.2': 'Kod Arahan' };
/* Tab TEROKA dimatikan untuk sekolah rendah: tiada simulasi */
const SUBSIM = {};
const SIMLIST = [];
