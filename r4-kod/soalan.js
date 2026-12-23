'use strict';
/* =================== R4-KOD · SOALAN BAB 6 REKA BENTUK PENGATURCARAAN (RBT KSSR Tahun 4, SK 6.1 dan 6.2) ===================
   Soalan konsep: bank tetap dipilih secara rawak. Latihan Kelas guna Math.random, Lembaran Kerja guna rawak
   berbenih (wri/wpick/WR) supaya bank sentiasa sama. Fakta ikut DSKP RBT Tahun 4 (SP 6.1.1 – 6.2.6) dan buku teks
   Tahun 4 ms 78 – 97. Isi bertanda "contoh rekaan" bukan daripada sumber. Nama blok Scratch dikekalkan dalam
   bahasa Inggeris seperti dalam buku teks. Nama global berawalan r4k. */

/* =================== pembantu rawak =================== */
const r4kRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const r4kRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const r4kShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const r4kAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);
const r4kLow = s => s[0].toLowerCase() + s.slice(1);

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const r4kT = (x, y, t, c = 'tx', z = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const r4kSvg = (vb, inner, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;
const r4kArr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2 - 6}" style="stroke:var(--mu)" stroke-width="2.5"/><path d="M${x2 - 6} ${y2 - 9} L${x2} ${y2} L${x2 + 6} ${y2 - 9} Z" style="fill:var(--mu)"/>`;
/* bentuk carta alir: k = 'term' | 'proc' | 'io' */
function r4kShape(k, x, y, w, h, lab, c = 'tr', z = 13) {
  const st = `style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="2.5"`;
  let s = k === 'term' ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" ${st}/>` : k === 'io' ? `<polygon points="${x + h * .35},${y} ${x + w},${y} ${x + w - h * .35},${y + h} ${x},${y + h}" ${st}/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" ${st}/>`;
  return s + String(lab).split('\n').map((t, i, A) => r4kT(x + w / 2, y + h / 2 + (i - (A.length - 1) / 2) * z * 1.15, t, 'tx', z)).join('');
}
/* carta alir menegak; hide = indeks langkah '?' (tanpa MULA) */
function r4kFigFC(steps, hide) {
  const n = steps.length + 2, bh = 30, gap = 12, H = n * (bh + gap) + 6; let s = '';
  ['MULA', ...steps, 'TAMAT'].forEach((lab, i) => { const y = 4 + i * (bh + gap), term = i === 0 || i === n - 1, ask = i - 1 === hide;
    s += (i ? r4kArr(225, y - gap, 225, y) : '') + r4kShape(term ? 'term' : 'proc', term ? 165 : 75, y, term ? 120 : 300, bh, ask ? '?' : lab, ask ? 'pk' : term ? 'tr' : 'mu', ask ? 18 : 12); });
  return r4kSvg(`0 0 450 ${H}`, s, 'Carta alir');
}
/* simbol carta alir: k = indeks R4KSIMBOL */
function r4kFigSimbol(k) {
  let s = '';
  if (k === 3) s = `<line x1="120" y1="80" x2="320" y2="80" style="stroke:var(--tx)" stroke-width="4"/><path d="M316 70 L334 80 L316 90 Z" style="fill:var(--tx)"/>`;
  else s = r4kShape(['term', 'proc', 'io'][k], 125, 45, 200, 70, '', 'tr');
  return r4kSvg('0 0 450 160', s, 'Simbol carta alir');
}
/* blok gaya Scratch */
const R4KCOL = { Events: '#FFAB19', Motion: '#4C97FF', Looks: '#9966FF', Sound: '#CF63CF' };
function r4kFigBlok(teks, kat, tanya) {
  const c = tanya ? '#94A3B8' : R4KCOL[kat], w = Math.min(430, 40 + teks.length * 9.5);
  return r4kSvg('0 0 450 110', `<path d="M10 30 h30 l6 7 h22 l6 -7 H${10 + w} a8 8 0 0 1 8 8 v40 a8 8 0 0 1 -8 8 H74 l-6 7 h-22 l-6 -7 H18 a8 8 0 0 1 -8 -8 v-40 a8 8 0 0 1 8 -8Z" style="fill:${c}"/>` +
    `<text x="26" y="58" style="fill:#fff" font-size="17" font-weight="700" font-family="Inter, sans-serif" dominant-baseline="central">${teks}</text>`, 'Blok atur cara ' + teks);
}
/* paksi-x pentas: hide = huruf ditanya */
function r4kFigPaksi(hide) {
  let s = `<line x1="15" y1="80" x2="430" y2="80" style="stroke:var(--mu)" stroke-width="2.5"/><path d="M428 72 L442 80 L428 88 Z" style="fill:var(--mu)"/>` + r4kT(430, 105, 'paksi-x', 'mu', 12, 'end');
  [['A', -100], ['B', 0], ['C', 200]].forEach(([l, x]) => { const px = 225 + x * .95; s += `<circle cx="${px}" cy="80" r="7" style="fill:var(--am)"/>` + r4kT(px, 50, l, 'am', 20) + r4kT(px, 115, l === hide ? 'x: ?' : `x: ${x}`, 'tx', 13); });
  return r4kSvg('0 0 450 140', s, 'Kedudukan A, B dan C pada paksi-x');
}
/* antara muka (skema) */
function r4kFigUI(hide) {
  const U = [['Bar Menu', 0, 0, 450, 22], ['Stage', 5, 50, 190, 120], ['Sprite List', 5, 175, 190, 55], ['Tabs', 200, 26, 245, 20], ['Blocks Palette', 200, 50, 95, 180], ['Scripts Area', 300, 50, 145, 180]];
  let s = ''; U.forEach(([l, x, y, w, h]) => { const ask = l === hide; s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:color-mix(in srgb,var(--${ask ? 'pk' : 'tr'}) ${ask ? 25 : 10}%,transparent);stroke:var(--${ask ? 'pk' : 'mu'})" stroke-width="2"/>` + r4kT(x + w / 2, y + Math.min(h / 2, 16), ask ? '?' : l, 'tx', ask ? 18 : 11); });
  return r4kSvg('0 0 450 235', s, 'Skema antara muka Scratch');
}

