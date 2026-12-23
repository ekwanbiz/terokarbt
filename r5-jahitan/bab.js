'use strict';
/* =================== R5-JAHITAN · KONFIGURASI UNIT =================== */
// Reka Bentuk dan Teknologi KSSR Tahun 5 · Bab 4 Teknologi Rumah Tangga (SK 4.3 Artikel Jahitan).
// Buku teks Tahun 5 menomborkan unit ini sebagai Unit 1 (ms 2-19); hub dan BAB.no ikut nombor DSKP (Bab 4).
// Subtopik = kumpulan SP: 4.3a (SP 4.3.1-4.3.2), 4.3b (SP 4.3.3-4.3.5), 4.3c (SP 4.3.6-4.3.7).
const BAB = {
  pek: 'seni',                      // Tema Bab (teras/tema/seni.js)
  id: 'r5-jahitan',
  nama: ['ARTIKEL', 'JAHITAN'],     // nama app: bahagian kedua berwarna
  label: 'Bab',
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 5, no: 4, tajuk: 'Teknologi Rumah Tangga',
  slogan: [['Kenal jahitan.', 'tr'], ['Lakar idea.', 'pa'], ['Jahit sendiri!', 'gr']],
  logo: 'logo.svg',
  key: 'r5-jahitan-v1',             // storan tetapan & rekod (jangan tukar)
  ajarKey: 'r5-jahitan-ajar',       // storan pelan Mula Mengajar (jangan tukar)
  g60: {
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang mata jahitan tangan, alatan jahitan, lakaran, penilaian, anggaran kos dan langkah menghasilkan artikel jahitan.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  '4.3a': 'Jenis mata jahitan tangan pada artikel jahitan dan fungsi alatan jahitan (SP 4.3.1–4.3.2)',
  '4.3b': 'Melakar reka bentuk artikel jahitan, menilai lakaran dan mengira anggaran kos bahan (SP 4.3.3–4.3.5)',
  '4.3c': 'Langkah menghasilkan artikel jahitan dengan selamat dan membuat pembentangan (SP 4.3.6–4.3.7)'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '4.3a': ['dek/4-3a.html', 0, 20],
  '4.3b': ['dek/4-3b.html', 0, 19],
  '4.3c': ['dek/4-3c.html', 0, 19]
};
const SHORT = { '4.3a': 'Jahitan & Alatan', '4.3b': 'Lakar & Kos', '4.3c': 'Hasil & Bentang' };
/* Tab TEROKA dibuang daripada TerokaRBT: tiada simulasi */
const SUBSIM = {};
const SIMLIST = [];
