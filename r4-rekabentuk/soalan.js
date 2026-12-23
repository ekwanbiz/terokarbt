'use strict';
/* =================== R4-REKABENTUK · SOALAN BAB 2 PENGENALAN KEPADA REKA BENTUK (RBT KSSR Tahun 4, SK 2.1, 2.2) ===================
   Soalan konsep: bank tetap dipilih secara rawak. Latihan Kelas guna Math.random, Lembaran Kerja guna rawak
   berbenih (wri/wpick/WR) supaya bank sentiasa sama. Fakta ikut DSKP RBT Tahun 4 (SP 2.1.1 – 2.2.8) dan
   buku teks RBT Tahun 4 (BT ms 14 – 37). Buku teks ms 16 – 24, 26 – 27, 29 – 30 kosong dalam PDF sumber: isi berkaitan
   diambil daripada DSKP; takrif ringkas setiap elemen = penerangan guru (selaras PSV). Nama global berawalan r4r. */

/* =================== pembantu rawak =================== */
const r4rRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const r4rRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const r4rShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const r4rAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);
const r4rLow = s => s[0].toLowerCase() + s.slice(1);

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const r4rSvg = (vb, inner, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;
const r4rS = (c = 'tx', w = 4) => `style="stroke:var(--${c});fill:none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const r4rF = (c, w = 4) => `style="stroke:var(--${c});fill:color-mix(in srgb,var(--${c}) 18%,transparent)" stroke-width="${w}" stroke-linejoin="round"`;
const r4rT = (x, y, t, c = 'tx', z = 16, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
/* garisan (viewBox 240×60) — SP 2.2.1 */
function r4rGaris(k) {
  const y = 30, S = (w) => r4rS('tx', w); let d = '';
  if (k === 'halus') d = `<path d="M10 ${y} H230" ${S(2)}/>`;
  else if (k === 'tebal') d = `<path d="M14 ${y} H226" ${S(12)}/>`;
  else if (k === 'beralun') d = `<path d="M10 ${y} q20 -22 40 0 t40 0 t40 0 t40 0 t40 0" ${S(5)}/>`;
  else if (k === 'zigzag') d = `<path d="M10 42 L35 18 L60 42 L85 18 L110 42 L135 18 L160 42 L185 18 L210 42 L230 24" ${S(5)}/>`;
  else if (k === 'putus') d = `<path d="M10 ${y} H230" ${S(5)} stroke-dasharray="18 12"/>`;
  else if (k === 'berduri') { d = `<path d="M10 ${y} H230" ${S(4)}/>`; for (let x = 16; x < 220; x += 24) d += `<path d="M${x} ${y} l7 -14 M${x + 12} ${y} l7 14" ${S(3)}/>`; }
  else if (k === 'bergerigi') d = `<path d="M10 40 ${'h8 v-18 h8 v18 '.repeat(14)}" ${S(4)}/>`;
  else if (k === 'berbulu') { d = `<path d="M10 ${y} H230" ${S(3)}/>`; for (let x = 14; x < 226; x += 10) d += `<path d="M${x} ${y} q3 -10 -2 -18 M${x + 6} ${y} q-3 10 2 18" ${S(2)}/>`; }
  else if (k === 'berbiji') for (let x = 14; x < 232; x += 16) d += `<circle cx="${x}" cy="${y}" r="5" style="fill:var(--tx)"/>`;
  else if (k === 'berlingkar') d = `<path d="M10 40 ${'c 6 -30 30 -30 22 0 c -4 12 -16 8 -6 -2 '.repeat(7)}" ${S(4)}/>`;
  else if (k === 'berserabut') for (let j = 0; j < 8; j++) d += `<path d="M${10 + j * 3} ${20 + (j * 7) % 22} L${60 + j * 12} ${14 + (j * 11) % 32} L${120 + j * 9} ${40 - (j * 5) % 26} L${170 + j * 5} ${18 + (j * 13) % 28} L${230 - j * 2} ${30 + (j * 3) % 18}" ${S(1.6)}/>`;
  return r4rSvg('0 0 240 60', d, 'Garisan ' + k);
}
const R4RGARIS = [['halus', 'Garisan halus'], ['tebal', 'Garisan tebal'], ['beralun', 'Garisan beralun'], ['berduri', 'Garisan berduri'], ['bergerigi', 'Garisan bergerigi'],
  ['berbulu', 'Garisan berbulu'], ['berbiji', 'Garisan berbiji'], ['berlingkar', 'Garisan berlingkar'], ['zigzag', 'Garisan zig-zag'], ['putus', 'Garisan putus-putus'], ['berserabut', 'Garisan berserabut']];
/* ikon elemen reka bentuk (viewBox 100×100) — SP 2.1.5 */
function r4rEl(k) {
  let d = '';
  if (k === 'garisan') d = `<path d="M10 70 q20 -40 40 -10 t40 -20" ${r4rS('tx', 6)}/>`;
  else if (k === 'rupa') d = `<path d="M50 12 L88 82 H12 Z" ${r4rS('tx', 6)}/>`;
  else if (k === 'bentuk') d = `<path d="M20 34 L50 20 L82 34 V72 L50 88 L20 72 Z" ${r4rF('tr', 5)}/><path d="M20 34 L50 48 L82 34 M50 48 V88" ${r4rS('tr', 5)}/>`;
  else if (k === 'tekstur') { d = `<rect x="12" y="12" width="76" height="76" rx="10" ${r4rF('am', 4)}/>`; for (let i = 0; i < 25; i++) d += `<circle cx="${22 + (i % 5) * 14 + ((i / 5 | 0) % 2 ? 7 : 0)}" cy="${24 + (i / 5 | 0) * 14}" r="3.5" style="fill:var(--tx)"/>`; }
  else if (k === 'saiz') d = `<rect x="8" y="52" width="30" height="30" ${r4rF('gr', 4)}/><rect x="46" y="20" width="46" height="62" ${r4rF('gr', 4)}/>`;
  else if (k === 'warna') d = '<circle cx="36" cy="40" r="24" fill="#EF4444" opacity=".85"/><circle cx="64" cy="40" r="24" fill="#3B82F6" opacity=".85"/><circle cx="50" cy="64" r="24" fill="#FACC15" opacity=".85"/>';
  else if (k === 'ruang') d = `<rect x="10" y="10" width="80" height="80" rx="8" ${r4rS('tx', 5)} stroke-dasharray="10 7"/><rect x="34" y="34" width="32" height="32" ${r4rF('pk', 4)}/>`;
  else if (k === 'nilai') ['#F9FAFB', '#D1D5DB', '#9CA3AF', '#4B5563', '#111827'].forEach((x, i) => { d += `<rect x="${10 + i * 16}" y="24" width="16" height="52" fill="${x}" stroke="#64748B" stroke-width="2"/>`; });
  return r4rSvg('0 0 100 100', d, 'Elemen ' + k);
}
/* bentuk asas 2D / 3D */
function r4rBentuk(k) {
  const m = {
    bulatan: `<circle cx="50" cy="50" r="40" ${r4rF('tr')}/>`, 'segi empat sama': `<rect x="12" y="12" width="76" height="76" ${r4rF('tr')}/>`,
    'segi empat tepat': `<rect x="6" y="26" width="88" height="48" ${r4rF('tr')}/>`, 'segi tiga': `<path d="M50 10 L92 88 H8 Z" ${r4rF('tr')}/>`,
    kubus: `<path d="M20 34 L50 20 L82 34 L82 72 L50 88 L20 72 Z" ${r4rF('pk')}/><path d="M20 34 L50 48 L82 34 M50 48 V88" ${r4rS('pk')}/>`,
    kuboid: `<path d="M8 40 L30 26 L94 26 L94 62 L72 78 L8 78 Z" ${r4rF('pk')}/><path d="M8 40 H72 L94 26 M72 40 V78" ${r4rS('pk')}/>`,
    silinder: `<path d="M22 22 V78 a28 10 0 0 0 56 0 V22" ${r4rF('pk')}/><ellipse cx="50" cy="22" rx="28" ry="10" ${r4rF('pk')}/>`,
    sfera: `<circle cx="50" cy="50" r="40" ${r4rF('pk')}/><ellipse cx="50" cy="50" rx="40" ry="12" ${r4rS('pk', 3)} stroke-dasharray="6 5"/>`,
    kon: `<path d="M50 10 L80 80 a30 10 0 0 1 -60 0 Z" ${r4rF('pk')}/>`, piramid: `<path d="M50 10 L90 74 L60 90 L10 76 Z" ${r4rF('pk')}/><path d="M50 10 L60 90" ${r4rS('pk')}/>`
  };
  return r4rSvg('0 0 100 100', m[k] || '', 'Bentuk ' + k);
}
/* lakaran kereta: v1 = awal, v2 = ditambah baik (BT ms 31) */
function r4rKereta(v, label) {
  let s;
  if (v === 1) s = `<path d="M40 190 q0 -40 50 -46 l60 -56 h170 l70 56 q80 6 90 46 v26 h-480 z" ${r4rS('tx', 5)}/><path d="M168 100 h70 v44 h-110 z M256 100 h56 l52 44 h-108 z" ${r4rS('tx', 4)}/><circle cx="140" cy="216" r="42" ${r4rF('mu', 5)}/><circle cx="410" cy="216" r="42" ${r4rF('mu', 5)}/>`;
  else s = `<path d="M40 196 v-50 q0 -10 14 -14 l70 -16 l52 -78 h200 q30 0 44 30 l32 64 q44 6 48 20 v44 h-460 z" ${r4rS('tx', 5)}/><path d="M190 52 h76 v74 h-126 z M282 52 h80 q18 0 26 20 l24 54 h-130 z" ${r4rF('tr', 4)}/><path d="M60 170 h440" ${r4rS('mu', 2)} stroke-dasharray="8 8"/><circle cx="130" cy="200" r="32" ${r4rF('mu', 5)}/><circle cx="420" cy="200" r="32" ${r4rF('mu', 5)}/>`;
  return r4rSvg('0 0 560 260', s + (label ? r4rT(280, 248, label, 'am', 18) : ''), 'Lakaran kereta');
}
const r4rKeretaBA = () => r4rSvg('0 0 560 270', `<rect x="40" y="130" width="480" height="80" rx="6" ${r4rF('tr', 5)}/><path d="M150 130 L200 60 H370 L430 130 Z" ${r4rF('pu', 5)}/><circle cx="140" cy="214" r="40" ${r4rF('am', 5)}/><circle cx="420" cy="214" r="40" ${r4rF('am', 5)}/>`, 'Kereta daripada bentuk asas');
/* alatan / bahan ringkas */
function r4rAlat(k) {
  const m = {
    'Pembaris keluli': `<rect x="8" y="38" width="84" height="22" rx="3" ${r4rF('mu', 3)}/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${14 + i * 8} 38v${i % 2 ? 8 : 12}" ${r4rS('tx', 2)}/>`).join(''),
    Gunting: `<circle cx="28" cy="72" r="14" ${r4rS('rd', 7)}/><circle cx="58" cy="80" r="14" ${r4rS('rd', 7)}/><path d="M36 62 L86 16 M50 68 L90 30" ${r4rS('mu', 7)}/>`,
    Pisau: `<path d="M14 66 L64 42 L74 50 L24 76 Z" ${r4rF('mu', 3)}/><path d="M64 42 L90 30 L92 36 L74 50 Z" ${r4rF('am', 3)}/>`,
    'Gam tembak': `<path d="M22 34 h48 a10 10 0 0 1 10 10 v6 a10 10 0 0 1 -10 10 h-20 l-8 30 h-14 l6 -30 h-12 z" ${r4rF('tx', 3)}/>`,
    Kadbod: `<rect x="10" y="22" width="80" height="56" rx="3" ${r4rF('pa', 3)}/><path d="M10 34 h80 M10 46 h80 M10 58 h80" ${r4rS('pa', 1.5)}/>`,
    Rod: `<path d="M10 50 H90" ${r4rS('am', 8)}/>`, Roda: `<circle cx="50" cy="50" r="32" ${r4rF('tx', 6)}/><circle cx="50" cy="50" r="8" style="fill:var(--tx)"/>`,
    'Kertas warna': `<rect x="14" y="18" width="50" height="62" fill="#F472B6"/><rect x="26" y="26" width="50" height="62" fill="#38BDF8"/><rect x="38" y="12" width="50" height="62" fill="#FBBF24"/>`
  };
  return r4rSvg('0 0 100 100', m[k] || '', k);
}
const r4rIkon = k => k === 'kerjaya' ? r4rSvg('0 0 300 200', `<rect x="20" y="40" width="60" height="140" ${r4rF('tr', 4)}/><path d="M110 180 V70 L140 40 L170 70 V180" ${r4rF('pu', 4)}/><path d="M200 60 h60 v30 l-10 10 v80 h-40 v-80 l-10 -10 z" ${r4rF('pk', 4)}/>`, 'Kerjaya reka bentuk')
  : k === 'persembahan' ? r4rSvg('0 0 300 200', `<rect x="30" y="20" width="240" height="130" rx="10" ${r4rF('tr', 4)}/>` + r4rT(150, 60, 'Tema · Nama · Fungsi', 'tx', 17) + r4rT(150, 100, 'Bahan · Bentuk · Garisan', 'tx', 17) + `<path d="M150 150 v30 M110 185 h80" ${r4rS('tx', 4)}/>`, 'Persembahan produk')
  : r4rSvg('0 0 300 200', `<rect x="20" y="20" width="260" height="160" rx="12" ${r4rF('pa', 3)}/><path d="M60 140 L190 60 L210 80 L80 160 Z" ${r4rF('pk', 3)}/><path d="M60 140 L50 170 L80 160" ${r4rS('pk', 3)}/>`, 'Lakaran');

