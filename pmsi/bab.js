'use strict';
/* =================== PMSI · KONFIGURASI BAB =================== */
// Reka Bentuk dan Teknologi Tingkatan 2 · Bab 1 Penyelesaian Masalah Secara Inventif.
// Fail ini (bersama slides.js, soalan.js, logo.svg dan simulasi/) ialah SATU-SATUNYA isi khusus bab.
// Enjin (Mula Mengajar, NOTA, LATIHAN, GAMES ...) ada dalam ../teras/.
const BAB = {
  pek: 'mesin',                     // Tema Bab (teras/tema/mesin.js)
  id: 'pmsi',
  nama: ['PM', 'SI'],               // nama app: bahagian kedua berwarna
  label: 'Bab',                     // TerokaRBT: label kad (Bab / Projek)
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 2, no: 1, tajuk: 'Penyelesaian Masalah Secara Inventif',
  slogan: [['Kenal pasti.', 'tr'], ['Analisis.', 'pa'], ['Cipta!', 'gr']],
  logo: 'logo.svg',
  key: 'pmsi-v2',                   // storan tetapan & rekod (jangan tukar)
  ajarKey: 'pmsi-ajar',             // storan pelan Mula Mengajar (jangan tukar)
  g60: {                            // teks peraturan Cabaran 60 Saat
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang masalah bukan inventif dan inventif, produk, fungsi dan objek, garisan interaksi, CECA, percanggahan fizikal dan prinsip inventif.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  '1.1': 'Masalah bukan inventif dan inventif, kesan sampingan dan proses penyelesaian masalah',
  '1.2': 'Produk, fungsi dan objek, komponen, model fungsi dengan garisan interaksi dan analisis CECA',
  '1.3': 'Percanggahan fizikal, prinsip inventif, cadangan perubahan reka bentuk dan lakaran'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '1.1': ['dek/pmsi.html', 3, 5],
  '1.2': ['dek/pmsi.html', 8, 7],
  '1.3': ['dek/pmsi.html', 15, 5]
};
const SHORT = { '1.1': 'Kenal Masalah', '1.2': 'Analisis Fungsi', '1.3': 'Percanggahan' };
const SUBSIM = { '1.1': 'kelas-masalah', '1.2': 'model-fungsi', '1.3': 'kaki-meja' };

/* ---------- simulasi TEROKA: [fail dalam simulasi/, nama, warna] ---------- */
const SIMLIST = [['kelas-masalah', 'Kelas Masalah', 'tr'], ['model-fungsi', 'Model Fungsi', 'pa'], ['kaki-meja', 'Kaki Meja', 'gr']];