/* =================== DATA (sumber: DSKP + buku teks) =================== */
// SP 6.1.1 · BT ms 78
const R4KALAT = [['jam digital', 'melihat masa dan mengaktifkan bunyi penggera'], ['televisyen pintar', 'menonton program serta mengakses aplikasi Internet, radio dan sebagainya'],
  ['alat kawalan jauh', 'mengawal televisyen dari jarak jauh'], ['penyaman udara', 'menetapkan suhu bilik dan melaraskan suhu bilik secara automatik']];
// SP 6.1.1 – 6.1.2 · BT ms 79–81, DSKP: [istilah, takrif, ms]
const R4KDEF = { atur: ['atur cara komputer', 'urutan arahan berkod dalam perkakasan elektrik yang membolehkan data diproses oleh komputer', 79],
  prog: ['pengaturcaraan', 'set arahan yang mengarahkan komputer melakukan suatu tindakan (DSKP: proses membuat atur cara komputer)', 79],
  algo: ['algoritma', 'langkah-langkah untuk menyelesaikan masalah atau melaksanakan tugasan', 80],
  pseu: ['pseudokod', 'satu set pernyataan dalam bahasa biasa yang menunjukkan langkah demi langkah melaksanakan tugasan dari mula hingga tamat', 80],
  carta: ['carta alir', 'langkah-langkah penyelesaian masalah secara grafik; simbol dihubungkan dengan anak panah', 81] };
// SP 6.1.3 · BT ms 82: [bentuk, fungsi, penerangan]
const R4KSIMBOL = [['Bujur', 'MULA / TAMAT', 'mula dan tamat sesuatu aktiviti'], ['Segi empat tepat', 'PROSES', 'aktiviti atau proses'], ['Segi empat selari', 'INPUT / OUTPUT', 'input atau output sesuatu proses'], ['Anak panah', 'ALIRAN', 'aliran aktiviti']];
// SP 6.1.2 – 6.1.5 · BT ms 81–84 (urutan langkah)
const R4KURUT = {
  teh: { nama: 'membuat teh O', ms: 81, L: ['Masukkan air ke dalam cerek', 'Panaskan air sehingga mendidih', 'Tuangkan air panas ke dalam teko', 'Masukkan seuncang teh', 'Rendamkan sehingga air berwarna perang', 'Keluarkan uncang teh', 'Masukkan gula', 'Kacau gula sehingga larut', 'Tuangkan teh O ke dalam cawan'] },
  arif: { nama: 'rutin pagi Arif', ms: 82, L: ['Bangun daripada tidur', 'Bersihkan diri', 'Pakai baju sekolah', 'Solat subuh berjemaah', 'Sarapan bersama keluarga', 'Pergi ke sekolah dengan basikal'] },
  ukur: { nama: 'mengukur dan menanda', ms: 84, L: ['Letakkan pembaris di atas bahan', 'Setkan nilai 0 pembaris pada tepi bahan', 'Letakkan mata pensel secara menegak', 'Buatkan satu tanda dengan jelas'] } };
