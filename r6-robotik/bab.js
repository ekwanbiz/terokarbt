'use strict';
/* =================== R6-ROBOTIK · KONFIGURASI UNIT =================== */
// Reka Bentuk dan Teknologi Tahun 6 (KSSR) · Bab 6 Reka Bentuk Pengaturcaraan (SK 6.5).
// Subtopik = kumpulan SP: 6.5a (SP 6.5.1–6.5.3), 6.5b (SP 6.5.4–6.5.7), 6.5c (SP 6.5.8–6.5.10).
// Fail ini (bersama slides.js, soalan.js, logo.svg, muka.js dan dek/) ialah SATU-SATUNYA isi khusus unit.
const BAB = {
  pek: 'makmal',                     // Tema unit (teras/tema/makmal.js)
  id: 'r6-robotik',
  nama: ["ROBO", "TIK"],
  label: 'Bab',
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 6, no: 6, tajuk: 'Reka Bentuk Pengaturcaraan',
  slogan: [["Kenal elemen.", "tr"], ["Lakar dan kod.", "pa"], ["Bina dan uji!", "gr"]],
  logo: 'logo.svg',
  key: 'r6-robotik-v1',             // storan tetapan & rekod (jangan tukar)
  ajarKey: 'r6-robotik-ajar',       // storan pelan Mula Mengajar (jangan tukar)
  g60: {
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang elemen sistem robotik, pemasangan perkakasan, lakaran, carta alir, atur cara blok dan ujian robot penjaga air tanaman.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  "6.5a": "Maksud robotik, empat elemen sistem robotik (kawalan, kuasa, sensor, pergerakan) dan kedudukan perkakasan pada robot (SP 6.5.1–6.5.3)",
  "6.5b": "Lakaran robot penjaga air tanaman, penilaian lakaran, carta alir struktur kawalan ulangan dan atur cara blok (SP 6.5.4–6.5.7)",
  "6.5c": "Membina badan robot, menyambung perkakasan, memindahkan atur cara, menguji, membuat rumusan dan membentang (SP 6.5.8–6.5.10)"
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '6.5a': ['dek/6-5a.html', 0, 18],
  '6.5b': ['dek/6-5b.html', 0, 17],
  '6.5c': ['dek/6-5c.html', 0, 18]
};
const SHORT = {"6.5a": "Elemen Robotik", "6.5b": "Lakar & Kod", "6.5c": "Bina & Uji"};
/* Tab TEROKA dimatikan bagi sekolah rendah: tiada simulasi */
const SUBSIM = {};
const SIMLIST = [];
