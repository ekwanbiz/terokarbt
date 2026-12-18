'use strict';
/* =================== ADIWIRA · KONFIGURASI PROJEK =================== */
// Teknologi dan Digital Tingkatan 1 · Projek 3 Adiwira Digital (permainan digital interaktif).
// Fail ini (bersama slides.js, soalan.js, muka.js, logo.svg, dek/ dan simulasi/) ialah SATU-SATUNYA isi khusus projek.
// Enjin (Mula Mengajar, NOTA, LATIHAN, GAMES ...) ada dalam ../teras/.
const BAB = {
  pek: 'permainan',                 // Tema Bab (teras/tema/permainan.js)
  id: 'adiwira',
  nama: ['ADI', 'WIRA'],            // nama app: bahagian kedua berwarna
  label: 'Projek',                  // TerokaRBT: label kad (Bab / Projek)
  subjek: 'Teknologi dan Digital',
  ting: 1, no: 3, tajuk: 'Adiwira Digital',
  slogan: [['Reka.', 'tr'], ['Kod.', 'gr'], ['Lancar!', 'pa']],
  logo: 'logo.svg',
  key: 'adiwira-v1',                // storan tetapan & rekod (jangan tukar)
  ajarKey: 'adiwira-ajar',          // storan pelan Mula Mengajar (jangan tukar)
  g60: {                            // teks peraturan Cabaran 60 Saat
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang ciri permainan, Model MDA, etika, jenis permainan, input–proses–output, dokumen reka bentuk, pseudokod, carta alir, prinsip UI, jenis ralat, pelancaran dan maklum balas pemain.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  '3.1': 'Konsep dan Model MDA, contoh permainan, perkakasan dan perisian, etika dan amalan sihat, jenis permainan, sasaran pengguna serta input, proses dan output',
  '3.2': 'Dokumen reka bentuk permainan, algoritma (pseudokod dan carta alir, jujukan, pilihan, ulangan), antara muka pengguna (UI), pengalaman pengguna (UX) dan enjin permainan',
  '3.3': 'Bahasa pengaturcaraan berasaskan blok dan teks, membina kod arahan dalam Scratch, serta mengesan dan membaiki ralat sintaks, logik dan masa larian',
  '3.4': 'Memasang aplikasi permainan, berkongsi secara dalam talian (pautan) dan luar talian (fail HTML), dokumen pustaka dan manual pengguna',
  '3.5': 'Fungsi dan kaedah mengumpul maklum balas pemain, borang soal selidik, menganalisis maklum balas dan langkah penambahbaikan'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '3.1': ['dek/3-1.html', 0, 20],
  '3.2': ['dek/3-2.html', 0, 20],
  '3.3': ['dek/3-3.html', 0, 20],
  '3.4': ['dek/3-4.html', 0, 18],
  '3.5': ['dek/3-5.html', 0, 20]
};
const SHORT = { '3.1': 'Kenali Permainan', '3.2': 'Reka Bentuk', '3.3': 'Bina Kod', '3.4': 'Lancar', '3.5': 'Nilai' };
const SUBSIM = { '3.1': 'mesin-ipo', '3.2': 'carta-syiling', '3.3': 'pemburu-ralat', '3.4': 'lancar-permainan', '3.5': 'analisis-maklum-balas' };

/* ---------- simulasi TEROKA: [fail dalam simulasi/, nama, warna] ---------- */
const SIMLIST = [['mesin-ipo', 'Mesin IPO', 'tr'], ['carta-syiling', 'Carta Alir Syiling', 'pu'], ['pemburu-ralat', 'Pemburu Ralat', 'gr'], ['lancar-permainan', 'Lancar Permainan', 'pa'], ['analisis-maklum-balas', 'Analisis Maklum Balas', 'pk']];