// SP 6.1.1 – 6.1.6 · BT ms 78–85
const R4KBS1 = [
  ['Kebanyakan perkakasan elektrik mengandungi komputer benam.', 1, 'Tahukah Kamu, buku teks ms 79.'],
  ['Algoritma boleh dijelaskan melalui pseudokod atau carta alir.', 1, 'Buku teks ms 80, catatan DSKP.'],
  ['Pseudokod ditulis menggunakan simbol geometri.', 0, 'Carta alir menggunakan simbol geometri; pseudokod menggunakan bahasa biasa (ms 80–81).'],
  ['Simbol dalam carta alir dihubungkan dengan anak panah.', 1, 'Buku teks ms 81.'],
  ['Pseudokod bermula dengan perkataan MULA dan berakhir dengan TAMAT.', 1, 'Jadual penilaian ms 84.'],
  ['Simbol segi empat tepat digunakan untuk MULA dan TAMAT.', 0, 'MULA/TAMAT guna bentuk bujur; segi empat tepat untuk proses (ms 82).'],
  ['Kata kerja dalam pseudokod ditulis dengan huruf besar dan tebal.', 1, 'Jadual penilaian ms 84.'],
  ['Jika satu langkah tertinggal, kerja tetap berjaya tanpa kesalahan.', 0, 'Langkah tertinggal mengakibatkan kesalahan (ms 85).'],
  ['Atur cara dalam alat kawalan jauh membolehkan kita mengawal televisyen dari jarak jauh.', 1, 'Buku teks ms 78.'],
  ['Struktur kawalan jujukan bermaksud langkah dibuat satu demi satu mengikut urutan.', 1, 'Pseudokod dan carta alir jujukan (ms 82).']
];
// SP 6.1.5 · BT ms 84: pseudokod rosak (contoh guru) → perkara yang tidak dipatuhi
const R4KROSAK = [['MULA / BANGUN daripada tidur / PAKAI baju sekolah / BERSIHKAN diri / TAMAT', 'Susunan tidak tertib (bersihkan diri sepatutnya sebelum pakai baju).'],
  ['BANGUN daripada tidur / BERSIHKAN diri / PAKAI baju sekolah / TAMAT', 'Tiada perkataan MULA pada awal pseudokod.'],
  ['MULA / Daripada tidur BANGUN / BERSIHKAN diri / TAMAT', 'Kata kerja tidak berada pada awal pernyataan.'],
  ['MULA / bangun daripada tidur / bersihkan diri / TAMAT', 'Kata kerja tidak ditulis dengan huruf besar dan tebal.'],
  ['MULA / LETAKKAN pembaris di atas bahan / LETAKKAN mata pensel secara menegak / BUATKAN satu tanda / TAMAT', 'Susunan tidak lengkap: langkah SETKAN nilai 0 pembaris tertinggal.']];
// SP 6.2.1 · BT ms 87
const R4KFITUR = [['Bar Menu', 'empat menu untuk operasi seperti membuka dan menyimpan fail'], ['Sprite', 'imej grafik yang digunakan sebagai objek dan melakukan arahan seperti diatur cara'],
  ['Play / Stop', 'bendera untuk memulakan dan oktagon merah untuk memberhentikan pergerakan objek'], ['Cursor Tools', 'menduplikasi, menghapuskan, membesarkan dan mengecilkan Sprite'],
  ['Tabs', 'menu Scripts, Costumes dan Sounds'], ['Blocks Palette', '10 menu untuk memberi arahan kepada objek'], ['Stage', 'pentas untuk Sprite bergerak dan berinteraksi'],
  ['Sprite List', 'memaparkan Sprite yang digunakan dalam projek'], ['Scripts Area', 'tempat menyusun blok atur cara untuk membentuk atur cara']];
// SP 6.2.2 – 6.2.3 · BT ms 88–93: [blok, kategori, kegunaan]
const R4KBLOK = [['move 10 steps', 'Motion', 'menggerakkan Sprite mengikut nilai langkah'], ['say Hello! for 2 secs', 'Looks', 'memasukkan dialog dalam tempoh masa yang dipilih'],
  ['play sound meow', 'Sound', 'memainkan bunyi yang dipilih'], ['when flag clicked', 'Events', 'memulakan segmen atur cara'],
  ['go to x: -100 y: 0', 'Motion', 'menetapkan kedudukan Sprite'], ['glide 2 secs to x: 0 y: 0', 'Motion', 'meluncur ke kedudukan tertentu dalam tempoh masa yang dipilih']];
