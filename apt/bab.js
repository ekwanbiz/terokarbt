'use strict';
/* =================== APT · KONFIGURASI BAB =================== */
// Reka Bentuk dan Teknologi Tingkatan 2 · Bab 2 Aplikasi Teknologi.
// Fail ini (bersama slides.js, soalan.js, muka.js, logo.svg, dek/ dan simulasi/) ialah SATU-SATUNYA isi khusus bab.
// Enjin (Mula Mengajar, NOTA, LATIHAN, GAMES ...) ada dalam ../teras/.
const BAB = {
  pek: 'pembinaan',                 // Tema Bab (teras/tema/pembinaan.js)
  id: 'apt',
  nama: ['AP', 'T'],        // nama app: bahagian kedua berwarna
  label: 'Bab',                     // TerokaRBT: label kad (Bab / Projek)
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 2, no: 2, tajuk: 'Aplikasi Teknologi',
  slogan: [['Reka.', 'tr'], ['Bina.', 'pa'], ['Uji!', 'gr']],
  logo: 'logo.svg',
  key: 'apt-v1',                    // storan tetapan & rekod (jangan tukar)
  ajarKey: 'apt-ajar',              // storan pelan Mula Mengajar (jangan tukar)
  g60: {                            // teks peraturan Cabaran 60 Saat
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang teknologi pembuatan, komponen mekanikal, elemen dan litar elektrik, mikropengawal, sistem akuaponik dan reka bentuk makanan.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  '2.1': 'Teknologi pembuatan konvensional dan moden, lakaran model 3D, acuan, model, kemasan dan penilaian',
  '2.2': 'Komponen mekanikal, cara sistem mekanikal berfungsi, kekuatan dan kelemahan, penambahbaikan dan model berfungsi',
  '2.3': 'Elemen elektrik, AU dan AT, litar siri dan selari, pengiraan parameter dan meter pelbagai',
  '2.4': 'Mikropengawal dan mikropemproses, peranti input dan output, aturcara mudah, pengujian dan penambahbaikan',
  '2.5': 'Maksud dan kelebihan akuaponik, komponen, kitaran, lakaran dan model reka bentuk baharu',
  '2.6': 'Takrif dan kepentingan reka bentuk makanan, alat dan perkakasan, lakaran, penghasilan dan penilaian'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '2.1': ['dek/2-1.html', 0, 22],
  '2.2': ['dek/2-2.html', 0, 20],
  '2.3': ['dek/2-3.html', 0, 22],
  '2.4': ['dek/2-4.html', 0, 21],
  '2.5': ['dek/2-5.html', 0, 20],
  '2.6': ['dek/2-6.html', 0, 19]
};
const SHORT = { '2.1': 'Pembuatan', '2.2': 'Mekanikal', '2.3': 'Elektrik', '2.4': 'Elektronik', '2.5': 'Akuaponik', '2.6': 'Makanan' };
const SUBSIM = { '2.1': 'kilang-gasing', '2.2': 'gear', '2.3': 'makmal-litar', '2.4': 'lampu-automatik', '2.5': 'akuaponik', '2.6': 'pinggan' };

/* ---------- simulasi TEROKA: [fail dalam simulasi/, nama, warna] ---------- */
const SIMLIST = [
  ['kilang-gasing', 'Kilang Gasing', 'pa'], ['gear', 'Kotak Gear', 'tr'], ['makmal-litar', 'Makmal Litar', 'am'],
  ['lampu-automatik', 'Lampu Automatik', 'gr'], ['akuaponik', 'Kitaran Akuaponik', 'tr'], ['pinggan', 'Susun Pinggan', 'pk']
];
