'use strict';
/* =================== PROMOSAJI · KONFIGURASI PROJEK =================== */
// Teknologi dan Digital Tingkatan 1 · Projek 2 Promo Saji.
// Fail ini (bersama slides.js, soalan.js, muka.js, logo.svg, dek/ dan simulasi/) ialah SATU-SATUNYA isi khusus projek.
// Enjin (Mula Mengajar, NOTA, LATIHAN, GAMES ...) ada dalam ../teras/.
const BAB = {
  pek: 'pasar',                     // Tema Bab (teras/tema/pasar.js)
  id: 'promosaji',
  nama: ['PROMO', 'SAJI'],          // nama app: bahagian kedua berwarna
  label: 'Projek',                  // TerokaRBT: label kad (Bab / Projek)
  subjek: 'Teknologi dan Digital',
  ting: 1, no: 2, tajuk: 'Promo Saji',
  slogan: [['Rancang.', 'gr'], ['Sedia.', 'pa'], ['Promosi!', 'pk']],
  logo: 'logo.svg',
  key: 'promosaji-v1',              // storan tetapan & rekod (jangan tukar)
  ajarKey: 'promosaji-ajar',        // storan pelan Mula Mengajar (jangan tukar)
  g60: {                            // teks peraturan Cabaran 60 Saat
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang nutrien, ciri makanan sihat, keselamatan dan sanitasi, peralatan dapur, kos bahan, media kreatif digital, prompt AI dan maklum balas pengguna.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  '2.1': 'Maksud dan ciri makanan sihat, nutrien, Pinggan Suku-Suku Separuh, keselamatan dan sanitasi makanan',
  '2.2': 'Faktor memilih menu, bahan dan peralatan, kos bahan, hak cipta dan media kreatif digital',
  '2.3': 'Sediakan bahan dan peralatan, langkah sandwic telur, hidangan kreatif dan bahan promosi beretika',
  '2.4': 'Peranan AI dalam inovasi menu, elemen prompt dan etika penggunaan AI',
  '2.5': 'Kaedah mengumpul maklum balas pengguna dan langkah menganalisisnya'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '2.1': ['dek/2-1.html', 0, 20],
  '2.2': ['dek/2-2.html', 0, 20],
  '2.3': ['dek/2-3.html', 0, 20],
  '2.4': ['dek/2-4.html', 0, 19],
  '2.5': ['dek/2-5.html', 0, 18]
};
const SHORT = { '2.1': 'Makanan Sihat', '2.2': 'Rancang Menu', '2.3': 'Sedia & Promosi', '2.4': 'Inovasi AI', '2.5': 'Menilai' };
const SUBSIM = { '2.1': 'pinggan-sihat', '2.2': 'kira-kos', '2.3': 'dapur-sandwic', '2.4': 'bina-prompt', '2.5': 'maklum-balas' };

/* ---------- simulasi TEROKA: [fail dalam simulasi/, nama, warna] ---------- */
const SIMLIST = [['pinggan-sihat', 'Pinggan Sihat', 'gr'], ['kira-kos', 'Kira Kos', 'pa'], ['dapur-sandwic', 'Dapur Sandwic', 'pk'], ['bina-prompt', 'Bina Prompt', 'pu'], ['maklum-balas', 'Maklum Balas', 'tr']];