const R4KKAT = ['Events', 'Motion', 'Looks', 'Sound'];
// SP 6.2.2 · BT ms 88
const R4KPEMULA = [['bendera hijau diklik', 'when flag clicked'], ['kekunci bar palang (space bar) diketik', 'when space key pressed'], ['Sprite diklik', 'when this sprite clicked']];
// SP 6.2.3 · BT ms 94: langkah 1–6 atur cara Rathi
const R4KLANGKAH = [['when flag clicked', 'Events'], ['go to x: -100 y: 0', 'Motion'], ['glide 2 secs to x: 0 y: 0', 'Motion'], ['play sound birthday', 'Sound'], ['say Majlis sudah bermula… for 2 secs', 'Looks'], ['glide 15 secs to x: 200 y: 0', 'Motion']];
const R4KTITIK = [['A', -100], ['B', 0], ['C', 200]];
// SP 6.2.1 – 6.2.6 · DSKP + BT ms 86–97
const R4KBS2 = [
  ['Scratch boleh digunakan untuk membina animasi, permainan dan simulasi.', 1, 'Buku teks ms 86.'],
  ['Micro bit, BYOB/Snap dan Blockly ialah aplikasi pengaturcaraan selain Scratch.', 1, 'Catatan DSKP SK 6.2.'],
  ['Oktagon merah diklik untuk memulakan pergerakan objek.', 0, 'Oktagon merah memberhentikan; bendera memulakan (ms 87).'],
  ['Blocks Palette mengandungi 10 menu blok.', 1, 'Buku teks ms 87.'],
  ['Bunyi asal dalam Scratch ialah bunyi meow.', 1, 'Buku teks ms 89.'],
  ['Blok dialog terdapat dalam menu Sound.', 0, 'Blok dialog dalam menu Looks (ms 89).'],
  ['Sprite baharu boleh dimuat naik daripada fail.', 1, 'Upload sprite from file (ms 91).'],
  ['Uji lari dibuat sebaik sahaja atur cara siap disusun.', 1, 'Buku teks ms 95.'],
  ['Selepas ralat dibetulkan, uji lari tidak perlu dibuat lagi.', 0, 'Lakukan uji lari sebaik sahaja ralat dibetulkan (ms 96).'],
  ['Atur cara baharu perlu ada elemen pergerakan, bunyi dan dialog.', 1, 'Buku teks ms 96.']
];

/* =================== QV: bank cara tanya =================== */
const QV = {
  bs: [
    ({ s }) => ({ q: `Betul atau salah?<br>"${s}"` }),
    ({ s }) => ({ q: `Nyatakan sama ada pernyataan ini betul atau salah.<br>"${s}"` }),
    ({ s, ok }) => ({ q: `Tandakan (✓) jika betul atau (✗) jika salah.<br>"${s}"`, ans: ok ? '✓ Betul' : '✗ Salah' })
  ],
  defn: [
    ({ istilah }) => ({ q: `Apakah maksud <b>${istilah}</b>?` }),
    ({ istilah }) => ({ q: `Lengkapkan: ${vcap(istilah)} ialah …` }),
    ({ istilah }) => ({ q: `Terangkan maksud <b>${istilah}</b> dengan ayat mudah.` })
  ],
  fitur: [
    ({ f }) => ({ q: `Fitur Scratch yang berfungsi sebagai <i>${f}</i> ialah …` }),
    ({ f }) => ({ q: `Namakan fitur antara muka Scratch: <i>${f}</i>.` }),
    ({ f }) => ({ q: `Fitur manakah dalam Scratch untuk <i>${f}</i>?` })
  ],
  kat: [
    ({ b }) => ({ q: `Blok <b>${b}</b> terdapat dalam menu apa?` }),
    ({ b }) => ({ q: `Nyatakan kategori blok bagi <b>${b}</b>.` }),
    ({ b }) => ({ q: `<b>${b}</b> ialah blok daripada menu … (Events / Motion / Looks / Sound)` })
  ]
};

/* =================== pembina soalan =================== */
const R4KQ = {};
R4KQ.bs = (r, bank, i) => { const [s, ok, w] = r4kAt(r, bank, i); return GEN_LQ('bs', { s, ok, ans: ok ? 'Betul' : 'Salah', work: [w] }); };
// SP 6.1.1 – 6.1.2 · BT ms 79–81
R4KQ.defn = (r, keys, i) => { const [ist, df, ms] = R4KDEF[r4kAt(r, keys, i)]; return GEN_LQ('defn', { istilah: ist, ans: vcap(df) + '.', work: [`Buku teks ms ${ms}.`] }); };
// SP 6.1.1 · BT ms 78
R4KQ.alat = (r, i) => { const [a, k] = r4kAt(r, R4KALAT, i); return { q: `Apakah kegunaan atur cara komputer dalam <b>${a}</b>?`, ans: vcap(k) + '.', work: ['Buku teks ms 78.'] }; };
// SP 6.1.3 · BT ms 82
R4KQ.simbol = (r, i) => { const k = i == null ? r.i(0, 3) : i % 4, [b, f, p] = R4KSIMBOL[k], v = i == null ? r.i(0, 1) : i % 2;
  return v ? { q: `Simbol carta alir untuk <b>${r4kLow(p)}</b> berbentuk apa?`, ans: b + '.', work: [`${b}: ${f} (${p}). Buku teks ms 82.`], fig: r4kFigSimbol(k) }
    : { q: ['Apakah fungsi simbol carta alir dalam rajah?', 'Simbol dalam rajah digunakan untuk apa?', 'Nyatakan fungsi simbol carta alir ini.', 'Apakah kegunaan simbol ini dalam carta alir?'][k], ans: `${f}: ${p}.`, work: ['Jadual simbol geometri, buku teks ms 82.'], fig: r4kFigSimbol(k) }; };
