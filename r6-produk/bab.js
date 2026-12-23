'use strict';
/* =================== R6-PRODUK · KONFIGURASI UNIT =================== */
// Reka Bentuk dan Teknologi Tahun 6 (KSSR) · Bab 8 Pembangunan Produk (SK 8.1).
// Subtopik = kumpulan SP: 8.1a (SP 8.1.1–8.1.2), 8.1b (SP 8.1.3–8.1.5), 8.1c (SP 8.1.6–8.1.7).
// Fail ini (bersama slides.js, soalan.js, logo.svg, muka.js dan dek/) ialah SATU-SATUNYA isi khusus unit.
const BAB = {
  pek: 'pembinaan',                     // Tema unit (teras/tema/pembinaan.js)
  id: 'r6-produk',
  nama: ["BINA", "PRODUK"],
  label: 'Bab',
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 6, no: 8, tajuk: 'Pembangunan Produk',
  slogan: [["Fikir situasi.", "tr"], ["Lakar dan rancang.", "pa"], ["Bina dan bentang!", "gr"]],
  logo: 'logo.svg',
  key: 'r6-produk-v1',             // storan tetapan & rekod (jangan tukar)
  ajarKey: 'r6-produk-ajar',       // storan pelan Mula Mengajar (jangan tukar)
  g60: {
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang produk tabung, gabungan teknologi elektromekanikal dan pengaturcaraan, lakaran, penilaian, kos, jadual kerja, atur cara dan dokumentasi.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  "8.1a": "Produk tabung berdasarkan situasi hari kantin, kepentingannya dan gabungan teknologi elektromekanikal dengan reka bentuk pengaturcaraan (SP 8.1.1–8.1.2)",
  "8.1b": "Lakaran idea tabung, penilaian dan penambahbaikan lakaran, senarai alatan dan bahan, anggaran kos dan jadual kerja (SP 8.1.3–8.1.5)",
  "8.1c": "Atur cara tabung, langkah membina tabung berfungsi, dokumentasi dan pembentangan berkumpulan (SP 8.1.6–8.1.7)"
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '8.1a': ['dek/8-1a.html', 0, 16],
  '8.1b': ['dek/8-1b.html', 0, 17],
  '8.1c': ['dek/8-1c.html', 0, 17]
};
const SHORT = {"8.1a": "Situasi & Teknologi", "8.1b": "Lakar & Rancang", "8.1c": "Bina & Dokumen"};
/* Tab TEROKA dimatikan bagi sekolah rendah: tiada simulasi */
const SUBSIM = {};
const SIMLIST = [];
