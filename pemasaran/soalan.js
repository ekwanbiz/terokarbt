'use strict';
/* =================== PEMASARAN · SOALAN BAB 3 REKA BENTUK DALAM PERNIAGAAN (RBT Tingkatan 3) ===================
   Soalan konsep (bukan nombor): bank tetap dipilih secara rawak. Latihan Kelas guna Math.random,
   Lembaran Kerja guna rawak berbenih (wri/wpick/WR) supaya bank sentiasa sama.
   Semua fakta ikut DSKP RBT T3 (SK 3.1) dan buku teks RBT T3 ms 124–171. Jenama dan produk dalam contoh ialah REKAAN.
   Nama global berawalan pm supaya tidak bertembung dengan teras. */

/* =================== pembantu rawak =================== */
const pmRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const pmRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const pmAt = (r, a, i) => (i == null ? r.p(a) : a[((i % a.length) + a.length) % a.length]);
const pmShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pmDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1]);
const pmLow = s => s[0].toLowerCase() + s.slice(1);

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const pmT = (x, y, t, c = 'tx', z = 18, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const pmBox = (x, y, w, h, c, t, z = 16, tc = 'tx') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="2.5"/>` + (t ? String(t).split('\n').map((s, i, A) => pmT(x + w / 2, y + h / 2 + (i - (A.length - 1) / 2) * z * 1.25, s, tc, z)).join('') : '');
const pmArr = (x1, y1, x2, y2, c = 'mu') => { const a = Math.atan2(y2 - y1, x2 - x1), s = 11; return `<line x1="${x1}" y1="${y1}" x2="${(x2 - 7 * Math.cos(a)).toFixed(1)}" y2="${(y2 - 7 * Math.sin(a)).toFixed(1)}" style="stroke:var(--${c})" stroke-width="3" stroke-linecap="round"/><path d="M${(x2 + s * Math.cos(a + 2.7)).toFixed(1)} ${(y2 + s * Math.sin(a + 2.7)).toFixed(1)}L${x2} ${y2}L${(x2 + s * Math.cos(a - 2.7)).toFixed(1)} ${(y2 + s * Math.sin(a - 2.7)).toFixed(1)}Z" style="fill:var(--${c})"/>`; };
const pmSvg = (vb, inner, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;
function pmWrap(s, n) { const w = String(s).split(' '), out = []; let cur = ''; w.forEach(x => { if ((cur + ' ' + x).trim().length > n && cur) { out.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }); if (cur) out.push(cur); return out.slice(0, 3).join('\n'); }

/* aliran pemasaran; hide = indeks yang dikosongkan (?) */
const PMALIRAN = ['Pengeluar', 'Pergudangan', 'Pengangkutan', 'Promosi', 'Perniagaan', 'Pengguna'];
function pmFigAliran(hide = -1) {
  const col = ['pa', 'am', 'gr', 'pk', 'tr', 'pu'];
  let s = '';
  PMALIRAN.forEach((v, i) => { const x = 10 + (i % 3) * 140, y = 20 + Math.floor(i / 3) * 110; s += pmBox(x, y, 120, 60, col[i], i === hide ? '?' : v, 15); if (i % 3 < 2) s += pmArr(x + 122, y + 30, x + 138, y + 30); });
  s += pmArr(330, 82, 70, 128);
  return pmSvg('0 0 430 210', s, 'Aliran pemasaran');
}
/* kad ikon topik ringkas untuk game */
function pmFigIkon(k) {
  const L = { pasar: ['Pemasaran', 'pengeluar → pengguna', 'pa'], peranan: ['Peranan reka bentuk', 'dalam pemasaran', 'gr'], jenama: ['Penjenamaan', 'TM · ® · ©', 'pk'], kaedah: ['Kaedah reka bentuk', 'pengiklanan', 'tr'], media: ['Media pengiklanan', 'cetak · elektronik · sosial', 'am'], ciri: ['Pengiklanan berkesan', 'enam ciri', 'pu'], rumus: ['Rumusan dan hasil', 'reka bentuk pengiklanan', 'gr'] }[k] || ['Reka bentuk', 'dalam perniagaan', 'tr'];
  return pmSvg('0 0 420 180', pmBox(20, 20, 380, 140, L[2], '') + pmT(210, 72, L[0], 'tx', 24) + pmT(210, 112, L[1], L[2], 18, 'middle', 600), L[0]);
}
/* poster iklan mini; f = {tajuk, slogan, gambar, info, logo} benar/salah */
function pmFigPoster(nama, f) {
  let s = `<rect x="110" y="10" width="200" height="250" rx="12" style="fill:color-mix(in srgb,var(--pu) 10%,transparent);stroke:var(--pu)" stroke-width="3"/>`;
  if (f.tajuk) s += pmT(210, 40, nama, 'tx', 18);
  if (f.gambar) s += `<rect x="186" y="62" width="48" height="96" rx="14" style="fill:color-mix(in srgb,var(--tr) 30%,transparent);stroke:var(--tr)" stroke-width="3"/>`;
  if (f.slogan) s += `<rect x="130" y="172" width="160" height="28" rx="14" style="fill:color-mix(in srgb,var(--am) 25%,transparent);stroke:var(--am)" stroke-width="2"/>` + pmT(210, 186, 'slogan', 'am', 13);
  if (f.info) s += `<line x1="135" y1="218" x2="285" y2="218" style="stroke:var(--mu)" stroke-width="3"/><line x1="135" y1="232" x2="250" y2="232" style="stroke:var(--mu)" stroke-width="3"/>`;
  if (f.logo) s += `<circle cx="290" cy="244" r="9" style="fill:var(--pk)"/>`;
  return pmSvg('0 0 420 270', s, 'Poster iklan ' + nama);
}
/* jadual analisis ✓ ✗; tot = tunjuk jumlah */
const PMCIRI = ['Kreatif', 'Memberikan impak', 'Mesej yang jelas', 'Maklumat yang tepat', 'Mudah diingati', 'Unsur unik dan tersendiri'];
function pmFigJadual(M, tot) {
  let s = pmT(12, 20, 'Ciri', 'mu', 14, 'start') + [0, 1, 2].map(j => pmT(270 + j * 60, 20, 'Iklan ' + (j + 1), 'mu', 13)).join('');
  PMCIRI.forEach((c, i) => { const y = 48 + i * 30; s += pmT(12, y, c, 'tx', 14, 'start', 600) + M[i].map((v, j) => pmT(270 + j * 60, y, v ? '✓' : '✗', v ? 'gr' : 'rd', 18)).join(''); });
  const y = 48 + 6 * 30; s += `<line x1="8" y1="${y - 16}" x2="412" y2="${y - 16}" style="stroke:var(--mu)" stroke-width="2"/>` + pmT(12, y, 'Jumlah', 'am', 14, 'start');
  s += [0, 1, 2].map(j => pmT(270 + j * 60, y, tot ? String(M.reduce((a, r) => a + r[j], 0)) : '?', 'am', 18)).join('');
  return pmSvg('0 0 420 250', s, 'Jadual analisis kaedah reka bentuk pengiklanan');
}

/* =================== data bersama (ikut DSKP + buku teks) =================== */
// SP 3.1.1 · BT ms 125–127 ; SP 3.1.2 · BT ms 128–138
const PMDEF_A = [
  ['Pemasaran', 'aktiviti perniagaan yang menyalurkan barang dan perkhidmatan daripada pengeluar kepada pengguna'],
  ['Pergudangan', 'kegiatan menyimpan produk di dalam gudang, termasuk aktiviti akhir seperti melabel dan membungkus'],
  ['Pengangkutan', 'aktiviti mengagihkan produk dari satu tempat ke tempat yang memerlukan'],
  ['Promosi', 'aktiviti pengiklanan, promosi jualan, jualan langsung dan publisiti untuk memperkenalkan produk'],
  ['Perniagaan', 'aktiviti jual beli produk dan perkhidmatan bagi memenuhi keperluan dan kehendak pengguna untuk mendapatkan keuntungan'],
  ['Pengguna akhir', 'pengguna yang membeli produk bagi kegunaan peribadi, keluarga atau isi rumah'],
  ['Pengguna organisasi', 'pengguna yang membeli produk untuk digunakan dalam kegiatan perniagaan'],
  ['Kesetiaan pengguna', 'pilihan pengguna untuk terus kekal dengan produk dan jenama tertentu'],
  ['Penjenamaan', 'pemberian jenama kepada sesuatu barang yang dihasilkan'],
  ['Trend', 'kecenderungan yang ditentukan oleh permintaan dan penawaran dan berlaku dalam tempoh tertentu'],
  ['Rakan perkongsian teknologi dan produk', 'gabungan teknologi dan produk daripada pengeluar berlainan untuk menghasilkan reka bentuk produk baharu'],
  ['Rakan strategik perniagaan', 'kerjasama dengan rakan niaga strategik yang berdaya maju, berpengalaman dan menguntungkan kedua-dua pihak']
];
// SP 3.1.3 · BT ms 139–147
const PMDEF_B = [
  ['Pengiklanan', 'sebarang bentuk persembahan atau komunikasi berbayar, bersifat tidak peribadi dan ditujukan kepada golongan sasaran'],
  ['Reka bentuk pengiklanan', 'karya dalam bentuk audio dan visual yang dicipta dan disusun untuk iklan dengan tujuan memasarkan produk'],
  ['Kaedah reka bentuk pengiklanan', 'cara maklumat tentang sesuatu produk disampaikan oleh pengeluar kepada pengguna'],
  ['Media pengiklanan', 'saluran, cara atau perantaraan yang digunakan untuk menyampaikan iklan kepada pengguna'],
  ['Brosur', 'kepingan kertas berlipat yang dicetak dengan maklumat terperinci mengenai sesuatu produk'],
  ['Katalog', 'lembaran maklumat terperinci yang diedarkan oleh agen syarikat pengeluar kepada pengguna'],
  ['Helaian edaran', 'kepingan kertas yang mengandungi maklumat produk']
];
// [kaedah, maksud, jenis iklan] · SP 3.1.3 · BT ms 139–142
const PMKAEDAH = [
  ['Matlamat produk', 'menggunakan maklumat produk yang terperinci dan lengkap untuk memperkenalkan ciri atau keistimewaan produk', 'iklan penerangan'],
  ['Penyampaian fakta', 'menyampaikan fakta secara tepat mengenai produk, lazimnya fungsi yang memerlukan bantuan teknikal', 'iklan penerangan'],
  ['Demonstrasi', 'menunjukkan kelebihan dan cara pengendalian produk dalam keadaan yang sebenar', 'iklan memujuk'],
  ['Perbandingan', 'membandingkan produk baharu dengan produk yang telah lama berada di pasaran', 'iklan memujuk'],
  ['Kiasan atau ibarat', 'menegaskan kelebihan yang akan diperoleh pengguna dan mempengaruhi pengguna secara psikologi', 'iklan memujuk'],
  ['Kenyataan merangsang', 'menggunakan kenyataan yang membuat pelanggan berfikir dan tertarik dengan produk', 'iklan memujuk'],
  ['Gambar pegun', 'menggunakan gambar pegun sebagai titik fokus pada bahagian tertentu produk', 'iklan mengingat']
];
const PMKN = PMKAEDAH.map(x => x[0]);
// situasi iklan rekaan → kaedah · SP 3.1.3 · BT ms 140–142
const PMSITK = [
  ['Iklan mop rekaan "Kilas" menunjukkan lantai siap dibersihkan dalam 10 minit berbanding 30 minit dengan penyapu biasa.', 'Perbandingan'],
  ['Jurujual menggunakan pengisar rekaan "Putar" di hadapan pembeli di pasar raya untuk menunjukkan cara mengisar buah.', 'Demonstrasi'],
  ['Poster majalah memaparkan foto besar tapak kasut sukan rekaan "Lariku" sebagai tumpuan utama.', 'Gambar pegun'],
  ['Iklan ketuhar rekaan "Hangat" menyenaraikan suhu, kuasa dan langkah penggunaan dengan tepat.', 'Penyampaian fakta'],
  ['Iklan bantal rekaan "Lena" menyatakan "Tidur seenak di atas awan" untuk menggambarkan keselesaannya.', 'Kiasan atau ibarat'],
  ['Iklan beg rekaan "Ransel Rimba" memaparkan perkataan "WOW! Murah, menarik, menawan!"', 'Kenyataan merangsang'],
  ['Iklan basikal lipat rekaan "Kayuh" menerangkan secara lengkap ciri dan keistimewaannya untuk memperkenalkan produk baharu.', 'Matlamat produk'],
  ['Video iklan menunjukkan khemah rekaan "Teduh" dipasang oleh seorang pengguna dalam masa dua minit di tapak perkhemahan.', 'Demonstrasi'],
  ['Iklan sabun rekaan "Wangi" membandingkan baju yang dibasuh dengan sabun lama dan sabun baharu.', 'Perbandingan'],
  ['Slogan "Berkilat Tanpa Penat" pada iklan penggilap kasut rekaan membuat pengguna ingin tahu lebih lanjut.', 'Kenyataan merangsang']
];
// media · SP 3.1.3 · BT ms 143–145
const PMMEDIA = [['Surat khabar', 'Media cetak'], ['Majalah', 'Media cetak'], ['Brosur', 'Media cetak'], ['Katalog', 'Media cetak'], ['Poster', 'Media cetak'], ['Helaian edaran', 'Media cetak'],
  ['Televisyen', 'Media elektronik'], ['Radio', 'Media elektronik'], ['Papan digital', 'Media elektronik'], ['Blog', 'Media sosial'], ['Aplikasi media sosial', 'Media sosial']];
const PMJMEDIA = ['Media cetak', 'Media elektronik', 'Media sosial'];
const PMFAKTOR = ['Jenis dan sifat produk', 'Kos pengiklanan', 'Luas pasaran', 'Sasaran pengguna', 'Saiz perniagaan'];
// situasi pemilihan media (rekaan) → [faktor utama, media sesuai, media kurang sesuai…] · SP 3.1.3 · BT ms 146–147
const PMSITM = [
  ['Gerai kecil "Kuih Seri Pagi" bermodal kecil mahu menarik pelanggan di taman perumahan.', 'Kos pengiklanan', 'Media sosial dan helaian edaran', ['Iklan televisyen seluruh negara', 'Papan digital di lebuh raya', 'Iklan muka surat penuh di surat khabar nasional']],
  ['Syarikat rekaan "Mesra Elektrik" mahu memasarkan mesin basuh baharu ke seluruh negara.', 'Luas pasaran', 'Televisyen, radio dan papan digital', ['Helaian edaran di satu taman', 'Poster di papan kenyataan sekolah', 'Brosur di satu kedai sahaja']],
  ['Pengeluar mainan rekaan "Ceria" menyasarkan kanak-kanak.', 'Sasaran pengguna', 'Media sosial dan televisyen', ['Majalah sukan', 'Surat khabar perniagaan', 'Katalog alat ganti kereta']],
  ['Pengeluar mesin jahit rekaan "Jahit Pantas" perlu menunjukkan cara penggunaan dan penjagaan.', 'Jenis dan sifat produk', 'Media elektronik atau media sosial berunsur demonstrasi', ['Iklan kecil di surat khabar', 'Helaian edaran tanpa gambar', 'Iklan radio sahaja']],
  ['Kedai sukan rekaan "Juara" menjual kasut dan raket kepada peminat sukan.', 'Sasaran pengguna', 'Media sosial dan majalah sukan', ['Majalah masakan', 'Katalog perabot', 'Iklan radio pada waktu tengah malam sahaja']],
  ['Syarikat besar rekaan "Gergasi Holdings" mempunyai peruntukan iklan yang besar.', 'Saiz perniagaan', 'Televisyen dan papan digital', ['Helaian edaran fotokopi sahaja', 'Tulisan tangan di papan putih', 'Mulut ke mulut sahaja']]
];
// SP 3.1.5 · BT ms 160–161
const PMCIRID = [
  ['Kreatif', 'mengaplikasikan prinsip reka bentuk; gabungan ilustrasi dan perkataan memberi kesan psikologi seperti tertarik, teruja dan ingin mencuba'],
  ['Memberikan impak', 'reka bentuk yang membuat pengguna terpukau dan teruja untuk mengetahui lebih lanjut tentang produk'],
  ['Mesej yang jelas', 'mesej yang hendak disampaikan jelas supaya pengguna sasaran lebih tertarik dengan produk'],
  ['Maklumat yang tepat', 'maklumat yang tepat dan telus untuk mendapatkan kepercayaan pengguna terhadap produk'],
  ['Mudah diingati', 'gabungan ilustrasi, tema dan slogan yang sesuai menghasilkan visual yang mudah diingati dan dikenali'],
  ['Unsur unik dan tersendiri', 'unsur yang menyerlahkan identiti produk dan menarik perhatian pengguna']
];
// contoh → ciri (rekaan / diubah suai daripada Rajah 3.21)
const PMCIRIC = [
  ['Iklan beras perang rekaan menyatakan khasiatnya dengan tepat dan telus.', 'Maklumat yang tepat'],
  ['Logo syarikat berbentuk wau, permainan tradisional, yang tiada pada jenama lain.', 'Unsur unik dan tersendiri'],
  ['Iklan semburan pembersih rekaan menunjukkan kotoran hilang serta-merta sehingga penonton terpukau.', 'Memberikan impak'],
  ['Satu ayat utama "Perlindungan dan kesegaran tahan lama" yang mudah difahami sasaran.', 'Mesej yang jelas'],
  ['Gabungan ilustrasi gigi kuat dan perkataan yang membuat pengguna teruja mencuba ubat gigi rekaan.', 'Kreatif'],
  ['Slogan berima dan tema warna yang sama dalam semua iklan sehingga mudah dikenali.', 'Mudah diingati'],
  ['Label isi padu, bahan dan harga yang betul pada iklan botol air rekaan "Titis".', 'Maklumat yang tepat'],
  ['Watak maskot yang hanya digunakan oleh jenama rekaan "Ceria".', 'Unsur unik dan tersendiri']
];
// dapatan rumusan → cadangan penambahbaikan · SP 3.1.6 · BT ms 165–167 (diubah suai)
const PMRUMUS = [
  ['Mesej yang jelas', 'Kekurangan mesej yang jelas.', 'Tambah mesej tentang kelebihan produk.'],
  ['Maklumat yang tepat', 'Tiada maklumat tentang spesifikasi produk.', 'Tambah maklumat spesifikasi seperti bilangan bateri yang diperlukan.'],
  ['Memberikan impak', 'Reka letak tajuk kurang memberikan impak.', 'Baiki reka letak tajuk supaya kelihatan lebih menarik.'],
  ['Mudah diingati', 'Tiada ciri yang mudah diingati oleh pengguna.', 'Ubah reka bentuk nama produk atau warna supaya mudah diingati.'],
  ['Kreatif', 'Reka bentuk kurang kreatif.', 'Beri penekanan pada reka bentuk latar belakang supaya tampak kreatif.'],
  ['Maklumat yang tepat', 'Kekurangan maklumat tentang kaedah pemasangan produk.', 'Tambah maklumat tentang kaedah pemasangan produk.'],
  ['Unsur unik dan tersendiri', 'Kekurangan unsur unik dan tersendiri.', 'Tukar gambar foto kepada idea yang lebih unik dan tersendiri.']
];
// jadual analisis (Jadual 3.5–3.7 buku teks) · SP 3.1.5 · BT ms 162–163
const PMJAD = [
  ['Penggilap Kasut Magik', [[1, 0, 1], [1, 0, 0], [1, 1, 1], [0, 1, 1], [1, 0, 0], [1, 0, 0]]],
  ['Pengagih Makanan Ikan Automatik', [[1, 1, 1], [0, 1, 0], [1, 1, 1], [0, 1, 0], [1, 1, 0], [1, 1, 0]]],
  ['Beg Jean', [[1, 1, 1], [0, 0, 1], [1, 1, 1], [0, 1, 1], [1, 1, 1], [1, 1, 1]]]
];
// jadual analisis rekaan tambahan (untuk variasi)
const PMJADR = [
  ['botol air rekaan "Titis"', [[0, 1, 0], [0, 1, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 1, 0]]],
  ['lampu meja rekaan "Sinar Tekun"', [[1, 1, 0], [1, 0, 0], [1, 1, 1], [1, 1, 0], [0, 1, 0], [1, 0, 1]]],
  ['kipas mudah alih rekaan "Bayu Mini"', [[0, 1, 1], [0, 1, 1], [1, 1, 1], [0, 0, 1], [1, 0, 1], [0, 0, 1]]]
];
const pmTot = M => [0, 1, 2].map(j => M.reduce((a, r) => a + r[j], 0));

/* =================== QV: bank cara tanya =================== */
const QV = {
  defn: [
    ({ t }) => ({ q: `Apakah maksud <b>${pmLow(t)}</b>?` }),
    ({ t }) => ({ q: `Nyatakan maksud ${pmLow(t)}.` }),
    ({ t }) => ({ q: `Lengkapkan: <b>${t}</b> ialah …` }),
    ({ t }) => ({ q: `Takrifkan istilah <i>${pmLow(t)}</i>.` })
  ],
  istilah: [
    ({ d }) => ({ q: `Namakan istilah bagi pernyataan berikut:<br><i>"${vcap(d)}."</i>` }),
    ({ d }) => ({ q: `<i>${vcap(d)}.</i><br>Apakah istilah ini?` }),
    ({ d }) => ({ q: `Pernyataan berikut merujuk kepada apa?<br><i>"${vcap(d)}."</i>` })
  ],
  bs: [
    ({ s, ok }) => ({ q: `Nyatakan sama ada pernyataan berikut betul atau salah.<br>"${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Betul atau salah? "${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Tandakan (✓) jika betul atau (✗) jika salah: "${s}"`, ans: ok ? '✓ Betul' : '✗ Salah' })
  ],
  aliran: [
    ({ s }) => ({ q: `${s}<br>Aktiviti ini berlaku pada peringkat manakah dalam aliran pemasaran?` }),
    ({ s }) => ({ q: `Namakan peringkat aliran pemasaran bagi aktiviti berikut: <i>${s}</i>` }),
    ({ s }) => ({ q: `<i>${s}</i> Ini ialah peringkat …` })
  ],
  kosong: [
    () => ({ q: 'Rajah menunjukkan aliran pemasaran sesuatu produk. Namakan peringkat yang bertanda <b>?</b>' }),
    () => ({ q: 'Lengkapkan aliran pemasaran dalam rajah. Apakah peringkat <b>?</b>' })
  ],
  jenama: [
    ({ s }) => ({ q: `${s}<br>Apakah jenis penjenamaan ini?` }),
    ({ s }) => ({ q: `Kenal pasti jenis penjenamaan: <i>${s}</i>` }),
    ({ s }) => ({ q: `<i>${s}</i> Penjenamaan ini berbentuk …` })
  ],
  nilai: [
    ({ s }) => ({ q: `${s}<br>Adakah ini contoh nilai barang atau nilai perkhidmatan?` }),
    ({ s }) => ({ q: `Kelaskan contoh berikut sebagai nilai barang atau nilai perkhidmatan: <i>${s}</i>` })
  ],
  kaedahJ: [
    ({ k }) => ({ q: `Kaedah reka bentuk pengiklanan <b>${pmLow(k)}</b> tergolong dalam jenis iklan apa?` }),
    ({ k }) => ({ q: `Nyatakan jenis iklan bagi kaedah ${pmLow(k)}.` }),
    ({ k }) => ({ q: `Kaedah <i>${pmLow(k)}</i> ialah iklan penerangan, iklan memujuk atau iklan mengingat?` })
  ],
  kenal: [
    ({ s }) => ({ q: `${s}<br>Apakah kaedah reka bentuk pengiklanan yang digunakan?` }),
    ({ s }) => ({ q: `Kenal pasti kaedah reka bentuk pengiklanan dalam situasi ini: <i>${s}</i>` }),
    ({ s }) => ({ q: `<i>${s}</i> Namakan kaedah iklan ini.` })
  ],
  media: [
    ({ m }) => ({ q: `<b>${m}</b> tergolong dalam jenis media pengiklanan apa?` }),
    ({ m }) => ({ q: `Nyatakan jenis media pengiklanan bagi ${pmLow(m)}.` }),
    ({ m }) => ({ q: `Kelaskan ${pmLow(m)}: media cetak, media elektronik atau media sosial?` })
  ],
  faktor: [
    ({ s }) => ({ q: `${s}<br>Apakah faktor utama yang perlu dipertimbangkan, dan media apakah yang sesuai?` }),
    ({ s }) => ({ q: `Situasi: <i>${s}</i> Cadangkan media pengiklanan yang sesuai dan nyatakan faktornya.` })
  ],
  ciri: [
    ({ s }) => ({ q: `${s}<br>Contoh ini menunjukkan ciri pengiklanan berkesan yang mana?` }),
    ({ s }) => ({ q: `Kenal pasti ciri pengiklanan yang berkesan: <i>${s}</i>` }),
    ({ s }) => ({ q: `<i>${s}</i> Ciri pengiklanan apakah ini?` })
  ],
  jumlah: [
    ({ p }) => ({ q: `Jadual menunjukkan analisis tiga reka bentuk iklan bagi ${p}. Kira jumlah tanda ✓ bagi setiap iklan dan nyatakan iklan yang dipilih.` }),
    ({ p }) => ({ q: `Berdasarkan jadual analisis ${p}, reka bentuk iklan manakah paling sesuai dipilih? Tunjukkan jumlah tanda ✓.` })
  ],
  cadang: [
    ({ c, d }) => ({ q: `Dalam rumusan, ciri <b>${pmLow(c)}</b> mempunyai dapatan: <i>${d}</i> Cadangkan satu penambahbaikan.` }),
    ({ c, d }) => ({ q: `Dapatan analisis: <i>${d}</i> (ciri ${pmLow(c)}). Apakah cadangan penambahbaikan yang sesuai?` })
  ]
};

/* =================== pembina soalan (r = pmRG atau pmRW; i = indeks tetap untuk Lembaran) =================== */
const PM = {};
// SP 3.1.1–3.1.2 · BT ms 125–138 / SP 3.1.3 · BT ms 139–147
PM.defn = (D, fig) => (r, i) => {
  const [t, d] = pmAt(r, D, i), as = (i == null ? r.f() < .5 : i % 3 === 2);
  if (as) return GEN_LQ('istilah', { d, ans: t, work: [`${t}: ${d}.`] }, { fig });
  return GEN_LQ('defn', { t, ans: vcap(d) + '.', work: ['Kata kunci: ' + d.split(' ').slice(0, 6).join(' ') + ' …'] }, { fig });
};
// SP 3.1.1 · BT ms 126–127 (situasi rekaan)
const PMSITA = [
  ['Basikal lipat rekaan "Kayuh" disimpan, dilabel dan dibungkus di stor besar.', 'Pergudangan'],
  ['Lori menghantar kotak basikal "Kayuh" ke kedai-kedai di seluruh negeri.', 'Pengangkutan'],
  ['Iklan basikal "Kayuh" disiarkan di radio dan media sosial.', 'Promosi'],
  ['Kedai basikal menjual basikal "Kayuh" kepada pelanggan untuk mendapat keuntungan.', 'Perniagaan'],
  ['Syarikat menentukan reka bentuk basikal yang hendak dikeluarkan bagi memenuhi kehendak pengguna.', 'Pengeluar'],
  ['Seorang guru membeli basikal "Kayuh" untuk kegunaan keluarganya.', 'Pengguna'],
  ['Syarikat penghantaran makanan membeli 20 buah basikal "Kayuh" untuk kegiatan perniagaannya.', 'Pengguna'],
  ['Jurujual membuat jualan langsung basikal "Kayuh" di pameran.', 'Promosi']
];
const PMALDEF = { Pengeluar: 'menentukan produk yang hendak dikeluarkan bagi memenuhi keperluan dan kehendak pengguna', Pergudangan: 'menyimpan produk di dalam gudang serta melabel dan membungkus', Pengangkutan: 'mengagihkan produk dari satu tempat ke tempat yang memerlukan', Promosi: 'pengiklanan, promosi jualan, jualan langsung dan publisiti untuk memperkenalkan produk', Perniagaan: 'jual beli produk untuk mendapatkan keuntungan', Pengguna: 'pengguna akhir (kegunaan peribadi) atau pengguna organisasi (kegiatan perniagaan) membeli produk' };
PM.aliran = (r, i) => {
  const [s, a] = pmAt(r, PMSITA, i);
  return GEN_LQ('aliran', { s, ans: a, work: [`${a}: ${PMALDEF[a]}.`, 'Aliran: ' + PMALIRAN.join(' → ') + '.'] }, { fig: pmFigAliran(-1) });
};
PM.kosong = (r, i) => {
  const k = i == null ? r.i(1, 4) : 1 + (i % 4);
  return GEN_LQ('kosong', { ans: PMALIRAN[k], work: ['Aliran pemasaran: ' + PMALIRAN.join(' → ') + '.'] }, { fig: pmFigAliran(k), figAns: pmFigAliran(-1) });
};
// SP 3.1.1–3.1.2
const PMBSA = [
  ['Pemasaran ialah aktiviti perniagaan yang menyalurkan barang dan perkhidmatan daripada pengeluar kepada pengguna.', 1, 'Ini maksud pemasaran dalam DSKP.'],
  ['Pergudangan ialah aktiviti mengagihkan produk dari satu tempat ke tempat lain.', 0, 'Itu maksud pengangkutan. Pergudangan ialah menyimpan produk di gudang.'],
  ['Pengguna organisasi membeli produk untuk kegunaan peribadi dan keluarga.', 0, 'Itu pengguna akhir. Pengguna organisasi membeli untuk kegiatan perniagaan.'],
  ['Peranan reka bentuk dalam pemasaran terbahagi kepada tiga.', 1, 'Keperluan dan kehendak pengguna, saluran komunikasi, pengukuhan penjenamaan.'],
  ['Pengenalan diri produk dikenali sebagai platform DNA.', 1, 'Platform DNA: penjenamaan, kesetiaan, boleh diingat, dikenali, kebolehpercayaan.'],
  ['Simbol TM menunjukkan cap dagangan yang telah didaftarkan.', 0, 'TM: belum didaftarkan. ® ialah jenama yang telah didaftarkan.'],
  ['Trend berlaku dalam tempoh tertentu dan berakhir apabila berlaku perubahan trend yang lain.', 1, 'Trend ditentukan oleh permintaan dan penawaran.'],
  ['Kesetiaan pengguna ialah pilihan pengguna untuk terus kekal dengan jenama tertentu.', 1, 'Pengguna memilih kredibiliti, kualiti, reka bentuk terkini, selamat dan harga kompetitif.'],
  ['Gabungan pengeluar yang berbeza dalam rakan strategik menambah kos pengeluaran.', 0, 'Gabungan memberi kesan kepada pengukuhan jenama dan pengurangan kos.'],
  ['Nilai produk diperoleh apabila pengguna mendapat faedah daripada penggunaannya.', 1, 'Nilai wujud berdasarkan keperluan dan kehendak pengguna.']
];
// SP 3.1.3–3.1.4
const PMBSB = [
  ['Pengiklanan ialah komunikasi berbayar yang bersifat tidak peribadi.', 1, 'Ia ditujukan kepada golongan sasaran.'],
  ['Terdapat empat jenis promosi: pengiklanan, promosi jualan, jualan langsung dan publisiti.', 1, 'Info Bestari buku teks ms 139.'],
  ['Kaedah gambar pegun ialah jenis iklan memujuk.', 0, 'Gambar pegun ialah iklan mengingat.'],
  ['Iklan penerangan menyampaikan maklumat produk tanpa unsur pujukan.', 1, 'Matlamat produk dan penyampaian fakta ialah iklan penerangan.'],
  ['Radio menyampaikan iklan melalui visual dan audio.', 0, 'Radio menyampaikan iklan menerusi audio sahaja; televisyen melalui visual dan audio.'],
  ['Perniagaan bersaiz kecil perlu memilih media berkos rendah seperti media sosial dan brosur.', 1, 'Faktor kos pengiklanan dan saiz perniagaan.'],
  ['Sesuatu produk hanya boleh menggunakan satu kaedah reka bentuk pengiklanan.', 0, 'Satu produk boleh menggunakan beberapa kaedah, contohnya kenyataan merangsang, matlamat produk dan penyampaian fakta.'],
  ['Papan digital ialah hasil evolusi media elektronik terkini.', 1, 'Ia menyampaikan maklumat penting kepada kumpulan sasaran dari semasa ke semasa.'],
  ['Surat khabar mempunyai tiga jenis iklan: iklan kecil, iklan muka surat dan iklan ruangan.', 1, 'Buku teks ms 143.']
];
// SP 3.1.5–3.1.7
const PMBSC = [
  ['Terdapat enam ciri pengiklanan yang berkesan.', 1, 'Kreatif, impak, mesej jelas, maklumat tepat, mudah diingati, unsur unik dan tersendiri.'],
  ['Reka bentuk iklan dengan jumlah tanda ✓ paling rendah dipilih.', 0, 'Iklan dengan jumlah tanda ✓ paling tinggi dipilih.'],
  ['Rumusan dibuat supaya penambahbaikan dapat dilaksanakan sebelum reka bentuk pengiklanan dihasilkan.', 1, 'Buku teks ms 164.'],
  ['Maklumat yang tepat dan telus membantu mendapatkan kepercayaan pengguna.', 1, 'Ciri maklumat yang tepat.'],
  ['Kaedah reka bentuk pengiklanan tidak perlu sesuai dengan sasaran pasaran.', 0, 'DSKP: kaedah haruslah bersesuaian dengan sasaran pasaran.'],
  ['Reka bentuk pengiklanan mengandungi maklumat produk, cara persembahan, pemilihan perkataan dan grafik.', 1, 'Nota DSKP SP 3.1.7.'],
  ['Melindungi dan memelihara etika sosial ialah salah satu cara reka bentuk mewujudkan pasaran baharu.', 1, 'Nota DSKP SP 3.1.7 (c).'],
  ['Unsur unik dan tersendiri menjadikan identiti produk kurang jelas.', 0, 'Unsur unik menjadikan identiti produk lebih terserlah.'],
  ['Mudah diingati terhasil daripada gabungan ilustrasi, tema dan slogan yang sesuai.', 1, 'Rajah 3.21.']
];
PM.bs = B => (r, i) => {
  const [s, ok, why] = pmAt(r, B, i);
  return GEN_LQ('bs', { s, ok, ans: ok ? 'Betul' : 'Salah', work: [why] }, { fig: pmFigIkon(B === PMBSA ? 'pasar' : B === PMBSB ? 'kaedah' : 'ciri') });
};
// SP 3.1.2 · BT ms 134–135 (contoh rekaan)
const PMJEN = [
  ['Nama "Kayuh" tertulis besar pada rangka basikal.', 'Bentuk nama (brand name)', 'Mengandungi perkataan, nombor atau huruf yang boleh disebut.'],
  ['Jenama "Titis 2" yang terdiri daripada perkataan dan nombor.', 'Bentuk nama (brand name)', 'Nombor, perkataan atau huruf yang boleh disebut.'],
  ['Lambang daun berwarna hijau tanpa sebarang perkataan.', 'Bentuk cap (brand mark)', 'Simbol, reka bentuk warna atau huruf yang unik.'],
  ['Logo bulat dengan huruf unik yang direka khas.', 'Bentuk cap (brand mark)', 'Simbol atau huruf yang unik.'],
  ['Logo dengan simbol ® pada kotak produk.', 'Bentuk cap dagangan (trademark)', 'Cap dagangan mempunyai simbol TM, ® atau ©.'],
  ['Nama produk diikuti simbol TM kerana belum didaftarkan.', 'Bentuk cap dagangan (trademark)', 'TM: tanda cap dagangan yang belum didaftarkan.'],
  ['Wajah pengasas syarikat dipaparkan pada label produk.', 'Bentuk persendirian (trade character)', 'Menonjolkan individu yang merupakan pelopor produk.'],
  ['Gambar pelopor resipi asal pada bungkusan kuih rekaan "Nenda".', 'Bentuk persendirian (trade character)', 'Menonjolkan individu pelopor produk.']
];
const PMJENN = ['Bentuk nama (brand name)', 'Bentuk cap (brand mark)', 'Bentuk cap dagangan (trademark)', 'Bentuk persendirian (trade character)'];
PM.jenama = (r, i) => { const [s, a, w] = pmAt(r, PMJEN, i); return GEN_LQ('jenama', { s, ans: a, work: [w] }, { fig: pmFigIkon('jenama') }); };
// SP 3.1.2 · BT ms 132 (contoh rekaan / diubah suai)
const PMNIL = [
  ['Radio yang boleh menyokong aplikasi Internet.', 'Nilai barang'], ['Kerusi lebih luas bagi penumpang Kelas Perniagaan.', 'Nilai perkhidmatan'],
  ['Jam tangan kalis air.', 'Nilai barang'], ['Bas ekspres dengan tempat duduk boleh baring.', 'Nilai perkhidmatan'],
  ['Termos yang mengekalkan air panas lebih lama.', 'Nilai barang'], ['Hotel yang menyediakan bilik mesra keluarga.', 'Nilai perkhidmatan']
];
PM.nilai = (r, i) => { const [s, a] = pmAt(r, PMNIL, i); return GEN_LQ('nilai', { s, ans: a, work: ['Nilai produk diperoleh apabila pengguna mendapat faedah daripada penggunaannya.', a === 'Nilai barang' ? 'Faedah datang daripada barang itu sendiri.' : 'Faedah datang daripada perkhidmatan yang ditawarkan.'] }, { fig: pmFigIkon('peranan') }); };
/* sederhana 3.1a */
const PMCIRIP = [['Fungsi produk', 'Pengguna menimbang fungsi sebelum membeli, contohnya fail poket untuk menyimpan helaian tugasan.'],
  ['Reka bentuk produk', 'Nilai tambah seperti menarik, unik dan selesa, contohnya meja makan ringkas yang tidak memerlukan ruang besar.'],
  ['Kekuatan dan kelemahan produk', 'Contohnya kipas yang anginnya kuat tetapi reka bentuknya kurang menarik.'],
  ['Nilai produk', 'Faedah kepada pengguna: nilai barang dan nilai perkhidmatan.'],
  ['Trend', 'Ditentukan oleh permintaan dan penawaran, contohnya telefon pintar dengan pelbagai aplikasi.']];
PM.peranan = (r, i) => {
  const v = i == null ? r.i(0, 2) : [0, 1, 2, 2, 1][i % 5];
  if (v === 0) return { q: 'Senaraikan <b>tiga</b> peranan reka bentuk dalam pemasaran.', ans: 'Memenuhi keperluan dan kehendak pengguna; saluran komunikasi pengeluar kepada pengguna; mengukuhkan penjenamaan sesuatu produk.', work: ['Rajah 3.4 buku teks.'], fig: pmFigIkon('peranan') };
  if (v === 1) { const s = pmShuf(r, ['Penjenamaan', 'Kesetiaan', 'Boleh diingat', 'Dikenali', 'Kebolehpercayaan kepada jenama']); return { q: `Pengenalan diri produk (platform DNA) terdiri daripada lima jenis. Dua daripadanya ialah ${s[0].toLowerCase()} dan ${s[1].toLowerCase()}. Nyatakan <b>tiga</b> jenis yang lain.`, ans: vcap(pmDan(s.slice(2).map(x => x.toLowerCase()))) + '.', work: ['Lima jenis: penjenamaan, kesetiaan, boleh diingat, dikenali, kebolehpercayaan kepada jenama.'], fig: pmFigIkon('peranan') }; }
  const [c, w] = pmAt(r, PMCIRIP, i); return { q: `Terangkan ciri produk <b>${c.toLowerCase()}</b> dalam memenuhi keperluan dan kehendak pengguna. Beri satu contoh.`, ans: w, work: ['Lima ciri: fungsi, reka bentuk, kekuatan dan kelemahan, nilai, trend.'], fig: pmFigIkon('peranan') };
};
PM.kipas = (r, i) => {
  const f = i == null ? r.f() < .5 : i % 2 === 0;
  return { q: `Kipas X anginnya kuat dan laju tetapi reka bentuknya kurang menarik. Kipas Y reka bentuknya menarik tetapi anginnya perlahan. Pengguna yang mementingkan <b>${f ? 'kekuatan fungsi' : 'kekuatan reka bentuk'}</b> akan memilih kipas mana? Terangkan.`, ans: f ? 'Kipas X, kerana kekuatannya ialah fungsi (putaran angin kuat dan laju).' : 'Kipas Y, kerana kekuatannya ialah reka bentuk yang menarik.', work: ['Pengguna perlu tahu sama ada mereka mementingkan kekuatan reka bentuk atau kekuatan fungsi (buku teks ms 131).'], fig: pmFigIkon('peranan') };
};
PM.rakan = (r, i) => {
  const v = i == null ? r.i(0, 2) : i % 3;
  const S = [['Dua syarikat rekaan menggabungkan teknologi enjin dan teknologi badan kereta untuk menghasilkan model kereta baharu.', 'Rakan perkongsian teknologi dan produk', 'Teknologi dan produk pengeluar berlainan digabungkan untuk reka bentuk baharu.'],
    ['Syarikat rekaan "Roda Jaya" mengambil model skuter sedia ada daripada rakan luar negara, menjenamakan semula dan memasarkannya di Malaysia.', 'Rakan strategik perniagaan', 'Kerjasama dengan rakan niaga yang berdaya maju dan berpengalaman.'],
    ['Pengeluar telefon rekaan bergabung dengan pengeluar kamera rekaan untuk menghasilkan telefon berkamera baharu.', 'Rakan perkongsian teknologi dan produk', 'Gabungan teknologi daripada pengeluar berlainan.']][v];
  return { q: `${S[0]} Ini contoh pengukuhan penjenamaan melalui apa? Nyatakan satu kesannya.`, ans: `${S[1]}. Kesan: jenama lebih kukuh dan kos dapat dikurangkan.`, work: [S[2]], fig: pmFigIkon('peranan') };
};
/* sukar 3.1a */
PM.k1 = (r, i) => {
  const v = i == null ? r.i(0, 2) : i % 3;
  if (v === 0) return { q: 'Kelab RBT sekolah akan menjual bekas alat tulis daripada bahan kitar semula sempena Hari Guru. Huraikan bagaimana bekas alat tulis itu sampai kepada pembeli mengikut aliran pemasaran.', ans: 'Pengeluar: ahli kelab menghasilkan bekas alat tulis. Pergudangan: disimpan, dilabel dan dibungkus. Pengangkutan: dibawa ke tempat jualan. Promosi: poster dan hebahan. Perniagaan: dijual di gerai. Pengguna: guru dan murid membeli.', work: ['Situasi Latihan Pengukuhan buku teks ms 171.', 'Aliran: ' + PMALIRAN.join(' → ') + '.'], fig: pmFigAliran(-1) };
  if (v === 1) return { q: 'Apakah yang akan berlaku jika aliran pemasaran bekas alat tulis kelab RBT dilakukan <b>tanpa promosi</b>? Jelaskan.', ans: 'Pengguna tidak mengetahui tentang produk, jadi jualan berkurang. Promosi penting untuk memperkenalkan produk kepada pengguna.', work: ['Promosi: pengiklanan, promosi jualan, jualan langsung dan publisiti untuk memperkenalkan produk.'], fig: pmFigAliran(3) };
  return { q: 'Bandingkan dua beg galas rekaan yang mempunyai fungsi dan harga yang sama, tetapi Beg B lebih laris. Terangkan <b>dua</b> peranan reka bentuk yang mungkin menyebabkannya.', ans: 'Contoh: (1) Memenuhi kehendak pengguna: reka bentuk Beg B lebih menarik, unik dan selesa. (2) Saluran komunikasi: jenama Beg B mudah diingat dan dikenali (pengenalan diri produk).', work: ['Tiga peranan: keperluan dan kehendak pengguna, saluran komunikasi, pengukuhan penjenamaan.', 'Terima jawapan lain yang munasabah.'], fig: pmFigIkon('peranan') };
};
/* 3.1b mudah */
PM.kaedahDef = (r, i) => {
  const [k, d, j] = pmAt(r, PMKAEDAH, i), as = (i == null ? r.f() < .5 : i % 2 === 1);
  if (as) return GEN_LQ('istilah', { d: 'iklan yang ' + d, ans: k, work: [`${k} ialah ${j}.`] }, { fig: pmFigIkon('kaedah') });
  return GEN_LQ('defn', { t: 'Kaedah ' + pmLow(k), ans: 'Iklan yang ' + d + '.', work: [`Jenis: ${j}.`] }, { fig: pmFigIkon('kaedah') });
};
PM.kaedahJ = (r, i) => { const [k, , j] = pmAt(r, PMKAEDAH, i); return GEN_LQ('kaedahJ', { k, ans: vcap(j), work: ['Penerangan: matlamat produk, penyampaian fakta.', 'Memujuk: demonstrasi, perbandingan, kiasan atau ibarat, kenyataan merangsang.', 'Mengingat: gambar pegun.'] }, { fig: pmFigIkon('kaedah') }); };
PM.media = (r, i) => { const [m, j] = pmAt(r, PMMEDIA, i); return GEN_LQ('media', { m, ans: j, work: ['Media cetak: surat khabar, majalah, brosur, helaian edaran, katalog, poster.', 'Media elektronik: televisyen, radio, papan digital.', 'Media sosial: aplikasi media sosial, blog.'] }, { fig: pmFigIkon('media') }); };
/* 3.1b sederhana */
PM.kenal = (r, i) => { const [s, k] = pmAt(r, PMSITK, i), d = PMKAEDAH.find(x => x[0] === k); return GEN_LQ('kenal', { s, ans: k, work: [`${k}: iklan yang ${d[1]}.`] }, { fig: pmFigIkon('kaedah') }); };
PM.faktor = (r, i) => { const [s, f, m] = pmAt(r, PMSITM, i); return GEN_LQ('faktor', { s, ans: `Faktor: ${pmLow(f)}. Media sesuai: ${pmLow(m)}.`, work: ['Lima faktor: ' + pmDan(PMFAKTOR.map(pmLow)) + '.'] }, { fig: pmFigIkon('media') }); };
PM.jadualPilih = (r, i) => {
  const P = [['penggilap kasut rekaan "Kilat"', [['Kenyataan merangsang', 'Slogan "Berkilat Tanpa Penat" menarik pengguna untuk tahu lebih lanjut.'], ['Matlamat produk', 'Menyatakan fungsi menggilap dan membersihkan kasut dengan cepat.'], ['Penyampaian fakta', 'Cara penggunaan dan kelebihan disampaikan dengan jelas.']]],
    ['lampu meja lipat rekaan "Sinar Tekun"', [['Kenyataan merangsang', 'Slogan "Terang tanpa wayar berselirat!" membuat pengguna ingin tahu.'], ['Matlamat produk', 'Tajuk menyatakan fungsi lampu belajar yang mudah dibawa.'], ['Penyampaian fakta', 'Senarai ciri: tiga tahap kecerahan dan bateri boleh dicas.']]],
    ['beg rekaan "Ransel Rimba"', [['Kenyataan merangsang', 'Perkataan "WOW, murah, menarik" membuat pengguna ingin memiliki.'], ['Gambar pegun', 'Foto beg memperkenalkan reka bentuk produk.'], ['Penyampaian fakta', 'Kelebihan produk disampaikan dengan jelas.']]]];
  const [p, rows] = pmAt(r, P, i);
  return { q: `Anda ingin mengiklankan ${p}. Pilih <b>tiga</b> kaedah reka bentuk pengiklanan dan beri justifikasi bagi setiap kaedah dalam bentuk jadual (No., Kaedah, Penerangan, Justifikasi).`, ans: rows.map((x, k) => `${k + 1}. ${x[0]}: ${x[1]}`).join('<br>'), work: ['Format jadual pemilihan kaedah ikut Jadual 3.2–3.4 buku teks.', 'Terima kaedah lain dengan justifikasi yang munasabah.'], fig: pmFigIkon('kaedah') };
};
/* 3.1b sukar */
PM.k2 = (r, i) => {
  const v = i == null ? r.i(0, 2) : i % 3;
  if (v === 0) return { q: 'Sebagai ketua promosi jualan bekas alat tulis kelab RBT, anda mahu meluaskan pasaran hingga ke sekolah berdekatan. Cadangkan kaedah reka bentuk pengiklanan dan media yang sesuai. Berikan justifikasi.', ans: 'Contoh: kenyataan merangsang (slogan menarik) dan gambar pegun (foto bekas alat tulis) melalui media sosial dan poster/helaian edaran. Justifikasi: kos rendah, sesuai dengan saiz perniagaan kelab dan sampai kepada murid sekolah berdekatan.', work: ['Latihan Pengukuhan buku teks ms 171 (c).', 'Faktor: kos pengiklanan, luas pasaran, sasaran pengguna.', 'Terima jawapan lain yang munasabah.'], fig: pmFigIkon('media') };
  if (v === 1) return { q: 'Bandingkan media cetak dengan media elektronik sebagai saluran pengiklanan dari segi cara penyampaian dan kos.', ans: 'Media cetak (surat khabar, majalah, brosur, poster) menyampaikan iklan melalui teks dan gambar bercetak, sesuai pelbagai produk dan umur, kosnya boleh rendah (brosur, helaian edaran). Media elektronik (televisyen, radio, papan digital) menggunakan lakonan, gambar, suara dan muzik, lebih menarik dan berkesan tetapi lebih mahal; sesuai untuk perniagaan besar.', work: ['Buku teks ms 143–147.'], fig: pmFigIkon('media') };
  return { q: 'Adakah sesuatu produk hanya boleh menggunakan satu kaedah reka bentuk pengiklanan sahaja? Berikan penjelasan anda dengan satu contoh.', ans: 'Tidak. Satu produk boleh menggabungkan beberapa kaedah. Contoh: iklan penggilap kasut menggunakan kenyataan merangsang (slogan), matlamat produk (tajuk) dan penyampaian fakta (cara guna).', work: ['Praktis Formatif buku teks ms 159.'], fig: pmFigIkon('kaedah') };
};
/* 3.1c mudah */
PM.ciriDef = (r, i) => {
  const [c, d] = pmAt(r, PMCIRID, i), as = (i == null ? r.f() < .5 : i % 2 === 1);
  if (as) return GEN_LQ('istilah', { d, ans: c, work: ['Ciri pengiklanan yang berkesan (Rajah 3.21).'] }, { fig: pmFigIkon('ciri') });
  return GEN_LQ('defn', { t: 'Ciri ' + pmLow(c) + ' dalam pengiklanan', ans: vcap(d) + '.', work: ['Enam ciri: ' + pmDan(PMCIRI.map(pmLow)) + '.'] }, { fig: pmFigIkon('ciri') });
};
PM.ciri = (r, i) => { const [s, c] = pmAt(r, PMCIRIC, i); return GEN_LQ('ciri', { s, ans: c, work: [vcap(PMCIRID.find(x => x[0] === c)[1]) + '.'] }, { fig: pmFigIkon('ciri') }); };
PM.dskp7 = (r, i) => {
  const v = i == null ? r.i(0, 3) : i % 4;
  if (v === 0) return { q: 'Nyatakan <b>empat</b> perkara yang terkandung dalam reka bentuk pengiklanan.', ans: 'Maklumat produk, cara persembahan, pemilihan perkataan dan grafik.', work: ['Nota DSKP SP 3.1.7.'], fig: pmFigIkon('rumus') };
  if (v === 1) return { q: 'Reka bentuk dan kajian trend menarik bakal pelanggan dan mewujudkan pasaran baharu. Nyatakan <b>dua</b> caranya.', ans: 'Mana-mana dua: mencipta jenama yang mudah dikenali; menawarkan harga yang berdaya saing; melindungi dan memelihara etika sosial; menyokong, melindungi dan mempelbagaikan etika budaya.', work: ['Nota DSKP SP 3.1.7 (a–d).'], fig: pmFigIkon('rumus') };
  if (v === 2) return { q: 'Kaedah reka bentuk pengiklanan haruslah bersesuaian dengan apa?', ans: 'Sasaran pasaran.', work: ['Nota DSKP SP 3.1.7.'], fig: pmFigIkon('rumus') };
  return { q: 'Senaraikan <b>tiga</b> ciri pengiklanan yang berkesan.', ans: 'Mana-mana tiga: kreatif, memberikan impak, mesej yang jelas, maklumat yang tepat, mudah diingati, unsur unik dan tersendiri.', work: ['Praktis Formatif buku teks ms 164.'], fig: pmFigIkon('ciri') };
};
/* 3.1c sederhana */
PM.jumlah = (r, i) => {
  const J = PMJAD.concat(PMJADR), [p, M] = pmAt(r, J, i), T = pmTot(M), best = T.indexOf(Math.max(...T));
  return GEN_LQ('jumlah', { p, ans: `Jumlah: Iklan 1 = ${T[0]}, Iklan 2 = ${T[1]}, Iklan 3 = ${T[2]}. Reka Bentuk Iklan ${best + 1} dipilih.`, work: ['Kira tanda ✓ bagi setiap lajur.', 'Iklan dengan jumlah tertinggi dipilih.'] }, { fig: pmFigJadual(M, false), figAns: pmFigJadual(M, true) });
};
PM.cadang = (r, i) => { const [c, d, a] = pmAt(r, PMRUMUS, i); return GEN_LQ('cadang', { c, d, ans: a, work: ['Rumusan: setiap ciri ada dapatan dan cadangan penambahbaikan (buku teks ms 165–167).', 'Terima cadangan lain yang munasabah.'] }, { fig: pmFigIkon('rumus') }); };
PM.poster = (r, i) => {
  const S = [[{ tajuk: 1, slogan: 0, gambar: 1, info: 1, logo: 1 }, 'slogan', 'Mudah diingati', 'Tambah slogan yang menarik dan mudah diingati.'],
    [{ tajuk: 1, slogan: 1, gambar: 1, info: 0, logo: 1 }, 'maklumat produk', 'Maklumat yang tepat', 'Tambah maklumat seperti isi padu, bahan dan harga.'],
    [{ tajuk: 0, slogan: 1, gambar: 1, info: 1, logo: 1 }, 'tajuk', 'Mesej yang jelas', 'Tambah tajuk yang menyatakan matlamat produk dengan jelas.'],
    [{ tajuk: 1, slogan: 1, gambar: 1, info: 1, logo: 0 }, 'logo', 'Unsur unik dan tersendiri', 'Tambah logo yang unik untuk menyerlahkan identiti produk.']];
  const [f, miss, c, a] = pmAt(r, S, i);
  return { q: `Rajah menunjukkan lakaran iklan botol air rekaan "Titis" yang tiada <b>${miss}</b>. Nyatakan ciri pengiklanan berkesan yang terjejas dan cadangkan penambahbaikan.`, ans: `${c}. ${a}`, work: ['Bandingkan lakaran dengan enam ciri pengiklanan yang berkesan.'], fig: pmFigPoster('TITIS', f), figAns: pmFigPoster('TITIS', { tajuk: 1, slogan: 1, gambar: 1, info: 1, logo: 1 }) };
};
/* 3.1c sukar */
PM.k3 = (r, i) => {
  const v = i == null ? r.i(0, 2) : i % 3;
  if (v === 0) return { q: 'Kelab RBT menjual bekas alat tulis kitar semula sempena Hari Guru. Reka satu cogan kata dan huraikan reka bentuk iklan poster anda dengan menyatakan maklumat produk, cara persembahan, pemilihan perkataan dan grafik.', ans: 'Contoh cogan kata: "Kemas Meja, Hargai Guru!" Maklumat produk: bekas alat tulis daripada bahan kitar semula, harga dan tempat jualan. Cara persembahan: poster dengan tajuk di atas, gambar produk di tengah. Perkataan: ringkas, sopan dan memujuk. Grafik: foto produk, warna latar yang kontras dan logo kelab.', work: ['Latihan Pengukuhan buku teks ms 171 (d).', 'Nota DSKP SP 3.1.7. Terima jawapan kreatif lain yang memenuhi keempat-empat aspek.'], fig: pmFigPoster('KELAB RBT', { tajuk: 1, slogan: 1, gambar: 1, info: 1, logo: 1 }) };
  if (v === 1) { const M = PMJADR[1][1], T = pmTot(M); return { q: 'Berdasarkan jadual analisis lampu meja rekaan "Sinar Tekun", pilih reka bentuk iklan dan buat rumusan: nyatakan ciri yang lemah serta cadangan penambahbaikan.', ans: `Jumlah: ${T.join(', ')}. Iklan 1 dipilih (${T[0]}). Ciri lemah Iklan 1: mudah diingati (✗). Cadangan: ubah reka bentuk nama produk atau tambah slogan supaya mudah diingati.`, work: ['Pilih jumlah ✓ tertinggi, kemudian tambah baik ciri bertanda ✗ sebelum menghasilkan iklan.'], fig: pmFigJadual(M, false), figAns: pmFigJadual(M, true) }; }
  return { q: 'Terangkan mengapa analisis dan rumusan perlu dibuat sebelum menghasilkan reka bentuk pengiklanan.', ans: 'Analisis menilai setiap reka bentuk iklan mengikut enam ciri pengiklanan yang berkesan supaya iklan terbaik dipilih. Rumusan mengenal pasti kelemahan dan cadangan penambahbaikan supaya iklan yang dihasilkan lebih berkesan dan sesuai dengan produk serta sasaran pasaran.', work: ['Buku teks ms 160 dan 164.'], fig: pmFigIkon('rumus') };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '3.1a': {
    m: [() => PM.defn(PMDEF_A, pmFigIkon('pasar'))(pmRG), () => PM.aliran(pmRG), () => PM.kosong(pmRG), () => PM.bs(PMBSA)(pmRG), () => PM.jenama(pmRG), () => PM.nilai(pmRG)],
    s: [() => PM.peranan(pmRG), () => PM.kipas(pmRG), () => PM.rakan(pmRG)],
    k: [() => PM.k1(pmRG)]
  },
  '3.1b': {
    m: [() => PM.defn(PMDEF_B, pmFigIkon('kaedah'))(pmRG), () => PM.kaedahDef(pmRG), () => PM.kaedahJ(pmRG), () => PM.media(pmRG), () => PM.bs(PMBSB)(pmRG)],
    s: [() => PM.kenal(pmRG), () => PM.faktor(pmRG), () => PM.jadualPilih(pmRG)],
    k: [() => PM.k2(pmRG)]
  },
  '3.1c': {
    m: [() => PM.ciriDef(pmRG), () => PM.ciri(pmRG), () => PM.dskp7(pmRG), () => PM.bs(PMBSC)(pmRG)],
    s: [() => PM.jumlah(pmRG), () => PM.cadang(pmRG), () => PM.poster(pmRG)],
    k: [() => PM.k3(pmRG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const pmOff = {};
const pmI = (g, i) => { if (pmOff[g] == null || i === 0) pmOff[g] = wri(0, 50); return i + pmOff[g]; };
// 3.1a
WG.defA = i => PM.defn(PMDEF_A, pmFigIkon('pasar'))(pmRW, pmI('defA', i));    // SP 3.1.1–3.1.2 · BT ms 125–138
WG.aliran = i => PM.aliran(pmRW, pmI('aliran', i));                           // SP 3.1.1 · BT ms 126–127
WG.kosong = i => PM.kosong(pmRW, i);                                          // SP 3.1.1 · BT ms 126–127
WG.bsA = i => PM.bs(PMBSA)(pmRW, pmI('bsA', i));                              // SP 3.1.1–3.1.2 · BT ms 125–138
WG.jenama = i => PM.jenama(pmRW, pmI('jenama', i));                           // SP 3.1.2 · BT ms 134–135
WG.nilai = i => PM.nilai(pmRW, pmI('nilai', i));                              // SP 3.1.2 · BT ms 132
WG.peranan = i => PM.peranan(pmRW, i);                                        // SP 3.1.2 · BT ms 128–136
WG.kipas = i => PM.kipas(pmRW, i);                                            // SP 3.1.2 · BT ms 131
WG.rakan = i => PM.rakan(pmRW, i);                                            // SP 3.1.2 · BT ms 137–138
WG.k1 = i => PM.k1(pmRW, i);                                                  // SP 3.1.1–3.1.2 · BT ms 126–138, 171
// 3.1b
WG.defB = i => PM.defn(PMDEF_B, pmFigIkon('kaedah'))(pmRW, pmI('defB', i));   // SP 3.1.3 · BT ms 139–145
WG.kaedahDef = i => PM.kaedahDef(pmRW, pmI('kaedahDef', i));                  // SP 3.1.3 · BT ms 139–142
WG.kaedahJ = i => PM.kaedahJ(pmRW, pmI('kaedahJ', i));                        // SP 3.1.3 · BT ms 140–142
WG.media = i => PM.media(pmRW, pmI('media', i));                              // SP 3.1.3 · BT ms 143–145
WG.bsB = i => PM.bs(PMBSB)(pmRW, pmI('bsB', i));                              // SP 3.1.3–3.1.4 · BT ms 139–159
WG.kenal = i => PM.kenal(pmRW, pmI('kenal', i));                              // SP 3.1.3 · BT ms 140–142
WG.faktor = i => PM.faktor(pmRW, pmI('faktor', i));                           // SP 3.1.3 · BT ms 146–147
WG.jadualPilih = i => PM.jadualPilih(pmRW, i);                                // SP 3.1.4 · BT ms 148–156
WG.k2 = i => PM.k2(pmRW, i);                                                  // SP 3.1.3–3.1.4 · BT ms 143–159, 171
// 3.1c
WG.ciriDef = i => PM.ciriDef(pmRW, pmI('ciriDef', i));                        // SP 3.1.5 · BT ms 160–161
WG.ciri = i => PM.ciri(pmRW, pmI('ciri', i));                                 // SP 3.1.5 · BT ms 160–161
WG.dskp7 = i => PM.dskp7(pmRW, i);                                            // SP 3.1.5, 3.1.7 · DSKP · BT ms 164, 168
WG.bsC = i => PM.bs(PMBSC)(pmRW, pmI('bsC', i));                              // SP 3.1.5–3.1.7 · BT ms 160–168
WG.jumlah = i => PM.jumlah(pmRW, i);                                          // SP 3.1.5 · BT ms 162–163
WG.cadang = i => PM.cadang(pmRW, pmI('cadang', i));                           // SP 3.1.6 · BT ms 165–167
WG.poster = i => PM.poster(pmRW, i);                                          // SP 3.1.5–3.1.6 · BT ms 160–167
WG.k3 = i => PM.k3(pmRW, i);                                                  // SP 3.1.5–3.1.7 · BT ms 160–171

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '3.1a': [['m', 'defA', 6], ['m', 'aliran', 4], ['m', 'kosong', 2], ['m', 'bsA', 3], ['m', 'jenama', 2], ['m', 'nilai', 1], ['s', 'peranan', 4], ['s', 'kipas', 2], ['s', 'rakan', 3], ['k', 'k1', 3]],
  '3.1b': [['m', 'defB', 4], ['m', 'kaedahDef', 4], ['m', 'kaedahJ', 3], ['m', 'media', 4], ['m', 'bsB', 3], ['s', 'kenal', 4], ['s', 'faktor', 3], ['s', 'jadualPilih', 2], ['k', 'k2', 3]],
  '3.1c': [['m', 'ciriDef', 5], ['m', 'ciri', 5], ['m', 'dskp7', 4], ['m', 'bsC', 4], ['s', 'jumlah', 4], ['s', 'cadang', 3], ['s', 'poster', 2], ['k', 'k3', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function pmOpts(ans, cands) {
  const w = shuffle([...new Set(cands.filter(x => x !== ans))]).slice(0, 3);
  const opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const pmMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const CQGEN = {
  pasar: [   // SP 3.1.1 · BT ms 125–127
    () => pmMcq('Pemasaran ialah aktiviti perniagaan yang menyalurkan barang dan perkhidmatan daripada …', pmFigIkon('pasar'), pmOpts('pengeluar kepada pengguna', ['pengeluar kepada pengguna', 'pengguna kepada pengeluar', 'gudang kepada kilang', 'pengguna kepada pengguna'])),
    () => { const k = ri(1, 4); return pmMcq('Apakah peringkat aliran pemasaran yang bertanda <b>?</b>', pmFigAliran(k), pmOpts(PMALIRAN[k], PMALIRAN)); },
    () => { const [s, a] = pick(PMSITA); return pmMcq(`${s} Peringkat aliran pemasaran ini ialah …`, pmFigAliran(-1), pmOpts(a, PMALIRAN)); }
  ],
  peranan: [ // SP 3.1.2 · BT ms 128–138
    () => pmMcq('Yang manakah BUKAN peranan reka bentuk dalam pemasaran?', pmFigIkon('peranan'), pmOpts('Menetapkan cukai jualan', ['Menetapkan cukai jualan', 'Memenuhi keperluan dan kehendak pengguna', 'Saluran komunikasi pengeluar kepada pengguna', 'Mengukuhkan penjenamaan produk'])),
    () => { const [t, d] = pick(PMDEF_A.slice(7)); return pmMcq(`${vcap(d)}. Istilah ini ialah …`, pmFigIkon('peranan'), pmOpts(t, PMDEF_A.slice(7).map(x => x[0]))); },
    () => { const [s, a] = pick(PMNIL); return pmMcq(`${s} Ini contoh …`, pmFigIkon('peranan'), pmOpts(a, ['Nilai barang', 'Nilai perkhidmatan', 'Trend', 'Kesetiaan pengguna'])); }
  ],
  jenama: [  // SP 3.1.2 · BT ms 134–135
    () => pmMcq('Pengenalan diri produk dikenali sebagai …', pmFigIkon('jenama'), pmOpts('platform DNA', ['platform DNA', 'rakan strategik', 'media sosial', 'gambar pegun'])),
    () => { const [s, a] = pick(PMJEN); return pmMcq(`${s} Jenis penjenamaan ini ialah …`, pmFigIkon('jenama'), pmOpts(a, PMJENN)); },
    () => { const S = [['TM', 'Cap dagangan yang belum didaftarkan'], ['®', 'Jenama yang telah didaftarkan'], ['©', 'Hak cipta sesuatu produk']], [s, a] = pick(S); return pmMcq(`Simbol <b>${s}</b> bermaksud …`, pmFigIkon('jenama'), pmOpts(a, S.map(x => x[1]).concat(['Produk buatan luar negara']))); }
  ],
  kaedah: [  // SP 3.1.3 · BT ms 139–142
    () => { const [k, , j] = pick(PMKAEDAH); return pmMcq(`Kaedah <b>${pmLow(k)}</b> ialah jenis …`, pmFigIkon('kaedah'), pmOpts(vcap(j), ['Iklan penerangan', 'Iklan memujuk', 'Iklan mengingat', 'Iklan percuma'])); },
    () => { const [k, d] = pick(PMKAEDAH); return pmMcq(`Iklan yang ${d}. Kaedah ini ialah …`, pmFigIkon('kaedah'), pmOpts(k, PMKN)); },
    () => { const [s, k] = pick(PMSITK); return pmMcq(`${s} Kaedah iklan ini ialah …`, pmFigIkon('kaedah'), pmOpts(k, PMKN)); }
  ],
  media: [   // SP 3.1.3 · BT ms 143–147
    () => { const [m, j] = pick(PMMEDIA); return pmMcq(`<b>${m}</b> ialah contoh …`, pmFigIkon('media'), pmOpts(j, PMJMEDIA.concat(['Media perbandingan']))); },
    () => pmMcq('Yang manakah BUKAN faktor pemilihan media pengiklanan?', pmFigIkon('media'), pmOpts('Warna kegemaran pengeluar', ['Warna kegemaran pengeluar'].concat(PMFAKTOR))),
    () => { const [s, , m, bad] = pick(PMSITM); return pmMcq(`${s} Media manakah paling sesuai?`, pmFigIkon('media'), pmOpts(m, [m].concat(bad))); }
  ],
  ciri: [    // SP 3.1.5–3.1.7 · BT ms 160–168
    null,
    () => { const [s, c] = pick(PMCIRIC); return pmMcq(`${s} Ciri pengiklanan ini ialah …`, pmFigIkon('ciri'), pmOpts(c, PMCIRI)); },
    () => { const [p, M] = pick(PMJAD.concat(PMJADR)), T = pmTot(M), b = T.indexOf(Math.max(...T)); return pmMcq(`Jadual analisis ${p}. Reka bentuk iklan manakah dipilih?`, pmFigJadual(M, false), pmOpts(`Iklan ${b + 1}`, ['Iklan 1', 'Iklan 2', 'Iklan 3', 'Tiada iklan dipilih'])); }
  ]
};
/* ciri tahap mudah: satu sahaja jawapan betul */
CQGEN.ciri[0] = () => { const a = pick(PMCIRI); return pmMcq('Yang manakah ciri pengiklanan yang berkesan?', pmFigIkon('ciri'), pmOpts(a, [a, 'Harga paling mahal', 'Tulisan paling kecil', 'Tiada maklumat produk', 'Mesej yang mengelirukan'])); };
const CQT = { pasar: 'Pemasaran & aliran', peranan: 'Peranan reka bentuk', jenama: 'Penjenamaan', kaedah: 'Kaedah pengiklanan', media: 'Media pengiklanan', ciri: 'Iklan berkesan' };
function pmCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.pasar;
  const k = L === 0 ? (Math.random() < .7 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) { return pmCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return pmCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