// SP 6.1.2 – 6.1.4 · BT ms 81–84
R4KQ.hilang = (r, i) => { const keys = ['arif', 'ukur', 'teh'], K = R4KURUT[r4kAt(r, keys, i)], h = i == null ? r.i(0, K.L.length - 1) : (i * 2 + 1 + Math.floor(i / 3)) % K.L.length;
  return { q: `Carta alir ${K.nama}: langkah ke-${h + 1} bertanda <b>?</b>. Apakah langkah itu?`, ans: K.L[h] + '.', work: [`Urutan ${K.nama}: ${K.L.join(' → ')} (buku teks ms ${K.ms}).`], fig: r4kFigFC(K.L, h), figAns: r4kFigFC(K.L, -1) }; };
R4KQ.susun = (r, i) => { const K = R4KURUT[i == null ? r.p(['arif', 'ukur']) : ['arif', 'ukur'][i % 2]], n = K.L.length, idx = [...Array(n).keys()]; let o; do o = r4kShuf(r, idx); while (o.every((v, k) => v === k));
  const L = 'abcdef'; return { q: `Susun langkah ${K.nama} mengikut urutan: ${o.map((k, j) => `(${L[j]}) ${r4kLow(K.L[k])}`).join('; ')}.`, ans: idx.map(k => `(${L[o.indexOf(k)]})`).join(' → '), work: [K.L.join(' → ') + ` (buku teks ms ${K.ms}).`] }; };
// SP 6.1.5 · BT ms 84 (pseudokod rosak = contoh guru)
R4KQ.nilai = (r, i) => { const [p, a] = r4kAt(r, R4KROSAK, i); return { q: `Nilai pseudokod ini. Apakah kesalahannya?<br><b>${p.split(' / ').join('<br>')}</b>`, ans: a, work: ['Jadual penilaian pseudokod: susunan lengkap dan tertib; kata kerja pada awal pernyataan; huruf besar dan tebal; bermula MULA, berakhir TAMAT (buku teks ms 84). Pseudokod ialah contoh guru.'] }; };
R4KQ.k61 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  const kotak = r4kSvg('0 0 420 220', `<rect x="10" y="10" width="400" height="200" rx="14" fill="none" style="stroke:var(--mu)" stroke-width="2" stroke-dasharray="8 7"/>` + r4kT(210, 196, 'Ruang jawapan', 'mu', 13, 'middle', 600), 'Ruang jawapan');
  if (j === 0) return { q: 'Loceng rehat berbunyi. Rathi pergi ke kantin, membeli mihun sup dan air sirap, kemudian makan di meja murid Tahun 4. Tulis pseudokod dan lukis carta alir.', ans: 'Contoh: MULA; PERGI ke kantin; BELI mihun sup dan air sirap; MAKAN di meja murid Tahun 4; TAMAT. Carta alir: bujur MULA → segi empat tepat bagi setiap langkah → bujur TAMAT, dihubungkan dengan anak panah.', work: ['SP 6.1.3 – 6.1.6 · Aktiviti buku teks ms 85. Terima jawapan munasabah yang lengkap dan tertib.'], fig: kotak, kind: 'lukis' };
  if (j === 1) return { q: 'Arif tertinggal langkah "Setkan nilai 0 pembaris pada tepi bahan". Apakah kesannya, dan apakah rumusan yang boleh dibuat?', ans: 'Ukuran dan tanda menjadi salah, jadi bahan yang dipotong tidak menepati saiz. Rumusan: setiap urutan langkah mesti dimasukkan dengan betul dan tepat.', work: ['SP 6.1.4 – 6.1.6 · buku teks ms 83–85.'], fig: r4kFigFC(R4KURUT.ukur.L, 1) };
  return { q: 'Bandingkan algoritma, pseudokod dan carta alir bagi membuat teh O.', ans: 'Algoritma: langkah ditulis dalam ayat biasa. Pseudokod: pernyataan ringkas, kata kerja huruf besar, dari MULA hingga TAMAT. Carta alir: langkah dalam simbol geometri dihubungkan dengan anak panah.', work: ['SP 6.1.2 · buku teks ms 80–81.'] };
};
// SP 6.2.1 · BT ms 87
R4KQ.fitur = (r, i) => { const [n, f] = r4kAt(r, R4KFITUR, i); const ui = ['Bar Menu', 'Stage', 'Sprite List', 'Tabs', 'Blocks Palette', 'Scripts Area'].includes(n);
  return GEN_LQ('fitur', { f, ans: n, work: [`${n}: ${f} (buku teks ms 87).`] }, ui ? { fig: r4kFigUI(n), figAns: r4kFigUI('') } : {}); };
