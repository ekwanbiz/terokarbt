'use strict';
/* R6-PRODUK · SOALAN BAB 8 PEMBANGUNAN PRODUK (RBT Tahun 6, SK 8.1 Penghasilan Produk). Soalan konsep: bank tetap. Latihan Kelas guna Math.random, Lembaran Kerja guna rawak berbenih (wri). Semua fakta ikut DSKP RBT Tahun 6 (SP 8.1.1 – 8.1.7) dan buku teks RBT Tahun 6 (ms 45 – 66). Jawapan bertanda "cadangan guru" dan situasi "contoh rekaan" bukan daripada sumber. Nama global berawalan r6p. Dijana rbt-tools/r6-produk/gen_soalan.py. */

/* =================== pembantu rawak =================== */
const r6pRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const r6pRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const r6pAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);
const r6pShuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const r6pT = (x, y, t, c = 'tx', z = 16, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const r6pBox = (x, y, w, h, c, t, z = 15, rx = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:color-mix(in srgb,var(--${c}) 16%,transparent);stroke:var(--${c})" stroke-width="2.5"/>` + (t ? String(t).split('\n').map((s, i, A) => r6pT(x + w / 2, y + h / 2 + (i - (A.length - 1) / 2) * z * 1.25, s, 'tx', z)).join('') : '');
const r6pSvg = (inner, label, vb = '0 0 450 240') => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;
const r6pPoly = (d, c) => `<path d="${d}" style="fill:color-mix(in srgb,var(--${c}) 18%,transparent);stroke:var(--${c})" stroke-width="2.5" stroke-linejoin="round"/>`;
function r6pFig(k) {
  const tab = r6pPoly('M120 70 L160 40 L330 40 L290 70 Z', 'pk') + r6pBox(120, 70, 170, 160, 'pk', '', 15, 4) + r6pPoly('M290 70 L330 40 L330 200 L290 230 Z', 'pk') + `<rect x="210" y="48" width="60" height="10" rx="4" style="fill:var(--am)"/>`;
  if (k === 'tabung') return r6pSvg(tab + r6pBox(150, 100, 110, 90, 'tr', 'Papan', 14), 'Tabung automatik');
  if (k === 'gabung') return r6pSvg(`<ellipse cx="170" cy="115" rx="130" ry="95" style="fill:color-mix(in srgb,var(--tr) 16%,transparent);stroke:var(--tr)" stroke-width="2.5"/><ellipse cx="280" cy="115" rx="130" ry="95" style="fill:color-mix(in srgb,var(--pk) 16%,transparent);stroke:var(--pk)" stroke-width="2.5"/>` + r6pT(120, 105, 'Elektro-', 'tx', 15) + r6pT(120, 125, 'mekanikal', 'tx', 15) + r6pT(330, 105, 'Pengatur-', 'tx', 15) + r6pT(330, 125, 'caraan', 'tx', 15) + r6pT(225, 228, 'Produk baharu', 'am', 15), 'Gabungan teknologi');
  if (k === 'nilai') return r6pSvg(r6pBox(10, 20, 205, 90, 'tr', 'Rupa', 18) + r6pBox(235, 20, 205, 90, 'am', 'Bentuk', 18) + r6pBox(10, 130, 205, 90, 'gr', 'Saiz', 18) + r6pBox(235, 130, 205, 90, 'pu', 'Ruang', 18), 'Empat elemen reka bentuk');
  if (k === 'kos') return r6pSvg(r6pBox(20, 30, 190, 180, 'tr', 'Kos alatan\nRM21.50', 17) + r6pBox(240, 30, 190, 180, 'pk', 'Kos bahan\nRM151.10', 17), 'Anggaran kos');
  if (k === 'jadual') { const G = [[1, 1], [1, 1], [2, 2], [3, 4], [4, 5], [6, 8], [9, 10], [11, 12]]; return r6pSvg(G.map(([a, b], i) => `<rect x="${60 + (a - 1) * 30}" y="${12 + i * 27}" width="${(b - a + 1) * 30 - 4}" height="20" rx="5" style="fill:var(--tr)"/>` + r6pT(30, 22 + i * 27, String(i + 1), 'mu', 13)).join('') + Array.from({ length: 12 }, (_, w) => r6pT(75 + w * 30, 232, String(w + 1), 'mu', 11)).join(''), 'Jadual kerja 12 minggu'); }
  if (k === 'blok') return r6pSvg([['on start', 0, 'in'], ['forever', 0, 'in'], ['if logo is pressed then', 1, 'te'], ['start melody', 2, 'rd'], ['set servo P2 90°', 2, 'gr'], ['pause 1000', 2, 'in'], ['set servo P2 0°', 2, 'gr'], ['show icon hati', 2, 'in']].map(([t, ind, c], i) => r6pBox(20 + ind * 26, 8 + i * 28, 250, 24, c, t, 12, 5)).join(''), 'Atur cara blok tabung');
  if (k === 'pin') return r6pSvg(`<rect x="40" y="20" width="370" height="140" rx="16" style="fill:color-mix(in srgb,var(--te) 25%,transparent);stroke:var(--te)" stroke-width="3"/>` + [['0', 70], ['1', 140], ['2', 210], ['3V', 290], ['GND', 365]].map(([t, x]) => r6pBox(x - 28, 168, 56, 52, 'am', t, 15, 6)).join(''), 'Pin papan mikropengawal');
  return r6pSvg(['Lakaran', 'Analisis', 'Bahan', 'Kos', 'Jadual', 'Atur cara', 'Produk', 'Bentang'].map((s, i) => r6pBox(10 + (i % 4) * 110, 30 + Math.floor(i / 4) * 100, 98, 70, i < 5 ? 'tr' : 'gr', s, 14)).join(''), 'Senarai semak dokumentasi');
}

/* =================== QV: bank cara tanya (betul / salah) =================== */
const QV = {
  bs: [
    ({ s }) => ({ q: `Nyatakan sama ada pernyataan berikut betul atau salah.<br>"${s}"` }),
    ({ s }) => ({ q: `Betul atau salah? "${s}"` }),
    ({ s, ok }) => ({ q: `Tandakan (✓) jika betul atau (✗) jika salah: "${s}"`, ans: ok ? '✓ Betul' : '✗ Salah' })
  ]
};

/* =================== BANK SOALAN (sumber: DSKP + buku teks) =================== */
// item: [soalan, jawapan, jalan kerja, kunci rajah]
const r6pQB = {};
r6pQB['8.1a'] = {
  m: [
    ["Apakah produk yang dibina oleh Li Mei, Arjan dan Aggup?", "Tabung", "Situasi ms 46.", "tabung"],   // SP 8.1.1 · BT ms 46
    ["Tabung itu dibina untuk mengumpul apa?", "Hasil jualan yang diperoleh pada hari kantin sekolah.", "Situasi ms 46.", "tabung"],   // SP 8.1.1 · BT ms 46
    ["Nyatakan satu kepentingan tabung.", "Contoh: memupuk amalan menyimpan duit; simpanan untuk masa hadapan; mendidik murid supaya tidak boros dan membazir.", "Buku teks ms 46.", ""],   // SP 8.1.1 · BT ms 46
    ["Apakah yang membuka penutup tabung secara automatik?", "Bilah motor servo", "Buku teks ms 47.", "tabung"],   // SP 8.1.2 · BT ms 47
    ["Penutup tabung dihubungkan dengan sensor sentuh melalui apa?", "Pita perekat tembaga", "Buku teks ms 47.", ""],   // SP 8.1.2 · BT ms 47
    ["Apakah yang mengawal bunyi dan cahaya pada tabung?", "Atur cara pada papan mikropengawal", "Buku teks ms 47.", "tabung"],   // SP 8.1.2 · BT ms 47
    ["Tabung menggabungkan dua asas teknologi. Namakan kedua-duanya.", "Elemen elektromekanikal dan reka bentuk pengaturcaraan.", "Buku teks ms 47.", "gabung"],   // SP 8.1.2 · BT ms 47
    ["Apakah yang berlaku apabila suis pintu tabung ditekan?", "Kunci aktif dan pintu tabung terbuka.", "Buku teks ms 47.", ""],   // SP 8.1.2 · BT ms 47
    ["Pembinaan produk perlu menggabungkan sekurang-kurangnya berapa bidang ilmu?", "Dua", "Catatan DSKP SP 8.1.", "gabung"],   // SP 8.1.2 · DSKP
    ["Nyatakan dua cadangan produk dalam DSKP.", "Contoh: sistem penggera kebakaran, lampu kereta automatik, tabung duit automatik, bekas penyiram automatik.", "Catatan DSKP SP 8.1.", ""],   // SP 8.1.1 · DSKP
    ["Kunci pintu tabung ialah sebahagian daripada asas teknologi apa?", "Elemen elektromekanikal", "Buku teks ms 47.", ""],   // SP 8.1.2 · BT ms 47
    ["Tabung mengeluarkan bunyi dan memaparkan apa apabila duit dimasukkan?", "Ikon (cahaya)", "Buku teks ms 46–47.", "tabung"],   // SP 8.1.1 · BT ms 46
  ],
  s: [
    ["Terangkan bagaimana penutup tabung dibuka.", "Penutup disambung dengan sensor sentuh melalui pita perekat tembaga. Apabila sensor mengesan sentuhan, bilah motor servo membuka penutup secara automatik.", "Buku teks ms 47.", "tabung"],   // SP 8.1.2 · BT ms 47
    ["Terangkan fungsi reka bentuk pengaturcaraan pada tabung.", "Atur cara pada papan mikropengawal mengawal bunyi dan cahaya apabila duit dimasukkan.", "Buku teks ms 47.", "tabung"],   // SP 8.1.2 · BT ms 47
    ["Situasi: pokok sekolah selalu layu semasa cuti. Cadangkan satu produk daripada senarai DSKP.", "Bekas penyiram automatik", "Cadangan produk DSKP SP 8.1 (situasi ialah contoh rekaan).", ""],   // SP 8.1.1 · DSKP
    ["Situasi: asap di dapur tidak disedari. Cadangkan satu produk daripada senarai DSKP.", "Sistem penggera kebakaran", "Cadangan produk DSKP SP 8.1 (situasi ialah contoh rekaan).", ""],   // SP 8.1.1 · DSKP
    ["Nyatakan tiga kepentingan tabung.", "Memupuk amalan menyimpan duit; simpanan untuk masa hadapan; mendidik murid agar tidak boros dan membazir.", "Buku teks ms 46.", ""],   // SP 8.1.1 · BT ms 46
    ["Apakah idea murid kepada Cikgu Siew Lee untuk menghasilkan produk baharu?", "Menggabungkan teknologi elektromekanikal dan reka bentuk pengaturcaraan.", "Situasi ms 45.", "gabung"],   // SP 8.1.2 · BT ms 45
    ["Senaraikan tiga asas teknologi yang pernah kamu pelajari dari Tahun 4 hingga Tahun 6.", "Contoh: reka bentuk pembungkusan, reka bentuk makanan, artikel jahitan, tenaga boleh baharu, elektromekanikal, pengaturcaraan, sistem robotik, pertanian bandar.", "Imbas Kembali soalan 1 (ms 66); pemetaan DSKP Tahun 4–6.", ""],   // SP 8.1.2 · BT ms 66
    ["Kelaskan komponen berikut mengikut asas teknologi: motor servo, papan mikropengawal.", "Motor servo: elektromekanikal. Papan mikropengawal: reka bentuk pengaturcaraan.", "Buku teks ms 47.", ""],   // SP 8.1.2 · BT ms 47
    ["Apakah komponen terbina dalam papan mikropengawal yang digunakan untuk tabung?", "Sensor sentuh, pembesar suara dan mikrofon.", "Tahukah Kamu ms 52.", ""],   // SP 8.1.2 · BT ms 52
  ],
  k: [
    ["Cadangkan satu produk lain untuk sekolah kamu. Nyatakan situasi, kepentingan dan dua asas teknologi yang digabungkan.", "Jawapan terbuka. Contoh: bekas penyiram automatik untuk kebun sekolah; tanaman tidak layu; gabung pertanian bandar dan pengaturcaraan.", "SP 8.1.1–8.1.2; cadangan produk DSKP.", "gabung"],   // SP 8.1.2 · DSKP
    ["Bandingkan tabung biasa dengan tabung yang dibina dari aspek penggunaan teknologi.", "Tabung biasa tiada teknologi; tabung yang dibina ada penutup automatik (motor servo, sensor sentuh), kunci pintu, bunyi dan ikon yang dikawal atur cara.", "Imbas Kembali soalan 5 (ms 66).", "tabung"],   // SP 8.1.2 · BT ms 66
    ["Huraikan bagaimana elemen elektromekanikal dan pengaturcaraan bekerjasama apabila duit syiling dimasukkan.", "Duit menyentuh pita tembaga pada sensor sentuh; atur cara pada papan mengarahkan motor servo membuka penutup, memainkan bunyi dan memaparkan ikon.", "Buku teks ms 46–47, 55–58.", "gabung"],   // SP 8.1.2 · BT ms 47, 58
  ],
};
r6pQB['8.1b'] = {
  m: [
    ["Lakaran idea manakah mempunyai paparan jumlah duit?", "Lakaran Idea 2", "Buku teks ms 48.", ""],   // SP 8.1.3 · BT ms 48
    ["Lakaran idea manakah mempunyai sensor sentuh dan pintu depan?", "Lakaran Idea 3", "Buku teks ms 49.", ""],   // SP 8.1.3 · BT ms 49
    ["Lakaran produk boleh menggunakan skala penuh atau apa?", "Nisbah", "Catatan DSKP SP 8.1.", ""],   // SP 8.1.3 · DSKP
    ["Lakaran idea manakah dipilih sebagai lakaran terbaik?", "Lakaran Idea 3", "Buku teks ms 50.", "nilai"],   // SP 8.1.4 · BT ms 50
    ["Namakan empat elemen reka bentuk dalam jadual penilaian.", "Rupa, bentuk, saiz dan ruang.", "Jadual ms 50.", "nilai"],   // SP 8.1.4 · BT ms 50
    ["Apakah yang digunakan untuk memanjangkan bilah motor servo?", "Batang aiskrim", "Penambahbaikan ms 51.", ""],   // SP 8.1.4 · BT ms 51
    ["Papan mikropengawal dialihkan ke bahagian mana?", "Bahagian hadapan tabung", "Penambahbaikan ms 51.", ""],   // SP 8.1.4 · BT ms 51
    ["Pintu tabung dialihkan ke bahagian mana?", "Bahagian belakang tabung", "Penambahbaikan ms 51.", ""],   // SP 8.1.4 · BT ms 51
    ["Pisau boleh laras ialah alatan atau bahan?", "Alatan", "Senarai alatan ms 52.", ""],   // SP 8.1.5 · BT ms 52
    ["Kunci pintu ialah alatan atau bahan?", "Bahan", "Senarai bahan ms 52.", ""],   // SP 8.1.5 · BT ms 52
    ["Berapakah jumlah kos alatan dalam buku teks?", "RM21.50", "Kos alatan ms 53.", "kos"],   // SP 8.1.5 · BT ms 53
    ["Berapakah jumlah kos bahan dalam buku teks?", "RM151.10", "Kos bahan ms 53.", "kos"],   // SP 8.1.5 · BT ms 53
    ["Berapa minggukah jadual kerja dalam buku teks?", "12 minggu", "Jadual kerja ms 54.", "jadual"],   // SP 8.1.5 · BT ms 54
  ],
  s: [
    ["Nyatakan empat penambahbaikan pada Lakaran Idea 3.", "Guna sensor sentuh pada papan mikropengawal; alih papan ke hadapan; tambah batang aiskrim pada bilah servo; alih pintu ke belakang.", "Buku teks ms 51.", ""],   // SP 8.1.4 · BT ms 51
    ["Mengapakah bilah motor servo perlu dipanjangkan?", "Saiz bilah motor servo tidak mencukupi untuk menjalankan fungsinya (membuka penutup).", "Jadual penilaian ms 50.", "nilai"],   // SP 8.1.4 · BT ms 50
    ["Apakah cadangan bagi elemen rupa komponen elektromekanikal?", "Susun komponen dengan kemas dan ikat wayar menggunakan pengikat kabel.", "Jadual penilaian ms 50.", "nilai"],   // SP 8.1.4 · BT ms 50
    ["Hitung kos 6 biji bateri AA jika harga seunit RM1.00.", "RM6.00", "6 × RM1.00 = RM6.00 (ms 53).", "kos"],   // SP 8.1.5 · BT ms 53
    ["Hitung jumlah kos alatan dan bahan tabung.", "RM172.60", "RM21.50 + RM151.10 = RM172.60 (kiraan berdasarkan ms 53).", "kos"],   // SP 8.1.5 · BT ms 53
    ["Hitung kos 3 batang rod perekat panas jika harga seunit RM1.00.", "RM3.00", "3 × RM1.00 = RM3.00 (ms 53).", "kos"],   // SP 8.1.5 · BT ms 53
    ["Proses kerja manakah mengambil masa paling lama dalam jadual kerja?", "Memasang bahan (uji): 3 minggu (minggu 6 hingga 8).", "Jadual kerja ms 54.", "jadual"],   // SP 8.1.5 · BT ms 54
    ["Apakah tujuan menyediakan jadual kerja?", "Memastikan setiap aktiviti mematuhi jumlah jam kerja yang ditetapkan.", "Buku teks ms 54.", "jadual"],   // SP 8.1.5 · BT ms 54
    ["Bagaimanakah kita boleh menjimatkan perbelanjaan bahan?", "Menggunakan alatan dan bahan yang terdapat di bengkel atau di rumah, serta bahan kitar semula yang kukuh.", "Buku teks ms 52; Nota Guru ms 52.", ""],   // SP 8.1.5 · BT ms 52
  ],
  k: [
    ["Kumpulan 4 orang berkongsi satu set alatan tetapi setiap murid membeli bahan sendiri. Hitung jumlah kos kumpulan.", "Alatan RM21.50 + bahan 4 × RM151.10 = RM21.50 + RM604.40 = RM625.90 (jawapan bergantung pada andaian kumpulan).", "Nota Guru ms 53: kira kos kumpulan. Andaian soalan ialah contoh guru.", "kos"],   // SP 8.1.5 · BT ms 53
    ["Nilai Lakaran Idea 2 menggunakan elemen ruang dan saiz. Cadangkan satu penambahbaikan.", "Jawapan terbuka: contoh saiz 30 cm besar dan perlu banyak bahan; ruang duit syiling dan kertas berasingan. Cadangan: kecilkan saiz atau gabungkan ruang. Nilai berdasarkan alasan.", "Kriteria penilaian ms 50; Lakaran Idea 2 ms 48.", "nilai"],   // SP 8.1.4 · BT ms 48, 50
    ["Bina jadual kerja ringkas untuk produk 8 minggu dengan lima proses kerja yang sesuai.", "Jawapan terbuka: contoh minggu 1 idea dan maklumat, 2 lakaran, 3–4 atur cara, 5–6 bina, 7 uji, 8 dokumentasi dan pembentangan.", "Contoh jadual kerja ms 54.", "jadual"],   // SP 8.1.5 · BT ms 54
  ],
};
r6pQB['8.1c'] = {
  m: [
    ["Apakah yang dibina dahulu: atur cara atau badan tabung?", "Atur cara", "Buku teks ms 55.", "blok"],   // SP 8.1.6 · BT ms 55
    ["Blok apakah yang mengesan sentuhan pada logo papan?", "logo is pressed", "Langkah 5 (ms 55).", "blok"],   // SP 8.1.6 · BT ms 55
    ["Melodi apakah dipilih dalam atur cara tabung?", "Entertainer", "Langkah 6 (ms 56).", "blok"],   // SP 8.1.6 · BT ms 56
    ["Motor servo tabung disambung pada pin apa dalam atur cara?", "P2", "Langkah 7 (ms 56).", "blok"],   // SP 8.1.6 · BT ms 56
    ["pause (ms) 2000 bermaksud berhenti berapa lama?", "2 saat", "Langkah 11 (ms 57).", "blok"],   // SP 8.1.6 · BT ms 57
    ["Blok apakah yang mengosongkan paparan LED?", "clear screen", "Langkah 12 (ms 57).", "blok"],   // SP 8.1.6 · BT ms 57
    ["Wayar hitam klip buaya disambung ke pin apa?", "GND", "Langkah 5 (ms 59).", "pin"],   // SP 8.1.6 · BT ms 59
    ["Wayar merah klip buaya disambung ke pin apa?", "3V", "Langkah 5 (ms 59).", "pin"],   // SP 8.1.6 · BT ms 59
    ["Wayar kuning klip buaya disambung ke pin apa?", "Pin 2", "Langkah 5 (ms 59).", "pin"],   // SP 8.1.6 · BT ms 59
    ["Apakah alatan untuk melekatkan bahagian A1, A2, B dan C?", "Pistol perekat panas", "Langkah 2 (ms 58).", ""],   // SP 8.1.6 · BT ms 58
    ["Apakah solenoid?", "Gulungan dawai tembaga yang menjadi magnet apabila dihubungkan dengan arus elektrik.", "Wadah Ilmu ms 63.", ""],   // SP 8.1.6 · BT ms 63
    ["Nyatakan dua perkara dalam senarai semak dokumentasi.", "Contoh: lakaran awal, analisis produk, lakaran ditambah baik, senarai alatan dan bahan, anggaran kos, jadual kerja, membina atur cara, penghasilan produk.", "Senarai semak ms 65.", "semak"],   // SP 8.1.7 · BT ms 65
    ["Siapakah yang dilantik dahulu dalam pembentangan berkumpulan?", "Ketua kumpulan", "Buku teks ms 65.", ""],   // SP 8.1.7 · BT ms 65
  ],
  s: [
    ["Terangkan apa yang berlaku apabila logo papan disentuh.", "Melodi entertainer dimainkan, servo P2 bergerak ke 90° (buka penutup), tunggu 1 saat, servo kembali ke 0°, ikon hati dipaparkan 2 saat, kemudian skrin dikosongkan.", "Atur cara langkah 4–12 (ms 55–57).", "blok"],   // SP 8.1.6 · BT ms 55–57
    ["Susun blok: (a) set servo P2 angle to 0° (b) start melody (c) set servo P2 angle to 90°.", "(b) → (c) → (a)", "Langkah 6–9 (ms 56).", "blok"],   // SP 8.1.6 · BT ms 56
    ["Terangkan sambungan wayar penyambung male to male ke motor servo.", "Wayar hitam ke tamatan hitam, wayar merah ke tamatan merah, wayar kuning ke tamatan putih.", "Langkah 6 (ms 60).", "pin"],   // SP 8.1.6 · BT ms 60
    ["Apakah fungsi pita perekat tembaga pada tabung?", "Menyambungkan penutup kepada sensor sentuh papan mikropengawal kerana tembaga ialah konduktor elektrik.", "Langkah 3 dan 9 (ms 58, 61); STEM ms 58.", ""],   // SP 8.1.6 · BT ms 58, 61
    ["Wayar merah dari pemegang bateri 12V disambung ke mana?", "Ke kedua-dua kaki suis tekan tutup.", "Langkah 13 (ms 62).", ""],   // SP 8.1.6 · BT ms 62
    ["Bahagian F dilekatkan untuk dijadikan apa?", "Selak penahan pintu", "Langkah 15 (ms 63).", ""],   // SP 8.1.6 · BT ms 63
    ["Nyatakan tiga langkah pelaksanaan pembentangan secara berkumpulan.", "Melantik ketua kumpulan; ketua bersama ahli membentangkan perincian produk; sesi soal jawab.", "Buku teks ms 65.", ""],   // SP 8.1.7 · BT ms 65
    ["Selain pita perekat tembaga, apakah yang boleh digunakan untuk sensor sentuh?", "Konduktor lain, atau pemasangan sensor sentuh yang berasingan jika papan tiada sensor sentuh.", "Nota Guru ms 58.", ""],   // SP 8.1.6 · BT ms 58
    ["Apakah yang perlu dilakukan selepas produk berjaya diuji?", "Membuat kemasan.", "Nota Guru ms 64.", ""],   // SP 8.1.6 · BT ms 64
  ],
  k: [
    ["Mengapakah pemegang bateri 12V untuk kunci pintu dilekatkan di luar badan tabung?", "Supaya bateri mudah ditukar tanpa membuka tabung yang berkunci (jawapan cadangan guru).", "Soalan ms 62.", ""],   // SP 8.1.6 · BT ms 62
    ["Penutup tabung tidak terbuka apabila duit dimasukkan, tetapi melodi berbunyi. Cadangkan dua punca.", "Sambungan wayar servo salah (contoh kuning tidak ke pin 2) atau bilah servo tidak dilekat dengan betul pada penutup (jawapan cadangan guru).", "Langkah 5–8 (ms 59–60).", "pin"],   // SP 8.1.6 · BT ms 59–60
    ["Rancang dokumentasi produk kumpulan kamu menggunakan pelbagai media. Nyatakan media dan isi bagi tiga bahagian.", "Jawapan terbuka: contoh poster (lakaran dan analisis), slaid (kos dan jadual kerja), video (atur cara dan produk berfungsi).", "SP 8.1.7; senarai semak ms 65.", "semak"],   // SP 8.1.7 · BT ms 65
  ],
};
// betul / salah: [pernyataan, betul?, sebab]
const r6pBS = {};
r6pBS['8.1a'] = [
  ["Tabung ini mengumpul hasil jualan pada hari kantin sekolah.", 1, "Situasi ms 46."],   // SP 8.1.1 · BT ms 46
  ["Tabung mendidik murid supaya boros.", 0, "Tabung mendidik murid supaya tidak boros dan tidak membazir (ms 46)."],   // SP 8.1.1 · BT ms 46
  ["Penutup tabung terbuka secara automatik apabila duit syiling dimasukkan.", 1, "Buku teks ms 46."],   // SP 8.1.1 · BT ms 46
  ["Tabung hanya menggunakan satu asas teknologi.", 0, "Tabung menggabungkan elektromekanikal dan reka bentuk pengaturcaraan (ms 47)."],   // SP 8.1.2 · BT ms 47
  ["Produk boleh dibina dalam bentuk model tetapi mesti berfungsi.", 1, "Catatan DSKP SP 8.1."],   // SP 8.1.2 · DSKP
  ["Papan mikropengawal yang digunakan mempunyai sensor sentuh terbina dalam.", 1, "Tahukah Kamu ms 52."],   // SP 8.1.2 · BT ms 52
  ["Tabung menggunakan pelajaran Tahun 4, Tahun 5 dan Tahun 6.", 1, "Buku teks ms 47."],   // SP 8.1.2 · BT ms 47
];
r6pBS['8.1b'] = [
  ["Lakaran Idea 1 dan Idea 2 berukuran 30 cm × 15 cm × 15 cm.", 1, "Buku teks ms 48."],   // SP 8.1.3 · BT ms 48
  ["Bilah motor servo dalam Lakaran Idea 3 sudah cukup panjang.", 0, "Saiz bilah servo tidak mencukupi (TS), diubah suai dengan batang aiskrim (ms 50)."],   // SP 8.1.4 · BT ms 50
  ["Wayar perlu diikat menggunakan pengikat kabel supaya kemas.", 1, "Catatan rupa ms 50."],   // SP 8.1.4 · BT ms 50
  ["Harga alatan dan bahan dalam buku teks ialah anggaran sahaja.", 1, "Nota Guru ms 53."],   // SP 8.1.5 · BT ms 53
  ["Kita perlu membazir semasa membeli bahan.", 0, "Amalkan sikap berjimat cermat (ms 53)."],   // SP 8.1.5 · BT ms 53
  ["Menjanakan idea dan mencari maklumat dibuat pada minggu pertama.", 1, "Jadual kerja ms 54."],   // SP 8.1.5 · BT ms 54
  ["Memasang bahan dibuat pada minggu 1.", 0, "Memasang bahan dibuat pada minggu 6 hingga 8 (ms 54)."],   // SP 8.1.5 · BT ms 54
];
r6pBS['8.1c'] = [
  ["Tembaga ialah konduktor yang mengalirkan arus elektrik dan haba dengan baik.", 1, "STEM ms 58."],   // SP 8.1.6 · BT ms 58
  ["Pemegang bateri 12V dilekatkan di dalam tabung.", 0, "Pemegang bateri 12V dilekatkan pada bahagian luar A1 (ms 62)."],   // SP 8.1.6 · BT ms 62
  ["Solenoid boleh digunakan sebagai kunci pintu.", 1, "Wadah Ilmu ms 63."],   // SP 8.1.6 · BT ms 63
  ["Penutup tabung dibuat daripada bod impra bersaiz 4 cm × 4 cm.", 1, "Langkah 7 (ms 60)."],   // SP 8.1.6 · BT ms 60
  ["Kemasan dibuat sebelum produk diuji.", 0, "Setelah produk berjaya diuji, murid membuat kemasan (Nota Guru ms 64)."],   // SP 8.1.6 · BT ms 64
  ["Senarai semak dokumentasi termasuk anggaran kos dan jadual kerja.", 1, "Senarai semak ms 65."],   // SP 8.1.7 · BT ms 65
  ["Pembentangan berkumpulan diakhiri dengan sesi soal jawab.", 1, "Buku teks ms 65."],   // SP 8.1.7 · BT ms 65
];

/* =================== pembina soalan =================== */
const r6pQ = (it) => ({ q: it[0], ans: it[1], work: [it[2]], fig: it[3] ? r6pFig(it[3]) : '' });
const r6pB = (it) => GEN_LQ('bs', { s: it[0], ok: it[1], ans: it[1] ? 'Betul' : 'Salah', work: [it[2]] });

/* =================== GEN: Latihan Kelas =================== */
const GEN = {};
GEN['8.1a'] = {
  m: [() => r6pQ(pick(r6pQB['8.1a'].m)), () => r6pB(pick(r6pBS['8.1a']))],   // SP 8.1.1, 8.1.2 · rujuk komen setiap item bank
  s: [() => r6pQ(pick(r6pQB['8.1a'].s))],   // SP 8.1.1, 8.1.2
  k: [() => r6pQ(pick(r6pQB['8.1a'].k))]    // SP 8.1.2
};
GEN['8.1b'] = {
  m: [() => r6pQ(pick(r6pQB['8.1b'].m)), () => r6pB(pick(r6pBS['8.1b']))],   // SP 8.1.3, 8.1.4, 8.1.5 · rujuk komen setiap item bank
  s: [() => r6pQ(pick(r6pQB['8.1b'].s))],   // SP 8.1.4, 8.1.5
  k: [() => r6pQ(pick(r6pQB['8.1b'].k))]    // SP 8.1.4, 8.1.5
};
GEN['8.1c'] = {
  m: [() => r6pQ(pick(r6pQB['8.1c'].m)), () => r6pB(pick(r6pBS['8.1c']))],   // SP 8.1.6, 8.1.7 · rujuk komen setiap item bank
  s: [() => r6pQ(pick(r6pQB['8.1c'].s))],   // SP 8.1.6, 8.1.7
  k: [() => r6pQ(pick(r6pQB['8.1c'].k))]    // SP 8.1.6, 8.1.7
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const r6pOff = {};
const r6pI = (g, i) => { if (r6pOff[g] == null || i === 0) r6pOff[g] = wri(0, 50); return i + r6pOff[g]; };
const r6pMS = sub => r6pQB[sub].m.map(x => ({ t: 0, x })).concat(r6pBS[sub].map(x => ({ t: 1, x })));   // kolam mudah = soalan tetap + betul/salah
WG.m81a = i => { const pool = r6pMS('8.1a'), it = pool[r6pI('m81a', i) % pool.length]; return it.t ? r6pB(it.x) : r6pQ(it.x); };   // SP ikut komen item r6pQB['8.1a'].m / r6pBS['8.1a']
WG.s81a = i => r6pQ(r6pQB['8.1a'].s[r6pI('s81a', i) % r6pQB['8.1a'].s.length]);   // SP ikut komen item r6pQB['8.1a'].s
WG.k81a = i => r6pQ(r6pQB['8.1a'].k[r6pI('k81a', i) % r6pQB['8.1a'].k.length]);   // SP ikut komen item r6pQB['8.1a'].k
WG.m81b = i => { const pool = r6pMS('8.1b'), it = pool[r6pI('m81b', i) % pool.length]; return it.t ? r6pB(it.x) : r6pQ(it.x); };   // SP ikut komen item r6pQB['8.1b'].m / r6pBS['8.1b']
WG.s81b = i => r6pQ(r6pQB['8.1b'].s[r6pI('s81b', i) % r6pQB['8.1b'].s.length]);   // SP ikut komen item r6pQB['8.1b'].s
WG.k81b = i => r6pQ(r6pQB['8.1b'].k[r6pI('k81b', i) % r6pQB['8.1b'].k.length]);   // SP ikut komen item r6pQB['8.1b'].k
WG.m81c = i => { const pool = r6pMS('8.1c'), it = pool[r6pI('m81c', i) % pool.length]; return it.t ? r6pB(it.x) : r6pQ(it.x); };   // SP ikut komen item r6pQB['8.1c'].m / r6pBS['8.1c']
WG.s81c = i => r6pQ(r6pQB['8.1c'].s[r6pI('s81c', i) % r6pQB['8.1c'].s.length]);   // SP ikut komen item r6pQB['8.1c'].s
WG.k81c = i => r6pQ(r6pQB['8.1c'].k[r6pI('k81c', i) % r6pQB['8.1c'].k.length]);   // SP ikut komen item r6pQB['8.1c'].k
// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {"8.1a": [["m", "m81a", 18], ["s", "s81a", 9], ["k", "k81a", 3]], "8.1b": [["m", "m81b", 18], ["s", "s81b", 9], ["k", "k81b", 3]], "8.1c": [["m", "m81c", 18], ["s", "s81c", 9], ["k", "k81c", 3]]};

/* =================== GAMES: soalan pilih jawapan =================== */
// item: [aras 0/1/2, soalan, jawapan, [pengganggu x3]]
const r6pCQ = {};
r6pCQ['8.1a'] = [
  [0, "Tabung dalam buku teks dibina untuk …", "mengumpul hasil jualan hari kantin", ["menyimpan buku", "menyiram pokok", "menghidupkan lampu"]],   // SP 8.1.1 · BT ms 46
  [0, "Penutup tabung dibuka oleh …", "motor servo", ["kunci pintu", "pembaz", "bateri"]],   // SP 8.1.2 · BT ms 47
  [0, "Satu kepentingan tabung ialah …", "amalan menyimpan duit", ["membuat bising", "menghias kelas", "mengira markah"]],   // SP 8.1.1 · BT ms 46
  [0, "Cadangan produk dalam DSKP ialah …", "bekas penyiram automatik", ["pembaris kayu", "buku cerita", "kipas biasa"]],   // SP 8.1.1 · DSKP
  [1, "Bunyi dan cahaya tabung dikawal oleh …", "atur cara pada papan mikropengawal", ["pita perekat", "bod impra", "suis pintu"]],   // SP 8.1.2 · BT ms 47
  [1, "Penutup disambung dengan sensor sentuh melalui …", "pita perekat tembaga", ["batang aiskrim", "tali sawat", "gear"]],   // SP 8.1.2 · BT ms 47
  [1, "Pembinaan produk menggabungkan sekurang-kurangnya … bidang ilmu.", "dua", ["satu", "lima", "sepuluh"]],   // SP 8.1.2 · DSKP
  [1, "Kunci pintu tabung termasuk dalam …", "elemen elektromekanikal", ["reka bentuk makanan", "artikel jahitan", "pertanian bandar"]],   // SP 8.1.2 · BT ms 47
  [2, "Situasi \"asap di dapur tidak disedari\" sesuai untuk produk …", "sistem penggera kebakaran", ["tabung duit automatik", "lampu kereta automatik", "bekas penyiram automatik"]],   // SP 8.1.1 · DSKP
  [2, "Gabungan teknologi tabung ialah …", "elektromekanikal dan pengaturcaraan", ["jahitan dan makanan", "pertanian dan pembungkusan", "makanan dan robotik"]],   // SP 8.1.2 · BT ms 47
  [2, "Komponen terbina dalam papan mikropengawal tabung ialah …", "sensor sentuh", ["motor servo", "kunci pintu", "bateri 12V"]],   // SP 8.1.2 · BT ms 52
];
r6pCQ['8.1b'] = [
  [0, "Lakaran idea yang mempunyai paparan jumlah duit ialah …", "Lakaran Idea 2", ["Lakaran Idea 1", "Lakaran Idea 3", "lakaran ditambah baik"]],   // SP 8.1.3 · BT ms 48
  [0, "Lakaran terbaik yang dipilih ialah …", "Lakaran Idea 3", ["Lakaran Idea 1", "Lakaran Idea 2", "tiada"]],   // SP 8.1.4 · BT ms 50
  [0, "Bilah motor servo dipanjangkan dengan …", "batang aiskrim", ["paku", "wayar", "pita perekat"]],   // SP 8.1.4 · BT ms 51
  [0, "Pistol perekat panas ialah …", "alatan", ["bahan", "komponen elektronik", "bateri"]],   // SP 8.1.5 · BT ms 52
  [1, "Jumlah kos alatan ialah …", "RM21.50", ["RM151.10", "RM75.00", "RM6.00"]],   // SP 8.1.5 · BT ms 53
  [1, "Papan mikropengawal dialih ke bahagian …", "hadapan", ["belakang", "bawah", "atas"]],   // SP 8.1.4 · BT ms 51
  [1, "Proses pertama dalam jadual kerja ialah …", "menjanakan idea", ["menguji kefungsian", "memasang bahan", "melakarkan idea"]],   // SP 8.1.5 · BT ms 54
  [1, "Lakaran produk boleh menggunakan skala penuh atau …", "nisbah", ["peratus", "pecahan wang", "warna"]],   // SP 8.1.3 · DSKP
  [2, "Kos 6 biji bateri AA (RM1.00 sebiji) ialah …", "RM6.00", ["RM1.00", "RM7.00", "RM60.00"]],   // SP 8.1.5 · BT ms 53
  [2, "Jumlah kos alatan dan bahan ialah …", "RM172.60", ["RM151.10", "RM21.50", "RM129.60"]],   // SP 8.1.5 · BT ms 53
  [2, "Proses paling lama dalam jadual kerja ialah …", "memasang bahan", ["mencari maklumat", "melakarkan idea", "menjanakan idea"]],   // SP 8.1.5 · BT ms 54
];
r6pCQ['8.1c'] = [
  [0, "Yang dibina dahulu dalam buku teks ialah …", "atur cara", ["badan tabung", "kemasan", "pembentangan"]],   // SP 8.1.6 · BT ms 55
  [0, "Wayar hitam klip buaya disambung ke …", "GND", ["3V", "pin 2", "pin 0"]],   // SP 8.1.6 · BT ms 59
  [0, "Blok yang mengesan sentuhan ialah …", "logo is pressed", ["clear screen", "pause", "show icon"]],   // SP 8.1.6 · BT ms 55
  [0, "Bahagian F dijadikan …", "selak penahan pintu", ["penutup", "roda", "antena"]],   // SP 8.1.6 · BT ms 63
  [1, "Servo tabung disambung pada pin …", "P2", ["P0", "P1", "3V"]],   // SP 8.1.6 · BT ms 56
  [1, "pause (ms) 2000 bersamaan …", "2 saat", ["20 saat", "200 saat", "2 minit"]],   // SP 8.1.6 · BT ms 57
  [1, "Wayar kuning klip buaya disambung ke …", "pin 2", ["GND", "3V", "bateri 12V"]],   // SP 8.1.6 · BT ms 59
  [1, "Solenoid menjadi magnet apabila …", "dialiri arus elektrik", ["disejukkan", "dicat", "dipotong"]],   // SP 8.1.6 · BT ms 63
  [2, "Perkara dalam senarai semak dokumentasi ialah …", "anggaran kos", ["nama kedai", "warna kegemaran", "markah ujian"]],   // SP 8.1.7 · BT ms 65
  [2, "Pemegang bateri 12V digunakan untuk …", "kunci pintu", ["papan mikropengawal", "paparan ikon", "melodi"]],   // SP 8.1.6 · BT ms 51, 62–63
  [2, "Tembaga digunakan pada tabung kerana ia …", "konduktor elektrik", ["penebat haba", "bahan magnet", "bahan lut sinar"]],   // SP 8.1.6 · BT ms 58
];
const CQT = {"8.1a": "Produk dan gabungan teknologi", "8.1b": "Lakar, nilai dan rancang", "8.1c": "Bina dan dokumentasi"};
const r6pCQF = {"8.1a": "gabung", "8.1b": "kos", "8.1c": "blok"};
function r6pMcq(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), all = r6pCQ[ty] || r6pCQ[Object.keys(CQT)[0]];
  const lv = L === 0 ? (Math.random() < .75 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  let pool = all.filter(x => x[0] === lv); if (!pool.length) pool = all;
  const it = pick(pool), opts = r6pShuf([it[2]].concat(it[3]));
  return { type: 'mcq', q: it[1], fig: r6pFig(r6pCQF[ty]), opts, c: opts.indexOf(it[2]) };
}
function gq(level) { return r6pMcq(pick(Object.keys(CQT)), level); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => r6pCQ[t]); return r6pMcq(pick(pool.length ? pool : Object.keys(CQT)), level); }

