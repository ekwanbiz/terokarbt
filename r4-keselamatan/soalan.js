'use strict';
/* =================== R4-KESELAMATAN · SOALAN BAB 1 KESELAMATAN BENGKEL (RBT KSSR Tahun 4, SK 1.1) ===================
   Soalan konsep: bank tetap dipilih secara rawak. Latihan Kelas guna Math.random, Lembaran Kerja guna rawak
   berbenih (wri/wpick/WR) supaya bank sentiasa sama. Fakta ikut DSKP RBT Tahun 4 (SP 1.1.1 – 1.1.5) dan
   buku teks RBT Tahun 4 (BT ms 2 – 13). Buku teks ms 7 – 11 kosong dalam PDF sumber: isi SP 1.1.2 – 1.1.4 yang
   tiada dalam buku teks diambil daripada DSKP; langkah pertolongan cemas = cadangan guru. Nama global berawalan r4k. */

/* =================== pembantu rawak =================== */
const r4kRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const r4kRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const r4kShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const r4kAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);
const r4kLow = s => s[0].toLowerCase() + s.slice(1);

/* =================== rajah =================== */
const r4kSvg = (vb, inner, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;
const r4kT = (x, y, t, c = 'tx', z = 16, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
/* tanda keselamatan (warna tetap supaya sama seperti tanda sebenar) — viewBox 0 0 100 100 */
const R4KINK = '#1F2937';
const r4kDia = inner => `<path d="M50 4 L96 50 L50 96 L4 50 Z" fill="#FACC15" stroke="${R4KINK}" stroke-width="5" stroke-linejoin="round"/>${inner}`;
const R4KSIGN = {
  api: r4kDia('<path d="M50 72c-11 0-18-7-18-16 0-9 7-13 9-22 4 5 4 9 3 13 4-3 7-9 6-17 10 7 18 16 18 26 0 9-7 16-18 16z" fill="#1F2937"/><path d="M50 72c-5 0-8-3-8-7 0-4 3-6 5-10 2 4 6 6 6 10 0 4-1 7-3 7z" fill="#FACC15"/>'),
  racun: r4kDia('<ellipse cx="50" cy="42" rx="14" ry="13" fill="#1F2937"/><rect x="42" y="50" width="16" height="9" rx="2" fill="#1F2937"/><circle cx="45" cy="42" r="4" fill="#FACC15"/><circle cx="55" cy="42" r="4" fill="#FACC15"/><path d="M30 62 L70 76 M70 62 L30 76" stroke="#1F2937" stroke-width="6" stroke-linecap="round"/>'),
  kakis: r4kDia('<path d="M30 26 h12 v10 l-6 6 z M58 26 h12 v10 l-6 6 z" fill="#1F2937"/><path d="M36 46 q-3 5 0 7 q3 -2 0 -7 M64 46 q-3 5 0 7 q3 -2 0 -7" fill="#1F2937" stroke="#1F2937" stroke-width="2"/><path d="M26 62 h20 l-3 4 l3 4 h-20 z" fill="#1F2937"/><path d="M56 60 c6 0 14 2 18 6 l-4 6 c-4 -2 -10 -3 -14 -3 z" fill="#1F2937"/>'),
  pemadam: '<rect x="4" y="4" width="92" height="92" rx="10" fill="#DC2626" stroke="#7F1D1D" stroke-width="4"/><rect x="40" y="34" width="22" height="50" rx="9" fill="#fff"/><rect x="45" y="24" width="12" height="10" fill="#fff"/><path d="M57 27 h10 l8 -6" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M38 27 h-12" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
  keluar: '<rect x="2" y="14" width="96" height="72" rx="8" fill="#16A34A" stroke="#14532D" stroke-width="4"/><rect x="62" y="24" width="26" height="52" fill="none" stroke="#fff" stroke-width="4"/><circle cx="36" cy="28" r="6" fill="#fff"/><path d="M34 36 L30 56 M30 56 L40 66 L38 78 M30 56 L22 66 L14 66 M32 42 L44 48 L52 44 M32 42 L22 46 L18 54" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
  peti: '<rect x="4" y="4" width="92" height="92" rx="10" fill="#16A34A" stroke="#14532D" stroke-width="4"/><path d="M40 22 h20 v18 h18 v20 h-18 v18 h-20 v-18 h-18 v-20 h18 z" fill="#fff"/>',
  licin: '<path d="M50 6 L95 88 H5 Z" fill="#FACC15" stroke="#1F2937" stroke-width="5" stroke-linejoin="round"/><circle cx="56" cy="38" r="5" fill="#1F2937"/><path d="M52 46 L44 62 M44 62 L54 68 L60 76 M44 62 L34 70 M50 50 L62 46 M50 50 L40 46" fill="none" stroke="#1F2937" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 80 q8 -4 16 0 t16 0 t16 0" fill="none" stroke="#1F2937" stroke-width="3" stroke-linecap="round"/>'
};
const r4kSign = k => r4kSvg('0 0 100 100', R4KSIGN[k], 'Tanda keselamatan');
/* deretan beberapa tanda (games) */
const r4kSignRow = ks => r4kSvg(`0 0 ${ks.length * 110} 100`, ks.map((k, i) => `<g transform="translate(${i * 110} 0)">${R4KSIGN[k]}</g>`).join(''), 'Tanda keselamatan');
/* ikon tema soalan: diri / bengkel / alatan / bahan / kemalangan / amalan */
function r4kIkon(k) {
  const B = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:color-mix(in srgb,var(--${c}) 16%,transparent);stroke:var(--${c})" stroke-width="3"/>`;
  if (k === 'diri') return r4kSvg('0 0 300 200', '<circle cx="150" cy="50" r="26" fill="#F1C9A5"/><path d="M118 52 a32 34 0 0 1 64 0 v26 c-12 9 -52 9 -64 0z" fill="#CBD5E1"/><ellipse cx="150" cy="56" rx="20" ry="22" fill="#F1C9A5"/><path d="M120 90 h60 v26 q16 4 20 14 l4 60 h-108 l4 -60 q4 -10 20 -14 z" fill="#2563EB"/>', 'Murid berapron');
  if (k === 'alatan') return r4kSvg('0 0 300 200', B(20, 30, 260, 140, 'am') + '<circle cx="92" cy="128" r="18" fill="none" stroke="#EF4444" stroke-width="8"/><circle cx="128" cy="138" r="18" fill="none" stroke="#EF4444" stroke-width="8"/><path d="M100 112 L160 54 M118 118 L170 70" stroke="#64748B" stroke-width="8" stroke-linecap="round"/><rect x="186" y="80" width="80" height="22" rx="3" fill="#CBD5E1" stroke="#475569" stroke-width="3"/>', 'Alatan bengkel');
  if (k === 'kemalangan') return r4kSignRow(['peti', 'pemadam', 'keluar']);
  if (k === 'amalan') return r4kSvg('0 0 300 200', B(20, 30, 125, 140, 'gr') + r4kT(82, 80, 'Bersih', 'gr', 18) + r4kT(82, 120, 'bengkel', 'tx', 15, 'middle', 600) + B(155, 30, 125, 140, 'pa') + r4kT(217, 80, 'Jaga', 'pa', 18) + r4kT(217, 120, 'alatan', 'tx', 15, 'middle', 600), 'Amalan keselamatan');
  return r4kSvg('0 0 300 200', B(20, 20, 260, 160, 'tr') + '<rect x="40" y="40" width="60" height="120" fill="#A16207"/><rect x="120" y="44" width="70" height="50" fill="#BAE6FD" stroke="#334155" stroke-width="3"/><rect x="200" y="44" width="60" height="50" fill="#BAE6FD" stroke="#334155" stroke-width="3"/><rect x="120" y="120" width="140" height="10" fill="#B45309"/>', 'Bengkel RBT');
}

/* =================== DATA (sumber: DSKP + buku teks) =================== */
// SP 1.1.1 · BT ms 4–6, 12: [peraturan, kategori, ms]
const R4KPER = [
  ['Ikat atau masukkan tudung ke dalam apron', 'diri', 6], ['Ikat rambut yang panjang', 'diri', 6], ['Pakai pakaian dan kasut yang sesuai di dalam bengkel', 'diri', 6],
  ['Patuhi semua tanda keselamatan di dalam bengkel', 'bengkel', 4], ['Buka semua pintu dan tingkap sebelum memulakan aktiviti', 'bengkel', 4],
  ['Bersihkan meja kerja dan bengkel setelah selesai aktiviti', 'bengkel', 4], ['Letakkan beg di tempat yang disediakan', 'bengkel', 5],
  ['Patuhi arahan dan makluman guru sebelum masuk ke dalam bengkel', 'bengkel', 5],
  ['Bertanya dan minta tunjuk ajar guru sebelum menggunakan alatan', 'alatan', 6], ['Berhati-hati semasa menggunakan alatan', 'alatan', 6],
  ['Laporkan alatan yang rosak atau hilang kepada guru', 'alatan', 6], ['Bersihkan alatan selepas digunakan', 'alatan', 6],
  ['Simpan alatan di tempatnya semula setelah digunakan', 'alatan', 6], ['Gunakan alatan dengan cara yang betul', 'alatan', 6],
  ['Dilarang bermain dan bergurau semasa menggunakan alatan', 'alatan', 6],
  ['Gunakan bahan setelah mendapat kebenaran guru', 'bahan', 5], ['Gunakan bahan dengan berhemah supaya tiada pembaziran', 'bahan', 12]
];
const R4KKAT = { diri: 'Keselamatan diri', bengkel: 'Keselamatan bengkel', alatan: 'Keselamatan alatan', bahan: 'Keselamatan bahan' };
// SP 1.1.2 · DSKP (nota) · BT ms 13: [kunci, nama, maksud, tindakan]
const R4KTANDA = [
  ['api', 'Bahan mudah terbakar', 'bahan itu mudah terbakar', 'jauhkan bahan daripada api dan haba'],
  ['racun', 'Bahan beracun', 'bahan itu beracun', 'jangan sentuh, hidu atau rasa bahan itu'],
  ['kakis', 'Bahan mengakis', 'bahan itu boleh merosakkan kulit dan barang', 'jangan sentuh bahan itu'],
  ['pemadam', 'Alat pemadam api', 'tempat alat pemadam api disimpan', 'beritahu guru jika berlaku kebakaran'],
  ['keluar', 'Tanda keluar', 'arah pintu keluar ketika kecemasan', 'ikut tanda ini untuk keluar dengan teratur'],
  ['peti', 'Peti pertolongan cemas', 'tempat peti ubat untuk merawat luka ringan', 'beritahu guru jika ada yang luka'],
  ['licin', 'Lantai licin', 'lantai basah dan licin', 'berjalan perlahan-lahan']
];
// [ayat rumpang, jawapan, SP, ms]
const R4KRUMPANG = [
  ['Ikat ______ yang panjang.', 'rambut', '1.1.1', 6], ['Ikat atau masukkan ______ ke dalam apron.', 'tudung', '1.1.1', 6],
  ['Buka semua pintu dan ______ bengkel sebelum memulakan aktiviti.', 'tingkap', '1.1.1', 4], ['Letakkan ______ di tempat yang disediakan.', 'beg', '1.1.1', 5],
  ['Laporkan alatan yang rosak atau ______ kepada guru.', 'hilang', '1.1.1', 6], ['Simpan alatan di ______ semula setelah digunakan.', 'tempatnya', '1.1.1', 6],
  ['Gunakan alatan dan bahan setelah mendapat ______ guru.', 'kebenaran', '1.1.1', 5], ['Bersihkan meja kerja dan ______ setelah selesai aktiviti.', 'bengkel', '1.1.1', 4],
  ['Dilarang bermain dan ______ semasa menggunakan alatan.', 'bergurau', '1.1.1', 6], ['Patuhi semua tanda ______ di dalam bengkel.', 'keselamatan', '1.1.1', 4]
];
// SP 1.1.1 – 1.1.2 · BT ms 2–6, 13
const R4KBS1 = [
  ['Beg boleh dibawa masuk dan diletakkan di atas meja kerja.', 0, 'Letakkan beg di tempat yang disediakan; beg menghalang laluan (ms 2, 5).'],
  ['Pintu dan tingkap bengkel perlu dibuka sebelum aktiviti.', 1, 'Buka semua pintu dan tingkap sebelum memulakan aktiviti (ms 4).'],
  ['Murid boleh menggunakan alatan tanpa kebenaran guru.', 0, 'Gunakan alatan dan bahan setelah mendapat kebenaran guru (ms 5).'],
  ['Rambut yang panjang perlu diikat.', 1, 'Peraturan keselamatan diri (ms 6).'],
  ['Alatan yang rosak perlu disorok supaya guru tidak tahu.', 0, 'Laporkan alatan yang rosak atau hilang kepada guru (ms 6).'],
  ['Alatan perlu dibersihkan selepas digunakan.', 1, 'Bersihkan alatan selepas digunakan (ms 6).'],
  ['Bermain dan bergurau semasa menggunakan alatan dibenarkan.', 0, 'Dilarang bermain dan bergurau semasa menggunakan alatan (ms 6).'],
  ['Keselamatan di bengkel ialah tanggungjawab bersama.', 1, 'Nota Guru ms 4.'],
  ['Tanda palang putih di atas warna hijau ialah tanda peti pertolongan cemas.', 1, 'Tanda peti pertolongan cemas (DSKP SP 1.1.2).'],
  ['Tanda gambar api bermaksud lantai licin.', 0, 'Tanda gambar api bermaksud bahan mudah terbakar (DSKP SP 1.1.2).'],
  ['Kemalangan boleh berlaku jika kita tidak mematuhi peraturan keselamatan.', 1, 'Ms 4.'],
  ['Kasut yang sesuai perlu dipakai di dalam bengkel.', 1, 'Pakai pakaian dan kasut yang sesuai (ms 6).']
];
// SP 1.1.1 · BT ms 2, 4–6, 12: [soalan, jawapan, ms]
const R4KSEBAB = [
  ['Mengapakah beg perlu diletakkan di tempat yang disediakan, bukan di dalam bengkel?', 'Beg akan menghalang laluan dan ruang kerja akan menjadi sempit.', '2, 12'],
  ['Mengapakah pintu dan tingkap perlu dibuka sebelum aktiviti?', 'Supaya ada pengudaraan yang baik dan pencahayaan yang cukup.', '4, 12'],
  ['Mengapakah bahan perlu digunakan dengan berhemah?', 'Supaya tidak berlaku pembaziran.', '12'],
  ['Mengapakah murid tidak boleh masuk ke bengkel tanpa kebenaran guru?', 'Boleh berlaku kecederaan atau kehilangan barang semasa ketiadaan guru.', '12'],
  ['Mengapakah kita perlu mematuhi peraturan keselamatan di bengkel?', 'Kemalangan boleh berlaku jika kita tidak mematuhi peraturan keselamatan.', '4']
];
// SP 1.1.1 · BT ms 5–6 (nama watak = contoh rekaan): [situasi, jawapan, ms]
const R4KSIT = [
  ['Gunting Siti patah semasa memotong kertas. Apakah yang perlu Siti lakukan?', 'Laporkan gunting yang rosak kepada guru.', '6'],
  ['Amir mahu menggunakan pisau buat kali pertama. Apakah yang perlu Amir lakukan dahulu?', 'Bertanya dan minta tunjuk ajar guru sebelum menggunakan alatan.', '6'],
  ['Mei Ling sudah selesai menggunakan pembaris keluli. Apakah yang perlu dia lakukan?', 'Bersihkan pembaris dan simpan di tempatnya semula.', '6'],
  ['Ravi berambut panjang dan mahu masuk ke bengkel. Apakah yang perlu dia lakukan?', 'Ikat rambut yang panjang.', '6'],
  ['Aisyah memakai tudung labuh di bengkel. Apakah yang perlu dia lakukan?', 'Ikat atau masukkan tudung ke dalam apron.', '6'],
  ['Kumpulan Daniel sudah selesai aktiviti. Apakah yang perlu mereka lakukan?', 'Bersihkan meja kerja dan bengkel.', '4']
];
// SP 1.1.2 (contoh guru): [situasi, kunci tanda]
const R4KTSIT = [['Ada api kecil di bengkel.', 'pemadam'], ['Semua murid perlu keluar dengan cepat.', 'keluar'], ['Jari kawan luka sedikit.', 'peti'], ['Air tumpah dan lantai menjadi basah.', 'licin'], ['Guru meletakkan cecair yang mudah terbakar di dalam almari.', 'api']];

/* ---------- 1.1b ---------- */
// SP 1.1.5 · BT ms 12: [punca, kesan]
const R4KPK = [['Masuk bengkel tanpa kebenaran guru', 'boleh berlaku kecederaan atau kehilangan barang semasa ketiadaan guru'],
  ['Membawa beg masuk ke dalam bengkel', 'ruang kerja akan menjadi sempit dan menghalang laluan'],
  ['Tidak membuka pintu dan tingkap bengkel', 'tiada pengudaraan yang baik dan pencahayaan tidak cukup'],
  ['Menggunakan bahan tanpa berhemah', 'berlaku pembaziran']];
// SP 1.1.4 · BT ms 4, 6, 12 (lap tumpahan dan buang sisa = tambahan guru): [amalan, aspek]
const R4KAMAL = [['Bersihkan meja kerja selepas aktiviti', 'Kebersihan bengkel'], ['Bersihkan lantai bengkel selepas aktiviti', 'Kebersihan bengkel'],
  ['Lap air atau minyak yang tumpah di lantai', 'Kebersihan bengkel'], ['Buang sisa bahan ke dalam tong sampah', 'Kebersihan bengkel'],
  ['Bersihkan alatan selepas digunakan', 'Penyelenggaraan peralatan'], ['Simpan alatan di tempatnya semula', 'Penyelenggaraan peralatan'],
  ['Laporkan alatan yang rosak kepada guru', 'Penyelenggaraan peralatan'], ['Tidak menggunakan alatan yang rosak', 'Penyelenggaraan peralatan']];
// SP 1.1.3 – 1.1.5 · DSKP SP 1.1.3; BT ms 4, 6, 12
const R4KBS2 = [
  ['Luka akibat terkena benda tajam ialah contoh kemalangan di bengkel.', 1, 'Nota DSKP SP 1.1.3.'],
  ['Renjatan elektrik ialah contoh kemalangan di bengkel.', 1, 'Nota DSKP SP 1.1.3.'],
  ['Kita boleh menyentuh kawan yang sedang terkena renjatan elektrik.', 0, 'Jangan sentuh: kita juga boleh terkena renjatan (cadangan guru, SP 1.1.3).'],
  ['Jika berlaku kemalangan, beritahu guru dengan segera.', 1, 'Langkah pertama bagi semua kemalangan (cadangan guru, SP 1.1.3).'],
  ['Semasa kebakaran, kita keluar mengikut pelan laluan kecemasan.', 1, 'Cadangan aktiviti DSKP SP 1.1.3: simulasi kebakaran.'],
  ['Alatan yang rosak masih selamat digunakan.', 0, 'Alatan rosak boleh menyebabkan kecederaan (ms 12).'],
  ['Membawa beg ke dalam bengkel menyebabkan ruang kerja menjadi sempit.', 1, 'Ms 12.'],
  ['Minyak yang tumpah di lantai boleh menyebabkan orang tergelincir.', 1, 'Ms 12: situasi 1 (jawapan cadangan guru).'],
  ['Kebersihan bengkel dan penyelenggaraan peralatan ialah amalan keselamatan.', 1, 'DSKP SP 1.1.4.'],
  ['Luka ringan boleh dibiarkan tanpa memberitahu guru.', 0, 'Beritahu guru dengan segera (cadangan guru, SP 1.1.3).']
];
// SP 1.1.3 (cadangan guru, DSKP tiada langkah terperinci): [situasi, tindakan]
const R4KTINDAK = [
  ['Jari Amin luka sedikit terkena pisau.', 'Beritahu guru. Cuci luka dengan air bersih, tekan dengan kain kasa dan tutup dengan plaster.'],
  ['Kawan kamu terkena renjatan elektrik daripada suis yang rosak.', 'Jangan sentuh kawan itu. Jerit dan panggil guru supaya guru memutuskan bekalan elektrik pada suis utama.'],
  ['Loceng kebakaran berbunyi semasa kamu di bengkel.', 'Hentikan aktiviti, keluar ikut pelan laluan kecemasan dan tanda keluar dengan teratur, dan berkumpul di tempat berkumpul.'],
  ['Kamu nampak asap keluar dari palam elektrik di bengkel.', 'Jangan sentuh palam itu. Beritahu guru dengan segera.'],
  ['Siti terjatuh kerana lantai basah, lututnya luka ringan.', 'Beritahu guru. Rawat luka ringan dengan peti pertolongan cemas dan lap lantai yang basah.']
];
// SP 1.1.5 · BT ms 12 (jawapan = cadangan guru, buku teks meminta pendapat murid)
const R4KAKIBAT = [['Minyak atau air tumpah di atas lantai.', 'Orang boleh tergelincir dan jatuh.'], ['Berlari sambil membawa alatan.', 'Boleh terjatuh dan alatan boleh mencederakan diri atau orang lain.'],
  ['Bermain dan bergurau di dalam bengkel.', 'Boleh tercedera atau terlanggar alatan.'], ['Menggunakan alatan yang rosak.', 'Alatan boleh patah dan melukakan tangan.']];
const R4KLUKA = ['Beritahu guru', 'Ambil peti pertolongan cemas', 'Cuci luka dengan air bersih', 'Tekan luka dengan kain kasa', 'Tutup luka dengan plaster'];
const R4KAPI = ['Beritahu guru dan hentikan aktiviti', 'Keluar ikut tanda keluar', 'Berjalan cepat dengan teratur', 'Berkumpul di tempat berkumpul'];

/* =================== QV: bank cara tanya =================== */
const QV = {
  kat: [
    ({ x }) => ({ q: `"${x}." Ini ialah peraturan keselamatan diri, bengkel, alatan atau bahan?` }),
    ({ x }) => ({ q: `Kelaskan peraturan ini: <b>${x}</b>.` }),
    ({ x }) => ({ q: `Peraturan "<i>${r4kLow(x)}</i>" termasuk dalam peraturan keselamatan …` })
  ],
  bs: [
    ({ s, ok }) => ({ q: `Betul atau salah?<br>"${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Tandakan (✓) jika betul atau (✗) jika salah: "${s}"`, ans: ok ? '✓ Betul' : '✗ Salah' }),
    ({ s, ok }) => ({ q: `Nyatakan sama ada pernyataan ini betul atau salah: ${s}`, ans: ok ? 'Betul' : 'Salah' })
  ],
  tanda: [
    () => ({ q: 'Apakah maksud tanda keselamatan ini?' }),
    () => ({ q: 'Namakan tanda keselamatan ini.' }),
    () => ({ q: 'Tanda ini dilihat di bengkel. Apakah nama dan maksudnya?' }),
    () => ({ q: 'Tanda ini dilekatkan di bengkel atau pada botol. Apakah maksudnya?' })
  ],
  akibat: [
    ({ x }) => ({ q: `Apakah yang akan berlaku jika: <b>${r4kLow(x)}</b>` }),
    ({ x }) => ({ q: `"${x}" Apakah akibatnya?` }),
    ({ x }) => ({ q: `Ramalkan kesan situasi ini: ${r4kLow(x)}` })
  ]
};

/* =================== pembina soalan (r = r4kRG atau r4kRW; i = indeks tetap untuk Lembaran) =================== */
const R4KQ = {};
// SP 1.1.1 · BT ms 4–6
R4KQ.kat = (r, i) => { const [x, k, ms] = r4kAt(r, R4KPER, i); return GEN_LQ('kat', { x, ans: R4KKAT[k], work: [`${x}: ${r4kLow(R4KKAT[k])} (buku teks ms ${ms}).`] }, { fig: r4kIkon(k) }); };
R4KQ.bs = (r, bank, i) => { const [s, ok, w] = r4kAt(r, bank, i); return GEN_LQ('bs', { s, ok, ans: ok ? 'Betul' : 'Salah', work: [w] }); };
// SP 1.1.2 · DSKP; BT ms 13
R4KQ.tanda = (r, i) => { const [k, nm, m] = r4kAt(r, R4KTANDA, i); return GEN_LQ('tanda', { ans: `${nm}: ${m}.`, work: ['Tanda keselamatan dalam nota DSKP SP 1.1.2.'] }, { fig: r4kSign(k) }); };
// SP 1.1.1 · BT ms 4–6
R4KQ.rumpang = (r, i) => { const [s, a, sp, ms] = r4kAt(r, R4KRUMPANG, i); return { q: `Isi tempat kosong: ${s}`, ans: vcap(a), work: [`DSKP SP ${sp} · buku teks ms ${ms}.`] }; };
R4KQ.sebab = (r, i) => { const [q, a, ms] = r4kAt(r, R4KSEBAB, i); return { q, ans: a, work: [`DSKP SP 1.1.1 · buku teks ms ${ms}.`], fig: r4kIkon('bengkel') }; };
R4KQ.sit = (r, i) => { const [q, a, ms] = r4kAt(r, R4KSIT, i); return { q, ans: a, work: [`Peraturan keselamatan (buku teks ms ${ms}). Nama watak ialah contoh rekaan.`], fig: r4kIkon(/rambut|tudung/.test(q) ? 'diri' : 'alatan') }; };
// SP 1.1.2 · DSKP
R4KQ.tsit = (r, i) => { const [s, k] = r4kAt(r, R4KTSIT, i), t = R4KTANDA.find(x => x[0] === k); return { q: `${s} Tanda keselamatan manakah yang berkaitan?`, ans: `${t[1]}: ${t[3]}.`, work: ['Situasi contoh guru; tanda daripada nota DSKP SP 1.1.2.'], fig: r4kSignRow(['api', 'pemadam', 'keluar', 'peti', 'licin']) }; };
R4KQ.k1a = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Senaraikan <b>satu</b> peraturan keselamatan bagi setiap yang berikut: diri, alatan, bahan dan bengkel.', ans: 'Contoh: Diri: ikat rambut yang panjang · Alatan: laporkan alatan rosak kepada guru · Bahan: guna bahan setelah mendapat kebenaran guru · Bengkel: buka pintu dan tingkap sebelum aktiviti.', work: ['Uji Minda soalan 1 · DSKP SP 1.1.1 · buku teks ms 4–6. Terima peraturan lain yang betul.'], fig: r4kIkon('bengkel') };
  if (j === 1) return { q: 'Cadangkan <b>dua</b> langkah untuk memastikan tanda keselamatan di bengkel dipatuhi.', ans: 'Contoh: letakkan tanda di tempat yang mudah dilihat; guru menerangkan maksud tanda sebelum aktiviti; murid saling mengingatkan.', work: ['Uji Minda soalan 4 (buku teks ms 13). Jawapan cadangan guru; terima jawapan munasabah.'], fig: r4kSignRow(['licin', 'keluar', 'peti']) };
  return { q: 'Mengapakah tanda keselamatan mempunyai pelbagai bentuk dan warna? Berikan contoh.', ans: 'Supaya kita dapat mengenal jenis tanda dengan cepat. Contoh: tanda bahan berbahaya berbentuk belah ketupat kuning; tanda bantuan seperti peti pertolongan cemas berbentuk segi empat hijau.', work: ['Uji Minda soalan 5 (buku teks ms 13). Jawapan cadangan guru.'], fig: r4kSignRow(['racun', 'peti', 'pemadam', 'licin']) };
};
// ---------- 1.1b ----------
// SP 1.1.5 · BT ms 12
R4KQ.pk = (r, i) => {
  const all = []; R4KPK.forEach(([p, k]) => { all.push([0, p, k]); all.push([1, p, k]); });
  const [rev, p, k] = r4kAt(r, all, i);
  return rev ? { q: `Kesan "<i>${k}</i>" berpunca daripada perbuatan apa?`, ans: p + '.', work: ['Jadual punca dan kesan, buku teks ms 12.'], fig: r4kIkon('bengkel') }
    : { q: `Apakah kesan jika murid <b>${r4kLow(p)}</b>?`, ans: vcap(k) + '.', work: ['Jadual punca dan kesan, buku teks ms 12.'], fig: r4kIkon('bengkel') };
};
// SP 1.1.4 · BT ms 4, 6, 12
R4KQ.amal = (r, i) => { const [x, a] = r4kAt(r, R4KAMAL, i); return { q: `"${x}" ialah amalan <b>kebersihan bengkel</b> atau <b>penyelenggaraan peralatan</b>?`, ans: a, work: ['DSKP SP 1.1.4: (i) kebersihan bengkel, (ii) penyelenggaraan peralatan.'], fig: r4kIkon('amalan') }; };
// SP 1.1.3 · DSKP (cadangan guru)
R4KQ.tindak = (r, i) => { const [s, a] = r4kAt(r, R4KTINDAK, i); return { q: `${s} Apakah tindakan yang betul?`, ans: a, work: ['DSKP SP 1.1.3. Langkah ialah cadangan guru; ikut prosedur sekolah.'], fig: r4kIkon('kemalangan') }; };
// SP 1.1.5 · BT ms 12
R4KQ.akibat = (r, i) => { const [x, a] = r4kAt(r, R4KAKIBAT, i); return GEN_LQ('akibat', { x, ans: a, work: ['Buku teks ms 12 meminta pendapat murid; jawapan ialah cadangan guru.'] }, { fig: r4kIkon('bengkel') }); };
// SP 1.1.3 · DSKP (cadangan guru)
R4KQ.susun = (r, i) => {
  const [nama, L] = (i == null ? r.i(0, 1) : i % 2) ? ['keluar ketika kebakaran', R4KAPI] : ['merawat luka ringan', R4KLUKA];
  const sh = r4kShuf(r, L.map((x, k) => [x, k]));
  return { q: `Susun langkah ${nama} mengikut urutan yang betul:<br>${sh.map(([x], k) => `${'PQRST'[k]}. ${x}`).join('<br>')}`, ans: L.map(x => 'PQRST'[sh.findIndex(([y]) => y === x)]).join(' → '), work: [L.map((x, k) => `${k + 1}. ${x}`).join(' · '), 'DSKP SP 1.1.3; langkah cadangan guru.'], fig: r4kIkon('kemalangan') };
};
R4KQ.k1b = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Rumuskan kesan jika murid <b>mengabaikan</b> amalan keselamatan di bengkel. Berikan <b>dua</b> contoh.', ans: 'Kemalangan dan kecederaan boleh berlaku. Contoh: membawa beg ke bengkel menyebabkan laluan terhalang; tidak membuka pintu dan tingkap menyebabkan pengudaraan dan pencahayaan tidak cukup.', work: ['DSKP SP 1.1.5 (TP5) · buku teks ms 4, 12.'], fig: r4kIkon('bengkel') };
  if (j === 1) return { q: 'Huraikan <b>dua</b> amalan keselamatan yang dapat mengelakkan kemalangan di bengkel.', ans: 'Kebersihan bengkel: bersihkan meja kerja dan lantai, lap tumpahan dengan segera supaya tiada yang tergelincir. Penyelenggaraan peralatan: bersihkan dan simpan alatan, laporkan alatan rosak supaya tidak digunakan.', work: ['DSKP SP 1.1.4 (TP4) · buku teks ms 4, 6, 12.'], fig: r4kIkon('amalan') };
  return { q: 'Semasa aktiviti, dua murid bergurau dengan gunting dan seorang terluka di jari. Nyatakan kesilapan mereka dan tindakan yang perlu diambil.', ans: 'Kesilapan: bermain dan bergurau semasa menggunakan alatan. Tindakan: beritahu guru dengan segera, rawat luka ringan dengan peti pertolongan cemas, dan patuhi peraturan alatan selepas ini.', work: ['DSKP SP 1.1.1, 1.1.3 · buku teks ms 6, 12. Situasi contoh guru.'], fig: r4kIkon('alatan') };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '1.1a': {
    m: [() => R4KQ.kat(r4kRG),                                                   // SP 1.1.1 · BT ms 4–6
      () => R4KQ.bs(r4kRG, R4KBS1),                                              // SP 1.1.1 – 1.1.2 · BT ms 2–6, 13
      () => R4KQ.tanda(r4kRG),                                                   // SP 1.1.2 · BT ms 13 (DSKP)
      () => R4KQ.rumpang(r4kRG)],                                                // SP 1.1.1 · BT ms 4–6
    s: [() => R4KQ.sebab(r4kRG), () => R4KQ.sit(r4kRG), () => R4KQ.tsit(r4kRG)],    // SP 1.1.1 · BT ms 2–6, 12; SP 1.1.2 (DSKP)
    k: [() => R4KQ.k1a(r4kRG)]                                                   // SP 1.1.1 – 1.1.2 · BT ms 4–6, 13
  },
  '1.1b': {
    m: [() => R4KQ.pk(r4kRG),                                                    // SP 1.1.5 · BT ms 12
      () => R4KQ.amal(r4kRG),                                                    // SP 1.1.4 · BT ms 4, 6, 12
      () => R4KQ.bs(r4kRG, R4KBS2)],                                             // SP 1.1.3 – 1.1.5 · DSKP; BT ms 4, 6, 12
    s: [() => R4KQ.tindak(r4kRG), () => R4KQ.akibat(r4kRG), () => R4KQ.susun(r4kRG)],   // SP 1.1.3 (DSKP); SP 1.1.5 · BT ms 12
    k: [() => R4KQ.k1b(r4kRG)]                                                   // SP 1.1.3 – 1.1.5 · BT ms 4–12
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const r4kOff = {};
const r4kI = (g, i) => { if (r4kOff[g] == null || i === 0) r4kOff[g] = wri(0, 50); return i + r4kOff[g]; };
// 1.1a
WG.kat = i => R4KQ.kat(r4kRW, r4kI('kat', i));                       // SP 1.1.1 · BT ms 4–6
WG.bs1 = i => R4KQ.bs(r4kRW, R4KBS1, r4kI('bs1', i));                 // SP 1.1.1 – 1.1.2 · BT ms 2–6, 13
WG.tanda = i => R4KQ.tanda(r4kRW, r4kI('tanda', i));                  // SP 1.1.2 · BT ms 13 (DSKP)
WG.rumpang = i => R4KQ.rumpang(r4kRW, r4kI('rumpang', i));            // SP 1.1.1 · BT ms 4–6
WG.sebab = i => R4KQ.sebab(r4kRW, r4kI('sebab', i));                  // SP 1.1.1 · BT ms 2, 4, 12
WG.sit = i => R4KQ.sit(r4kRW, r4kI('sit', i));                        // SP 1.1.1 · BT ms 4–6
WG.tsit = i => R4KQ.tsit(r4kRW, r4kI('tsit', i));                     // SP 1.1.2 · DSKP
WG.k1a = i => R4KQ.k1a(r4kRW, i);                                     // SP 1.1.1 – 1.1.2 · BT ms 4–6, 13
// 1.1b
WG.pk = i => R4KQ.pk(r4kRW, r4kI('pk', i));                           // SP 1.1.5 · BT ms 12
WG.amal = i => R4KQ.amal(r4kRW, r4kI('amal', i));                     // SP 1.1.4 · BT ms 4, 6, 12
WG.bs2 = i => R4KQ.bs(r4kRW, R4KBS2, r4kI('bs2', i));                 // SP 1.1.3 – 1.1.5 · DSKP; BT ms 12
WG.tindak = i => R4KQ.tindak(r4kRW, r4kI('tindak', i));               // SP 1.1.3 · DSKP
WG.akibat = i => R4KQ.akibat(r4kRW, r4kI('akibat', i));               // SP 1.1.5 · BT ms 12
WG.susun = i => R4KQ.susun(r4kRW, i);                                 // SP 1.1.3 · DSKP
WG.k1b = i => R4KQ.k1b(r4kRW, i);                                     // SP 1.1.3 – 1.1.5 · BT ms 4–12

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '1.1a': [['m', 'kat', 6], ['m', 'bs1', 5], ['m', 'tanda', 4], ['m', 'rumpang', 3], ['s', 'sebab', 3], ['s', 'sit', 3], ['s', 'tsit', 3], ['k', 'k1a', 3]],
  '1.1b': [['m', 'pk', 6], ['m', 'amal', 6], ['m', 'bs2', 6], ['s', 'tindak', 4], ['s', 'akibat', 3], ['s', 'susun', 2], ['k', 'k1b', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function r4kOpts(ans, cands) { const w = shuffle([...new Set(cands.filter(x => x !== ans))]).slice(0, 3); const opts = shuffle([ans, ...w]); return { opts, c: opts.indexOf(ans) }; }
const r4kMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const CQGEN = {
  peraturan: [                                                                                      // SP 1.1.1 · BT ms 4–6
    () => { const [x, k] = pick(R4KPER); return r4kMcq(`"${x}" ialah peraturan keselamatan …`, r4kIkon(k), r4kOpts(R4KKAT[k], Object.values(R4KKAT))); },
    () => { const [s, a] = pick(R4KRUMPANG); return r4kMcq(`Isi tempat kosong: ${s}`, r4kIkon('bengkel'), r4kOpts(vcap(a), R4KRUMPANG.map(x => vcap(x[1])))); },
    () => { const [q, a] = pick(R4KSIT); return r4kMcq(q, r4kIkon('alatan'), r4kOpts(a, R4KSIT.map(x => x[1]))); }
  ],
  tanda: [                                                                                          // SP 1.1.2 · DSKP; BT ms 13
    () => { const t = pick(R4KTANDA); return r4kMcq('Apakah nama tanda keselamatan ini?', r4kSign(t[0]), r4kOpts(t[1], R4KTANDA.map(x => x[1]))); },
    () => { const t = pick(R4KTANDA); return r4kMcq('Tanda ini bermaksud …', r4kSign(t[0]), r4kOpts(vcap(t[2]), R4KTANDA.map(x => vcap(x[2])))); },
    () => { const [s, k] = pick(R4KTSIT), t = R4KTANDA.find(x => x[0] === k); return r4kMcq(`${s} Tanda manakah yang berkaitan?`, r4kSignRow(['api', 'pemadam', 'keluar', 'peti', 'licin']), r4kOpts(t[1], R4KTANDA.map(x => x[1]))); }
  ],
  kemalangan: [                                                                                     // SP 1.1.3 – 1.1.5 · DSKP; BT ms 4, 6, 12
    () => { const [p, k] = pick(R4KPK); return r4kMcq(`Kesan jika murid ${r4kLow(p)} ialah …`, r4kIkon('bengkel'), r4kOpts(vcap(k), R4KPK.map(x => vcap(x[1])))); },
    () => { const [x, a] = pick(R4KAMAL); return r4kMcq(`"${x}" ialah amalan …`, r4kIkon('amalan'), r4kOpts(a, ['Kebersihan bengkel', 'Penyelenggaraan peralatan', 'Keselamatan diri', 'Pertolongan cemas'])); },
    () => Math.random() < .5 ? r4kMcq('Kawan terkena renjatan elektrik. Apakah yang TIDAK boleh dilakukan?', r4kIkon('kemalangan'), r4kOpts('Menyentuh kawan itu', ['Menyentuh kawan itu', 'Memanggil guru', 'Menjerit minta tolong', 'Menjauhi wayar']))
      : r4kMcq('Langkah pertama jika berlaku kemalangan di bengkel ialah …', r4kIkon('kemalangan'), r4kOpts('Beritahu guru dengan segera', ['Beritahu guru dengan segera', 'Teruskan aktiviti', 'Pulang ke kelas', 'Sorokkan alatan']))
  ]
};
const CQT = { peraturan: 'Peraturan keselamatan', tanda: 'Tanda keselamatan', kemalangan: 'Kemalangan dan amalan' };
function r4kCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.peraturan;
  const k = L === 0 ? (Math.random() < .7 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) { return r4kCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return r4kCqMake(pick(pool.length ? pool : Object.keys(CQT)), level); }