// SP 6.2.2 · BT ms 88–93
R4KQ.kat = (r, i) => { const [b, k, g] = r4kAt(r, R4KBLOK, i); return GEN_LQ('kat', { b, ans: k, work: [`${b}: menu ${k}, untuk ${g} (buku teks ms 88–93).`] }, { fig: r4kFigBlok(b, k, true), figAns: r4kFigBlok(b, k) }); };
R4KQ.pemula = (r, i) => { const [w, b] = r4kAt(r, R4KPEMULA, i); return { q: `Kamu mahu Sprite beraksi apabila <b>${w}</b>. Blok pemula manakah dipilih?`, ans: b, work: ['Pemula dalam menu Events (buku teks ms 88).'] }; };
// SP 6.2.3 · BT ms 93
R4KQ.titik = (r, i) => { const [l, x] = r4kAt(r, R4KTITIK, i); return { q: `Dalam atur cara Rathi, apakah nilai x bagi kedudukan <b>${l}</b>? (y: 0)`, ans: `x: ${x}`, work: ['A (x: -100, y: 0), B (x: 0, y: 0), C (x: 200, y: 0). Buku teks ms 93.'], fig: r4kFigPaksi(l), figAns: r4kFigPaksi('') }; };
// SP 6.2.3 · BT ms 94
R4KQ.langkah = (r, i) => { const k = i == null ? r.i(1, 5) : 1 + (i * 2) % 5, [b, kat] = R4KLANGKAH[k];
  return { q: `Blok <b>${b}</b> ialah langkah ke berapa dalam atur cara Rathi?`, ans: `Langkah ${k + 1}`, work: [R4KLANGKAH.map((x, j) => `${j + 1}. ${x[0]}`).join('; ') + ' (buku teks ms 94).'], fig: r4kFigBlok(b, kat) }; };
// SP 6.2.4 · BT ms 95–96; SP 6.2.2 · BT ms 88
R4KQ.laju = (r, i) => { const S = [['Langkah 3 meluncur 2 saat; langkah 6 meluncur 15 saat. Selepas lagu, adakah Sprite lebih pantas atau lebih perlahan?', 'Lebih perlahan. Ini ralat kerana Sprite sepatutnya lebih pantas selepas lagu.'],
  ['Bagaimanakah membaiki ralat pada langkah 6 atur cara Rathi?', 'Tukar masa meluncur daripada 15 saat kepada 2 saat, kemudian uji lari semula.'],
  ['Apakah yang berlaku jika nilai 10 dalam blok "move 10 steps" diubah kepada 100?', 'Sprite bergerak lebih jauh.']], k = i == null ? r.i(0, 2) : i % 3;
  return { q: S[k][0], ans: S[k][1], work: [k === 2 ? 'Aktiviti buku teks ms 88.' : 'Jadual semakan dan penambahbaikan, buku teks ms 95–96.'], fig: k === 2 ? r4kFigBlok('move 10 steps', 'Motion') : r4kFigBlok('glide 15 secs to x: 200 y: 0', 'Motion') }; };
