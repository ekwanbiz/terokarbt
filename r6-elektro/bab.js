'use strict';
/* =================== R6-ELEKTRO · KONFIGURASI UNIT =================== */
// Reka Bentuk dan Teknologi Tahun 6 (KSSR) · Bab 5 Aplikasi Reka Bentuk Teknologi Kejuruteraan (SK 5.2).
// Subtopik = kumpulan SP: 5.2a (SP 5.2.1–5.2.2), 5.2b (SP 5.2.3–5.2.4), 5.2c (SP 5.2.5–5.2.6).
// Fail ini (bersama slides.js, soalan.js, logo.svg, muka.js dan dek/) ialah SATU-SATUNYA isi khusus unit.
const BAB = {
  pek: 'mesin',                     // Tema unit (teras/tema/mesin.js)
  id: 'r6-elektro',
  nama: ["ELEKTRO", "MEKANIKAL"],
  label: 'Bab',
  subjek: 'Reka Bentuk dan Teknologi',
  ting: 6, no: 5, tajuk: 'Aplikasi Reka Bentuk Teknologi Kejuruteraan',
  slogan: [["Kenal komponen.", "tr"], ["Lakar dan nilai.", "pa"], ["Bina dan uji!", "gr"]],
  logo: 'logo.svg',
  key: 'r6-elektro-v1',             // storan tetapan & rekod (jangan tukar)
  ajarKey: 'r6-elektro-ajar',       // storan pelan Mula Mengajar (jangan tukar)
  g60: {
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang komponen elektrik, elektronik dan mekanikal, lakaran kereta kawalan jauh, penilaian lakaran dan langkah membina produk.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  "5.2a": "Gabungan komponen elektrik, elektronik dan mekanikal serta fungsinya pada mesin basuh dan kereta kawalan jauh (SP 5.2.1–5.2.2)",
  "5.2b": "Melakar idea kereta kawalan jauh, menilai lakaran dengan rupa, bentuk, saiz dan ruang, dan lakaran yang ditambah baik (SP 5.2.3–5.2.4)",
  "5.2c": "Alatan dan bahan, membina kereta dan alat kawalan jauh, menguji kefungsian, kemasan dan pembentangan (SP 5.2.5–5.2.6)"
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '5.2a': ['dek/5-2a.html', 0, 18],
  '5.2b': ['dek/5-2b.html', 0, 17],
  '5.2c': ['dek/5-2c.html', 0, 18]
};
const SHORT = {"5.2a": "Elemen", "5.2b": "Lakar & Nilai", "5.2c": "Bina & Bentang"};
/* Tab TEROKA dimatikan bagi sekolah rendah: tiada simulasi */
const SUBSIM = {};
const SIMLIST = [];
