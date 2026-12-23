'use strict';
/* =================== R5-TENAGA · KONFIGURASI UNIT =================== */
// Reka Bentuk dan Teknologi KSSR Tahun 5 · Bab 5 Aplikasi Reka Bentuk Teknologi Kejuruteraan
// (SK 5.1 Reka Bentuk Produk Menggunakan Tenaga Boleh Baharu). Buku teks Tahun 5 menomborkannya Bab 2 (ms 20-37);
// hub dan BAB.no ikut nombor DSKP (Bab 5).
// Subtopik = kumpulan SP: 5.1a (SP 5.1.1-5.1.2), 5.1b (SP 5.1.3-5.1.5), 5.1c (SP 5.1.6-5.1.8).
const BAB = {
  pek: 'taman',                     // Tema Bab (teras/tema/taman.js)
  id: 'r5-tenaga',
  nama: ['TENAGA', 'BAHARU'],       // nama app: bahagian kedua berwarna
  label: 'Bab',
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 5, no: 5, tajuk: 'Aplikasi Reka Bentuk Teknologi Kejuruteraan',
  slogan: [['Kenal sumber.', 'tr'], ['Lakar kipas.', 'pa'], ['Bina solar!', 'gr']],
  logo: 'logo.svg',
  key: 'r5-tenaga-v1',              // storan tetapan & rekod (jangan tukar)
  ajarKey: 'r5-tenaga-ajar',        // storan pelan Mula Mengajar (jangan tukar)
  g60: {
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang sumber dan kepentingan tenaga boleh baharu, rajah blok kipas solar, alatan dan bahan, anggaran kos dan langkah membina produk.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  '5.1a': 'Takrif, sumber dan kepentingan tenaga boleh baharu dalam kehidupan (SP 5.1.1–5.1.2)',
  '5.1b': 'Melakar dan menilai reka bentuk kipas solar serta alatan dan bahannya (SP 5.1.3–5.1.5)',
  '5.1c': 'Anggaran kos bahan, membina kipas solar dengan selamat dan membentangkan produk (SP 5.1.6–5.1.8)'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '5.1a': ['dek/5-1a.html', 0, 16],
  '5.1b': ['dek/5-1b.html', 0, 18],
  '5.1c': ['dek/5-1c.html', 0, 18]
};
const SHORT = { '5.1a': 'Sumber & Kepentingan', '5.1b': 'Lakar & Bahan', '5.1c': 'Kos, Bina & Bentang' };
/* Tab TEROKA dibuang daripada TerokaRBT: tiada simulasi */
const SUBSIM = {};
const SIMLIST = [];