/* =================== DATA (sumber: DSKP + buku teks) =================== */
// [istilah, takrif, SP, ms (null = DSKP sahaja)]
const R4RDEF = {
  rb: ['reka bentuk', 'pengetahuan tentang penghasilan idea secara terancang untuk menghasilkan sesuatu produk yang memberi impak kepada kehidupan', '2.1.1', null],
  el: ['elemen reka bentuk', 'perkara yang digunakan untuk menzahirkan idea awal sesebuah rekaan secara lakaran', '2.1.5', null],
  model: ['model', 'objek yang hampir atau betul-betul menyerupai objek yang sebenar', '2.2.7', 32]
};
// SP 2.1.5 · DSKP (takrif ringkas = penerangan guru): [kunci, nama, ciri]
const R4REL = [['garisan', 'Garisan', 'tanda yang dibuat dengan pensel atau pen'], ['rupa', 'Rupa', 'bentuk leper 2D yang terhasil apabila hujung garisan bertemu'],
  ['bentuk', 'Bentuk', 'objek 3D yang ada panjang, lebar dan tebal'], ['tekstur', 'Tekstur', 'sifat permukaan, sama ada kasar atau licin'],
  ['saiz', 'Saiz', 'ukuran besar atau kecil sesuatu objek'], ['warna', 'Warna', 'menjadikan reka bentuk menarik dan mudah dikenali'],
  ['ruang', 'Ruang', 'kawasan kosong di dalam atau di sekeliling objek'], ['nilai', 'Nilai', 'darjah terang dan gelap (ton)']];
