'use strict';
/* =================== PENYIASAT · KONFIGURASI PROJEK =================== */
// Teknologi dan Digital Tingkatan 1 · Projek 1 Penyiasat Muda (kerja baik pulih elektrik, perpaipan dan perabot).
// Fail ini (bersama slides.js, soalan.js, muka.js, logo.svg, dek/ dan simulasi/) ialah SATU-SATUNYA isi khusus projek.
// Enjin (Mula Mengajar, NOTA, LATIHAN, GAMES ...) ada dalam ../teras/.
const BAB = {
  pek: 'makmal',                    // Tema (teras/tema/makmal.js)
  id: 'penyiasat',
  nama: ['Penyiasat', 'Muda'],      // nama app: bahagian kedua berwarna
  label: 'Projek',                  // TerokaRBT: label kad (Bab / Projek)
  subjek: 'Teknologi dan Digital',
  ting: 1, no: 1, tajuk: 'Penyiasat Muda',
  slogan: [['Siasat.', 'tr'], ['Baiki.', 'pa'], ['Lapor!', 'gr']],
  logo: 'logo.svg',
  key: 'penyiasat-v1',              // storan tetapan & rekod (jangan tukar)
  ajarKey: 'penyiasat-ajar',        // storan pelan Mula Mengajar (jangan tukar)
  g60: {                            // teks peraturan Cabaran 60 Saat
    soalan: 'Ada soalan <b>pilih jawapan</b> tentang teknologi dan kelestarian, kategori kerosakan, keselamatan, bahan dan alatan, plag 3 pin, paip PVC, inovasi, etika AI, prompt dan laporan baik pulih.',
    lepas: 'Selepas menjawab, lihat jawapan yang betul diserlahkan.'
  }
};

/* ---------- data subtopik (nama & warna subtopik ada dalam slides.js: SUBS) ---------- */
const SUBDESC = {
  '1.1': 'Maksud teknologi dan kelestarian, amalan kelestarian di sekolah, borang digital, rekod dan analisis data kerosakan',
  '1.2': 'Aspek keselamatan, kerosakan, kemahiran, bahan dan alatan, merancang proses baik pulih dan anggaran kos bahan',
  '1.3': 'Baik pulih plag 3 pin, paip PVC dan meja murid, ujian ikut prosedur keselamatan, penilaian dan rumusan',
  '1.4': 'Contoh inovasi elektrik, perpaipan dan perabot, AI sebagai pembantu, etika AI dan lima elemen prompt',
  '1.5': 'Kandungan laporan kerja baik pulih, aplikasi pemprosesan kata, laporan berkualiti dan storan awan'
};
/* TerokaRBT: dek slaid interaktif penuh (tab NOTA). [fail, slaid mula, bilangan slaid] */
const DEK = {
  '1.1': ['dek/1-1.html', 0, 20],
  '1.2': ['dek/1-2.html', 0, 20],
  '1.3': ['dek/1-3.html', 0, 18],
  '1.4': ['dek/1-4.html', 0, 18],
  '1.5': ['dek/1-5.html', 0, 20]
};
const SHORT = { '1.1': 'Kelestarian', '1.2': 'Perancangan', '1.3': 'Baik Pulih', '1.4': 'Inovasi & AI', '1.5': 'Pelaporan' };
const SUBSIM = { '1.1': 'rekod-kerosakan', '1.2': 'kit-kos', '1.3': 'plag-3-pin', '1.4': 'pembina-prompt', '1.5': 'susun-laporan' };

/* ---------- simulasi TEROKA: [fail dalam simulasi/, nama, warna] ---------- */
const SIMLIST = [['rekod-kerosakan', 'Rekod Kerosakan', 'gr'], ['kit-kos', 'Kit dan Kos', 'pa'], ['plag-3-pin', 'Plag 3 Pin', 'tr'], ['pembina-prompt', 'Pembina Prompt', 'pu'], ['susun-laporan', 'Susun Laporan', 'am']];