R4KQ.k62 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  const kotak = r4kSvg('0 0 420 220', `<rect x="10" y="10" width="400" height="200" rx="14" fill="none" style="stroke:var(--mu)" stroke-width="2" stroke-dasharray="8 7"/>` + r4kT(210, 196, 'Ruang jawapan', 'mu', 13, 'middle', 600), 'Ruang jawapan');
  if (j === 0) return { q: 'Rancang satu atur cara baharu: seekor kucing berjalan ke tengah pentas, berkata "Selamat pagi!" dan mengeluarkan bunyi meow. Tulis blok mengikut urutan.', ans: 'Contoh: when flag clicked → go to x: -100 y: 0 → glide 2 secs to x: 0 y: 0 → say Selamat pagi! for 2 secs → play sound meow.', work: ['SP 6.2.3 – 6.2.5 · buku teks ms 93–96. Terima urutan lain yang munasabah. Situasi ialah contoh rekaan.'], fig: kotak, kind: 'lukis' };
  if (j === 1) return { q: 'Selepas uji lari, Sprite bergerak tetapi dialog tidak muncul. Cadangkan <b>dua</b> perkara yang perlu disemak.', ans: 'Contoh: semak blok say ada dalam skrip dan bersambung dengan blok lain; semak teks dialog dan tempoh masa. Kemudian uji lari semula.', work: ['SP 6.2.4 · jadual semakan buku teks ms 95. Situasi ialah contoh rekaan.'] };
  return { q: 'Kamu akan membentangkan atur cara baharu secara lisan. Nyatakan <b>tiga</b> perkara yang patut diterangkan.', ans: 'Contoh: tema atur cara; blok pergerakan, bunyi dan dialog yang digunakan; ralat yang ditemui dan cara membaikinya.', work: ['SP 6.2.5 – 6.2.6 · buku teks ms 96–97.'] };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '6.1': {
    m: [() => R4KQ.defn(r4kRG, ['atur', 'prog', 'algo', 'pseu', 'carta']),   // SP 6.1.1 – 6.1.2 · BT ms 79–81
      () => R4KQ.alat(r4kRG),                                                 // SP 6.1.1 · BT ms 78
      () => R4KQ.bs(r4kRG, R4KBS1),                                           // SP 6.1.1 – 6.1.6 · BT ms 78–85
      () => R4KQ.simbol(r4kRG)],                                              // SP 6.1.3 · BT ms 82
    s: [() => R4KQ.hilang(r4kRG), () => R4KQ.susun(r4kRG), () => R4KQ.nilai(r4kRG)],   // SP 6.1.3 – 6.1.4 · BT ms 81–84; SP 6.1.5 · BT ms 84
    k: [() => R4KQ.k61(r4kRG)]                                                // SP 6.1.2 – 6.1.6 · BT ms 80–85
  },
  '6.2': {
    m: [() => R4KQ.fitur(r4kRG),                                              // SP 6.2.1 · BT ms 87
      () => R4KQ.kat(r4kRG),                                                  // SP 6.2.2 · BT ms 88–93
      () => R4KQ.bs(r4kRG, R4KBS2),                                           // SP 6.2.1 – 6.2.6 · BT ms 86–97
      () => R4KQ.pemula(r4kRG)],                                              // SP 6.2.2 · BT ms 88
    s: [() => R4KQ.titik(r4kRG), () => R4KQ.langkah(r4kRG), () => R4KQ.laju(r4kRG)],   // SP 6.2.3 · BT ms 93–94; SP 6.2.4 · BT ms 95–96
    k: [() => R4KQ.k62(r4kRG)]                                                // SP 6.2.3 – 6.2.6 · BT ms 93–97
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const r4kOff = {};
const r4kI = (g, i) => { if (r4kOff[g] == null || i === 0) r4kOff[g] = wri(0, 50); return i + r4kOff[g]; };
// 6.1
WG.defn = i => R4KQ.defn(r4kRW, ['atur', 'prog', 'algo', 'pseu', 'carta'], i);   // SP 6.1.1 – 6.1.2 · BT ms 79–81
WG.alat = i => R4KQ.alat(r4kRW, i);                                               // SP 6.1.1 · BT ms 78
WG.bs1 = i => R4KQ.bs(r4kRW, R4KBS1, r4kI('bs1', i));                             // SP 6.1.1 – 6.1.6 · BT ms 78–85
WG.simbol = i => R4KQ.simbol(r4kRW, i);                                           // SP 6.1.3 · BT ms 82
WG.hilang = i => R4KQ.hilang(r4kRW, i);                                           // SP 6.1.2 – 6.1.4 · BT ms 81–84
WG.susun = i => R4KQ.susun(r4kRW, i);                                             // SP 6.1.3 · BT ms 82–84
WG.nilai = i => R4KQ.nilai(r4kRW, r4kI('nilai', i));                              // SP 6.1.5 · BT ms 84
WG.k61 = i => R4KQ.k61(r4kRW, i);                                                 // SP 6.1.2 – 6.1.6 · BT ms 80–85
// 6.2
WG.fitur = i => R4KQ.fitur(r4kRW, r4kI('fitur', i));                              // SP 6.2.1 · BT ms 87
WG.kat = i => R4KQ.kat(r4kRW, i);                                                 // SP 6.2.2 · BT ms 88–93
WG.bs2 = i => R4KQ.bs(r4kRW, R4KBS2, r4kI('bs2', i));                             // SP 6.2.1 – 6.2.6 · BT ms 86–97
WG.pemula = i => R4KQ.pemula(r4kRW, r4kI('pemula', i));                           // SP 6.2.2 · BT ms 88
WG.titik = i => R4KQ.titik(r4kRW, i);                                             // SP 6.2.3 · BT ms 93
WG.langkah = i => R4KQ.langkah(r4kRW, i);                                         // SP 6.2.3 · BT ms 94
WG.laju = i => R4KQ.laju(r4kRW, i);                                               // SP 6.2.2, 6.2.4 · BT ms 88, 95–96
WG.k62 = i => R4KQ.k62(r4kRW, i);                                                 // SP 6.2.3 – 6.2.6 · BT ms 93–97

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '6.1': [['m', 'defn', 5], ['m', 'alat', 4], ['m', 'bs1', 5], ['m', 'simbol', 4], ['s', 'hilang', 4], ['s', 'susun', 2], ['s', 'nilai', 3], ['k', 'k61', 3]],
  '6.2': [['m', 'fitur', 6], ['m', 'kat', 5], ['m', 'bs2', 5], ['m', 'pemula', 2], ['s', 'titik', 3], ['s', 'langkah', 3], ['s', 'laju', 3], ['k', 'k62', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function r4kOpts(ans, cands) { const w = shuffle([...new Set(cands.filter(x => x !== ans))]).slice(0, 3); const opts = shuffle([ans, ...w]); return { opts, c: opts.indexOf(ans) }; }
const r4kMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const CQGEN = {
  asas: [                                                                                           // SP 6.1.1 – 6.1.3 · BT ms 78–82
    () => { const k = ri(0, 3); return r4kMcq('Simbol carta alir ini digunakan untuk …', r4kFigSimbol(k), r4kOpts(R4KSIMBOL[k][1], R4KSIMBOL.map(x => x[1]))); },
    () => Math.random() < .5 ? r4kMcq('Langkah-langkah untuk menyelesaikan masalah dipanggil …', r4kFigFC(R4KURUT.arif.L.slice(0, 3), -1), r4kOpts('Algoritma', ['Algoritma', 'Sprite', 'Stage', 'Tabs']))
      : r4kMcq('Pseudokod bermula dengan perkataan …', r4kFigFC(R4KURUT.arif.L.slice(0, 3), -1), r4kOpts('MULA', ['MULA', 'TAMAT', 'PROSES', 'ALIRAN'])),
    () => { const K = R4KURUT[pick(['arif', 'ukur'])], h = ri(0, K.L.length - 1); return r4kMcq('Apakah langkah bertanda <b>?</b>?', r4kFigFC(K.L, h), r4kOpts(K.L[h], K.L)); }
  ],
  scratch: [                                                                                        // SP 6.2.1 – 6.2.2 · BT ms 86–91
    () => { const [b, k] = pick(R4KBLOK); return r4kMcq('Blok ini daripada menu …', r4kFigBlok(b, k, true), r4kOpts(k, R4KKAT)); },
    () => { const n = pick(['Stage', 'Sprite List', 'Blocks Palette', 'Scripts Area']), f = R4KFITUR.find(x => x[0] === n)[1]; return r4kMcq(`Fitur untuk <i>${f}</i> ialah …`, r4kFigUI(n), r4kOpts(n, ['Stage', 'Sprite List', 'Blocks Palette', 'Scripts Area', 'Tabs'])); },
    () => Math.random() < .5 ? r4kMcq('Ikon untuk memulakan atur cara ialah …', r4kFigBlok('when flag clicked', 'Events'), r4kOpts('Bendera hijau', ['Bendera hijau', 'Oktagon merah', 'Sprite List', 'Bar Menu']))
      : r4kMcq('Bunyi asal (tetapan asal) dalam Scratch ialah …', r4kFigBlok('play sound meow', 'Sound'), r4kOpts('Meow', ['Meow', 'Birthday', 'Loceng', 'Wisel']))
  ],
  uji: [                                                                                            // SP 6.2.3 – 6.2.6 · BT ms 92–97
    () => { const [l, x] = pick(R4KTITIK); return r4kMcq(`Nilai x bagi kedudukan ${l} ialah …`, r4kFigPaksi(l), r4kOpts(`x: ${x}`, ['x: -100', 'x: 0', 'x: 200', 'x: 100'])); },
    () => r4kMcq('Ralat langkah 6 dibaiki dengan menukar masa meluncur kepada …', r4kFigBlok('glide 15 secs to x: 200 y: 0', 'Motion'), r4kOpts('2 saat', ['2 saat', '15 saat', '30 saat', '100 saat'])),
    () => Math.random() < .5 ? r4kMcq('Menjalankan atur cara untuk menyemak ralat dipanggil …', r4kFigBlok('when flag clicked', 'Events'), r4kOpts('Uji lari', ['Uji lari', 'Lakaran', 'Kos bahan', 'Carta pai']))
      : r4kMcq('Atur cara baharu perlu ada elemen …', r4kFigBlok('say Hello! for 2 secs', 'Looks'), r4kOpts('Pergerakan, bunyi dan dialog', ['Pergerakan, bunyi dan dialog', 'Warna sahaja', 'Nombor sahaja', 'Gambar foto sahaja']))
  ]
};
const CQT = { asas: 'Algoritma, pseudokod, carta alir', scratch: 'Fitur dan blok Scratch', uji: 'Bina, uji lari dan bentang' };
function r4kCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.asas;
  const k = L === 0 ? (Math.random() < .7 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) { return r4kCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return r4kCqMake(pick(pool.length ? pool : Object.keys(CQT)), level); }