// SP 2.1.3 (contoh guru; BT ms 37 soalan 3): [produk, kerjaya]
const R4RKERJA = [['bangunan sekolah', 'Arkitek'], ['menara', 'Arkitek'], ['baju kurung', 'Pereka fesyen'], ['tudung', 'Pereka fesyen'], ['poster', 'Pereka grafik'], ['logo', 'Pereka grafik'],
  ['kereta', 'Pereka kenderaan'], ['bas', 'Pereka kenderaan'], ['kerusi', 'Pereka perabot'], ['meja', 'Pereka perabot']];
// SP 2.1.5 · BT ms 31: [bahagian lakaran kereta, elemen]
const R4RKERETA = [['ruang tingkap dan ruang pintu', 'Ruang'], ['ketinggian kereta', 'Bentuk'], ['ukuran roda, lampu dan pemegang pintu', 'Saiz'], ['garisan tepi pada badan kereta', 'Garisan'], ['permukaan bahagian hadapan kereta', 'Tekstur']];
// SP 2.1.2 (cadangan guru): [situasi, kepentingan]
const R4RPENTING = [['Kerusi di kelas direka supaya selesa diduduki.', 'Produk selamat dan selesa digunakan.'], ['Beg sekolah beroda memudahkan murid membawa buku.', 'Memudahkan kerja harian.'],
  ['Botol air berwarna terang menarik perhatian murid.', 'Produk cantik dan menarik.'], ['Telefon model baharu lebih nipis dan lebih laju.', 'Menghasilkan produk baharu yang lebih baik.']];
const R4RBS1 = [
  ['Reka bentuk ialah penghasilan idea secara terancang.', 1, 'Nota DSKP SP 2.1.1.'],
  ['Semua bangunan mempunyai reka bentuk yang sama.', 0, 'Reka bentuk bangunan berbeza antara satu sama lain (ms 14–15).'],
  ['Elemen reka bentuk digunakan untuk menzahirkan idea awal secara lakaran.', 1, 'Nota DSKP SP 2.1.5.'],
  ['Terdapat lapan elemen reka bentuk dalam DSKP.', 1, 'Garisan, rupa, bentuk, tekstur, saiz, warna, ruang, nilai (DSKP SP 2.1.5).'],
  ['Tekstur ialah ukuran besar atau kecil sesuatu objek.', 0, 'Itu saiz. Tekstur ialah sifat permukaan.'],
  ['Arkitek mereka bentuk bangunan.', 1, 'Contoh kerjaya reka bentuk (SP 2.1.3).'],
  ['Objek di atas meja tidak mempunyai reka bentuk.', 0, 'Objek di atas meja juga mempunyai reka bentuk yang pelbagai (ms 15).'],
  ['Tujuan elemen reka bentuk ialah supaya idea pereka dapat difahami.', 1, 'Nota DSKP SP 2.1.5.'],
  ['Warna ialah salah satu elemen reka bentuk.', 1, 'DSKP SP 2.1.5 (vi).'],
  ['Pereka fesyen mereka bentuk kereta.', 0, 'Pereka fesyen mereka bentuk pakaian (contoh guru).']
];
// ---------- 2.2a ----------
// SP 2.2.1 · BT ms 25: [ayat rumpang, jawapan]
const R4RFUNG = [['Garisan menimbulkan ______.', 'rupa'], ['Garisan menimbulkan ______ yang dikehendaki.', 'bentuk'], ['Garisan menghasilkan ______ pada bentuk.', 'bayang-bayang'],
  ['Garisan dapat menghasilkan ______ yang terang atau gelap.', 'ton'], ['Garisan menghasilkan pelbagai jenis ______.', 'corak'], ['Garisan mewujudkan situasi ______ bagi orang yang melihatnya.', 'pergerakan']];
