'use strict';
/* R6-ROBOTIK · SOALAN BAB 6 REKA BENTUK PENGATURCARAAN (RBT Tahun 6, SK 6.5 Pengenalan Asas Sistem Robotik). Soalan konsep: bank tetap. Latihan Kelas guna Math.random, Lembaran Kerja guna rawak berbenih (wri). Semua fakta ikut DSKP RBT Tahun 6 (SP 6.5.1 – 6.5.10) dan buku teks RBT Tahun 6 (ms 23 – 44). Jawapan bertanda "cadangan guru" bukan daripada sumber. Nama global berawalan r6r. Dijana rbt-tools/r6-robotik/gen_soalan.py. */

/* =================== pembantu rawak =================== */
const r6rRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const r6rRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const r6rAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);
const r6rShuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const r6rT = (x, y, t, c = 'tx', z = 16, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const r6rBox = (x, y, w, h, c, t, z = 15, rx = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:color-mix(in srgb,var(--${c}) 16%,transparent);stroke:var(--${c})" stroke-width="2.5"/>` + (t ? String(t).split('\n').map((s, i, A) => r6rT(x + w / 2, y + h / 2 + (i - (A.length - 1) / 2) * z * 1.25, s, 'tx', z)).join('') : '');
const r6rArr = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), s = 10, p = k => `${(x2 + s * Math.cos(a + Math.PI + k)).toFixed(1)} ${(y2 + s * Math.sin(a + Math.PI + k)).toFixed(1)}`; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--mu)" stroke-width="3"/><path d="M${p(-.45)} L${x2} ${y2} L${p(.45)} Z" style="fill:var(--mu)"/>`; };
const r6rSvg = (inner, label, vb = '0 0 450 240') => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;
const r6rLed = (x, y, pat, s = 14) => pat.map((r, i) => r.split('').map((v, j) => `<rect x="${x + j * (s + 4)}" y="${y + i * (s + 4)}" width="${s}" height="${s}" rx="2" style="fill:${v === '1' ? 'var(--am)' : 'color-mix(in srgb,var(--mu) 25%,transparent)'}"/>`).join('')).join('');
function r6rFig(k) {
  if (k === 'elemen') return r6rSvg(r6rBox(165, 90, 120, 60, 'tr', 'Robot', 17) + r6rBox(10, 15, 130, 50, 'tr', 'Kawalan') + r6rBox(310, 15, 130, 50, 'am', 'Kuasa') + r6rBox(10, 175, 130, 50, 'rd', 'Sensor') + r6rBox(310, 175, 130, 50, 'gr', 'Pergerakan') + r6rArr(140, 50, 170, 95) + r6rArr(310, 50, 280, 95) + r6rArr(140, 195, 170, 145) + r6rArr(310, 195, 280, 145), 'Empat elemen sistem robotik');
  if (k === 'ultra') return r6rSvg(r6rBox(20, 80, 110, 80, 'tr', 'Sensor', 16) + [0, 1, 2].map(i => `<path d="M${150 + i * 34} 80 q22 40 0 80" fill="none" style="stroke:var(--tr)" stroke-width="3"/>`).join('') + r6rBox(320, 70, 100, 100, 'am', 'Objek', 16) + r6rArr(140, 200, 316, 200) + r6rArr(316, 200, 140, 200) + r6rT(228, 222, 'Jarak', 'mu', 14), 'Sensor ultrasonik');
  if (k === 'robot') return r6rSvg(r6rBox(110, 70, 230, 100, 'tr', '', 15, 18) + r6rBox(130, 90, 70, 40, 'am', 'Bateri', 12) + r6rBox(215, 85, 80, 50, 'pu', 'Papan', 13) + r6rBox(345, 95, 70, 50, 'rd', 'Sensor', 12) + `<circle cx="150" cy="190" r="32" style="fill:var(--tx)"/><circle cx="300" cy="190" r="32" style="fill:var(--tx)"/>` + r6rBox(250, 20, 60, 40, 'gr', 'Servo', 12) + r6rBox(190, 172, 70, 30, 'gr', 'Motor', 11), 'Robot dan perkakasannya');
  if (k === 'carta') return r6rSvg(r6rBox(165, 4, 120, 30, 'mu', 'MULA', 13, 15) + r6rArr(225, 34, 225, 50) + r6rBox(130, 52, 190, 34, 'tr', 'Kesan kandungan air', 12, 2) + r6rArr(225, 86, 225, 100) + `<path d="M225 102 L285 134 L225 166 L165 134 Z" style="fill:color-mix(in srgb,var(--am) 16%,transparent);stroke:var(--am)" stroke-width="2.5"/>` + r6rT(225, 134, 'Ada air?', 'tx', 12) + r6rArr(225, 166, 225, 186) + r6rT(240, 176, 'Ya', 'gr', 11, 'start') + r6rBox(150, 188, 150, 34, 'gr', 'Ikon ✓', 12, 2) + r6rArr(285, 134, 340, 134) + r6rT(312, 122, 'Tidak', 'rd', 11) + r6rBox(342, 112, 100, 48, 'rd', 'X, bunyi,\nservo', 11, 2), 'Carta alir robot penjaga air');
  if (k === 'blok') return r6rSvg([['on start', 0, 'in'], ['forever', 0, 'in'], ['if pin P1 is pressed then', 1, 'te'], ['show icon ✓', 2, 'in'], ['else', 1, 'te'], ['show icon X', 2, 'in'], ['play tone', 2, 'rd'], ['set servo P2', 2, 'gr']].map(([t, ind, c], i) => r6rBox(20 + ind * 26, 8 + i * 28, 260, 24, c, t, 12, 5)).join(''), 'Atur cara blok', '0 0 450 240');
  if (k === 'pin') return r6rSvg(`<rect x="40" y="20" width="370" height="140" rx="16" style="fill:color-mix(in srgb,var(--te) 25%,transparent);stroke:var(--te)" stroke-width="3"/>` + r6rLed(170, 38, ['01010', '00000', '10001', '01110', '00000'], 12) + [['0', 70], ['1', 140], ['2', 210], ['3V', 290], ['GND', 365]].map(([t, x]) => r6rBox(x - 28, 168, 56, 52, 'am', t, 15, 6)).join(''), 'Pin papan mikropengawal');
  return r6rSvg(r6rBox(40, 30, 150, 180, 'rd', 'Air kering:\nikon X\npembaz\nservo', 14) + r6rBox(260, 30, 150, 180, 'gr', 'Ada air:\nikon ✓', 15), 'Ujian robot penjaga air');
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
const r6rQB = {};
r6rQB['6.5a'] = {
  m: [
    ["Apakah maksud robotik?", "Bidang sains yang berkaitan dengan reka bentuk, pembuatan dan penggunaan robot.", "Buku teks ms 24.", ""],   // SP 6.5.1 · BT ms 24
    ["Namakan empat elemen sistem robotik.", "Kawalan, kuasa, sensor dan pergerakan.", "Buku teks ms 25; Nota DSKP SP 6.5.", "elemen"],   // SP 6.5.1 · BT ms 25
    ["Papan mikropengawal ialah elemen sistem robotik yang mana?", "Elemen kawalan", "Buku teks ms 25.", "elemen"],   // SP 6.5.1 · BT ms 25
    ["Bateri ialah elemen sistem robotik yang mana?", "Elemen kuasa", "Buku teks ms 25.", "elemen"],   // SP 6.5.1 · BT ms 25
    ["Panel solar ialah elemen sistem robotik yang mana?", "Elemen kuasa", "Buku teks ms 25.", ""],   // SP 6.5.1 · BT ms 25
    ["Sensor ultrasonik ialah elemen sistem robotik yang mana?", "Elemen sensor", "Buku teks ms 26.", "ultra"],   // SP 6.5.1 · BT ms 26
    ["Motor servo ialah elemen sistem robotik yang mana?", "Elemen pergerakan", "Buku teks ms 27.", "robot"],   // SP 6.5.1 · BT ms 27
    ["Nyatakan dua industri yang menggunakan robot.", "Contoh: automotif, pertanian, makanan, elektronik.", "Buku teks ms 24.", ""],   // SP 6.5.1 · BT ms 24
    ["Sensor ultrasonik mengesan apa?", "Kedudukan objek dalam jarak tertentu dari sensor.", "Buku teks ms 26.", "ultra"],   // SP 6.5.2 · BT ms 26
    ["Sistem penggerak yang menggunakan tekanan udara dipanggil apa?", "Pneumatik", "Wadah Ilmu ms 26.", ""],   // SP 6.5.2 · BT ms 26
    ["Sistem penggerak yang menggunakan tekanan cecair dipanggil apa?", "Hidraulik", "Wadah Ilmu ms 26.", ""],   // SP 6.5.2 · BT ms 26
    ["Di bahagian manakah sensor ultrasonik dipasang pada robot?", "Bahagian hadapan", "Untuk mengesan halangan dari jarak tertentu (ms 27).", "robot"],   // SP 6.5.3 · BT ms 27
    ["Di bahagian manakah motor arus terus dipasang pada robot beroda?", "Bahagian bawah", "Supaya robot bergerak ke hadapan atau ke belakang (ms 27).", "robot"],   // SP 6.5.3 · BT ms 27
  ],
  s: [
    ["Terangkan fungsi elemen kawalan dalam sistem robotik.", "Menghasilkan tindakan seperti pergerakan mekanikal, bunyi atau cahaya berdasarkan pengaturcaraan pada papan mikropengawal.", "Buku teks ms 25.", "elemen"],   // SP 6.5.2 · BT ms 25
    ["Terangkan fungsi elemen kuasa dalam sistem robotik.", "Membekalkan kuasa elektrik (contoh bateri, panel solar) supaya robot dapat beroperasi sepenuhnya.", "Buku teks ms 25.", ""],   // SP 6.5.2 · BT ms 25
    ["Terangkan bagaimana sensor bekerja dalam sistem robotik.", "Sensor mengesan perubahan persekitaran; input dihantar kepada mikropengawal untuk diproses dan ditukar kepada output seperti pergerakan.", "Buku teks ms 26.", "ultra"],   // SP 6.5.2 · BT ms 26
    ["Apakah yang boleh dilakukan oleh robot apabila sensor ultrasonik mengesan objek?", "Contoh: membunyikan penggera atau menghidupkan lampu.", "Buku teks ms 26.", "ultra"],   // SP 6.5.2 · BT ms 26
    ["Terangkan elemen pergerakan pada lengan robot.", "Lengan robot bergerak mengikut darjah kebebasan atau paksi gerakan yang ada pada sendi.", "Buku teks ms 26.", ""],   // SP 6.5.2 · BT ms 26
    ["Mengapakah perkakasan kuasa dipasang pada tempat yang mudah dicapai?", "Supaya mudah untuk menggantikan bateri.", "Buku teks ms 27.", "robot"],   // SP 6.5.3 · BT ms 27
    ["Mengapakah sensor ultrasonik dipasang di bahagian hadapan robot?", "Untuk mengesan halangan dari jarak tertentu.", "Buku teks ms 27.", "robot"],   // SP 6.5.3 · BT ms 27
    ["Bezakan pneumatik dengan hidraulik.", "Pneumatik menggunakan tekanan udara sebagai tenaga penggerak; hidraulik menggunakan tekanan cecair.", "Wadah Ilmu ms 26.", ""],   // SP 6.5.2 · BT ms 26
    ["Di manakah papan mikropengawal dipasang pada robot?", "Pada kedudukan yang memudahkan pemasangan.", "Buku teks ms 27.", "robot"],   // SP 6.5.3 · BT ms 27
  ],
  k: [
    ["Sebuah robot beroda perlu mengelak halangan. Nyatakan perkakasan bagi setiap elemen sistem robotik dan kedudukan pemasangannya.", "Kawalan: papan mikropengawal (kedudukan memudahkan pemasangan). Kuasa: bateri (mudah diganti). Sensor: ultrasonik (hadapan). Pergerakan: motor arus terus (bawah).", "Buku teks ms 25–27.", "robot"],   // SP 6.5.3 · BT ms 25–27
    ["Huraikan bagaimana empat elemen sistem robotik bekerjasama apabila robot mengesan halangan dan berhenti.", "Kuasa membekalkan elektrik; sensor ultrasonik mengesan halangan dan menghantar isyarat; mikropengawal (kawalan) memproses ikut atur cara; motor (pergerakan) dihentikan atau arah ditukar.", "Buku teks ms 25–27.", "elemen"],   // SP 6.5.2 · BT ms 25–27
    ["Berikan pendapat: mengapakah robot sesuai digunakan dalam industri automotif?", "Robot boleh melakukan kerja sukar dan berisiko tinggi, contohnya memasang komponen automotif. Terima jawapan bersebab.", "Buku teks ms 24, 42.", ""],   // SP 6.5.1 · BT ms 24, 42
  ],
};
r6rQB['6.5b'] = {
  m: [
    ["Apakah masalah tanaman Sofea?", "Tanaman layu kerana air di dalam takung telah kering.", "Situasi ms 28.", ""],   // SP 6.5.4 · BT ms 28
    ["Dalam lakaran idea robot penjaga air, apakah yang dijadikan sensor?", "Paku", "Lakaran Idea 1–3 (ms 29).", ""],   // SP 6.5.4 · BT ms 29
    ["Apakah yang dipaparkan LED apabila air kering?", "Ikon X", "Buku teks ms 29, 31.", "carta"],   // SP 6.5.4 · BT ms 29
    ["Lakaran idea manakah menggunakan pembaz?", "Lakaran Idea 3", "Buku teks ms 29.", ""],   // SP 6.5.4 · BT ms 29
    ["Lakaran idea manakah dipilih sebagai lakaran terbaik?", "Lakaran Idea 3", "Buku teks ms 30.", ""],   // SP 6.5.5 · BT ms 30
    ["Elemen sistem robotik manakah tiada dalam Lakaran Idea 3?", "Elemen pergerakan", "Jadual penilaian ms 30.", "elemen"],   // SP 6.5.5 · BT ms 30
    ["Apakah yang ditambah pada lakaran yang ditambah baik?", "Motor servo dan tangan robot di bahagian tepi.", "Buku teks ms 30–31.", ""],   // SP 6.5.5 · BT ms 30–31
    ["Apakah simbol carta alir untuk MULA dan TAMAT?", "Terminal", "Carta alir ms 31.", "carta"],   // SP 6.5.6 · BT ms 31
    ["Apakah simbol carta alir untuk soalan \"Ada air?\"?", "Keputusan (berlian)", "Carta alir ms 31.", "carta"],   // SP 6.5.6 · BT ms 31
    ["Carta alir robot penjaga air menggunakan struktur kawalan apa?", "Struktur kawalan ulangan", "Tajuk carta alir ms 31.", "carta"],   // SP 6.5.6 · BT ms 31
    ["Blok apakah yang mengulang arahan tanpa henti?", "forever", "Langkah 3 (ms 32).", "blok"],   // SP 6.5.7 · BT ms 32
    ["pause (ms) 1000 bermaksud berhenti berapa lama?", "1 saat", "Langkah 10 (ms 34).", "blok"],   // SP 6.5.7 · BT ms 34
    ["Motor servo disambung pada pin berapa dalam atur cara?", "P2", "Langkah 9 (ms 33).", "blok"],   // SP 6.5.7 · BT ms 33
  ],
  s: [
    ["Terangkan apa yang berlaku dalam carta alir robot penjaga air jika air masih ada.", "Robot mengesan kandungan air; jawapan \"Ada air?\" ialah Ya, jadi papan LED menunjukkan ikon ✓, dan robot terus mengesan semula.", "Carta alir ms 31.", "carta"],   // SP 6.5.6 · BT ms 31
    ["Terangkan apa yang berlaku jika air di dalam takung kering.", "Papan LED menunjukkan ikon X, pembaz berbunyi dan motor servo menggerakkan tangan robot sebagai peringatan.", "Situasi dan carta alir ms 31.", "carta"],   // SP 6.5.6 · BT ms 31
    ["Mengapakah motor servo ditambah pada lakaran Idea 3?", "Kerana tiada elemen pergerakan untuk menggerakkan tangan robot dan memberi peringatan.", "Jadual penilaian ms 30.", ""],   // SP 6.5.5 · BT ms 30
    ["Susun blok: (a) forever (b) on start (c) if pin P1 is pressed then … else.", "(b) on start → (a) forever → (c) if … else di dalam forever", "Langkah 2–4 (ms 32).", "blok"],   // SP 6.5.7 · BT ms 32
    ["Apakah kesan blok \"set servo P2 angle to 180°\" kemudian \"set servo P2 angle to 0°\"?", "Tangan robot bergerak ke 180° kemudian kembali ke 0°.", "Langkah 9–11 (ms 33–34).", "blok"],   // SP 6.5.7 · BT ms 33–34
    ["Apakah fungsi blok play tone Middle C for 2 beat dalam atur cara ini?", "Membunyikan pembaz sebagai peringatan apabila air kering.", "Langkah 8 (ms 33).", "blok"],   // SP 6.5.7 · BT ms 33
    ["Mengapakah blok if … then … else diletakkan di dalam forever?", "Supaya robot sentiasa menyemak kandungan air berulang-ulang secara automatik.", "Carta alir struktur kawalan ulangan (ms 31–32).", "blok"],   // SP 6.5.7 · BT ms 31–32
    ["Nyatakan perbezaan Lakaran Idea 1 dengan Lakaran Idea 2.", "Idea 1: motor servo menggerakkan bendera. Idea 2: motor servo menggerakkan kepala robot.", "Buku teks ms 29.", ""],   // SP 6.5.4 · BT ms 29
    ["Apakah maksud \"pin P1 is pressed\" bagi robot penjaga air?", "Litar paku lengkap kerana paku berada dalam air (ada air).", "Langkah 5 (ms 32); sensor paku ms 38.", "pin"],   // SP 6.5.7 · BT ms 32
  ],
  k: [
    ["Lukis carta alir robot penjaga air tanaman. Gunakan simbol terminal, proses, keputusan dan input/output.", "MULA → Mengesan kandungan air → Ada air? Ya: LED ikon ✓; Tidak: LED ikon X, pembaz berbunyi, servo bergerak → ulang ke mengesan.", "Carta alir ms 31.", "carta"],   // SP 6.5.6 · BT ms 31
    ["Analisis atur cara: jika blok \"pause (ms) 1000\" dibuang, apakah kesannya pada tangan robot?", "Servo terus bertukar dari 180° ke 0° tanpa menunggu, jadi pergerakan tangan sukar dilihat (jawapan cadangan guru).", "Langkah 10–12 (ms 34). TP4: menganalisis atur cara.", "blok"],   // SP 6.5.7 · BT ms 34
    ["Cadangkan satu penambahbaikan lain pada Lakaran Idea 3 dan beri justifikasi berdasarkan elemen reka bentuk.", "Jawapan terbuka, contoh: tambah tangan dengan motor servo di tepi robot (rupa, bentuk) supaya ada peringatan yang dapat dilihat.", "Jadual penilaian ms 30.", ""],   // SP 6.5.5 · BT ms 30
  ],
};
r6rQB['6.5c'] = {
  m: [
    ["Pistol perekat panas ialah alatan atau bahan?", "Alatan", "Senarai alatan ms 35.", ""],   // SP 6.5.8 · BT ms 35
    ["Klip buaya ialah alatan atau bahan?", "Bahan", "Senarai bahan ms 35.", ""],   // SP 6.5.8 · BT ms 35
    ["Bahagian apakah dibuat daripada botol minuman?", "Leher robot", "Langkah 2 (ms 36).", ""],   // SP 6.5.8 · BT ms 36
    ["Bahagian apakah dibuat daripada bekas makanan?", "Kepala robot", "Langkah 3 (ms 36).", ""],   // SP 6.5.8 · BT ms 36
    ["Wayar hitam motor servo disambung ke pin apa?", "GND (bumi)", "Pemasangan motor servo (ms 38).", "pin"],   // SP 6.5.8 · BT ms 38
    ["Wayar merah motor servo disambung ke pin apa?", "3V (kuasa)", "Buku teks ms 38.", "pin"],   // SP 6.5.8 · BT ms 38
    ["Wayar hijau motor servo disambung ke pin apa?", "Pin 2", "Buku teks ms 38.", "pin"],   // SP 6.5.8 · BT ms 38
    ["Klip buaya dari paku disambung ke pin apa?", "Pin 0 dan pin 1", "Pemasangan sensor (ms 38).", "pin"],   // SP 6.5.8 · BT ms 38
    ["Apakah format fail atur cara yang dimuat turun?", ".hex", "Langkah 9 (ms 40).", ""],   // SP 6.5.9 · BT ms 40
    ["Apakah yang digunakan untuk menyambung robot ke komputer?", "Kabel USB", "Langkah 8 (ms 40).", ""],   // SP 6.5.9 · BT ms 40
    ["Apabila paku dimasukkan ke dalam air, LED menunjukkan ikon apa?", "✓", "Langkah 2 ujian (ms 41).", ""],   // SP 6.5.9 · BT ms 41
    ["Nyatakan dua cara membentangkan produk.", "Lisan dan persembahan multimedia.", "Buku teks ms 43.", ""],   // SP 6.5.10 · BT ms 43
    ["Lubang A pada badan robot adalah untuk apa?", "Paparan LED mikropengawal", "Langkah 1 (ms 36).", ""],   // SP 6.5.8 · BT ms 36
  ],
  s: [
    ["Berikan dua sebab papan mikropengawal tidak boleh dilekat terlalu rapat dengan dasar kotak.", "Membolehkan pengaliran udara supaya papan tidak panas; memudahkan klip buaya dipasang.", "Buku teks ms 37.", "pin"],   // SP 6.5.8 · BT ms 37
    ["Terangkan sambungan pembaz ke papan mikropengawal.", "Kaki positif (merah) ke pin 0 dan kaki negatif (hitam) ke pin GND.", "Buku teks ms 38.", "pin"],   // SP 6.5.8 · BT ms 38
    ["Terangkan langkah memindahkan atur cara ke robot.", "Sambung kabel USB robot ke komputer, klik Download untuk simpan fail .hex, tarik fail ke fail mikropengawal, tunggu lampu berkelip hingga selesai.", "Langkah 8–9 (ms 40).", ""],   // SP 6.5.9 · BT ms 40
    ["Apakah keputusan ujian Langkah 1 (suis dihidupkan, paku tiada dalam air)?", "LED menunjukkan ikon X, pembaz berbunyi dan tangan robot bergerak.", "Buku teks ms 41.", "uji"],   // SP 6.5.9 · BT ms 41
    ["Apakah keputusan ujian Langkah 2 (paku dalam air)?", "LED menunjukkan ikon ✓; pembaz dan tangan robot berhenti.", "Buku teks ms 41.", "uji"],   // SP 6.5.9 · BT ms 41
    ["Mengapakah tangan kanan robot dilekatkan pada motor servo?", "Supaya tangan bergerak apabila motor servo berputar.", "Langkah 7 (ms 39).", ""],   // SP 6.5.8 · BT ms 39
    ["Nyatakan empat perkara dalam rumusan sistem robotik.", "Kepentingan sistem robotik, elemen sistem robotik, pengaturcaraan, sistem robotik boleh dihasilkan semua orang.", "Jadual rumusan ms 42.", ""],   // SP 6.5.10 · BT ms 42
    ["Nyatakan tiga maklumat yang perlu ada dalam pembentangan robot.", "Contoh: nama produk, elemen sistem robotik, fungsi, lakaran bermaklumat, langkah pemasangan, kelebihan, lokasi sesuai.", "Buku teks ms 43.", ""],   // SP 6.5.10 · BT ms 43
    ["Lubang C dan D pada badan robot adalah untuk apa?", "C: motor servo. D: pemegang bateri bersuis.", "Langkah 1 (ms 36).", ""],   // SP 6.5.8 · BT ms 36
  ],
  k: [
    ["Sensor paku diganti dengan sensor kayu. Ramalkan keputusan ujian dan terangkan sebabnya.", "Robot tidak dapat mengesan air (sentiasa papar ikon X) kerana kayu tidak mengalirkan elektrik seperti logam (jawapan cadangan guru).", "Soalan ms 41; Tahukah Kamu ms 37 (logam sebagai konduktor).", "uji"],   // SP 6.5.9 · BT ms 37, 41
    ["Selepas atur cara dimuat turun, tangan robot tidak bergerak tetapi pembaz berbunyi. Cadangkan dua perkara yang perlu disemak.", "Sambungan wayar motor servo (hitam GND, merah 3V, hijau pin 2) dan blok set servo P2 dalam atur cara (jawapan cadangan guru).", "Pemasangan motor servo ms 38; atur cara ms 33.", "pin"],   // SP 6.5.9 · BT ms 33, 38
    ["Berikan pendapat: mengapa sistem robotik lebih baik daripada kaedah manual untuk menjaga air tanaman?", "Robot mengesan air secara automatik dan memberi peringatan, jadi tanaman tidak layu walaupun kita terlupa. Terima jawapan bersebab.", "Imbas Kembali soalan 4 (ms 44).", ""],   // SP 6.5.10 · BT ms 44
  ],
};
// betul / salah: [pernyataan, betul?, sebab]
const r6rBS = {};
r6rBS['6.5a'] = [
  ["Robot boleh melaksanakan tugas yang sukar dan berisiko tinggi kepada manusia.", 1, "Buku teks ms 24."],   // SP 6.5.1 · BT ms 24
  ["Sistem robotik hanya mempunyai dua elemen.", 0, "Terdapat empat elemen: sensor, kuasa, kawalan, pergerakan (ms 42)."],   // SP 6.5.1 · BT ms 25
  ["Elemen kawalan menghasilkan tindakan berdasarkan pengaturcaraan pada papan mikropengawal.", 1, "Buku teks ms 25."],   // SP 6.5.2 · BT ms 25
  ["Sensor boleh mengesan perubahan cahaya, haba, tekanan, kelembapan dan jarak.", 1, "Buku teks ms 26."],   // SP 6.5.2 · BT ms 26
  ["Hidraulik menggunakan tekanan udara.", 0, "Hidraulik menggunakan tekanan cecair; pneumatik menggunakan tekanan udara (ms 26)."],   // SP 6.5.2 · BT ms 26
  ["Perkakasan kuasa dipasang pada tempat yang mudah untuk menggantikan bateri.", 1, "Buku teks ms 27."],   // SP 6.5.3 · BT ms 27
  ["Motor servo dipasang pada bahagian yang memerlukan pergerakan pada sudut tertentu.", 1, "Buku teks ms 27."],   // SP 6.5.3 · BT ms 27
  ["Sensor ultrasonik dipasang di bahagian bawah robot.", 0, "Sensor ultrasonik dipasang di bahagian hadapan (ms 27)."],   // SP 6.5.3 · BT ms 27
];
r6rBS['6.5b'] = [
  ["Murid perlu melakar sekurang-kurangnya dua lakaran idea.", 1, "Nota Guru ms 29."],   // SP 6.5.4 · BT ms 29
  ["Dalam Lakaran Idea 1, motor servo menggerakkan bendera apabila air kering.", 1, "Buku teks ms 29."],   // SP 6.5.4 · BT ms 29
  ["Lakaran terakhir tidak perlu bermaklumat.", 0, "Lakaran terakhir mestilah lakaran bermaklumat (Nota Guru ms 30)."],   // SP 6.5.5 · BT ms 30
  ["Kita boleh mengubah, mengekalkan atau membuang bahagian lakaran semasa menilai.", 1, "Buku teks ms 30."],   // SP 6.5.5 · BT ms 30
  ["Jika ada air, papan LED menunjukkan ikon ✓.", 1, "Carta alir ms 31."],   // SP 6.5.6 · BT ms 31
  ["Jika air kering, pembaz senyap.", 0, "Pembaz berbunyi apabila air kering (ms 31)."],   // SP 6.5.6 · BT ms 31
  ["Blok show icon senyum dimasukkan ke dalam blok on start.", 1, "Langkah 2 (ms 32)."],   // SP 6.5.7 · BT ms 32
  ["Blok boleh disalin menggunakan Duplicate.", 1, "Langkah 7 dan Nota Guru ms 33."],   // SP 6.5.7 · BT ms 33
];
r6rBS['6.5c'] = [
  ["Papan mikropengawal perlu dilekatkan rapat dengan dasar kotak.", 0, "Tidak boleh terlalu rapat supaya udara mengalir dan mudah pasang klip buaya (ms 37)."],   // SP 6.5.8 · BT ms 37
  ["Selain paku, logam lain juga boleh digunakan sebagai sensor.", 1, "Tahukah Kamu ms 37."],   // SP 6.5.8 · BT ms 37
  ["Tangan kiri robot ditebuk lubang supaya bunyi pembaz tidak terhalang.", 1, "Langkah 7 (ms 39)."],   // SP 6.5.8 · BT ms 39
  ["Pengujian atur cara perlu dilakukan setiap kali atur cara dimuat turun.", 1, "Nota Guru ms 40."],   // SP 6.5.9 · BT ms 40
  ["Semasa ujian, dua paku sensor mesti bersentuhan.", 0, "Pastikan sensor tidak bersentuhan antara satu sama lain (ms 41)."],   // SP 6.5.9 · BT ms 41
  ["Apabila suis dihidupkan dan paku tiada dalam air, pembaz berbunyi.", 1, "Langkah 1 ujian (ms 41)."],   // SP 6.5.9 · BT ms 41
  ["Semua orang boleh menghasilkan robot sendiri untuk membantu tugasan harian.", 1, "Rumusan ms 42."],   // SP 6.5.10 · BT ms 42
  ["Pembentangan tidak perlu menyatakan kelebihan produk.", 0, "Kelebihan produk ialah maklumat ke-6 dalam pembentangan (ms 43)."],   // SP 6.5.10 · BT ms 43
];

/* =================== pembina soalan =================== */
const r6rQ = (it) => ({ q: it[0], ans: it[1], work: [it[2]], fig: it[3] ? r6rFig(it[3]) : '' });
const r6rB = (it) => GEN_LQ('bs', { s: it[0], ok: it[1], ans: it[1] ? 'Betul' : 'Salah', work: [it[2]] });

/* =================== GEN: Latihan Kelas =================== */
const GEN = {};
GEN['6.5a'] = {
  m: [() => r6rQ(pick(r6rQB['6.5a'].m)), () => r6rB(pick(r6rBS['6.5a']))],   // SP 6.5.1, 6.5.2, 6.5.3 · rujuk komen setiap item bank
  s: [() => r6rQ(pick(r6rQB['6.5a'].s))],   // SP 6.5.2, 6.5.3
  k: [() => r6rQ(pick(r6rQB['6.5a'].k))]    // SP 6.5.1, 6.5.2, 6.5.3
};
GEN['6.5b'] = {
  m: [() => r6rQ(pick(r6rQB['6.5b'].m)), () => r6rB(pick(r6rBS['6.5b']))],   // SP 6.5.4, 6.5.5, 6.5.6, 6.5.7 · rujuk komen setiap item bank
  s: [() => r6rQ(pick(r6rQB['6.5b'].s))],   // SP 6.5.4, 6.5.5, 6.5.6, 6.5.7
  k: [() => r6rQ(pick(r6rQB['6.5b'].k))]    // SP 6.5.5, 6.5.6, 6.5.7
};
GEN['6.5c'] = {
  m: [() => r6rQ(pick(r6rQB['6.5c'].m)), () => r6rB(pick(r6rBS['6.5c']))],   // SP 6.5.10, 6.5.8, 6.5.9 · rujuk komen setiap item bank
  s: [() => r6rQ(pick(r6rQB['6.5c'].s))],   // SP 6.5.10, 6.5.8, 6.5.9
  k: [() => r6rQ(pick(r6rQB['6.5c'].k))]    // SP 6.5.10, 6.5.9
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const r6rOff = {};
const r6rI = (g, i) => { if (r6rOff[g] == null || i === 0) r6rOff[g] = wri(0, 50); return i + r6rOff[g]; };
const r6rMS = sub => r6rQB[sub].m.map(x => ({ t: 0, x })).concat(r6rBS[sub].map(x => ({ t: 1, x })));   // kolam mudah = soalan tetap + betul/salah
WG.m65a = i => { const pool = r6rMS('6.5a'), it = pool[r6rI('m65a', i) % pool.length]; return it.t ? r6rB(it.x) : r6rQ(it.x); };   // SP ikut komen item r6rQB['6.5a'].m / r6rBS['6.5a']
WG.s65a = i => r6rQ(r6rQB['6.5a'].s[r6rI('s65a', i) % r6rQB['6.5a'].s.length]);   // SP ikut komen item r6rQB['6.5a'].s
WG.k65a = i => r6rQ(r6rQB['6.5a'].k[r6rI('k65a', i) % r6rQB['6.5a'].k.length]);   // SP ikut komen item r6rQB['6.5a'].k
WG.m65b = i => { const pool = r6rMS('6.5b'), it = pool[r6rI('m65b', i) % pool.length]; return it.t ? r6rB(it.x) : r6rQ(it.x); };   // SP ikut komen item r6rQB['6.5b'].m / r6rBS['6.5b']
WG.s65b = i => r6rQ(r6rQB['6.5b'].s[r6rI('s65b', i) % r6rQB['6.5b'].s.length]);   // SP ikut komen item r6rQB['6.5b'].s
WG.k65b = i => r6rQ(r6rQB['6.5b'].k[r6rI('k65b', i) % r6rQB['6.5b'].k.length]);   // SP ikut komen item r6rQB['6.5b'].k
WG.m65c = i => { const pool = r6rMS('6.5c'), it = pool[r6rI('m65c', i) % pool.length]; return it.t ? r6rB(it.x) : r6rQ(it.x); };   // SP ikut komen item r6rQB['6.5c'].m / r6rBS['6.5c']
WG.s65c = i => r6rQ(r6rQB['6.5c'].s[r6rI('s65c', i) % r6rQB['6.5c'].s.length]);   // SP ikut komen item r6rQB['6.5c'].s
WG.k65c = i => r6rQ(r6rQB['6.5c'].k[r6rI('k65c', i) % r6rQB['6.5c'].k.length]);   // SP ikut komen item r6rQB['6.5c'].k
// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {"6.5a": [["m", "m65a", 18], ["s", "s65a", 9], ["k", "k65a", 3]], "6.5b": [["m", "m65b", 18], ["s", "s65b", 9], ["k", "k65b", 3]], "6.5c": [["m", "m65c", 18], ["s", "s65c", 9], ["k", "k65c", 3]]};

/* =================== GAMES: soalan pilih jawapan =================== */
// item: [aras 0/1/2, soalan, jawapan, [pengganggu x3]]
const r6rCQ = {};
r6rCQ['6.5a'] = [
  [0, "Empat elemen sistem robotik ialah sensor, kuasa, kawalan dan …", "pergerakan", ["warna", "harga", "bunyi"]],   // SP 6.5.1 · BT ms 25
  [0, "Bateri ialah elemen …", "kuasa", ["sensor", "kawalan", "pergerakan"]],   // SP 6.5.1 · BT ms 25
  [0, "Papan mikropengawal ialah elemen …", "kawalan", ["kuasa", "sensor", "pergerakan"]],   // SP 6.5.1 · BT ms 25
  [0, "Motor servo ialah elemen …", "pergerakan", ["kuasa", "sensor", "kawalan"]],   // SP 6.5.1 · BT ms 27
  [1, "Sensor ultrasonik mengesan …", "jarak objek", ["warna", "bau", "rasa"]],   // SP 6.5.2 · BT ms 26
  [1, "Pneumatik menggunakan tekanan …", "udara", ["cecair", "cahaya", "bunyi"]],   // SP 6.5.2 · BT ms 26
  [1, "Hidraulik menggunakan tekanan …", "cecair", ["udara", "cahaya", "haba"]],   // SP 6.5.2 · BT ms 26
  [1, "Robotik ialah bidang sains berkaitan …", "robot", ["tumbuhan", "cuaca", "muzik"]],   // SP 6.5.1 · BT ms 24
  [2, "Sensor ultrasonik dipasang di bahagian …", "hadapan", ["bawah", "belakang", "atas"]],   // SP 6.5.3 · BT ms 27
  [2, "Motor arus terus dipasang di bahagian bawah supaya robot …", "maju atau undur", ["berbunyi", "menyala", "berhenti terus"]],   // SP 6.5.3 · BT ms 27
  [2, "Perkakasan kuasa dipasang di tempat yang …", "mudah untuk menggantikan bateri", ["paling tersembunyi", "paling panas", "dalam air"]],   // SP 6.5.3 · BT ms 27
];
r6rCQ['6.5b'] = [
  [0, "Sensor air dalam lakaran idea diperbuat daripada …", "paku", ["kayu", "kertas", "getah"]],   // SP 6.5.4 · BT ms 29
  [0, "Lakaran terbaik yang dipilih ialah …", "Lakaran Idea 3", ["Lakaran Idea 1", "Lakaran Idea 2", "tiada"]],   // SP 6.5.5 · BT ms 30
  [0, "Jika air kering, LED menunjukkan ikon …", "X", ["✓", "senyum", "hati"]],   // SP 6.5.6 · BT ms 31
  [0, "Blok yang mengulang arahan tanpa henti ialah …", "forever", ["on start", "pause", "show icon"]],   // SP 6.5.7 · BT ms 32
  [1, "Simbol carta alir untuk \"Ada air?\" ialah …", "keputusan", ["terminal", "proses", "input/output"]],   // SP 6.5.6 · BT ms 31
  [1, "pause (ms) 1000 bersamaan …", "1 saat", ["10 saat", "100 saat", "1 minit"]],   // SP 6.5.7 · BT ms 34
  [1, "Elemen yang tiada dalam Lakaran Idea 3 ialah …", "pergerakan", ["sensor", "kuasa", "kawalan"]],   // SP 6.5.5 · BT ms 30
  [1, "Motor servo dalam atur cara disambung pada pin …", "P2", ["P0", "P1", "3V"]],   // SP 6.5.7 · BT ms 33
  [2, "Carta alir robot penjaga air ialah struktur kawalan …", "ulangan", ["jujukan sahaja", "tiada", "manual"]],   // SP 6.5.6 · BT ms 31
  [2, "Blok untuk membunyikan pembaz ialah …", "play tone", ["show icon", "forever", "pause"]],   // SP 6.5.7 · BT ms 33
  [2, "Lakaran ditambah baik menambah …", "motor servo dan tangan", ["panel solar", "roda", "kipas"]],   // SP 6.5.5 · BT ms 30
];
r6rCQ['6.5c'] = [
  [0, "Bahagian leher robot dibuat daripada …", "botol minuman", ["bekas makanan", "paku", "bod impra"]],   // SP 6.5.8 · BT ms 36
  [0, "Wayar hitam motor servo disambung ke …", "GND", ["3V", "pin 2", "pin 1"]],   // SP 6.5.8 · BT ms 38
  [0, "Fail atur cara yang dimuat turun berformat …", ".hex", [".jpg", ".mp3", ".doc"]],   // SP 6.5.9 · BT ms 40
  [0, "Robot disambung ke komputer menggunakan …", "kabel USB", ["klip buaya", "paku", "pita perekat"]],   // SP 6.5.9 · BT ms 40
  [1, "Wayar hijau motor servo disambung ke …", "pin 2", ["GND", "3V", "pin 0"]],   // SP 6.5.8 · BT ms 38
  [1, "Paku dalam air menyebabkan LED menunjukkan ikon …", "✓", ["X", "hati", "senyum"]],   // SP 6.5.9 · BT ms 41
  [1, "Papan mikropengawal tidak dilekat rapat supaya …", "tidak panas", ["lebih berat", "lebih cantik", "wayar pendek"]],   // SP 6.5.8 · BT ms 37
  [1, "Semasa ujian, dua paku sensor mesti …", "tidak bersentuhan", ["bersentuhan", "dicat", "dibengkokkan"]],   // SP 6.5.9 · BT ms 41
  [2, "Tangan kiri robot ditebuk lubang supaya …", "bunyi pembaz tidak terhalang", ["robot ringan", "air masuk", "cahaya masuk"]],   // SP 6.5.8 · BT ms 39
  [2, "Kaedah pembentangan yang dicadangkan ialah …", "Jalan Galeri", ["Lompat Tali", "Cabut Undi", "Tarik Tali"]],   // SP 6.5.10 · BT ms 43
  [2, "Contoh robot untuk tugas harian dalam rumusan ialah …", "robot pembersih hampa gas", ["kereta lembu", "basikal", "kipas meja"]],   // SP 6.5.10 · BT ms 42
];
const CQT = {"6.5a": "Elemen sistem robotik", "6.5b": "Lakaran, carta alir dan atur cara", "6.5c": "Bina, uji dan bentang robot"};
const r6rCQF = {"6.5a": "elemen", "6.5b": "carta", "6.5c": "pin"};
function r6rMcq(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), all = r6rCQ[ty] || r6rCQ[Object.keys(CQT)[0]];
  const lv = L === 0 ? (Math.random() < .75 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  let pool = all.filter(x => x[0] === lv); if (!pool.length) pool = all;
  const it = pick(pool), opts = r6rShuf([it[2]].concat(it[3]));
  return { type: 'mcq', q: it[1], fig: r6rFig(r6rCQF[ty]), opts, c: opts.indexOf(it[2]) };
}
function gq(level) { return r6rMcq(pick(Object.keys(CQT)), level); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => r6rCQ[t]); return r6rMcq(pick(pool.length ? pool : Object.keys(CQT)), level); }

