'use strict';
/* =================== R4-PEMBUNGKUSAN · KONFIGURASI UNIT =================== */
// Reka Bentuk dan Teknologi KSSR Tahun 4 · Bab 4 Reka Bentuk Pembungkusan (SK 4.1 Reka Bentuk Pembungkusan Produk).
// Subtopik = kumpulan SP: 4.1a (SP 4.1.1–4.1.3), 4.1b (SP 4.1.4–4.1.7), 4.1c (SP 4.1.8–4.1.10).
// Buku teks Tahun 4 ms 54–64 kosong dalam PDF: isi ikut DSKP + Imbas Kembali/Uji Minda ms 65.
const BAB = {
  pek: 'pasar',                     // Tema (teras/tema/pasar.js)
  id: 'r4-pembungkusan',
  nama: ['BUNGKUS', 'KREATIF'],     // nama app: bahagian kedua berwarna
  label: 'Bab',
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 4, no: 4, tajuk: 'Reka Bentuk Pembungkusan',
  slogan: [['Kenal.', 'tr'], ['Lakar.', 'pa'], ['Bungkus!', 'gr']],
  logo: 'logo.svg',
  key: 'r4-pembungkusan-v1',        // storan tetapan & rekod (jangan tukar)
  ajarKey: 'r4-pembungkusan-ajar',  // storan pelan Mula Mengajar (jangan tukar)
  g60: {
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang maklumat label, kategori produk, ciri dan kepentingan pembungkusan, lakaran bermaklumat, kos bahan, alat mengukur dan menanda serta pembentangan.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  '4.1a': 'Pembungkusan sedia ada, maklumat label, kategori produk, ciri pembungkusan yang baik dan kepentingannya (SP 4.1.1–4.1.3)',
  '4.1b': 'Menjana idea, lakaran bermaklumat mengikut kategori produk, menghuraikan dan menilai lakaran (SP 4.1.4–4.1.7)',
  '4.1c': 'Mengira kos bahan, mengukur, menanda dan memotong bahan kitar semula, serta membentangkan produk (SP 4.1.8–4.1.10)'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '4.1a': ['dek/4-1a.html', 0, 16],
  '4.1b': ['dek/4-1b.html', 0, 16],
  '4.1c': ['dek/4-1c.html', 0, 16]
};
const SHORT = { '4.1a': 'Kenali Pembungkusan', '4.1b': 'Lakar & Nilai', '4.1c': 'Kos, Bina & Bentang' };
/* Tab TEROKA dibuang daripada TerokaRBT: tiada simulasi */
const SUBSIM = {};
const SIMLIST = [];