const R4RBA = [['bulatan', '2D'], ['segi empat sama', '2D'], ['segi empat tepat', '2D'], ['segi tiga', '2D'], ['kubus', '3D'], ['kuboid', '3D'], ['silinder', '3D'], ['sfera', '3D'], ['kon', '3D'], ['piramid', '3D']];
// SP 2.2.4 · DSKP (contoh produk = contoh guru): [produk, tema]
const R4RTEMA = [['Kereta', 'Kenderaan'], ['Bas', 'Kenderaan'], ['Rumah', 'Bangunan'], ['Menara', 'Bangunan'], ['Kotak pensel', 'Penyimpanan'], ['Almari', 'Penyimpanan'],
  ['Rak buku', 'Penyusunan'], ['Rak pameran', 'Peragaan'], ['Bunga', 'Flora dan fauna'], ['Rama-rama', 'Flora dan fauna']];
const R4RTEMAS = ['Kenderaan', 'Bangunan', 'Penyimpanan', 'Penyusunan', 'Peragaan', 'Alam semula jadi', 'Flora dan fauna'];
// SP 2.2.3 · BT ms 28, 36, 37 (objek = contoh guru): [objek/bahagian, bentuk asas]
const R4RBOBJ = [['Roda kereta', 'Bulatan'], ['Badan kereta', 'Segi empat tepat'], ['Jam dinding', 'Bulatan'], ['Pintu kelas', 'Segi empat tepat'], ['Kon jalan', 'Kon'], ['Bola', 'Sfera'], ['Tin minuman', 'Silinder'], ['Dadu', 'Kubus'], ['Kotak kasut', 'Kuboid']];
const R4RBS2 = [
  ['Garisan zig-zag ialah salah satu jenis garisan.', 1, 'Nota DSKP SP 2.2.1.'],
  ['Garisan tidak boleh menghasilkan corak.', 0, 'Garisan menghasilkan pelbagai jenis corak (ms 25).'],
  ['Lakaran ialah hasil gabungan bentuk asas 2D dan 3D.', 1, 'Nota DSKP SP 2.2.3.'],
  ['Lakaran hanya boleh dibuat menggunakan komputer.', 0, 'Lakaran boleh dibuat dengan alat tulis (manual) atau berbantukan komputer (DSKP SP 2.2.4).'],
  ['Kenderaan, bangunan dan penyimpanan ialah contoh tema lakaran.', 1, 'Nota DSKP SP 2.2.4.'],
  ['Semasa menjana idea, hanya satu idea boleh dicetuskan.', 0, 'Beberapa idea perlu dicetuskan (ms 28).'],
  ['Garisan dapat mewujudkan situasi pergerakan bagi orang yang melihatnya.', 1, 'Ms 25.'],
  ['Idea yang tercetus boleh dilakar dengan garisan dan gabungan bentuk asas.', 1, 'Ms 28.']
];
// ---------- 2.2b ----------
// SP 2.2.5 – 2.2.6 · BT ms 31: [elemen, huraian, kesesuaian, catatan]
const R4RNILAI = [['Rupa', 'lakaran rupa', 'Tidak sesuai', 'Luruskan bahagian hadapan, tinggikan dan luruskan bahagian belakang, tambahkan cermin sisi.'],
  ['Bentuk', 'ketinggian', 'Tidak sesuai', 'Tambahkan ketinggian.'], ['Saiz', 'ukuran roda, lampu dan pemegang pintu', 'Tidak sesuai', 'Kecilkan roda, besarkan pintu, ubah suai pemegang pintu dan lampu.'],
  ['Saiz', 'panjang dan lebar kereta', 'Sesuai', 'Kekalkan.'], ['Ruang', 'tingkap, pintu dan bonet', 'Tidak sesuai', 'Besarkan ruang tingkap dan sesuaikan pintu dengan ketinggian.']];
// SP 2.2.7 · BT ms 32–36: [benda, jenis]
const R4RBA2 = [['Kadbod', 'Bahan'], ['Rod', 'Bahan'], ['Roda', 'Bahan'], ['Kertas warna', 'Bahan'], ['Pembaris keluli', 'Alatan'], ['Gunting', 'Alatan'], ['Pisau', 'Alatan'], ['Gam tembak', 'Alatan']];
// SP 2.2.7 · BT ms 32–35 (huraian langkah ditulis guru berdasarkan gambar foto)
const R4RLANGKAH = ['Lakar rupa kereta pada kadbod dan potong', 'Surih rupa pada kadbod lain dan potong', 'Lakar dan potong kadbod untuk badan kereta', 'Potong rod untuk paksi roda', 'Cantum bahagian dan pasang roda', 'Hias dengan bahan kemasan'];
// SP 2.2.8 · BT ms 36: [maklumat, contoh]
const R4RPERS = [['Tema', 'Kenderaan penumpang'], ['Fungsi', 'Membawa penumpang'], ['Bahan binaan', 'Kadbod, rod, roda'], ['Bentuk asas dalam lakaran', 'Bulat, segi empat tepat'], ['Garisan yang digunakan', 'Halus, tebal, beralun'], ['Bahan kemasan', 'Kertas warna']];
const R4RCARA = ['Berbantukan komputer', 'Jalan galeri', 'Pameran'];
const R4RBS3 = [
  ['Lakaran yang telah dianalisis perlu dinilai.', 1, 'Ms 31.'],
  ['Bahagian lakaran yang sesuai perlu dibuang.', 0, 'Bahagian yang sesuai dikekalkan; yang tidak sesuai dibuang (ms 31).'],
  ['Model ialah objek yang menyerupai objek sebenar.', 1, 'Tahukah Kamu ms 32.'],
  ['Bahan guna semula boleh digunakan untuk membina model.', 1, 'Nota Guru ms 32.'],
  ['Murid boleh memotong kadbod sesuka hati tanpa bimbingan guru.', 0, 'Bimbing murid memotong dengan cara yang betul; utamakan keselamatan (ms 33).'],
  ['Produk yang dihasilkan mestilah mengikut lakaran.', 1, 'Nota Guru ms 28.'],
  ['Pembentangan produk hanya boleh dibuat dengan satu cara sahaja.', 0, 'Pembentangan boleh dilakukan dengan pelbagai cara (ms 36).'],
  ['Semua ahli kumpulan perlu terlibat dalam pembentangan.', 1, 'Nota Guru ms 36.'],
  ['Kertas warna ialah contoh bahan kemasan.', 1, 'Contoh persembahan ms 36.']
];

/* =================== QV: bank cara tanya =================== */
const QV = {
  defn: [
    ({ istilah }) => ({ q: `Apakah maksud <b>${istilah}</b>?` }),
    ({ istilah }) => ({ q: `Lengkapkan ayat: ${vcap(istilah)} ialah …` }),
    ({ istilah }) => ({ q: `Terangkan maksud <b>${istilah}</b>.` })
  ],
  bs: [
    ({ s, ok }) => ({ q: `Betul atau salah?<br>"${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Tandakan (✓) jika betul atau (✗) jika salah: "${s}"`, ans: ok ? '✓ Betul' : '✗ Salah' }),
    ({ s, ok }) => ({ q: `Nyatakan sama ada pernyataan ini betul atau salah: ${s}`, ans: ok ? 'Betul' : 'Salah' })
  ],
  garis: [
    () => ({ q: 'Namakan jenis garisan ini.' }),
    () => ({ q: 'Apakah nama garisan dalam rajah?' }),
    () => ({ q: 'Garisan ini dipanggil …' }),
    () => ({ q: 'Kenal pasti jenis garisan yang dilukis.' }),
    () => ({ q: 'Seorang murid melakar garisan ini. Apakah jenisnya?' }),
    () => ({ q: 'Lihat rajah. Tuliskan nama garisan ini.' })
  ],
  kenal: [
    () => ({ q: 'Rajah ini mewakili elemen reka bentuk yang mana?' }),
    () => ({ q: 'Namakan elemen reka bentuk yang ditunjukkan oleh rajah.' }),
    () => ({ q: 'Ikon ini menggambarkan satu elemen reka bentuk. Apakah elemen itu?' }),
    () => ({ q: 'Elemen reka bentuk apakah yang diwakili rajah ini?' })
  ],
  elemen: [
    ({ c }) => ({ q: `Elemen reka bentuk manakah yang bermaksud <i>${c}</i>?` }),
    ({ c }) => ({ q: `"${vcap(c)}." Ini ialah elemen …` }),
    ({ c }) => ({ q: `Namakan elemen reka bentuk ini: ${c}.` })
  ]
};

/* =================== pembina soalan (r = r4rRG atau r4rRW; i = indeks tetap untuk Lembaran) =================== */
const R4RQ = {};
R4RQ.defn = (r, keys, i) => { const [ist, df, sp, ms] = R4RDEF[r4rAt(r, keys, i)]; return GEN_LQ('defn', { istilah: ist, ans: vcap(df) + '.', work: [`Rujukan: DSKP SP ${sp}${ms ? ', buku teks ms ' + ms : ''}.`] }); };
R4RQ.bs = (r, bank, i) => { const [s, ok, w] = r4rAt(r, bank, i); return GEN_LQ('bs', { s, ok, ans: ok ? 'Betul' : 'Salah', work: [w] }); };
// SP 2.1.5 · DSKP
R4RQ.kenal = (r, i) => { const [k, n] = r4rAt(r, R4REL, i); return GEN_LQ('kenal', { ans: n, work: ['Lapan elemen: garisan, rupa, bentuk, tekstur, saiz, warna, ruang, nilai (DSKP SP 2.1.5).'] }, { fig: r4rEl(k) }); };
R4RQ.maksud = (r, i) => { const [k, n, c] = r4rAt(r, R4REL, i); return GEN_LQ('elemen', { c, ans: n, work: ['DSKP SP 2.1.5; takrif ringkas ialah penerangan guru.'] }); };
// SP 2.1.3 (contoh guru)
R4RQ.kerja = (r, i) => { const [p, k] = r4rAt(r, R4RKERJA, i); return { q: `Siapakah yang mereka bentuk <b>${p}</b>?`, ans: k, work: ['Kerjaya reka bentuk (DSKP SP 2.1.3; Uji Minda ms 37 soalan 3). Contoh guru.'], fig: r4rIkon('kerjaya') }; };
// SP 2.1.5 · BT ms 31
R4RQ.kereta = (r, i) => { const [b, e] = r4rAt(r, R4RKERETA, i); return { q: `Pada lakaran kereta, <b>${b}</b> menunjukkan elemen reka bentuk yang mana?`, ans: e, work: ['Lakaran kereta yang telah ditambah baik, buku teks ms 31.'], fig: r4rKereta(2) }; };
// SP 2.1.2 (cadangan guru)
R4RQ.penting = (r, i) => { const [s, a] = r4rAt(r, R4RPENTING, i); return { q: `${s} Apakah kepentingan reka bentuk yang ditunjukkan?`, ans: a, work: ['DSKP SP 2.1.2; kepentingan ialah cadangan guru.'] }; };
// SP 2.1.4 (cadangan guru)
R4RQ.apres = (r, i) => { const o = r4rAt(r, ['pintu pagar sekolah', 'kerusi di perpustakaan', 'papan tanda kantin'], i); return { q: `Kamu melihat <b>${o}</b> yang menarik. Nyatakan <b>dua</b> perkara yang boleh kamu hargai tentang reka bentuknya.`, ans: 'Contoh: fungsinya (kegunaan) dan rupa, warna atau saiznya yang menarik.', work: ['DSKP SP 2.1.4 (apresiasi). Terima jawapan munasabah.'] }; };
R4RQ.k21 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Pilih satu produk di dalam kelas. Nyatakan <b>tiga</b> elemen reka bentuk pada produk itu dan jelaskan mengapa elemen itu sesuai.', ans: 'Contoh: kerusi. Bentuk: 3D, kukuh untuk diduduki · Saiz: sesuai dengan ketinggian murid · Warna: menarik dan mudah dikenali.', work: ['DSKP SP 2.1.5 (TP5 menjustifikasikan elemen). Terima jawapan munasabah.'], fig: r4rIkon('lakaran') };
  if (j === 1) return { q: 'Mengapakah kebanyakan orang lebih suka menggunakan produk yang baharu berbanding produk yang lama berada dalam pasaran?', ans: 'Produk baharu biasanya direka semula supaya lebih baik: lebih mudah digunakan, lebih selamat atau lebih menarik.', work: ['Uji Minda ms 37 soalan 5. Jawapan cadangan guru.'] };
  return { q: 'Pilih satu kerjaya dalam reka bentuk. Nyatakan produk yang direka dan <b>dua</b> elemen reka bentuk yang penting untuk kerjaya itu.', ans: 'Contoh: pereka fesyen mereka bentuk pakaian; elemen penting: warna dan tekstur kain.', work: ['DSKP SP 2.1.3, 2.1.5 (TP3). Terima jawapan munasabah.'], fig: r4rIkon('kerjaya') };
};
// ---------- 2.2a ----------
R4RQ.garis = (r, i) => { const [k, n] = r4rAt(r, R4RGARIS, i); return GEN_LQ('garis', { ans: n, work: ['Jenis garisan dalam nota DSKP SP 2.2.1.'] }, { fig: r4rGaris(k) }); };
R4RQ.fung = (r, i) => { const [s, a] = r4rAt(r, R4RFUNG, i); return { q: `Isi tempat kosong: ${s}`, ans: vcap(a), work: ['Fungsi garisan, buku teks ms 25.'] }; };
R4RQ.ba = (r, i) => { const [b, d] = r4rAt(r, R4RBA, i); return { q: `<b>${vcap(b)}</b> ialah bentuk asas 2D atau 3D?`, ans: d, work: ['Lakaran ialah gabungan bentuk asas 2D dan 3D (nota DSKP SP 2.2.3).'], fig: r4rBentuk(b) }; };
R4RQ.tema = (r, i) => { const [p, t] = r4rAt(r, R4RTEMA, i); return { q: `Lakaran <b>${r4rLow(p)}</b> sesuai untuk tema apa?`, ans: t, work: ['Tema dalam nota DSKP SP 2.2.4. Contoh produk ialah contoh guru.'], fig: r4rIkon('lakaran') }; };
R4RQ.bobj = (r, i) => { const [o, b] = r4rAt(r, R4RBOBJ, i); return { q: `Padankan bentuk asas: <b>${r4rLow(o)}</b> berbentuk …`, ans: b, work: ['Uji Minda ms 37 soalan 2 (padankan bentuk asas pada objek). Objek ialah contoh guru.'], fig: o.includes('kereta') ? r4rKeretaBA() : '' }; };
R4RQ.idea = (r, i) => {
  const j = i == null ? r.i(0, 1) : i % 2;
  return j ? { q: 'Apakah yang perlu dilakukan kepada idea yang tercetus semasa proses penjanaan idea?', ans: 'Idea itu perlu diterjemahkan dalam bentuk lakaran menggunakan garisan dan gabungan bentuk asas.', work: ['Buku teks ms 28.'] }
    : { q: 'Lakaran boleh dihasilkan dengan dua cara. Nyatakan.', ans: 'Secara manual (menggunakan alat tulis) atau berbantukan komputer.', work: ['Nota DSKP SP 2.2.4.'] };
};
R4RQ.k22a = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Lakarkan reka bentuk sebuah produk bertema <b>kenderaan</b>. Gunakan sekurang-kurangnya <b>tiga</b> jenis garisan dan <b>dua</b> bentuk asas. Labelkan.', ans: 'Jawapan terbuka: lakaran berlabel dengan tiga jenis garisan dan dua bentuk asas.', work: ['DSKP SP 2.2.2 – 2.2.4 (TP3). Nilai mengikut penggunaan garisan dan bentuk asas.'], fig: r4rSvg('0 0 400 220', `<rect x="6" y="6" width="388" height="208" rx="10" ${r4rS('mu', 2)} stroke-dasharray="8 6"/>` + r4rT(200, 110, 'Ruang melakar', 'mu', 18), 'Ruang melakar'), kind: 'lukis' };
  if (j === 1) return { q: 'Terangkan bagaimana garisan boleh menjadikan lakaran silinder kelihatan seperti objek sebenar.', ans: 'Garisan menimbulkan bentuk silinder, garisan rapat menghasilkan bayang-bayang dan ton gelap, garisan jarang menghasilkan ton terang.', work: ['Fungsi garisan, buku teks ms 25.'], fig: r4rBentuk('silinder') };
  return { q: 'Huraikan lakaran produk bertema yang kamu hasilkan: nyatakan tema, bentuk asas dan jenis garisan yang digunakan.', ans: 'Contoh: tema kenderaan; bentuk asas bulatan dan segi empat tepat; garisan halus, tebal dan beralun.', work: ['DSKP SP 2.2.4 (TP4) · contoh persembahan ms 36.'], fig: r4rKeretaBA() };
};
// ---------- 2.2b ----------
R4RQ.hur = (r, i) => { const [e, h] = r4rAt(r, R4RNILAI.filter((x, k) => k !== 3), i); return { q: `Semasa menganalisis lakaran kereta, <i>${h}</i> dinilai di bawah elemen …`, ans: e, work: ['Jadual penilaian lakaran kereta, buku teks ms 31.'], fig: r4rKereta(1) }; };
R4RQ.bahalat = (r, i) => { const [b, j] = r4rAt(r, R4RBA2, i); return { q: `<b>${b}</b> ialah bahan atau alatan untuk membina model?`, ans: j, work: ['Bahan dan alatan, buku teks ms 32–36.'], fig: r4rAlat(b) }; };
R4RQ.cara = (r, i) => { const j = i == null ? r.i(0, 2) : i % 3; const S = [['______ bahagian yang perlu dibaiki.', 'Mengubah'], ['______ bahagian yang sesuai.', 'Mengekalkan'], ['______ bahagian yang tidak sesuai.', 'Membuang']][j]; return { q: `Cara menambah baik lakaran. Isi tempat kosong: ${S[0]}`, ans: S[1], work: ['Penilaian lakaran: mengubah, mengekalkan atau membuang (buku teks ms 31).'] }; };
R4RQ.catat = (r, i) => { const L = R4RNILAI.filter(x => x[2] !== 'Sesuai'), [e, h, , c] = r4rAt(r, L, i); return { q: `Elemen <b>${r4rLow(e)}</b> (${h}) pada lakaran kereta didapati <b>tidak sesuai</b>. Cadangkan penambahbaikan.`, ans: c, work: ['Catatan jadual penilaian, buku teks ms 31.'], fig: r4rKereta(1) }; };
R4RQ.susun = (r, i) => {
  const sh = r4rShuf(r, R4RLANGKAH.map((x, k) => [x, k]));
  return { q: `Susun langkah membina model kereta mengikut urutan yang betul:<br>${sh.map(([x], k) => `${'PQRSTU'[k]}. ${x}`).join('<br>')}`, ans: R4RLANGKAH.map(x => 'PQRSTU'[sh.findIndex(([y]) => y === x)]).join(' → '), work: [R4RLANGKAH.map((x, k) => `${k + 1}. ${x}`).join(' · '), 'Proses penghasilan produk, buku teks ms 32–35.'] };
};
R4RQ.pers = (r, i) => { const [m, c] = r4rAt(r, R4RPERS, i); return { q: `Dalam persembahan model kereta, "<i>${c}</i>" ialah maklumat tentang …`, ans: m, work: ['Contoh maklumat dalam persembahan, buku teks ms 36.'], fig: r4rIkon('persembahan') }; };
R4RQ.k22b = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Seorang murid melukis kereta dengan roda yang terlalu besar dan tingkap yang kecil. Nilai lakaran itu dan cadangkan <b>dua</b> penambahbaikan.', ans: 'Saiz roda tidak sesuai: kecilkan roda. Ruang tingkap tidak sesuai: besarkan ruang tingkap. Kekalkan bahagian yang sudah sesuai.', work: ['DSKP SP 2.2.6 (TP5) · buku teks ms 31.'], fig: r4rKereta(1) };
  if (j === 1) return { q: 'Terangkan <b>tiga</b> langkah keselamatan semasa membina model kereta.', ans: 'Potong kadbod dengan pisau atau gunting dengan cara yang betul; ukur dengan pembaris keluli; berhati-hati semasa mencantum dengan gam tembak, di bawah bimbingan guru.', work: ['Nota Guru ms 32–34 · DSKP cadangan aktiviti SK 2.2.'], fig: r4rAlat('Gam tembak') };
  return { q: 'Sediakan maklumat persembahan untuk model yang kamu bina: tema, nama, fungsi, bahan binaan dan bahan kemasan.', ans: 'Contoh: Tema: kenderaan penumpang · Nama: (jenama sendiri) · Fungsi: membawa penumpang · Bahan binaan: kadbod, rod, roda · Bahan kemasan: kertas warna.', work: ['DSKP SP 2.2.8 (TP6) · buku teks ms 36.'], fig: r4rIkon('persembahan') };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '2.1': {
    m: [() => R4RQ.defn(r4rRG, ['rb', 'el']),                                   // SP 2.1.1, 2.1.5 · DSKP
      () => R4RQ.bs(r4rRG, R4RBS1),                                              // SP 2.1.1 – 2.1.5 · BT ms 14–15
      () => R4RQ.kenal(r4rRG), () => R4RQ.maksud(r4rRG),                         // SP 2.1.5 · DSKP
      () => R4RQ.kerja(r4rRG)],                                                  // SP 2.1.3 · BT ms 37
    s: [() => R4RQ.kereta(r4rRG), () => R4RQ.penting(r4rRG), () => R4RQ.apres(r4rRG)],   // SP 2.1.5 · BT ms 31; SP 2.1.2, 2.1.4 · DSKP
    k: [() => R4RQ.k21(r4rRG)]                                                   // SP 2.1.2 – 2.1.5 · BT ms 37
  },
  '2.2a': {
    m: [() => R4RQ.garis(r4rRG), () => R4RQ.fung(r4rRG),                         // SP 2.2.1 · DSKP; BT ms 25
      () => R4RQ.ba(r4rRG), () => R4RQ.bs(r4rRG, R4RBS2)],                       // SP 2.2.3 · DSKP; SP 2.2.1 – 2.2.4 · BT ms 25, 28
    s: [() => R4RQ.tema(r4rRG), () => R4RQ.bobj(r4rRG), () => R4RQ.idea(r4rRG)],  // SP 2.2.4 · DSKP; SP 2.2.3 · BT ms 28, 37
    k: [() => R4RQ.k22a(r4rRG)]                                                  // SP 2.2.2 – 2.2.4 · BT ms 25, 36
  },
  '2.2b': {
    m: [() => R4RQ.defn(r4rRG, ['model']), () => R4RQ.hur(r4rRG),                // SP 2.2.7 · BT ms 32; SP 2.2.5 · BT ms 31
      () => R4RQ.bahalat(r4rRG), () => R4RQ.bs(r4rRG, R4RBS3), () => R4RQ.cara(r4rRG)],   // SP 2.2.7 · BT ms 32–36; SP 2.2.5 – 2.2.8; SP 2.2.6 · BT ms 31
    s: [() => R4RQ.catat(r4rRG), () => R4RQ.susun(r4rRG), () => R4RQ.pers(r4rRG)],  // SP 2.2.6 · BT ms 31; SP 2.2.7 · BT ms 32–35; SP 2.2.8 · BT ms 36
    k: [() => R4RQ.k22b(r4rRG)]                                                  // SP 2.2.6 – 2.2.8 · BT ms 31–36
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const r4rOff = {};
const r4rI = (g, i) => { if (r4rOff[g] == null || i === 0) r4rOff[g] = wri(0, 50); return i + r4rOff[g]; };
// 2.1
WG.defn21 = i => R4RQ.defn(r4rRW, ['rb', 'el'], i);                   // SP 2.1.1, 2.1.5 · DSKP
WG.bs1 = i => R4RQ.bs(r4rRW, R4RBS1, r4rI('bs1', i));                 // SP 2.1.1 – 2.1.5 · BT ms 14–15
WG.kenal = i => R4RQ.kenal(r4rRW, r4rI('kenal', i));                  // SP 2.1.5 · DSKP
WG.maksud = i => R4RQ.maksud(r4rRW, r4rI('maksud', i));               // SP 2.1.5 · DSKP
WG.kerja = i => R4RQ.kerja(r4rRW, r4rI('kerja', i));                  // SP 2.1.3 · BT ms 37
WG.kereta = i => R4RQ.kereta(r4rRW, r4rI('kereta', i));               // SP 2.1.5 · BT ms 31
WG.penting = i => R4RQ.penting(r4rRW, r4rI('penting', i));            // SP 2.1.2 · DSKP
WG.apres = i => R4RQ.apres(r4rRW, i);                                 // SP 2.1.4 · DSKP
WG.k21 = i => R4RQ.k21(r4rRW, i);                                     // SP 2.1.2 – 2.1.5 · BT ms 37
// 2.2a
WG.garis = i => R4RQ.garis(r4rRW, r4rI('garis', i));                  // SP 2.2.1 · DSKP
WG.fung = i => R4RQ.fung(r4rRW, r4rI('fung', i));                     // SP 2.2.1 · BT ms 25
WG.ba = i => R4RQ.ba(r4rRW, r4rI('ba', i));                           // SP 2.2.3 · DSKP
WG.bs2 = i => R4RQ.bs(r4rRW, R4RBS2, r4rI('bs2', i));                 // SP 2.2.1 – 2.2.4 · BT ms 25, 28
WG.tema = i => R4RQ.tema(r4rRW, r4rI('tema', i));                     // SP 2.2.4 · DSKP
WG.bobj = i => R4RQ.bobj(r4rRW, r4rI('bobj', i));                     // SP 2.2.3 · BT ms 37
WG.idea = i => R4RQ.idea(r4rRW, i);                                   // SP 2.2.3 – 2.2.4 · BT ms 28
WG.k22a = i => R4RQ.k22a(r4rRW, i);                                   // SP 2.2.2 – 2.2.4 · BT ms 25, 36
// 2.2b
WG.defn22b = () => R4RQ.defn(r4rRW, ['model'], 0);                    // SP 2.2.7 · BT ms 32
WG.hur = i => R4RQ.hur(r4rRW, r4rI('hur', i));                        // SP 2.2.5 · BT ms 31
WG.bahalat = i => R4RQ.bahalat(r4rRW, r4rI('bahalat', i));            // SP 2.2.7 · BT ms 32–36
WG.bs3 = i => R4RQ.bs(r4rRW, R4RBS3, r4rI('bs3', i));                 // SP 2.2.5 – 2.2.8 · BT ms 28–36
WG.cara = i => R4RQ.cara(r4rRW, i);                                   // SP 2.2.6 · BT ms 31
WG.catat = i => R4RQ.catat(r4rRW, r4rI('catat', i));                  // SP 2.2.6 · BT ms 31
WG.susun = i => R4RQ.susun(r4rRW, i);                                 // SP 2.2.7 · BT ms 32–35
WG.pers = i => R4RQ.pers(r4rRW, r4rI('pers', i));                     // SP 2.2.8 · BT ms 36
WG.k22b = i => R4RQ.k22b(r4rRW, i);                                   // SP 2.2.6 – 2.2.8 · BT ms 31–36

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '2.1': [['m', 'defn21', 2], ['m', 'bs1', 5], ['m', 'kenal', 4], ['m', 'maksud', 4], ['m', 'kerja', 3], ['s', 'kereta', 4], ['s', 'penting', 3], ['s', 'apres', 2], ['k', 'k21', 3]],
  '2.2a': [['m', 'garis', 6], ['m', 'fung', 4], ['m', 'ba', 4], ['m', 'bs2', 4], ['s', 'tema', 4], ['s', 'bobj', 3], ['s', 'idea', 2], ['k', 'k22a', 3]],
  '2.2b': [['m', 'defn22b', 1], ['m', 'hur', 3], ['m', 'bahalat', 5], ['m', 'bs3', 6], ['m', 'cara', 3], ['s', 'catat', 3], ['s', 'susun', 2], ['s', 'pers', 4], ['k', 'k22b', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function r4rOpts(ans, cands) { const w = shuffle([...new Set(cands.filter(x => x !== ans))]).slice(0, 3); const opts = shuffle([ans, ...w]); return { opts, c: opts.indexOf(ans) }; }
const r4rMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const CQGEN = {
  rekabentuk: [                                                                                     // SP 2.1.1 – 2.1.5 · DSKP; BT ms 31, 37
    () => { const [k, n] = pick(R4REL); return r4rMcq('Rajah ini mewakili elemen reka bentuk …', r4rEl(k), r4rOpts(n, R4REL.map(x => x[1]))); },
    () => { const [p, k] = pick(R4RKERJA); return r4rMcq(`Siapakah yang mereka bentuk ${p}?`, r4rIkon('kerjaya'), r4rOpts(k, R4RKERJA.map(x => x[1]))); },
    () => { const [b, e] = pick(R4RKERETA); return r4rMcq(`Pada lakaran kereta, ${b} menunjukkan elemen …`, r4rKereta(2), r4rOpts(e, R4REL.map(x => x[1]))); }
  ],
  lakaran: [                                                                                        // SP 2.2.1 – 2.2.4 · DSKP; BT ms 25, 28
    () => { const [k, n] = pick(R4RGARIS); return r4rMcq('Apakah nama garisan ini?', r4rGaris(k), r4rOpts(n, R4RGARIS.map(x => x[1]))); },
    () => { const [s, a] = pick(R4RFUNG); return r4rMcq(`Fungsi garisan: ${s}`, r4rGaris('beralun'), r4rOpts(vcap(a), R4RFUNG.map(x => vcap(x[1])))); },
    () => { const [p, t] = pick(R4RTEMA); return r4rMcq(`Lakaran ${r4rLow(p)} sesuai untuk tema …`, r4rIkon('lakaran'), r4rOpts(t, R4RTEMAS)); }
  ],
  produk: [                                                                                         // SP 2.2.5 – 2.2.8 · BT ms 31–36
    () => { const [b, j] = pick(R4RBA2); return r4rMcq(`${b} ialah …`, r4rAlat(b), r4rOpts(j, ['Bahan', 'Alatan', 'Tema', 'Elemen'])); },
    () => { const [m, c] = pick(R4RPERS); return r4rMcq(`"${c}" ialah maklumat persembahan tentang …`, r4rIkon('persembahan'), r4rOpts(m, R4RPERS.map(x => x[0]))); },
    () => Math.random() < .5 ? r4rMcq('Bahagian lakaran yang sesuai perlu …', r4rKereta(1), r4rOpts('Dikekalkan', ['Dikekalkan', 'Dibuang', 'Dipadam', 'Dikoyak']))
      : r4rMcq('Langkah terakhir membina model kereta ialah …', r4rKereta(2), r4rOpts('Hias dengan bahan kemasan', R4RLANGKAH))
  ]
};
const CQT = { rekabentuk: 'Reka bentuk dan elemen', lakaran: 'Garisan dan lakaran', produk: 'Nilai, bina dan bentang' };
function r4rCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.rekabentuk;
  const k = L === 0 ? (Math.random() < .7 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) { return r4rCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return r4rCqMake(pick(pool.length ? pool : Object.keys(CQT)), level); }
