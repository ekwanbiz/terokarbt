'use strict';
/* =================== APT · SOALAN BAB 2 APLIKASI TEKNOLOGI (RBT Tingkatan 2) ===================
   Soalan konsep: bank tetap dipilih secara rawak. Latihan Kelas guna Math.random, Lembaran Kerja guna rawak
   berbenih (wri/wpick/WR) supaya bank sentiasa sama. Semua fakta ikut nota DSKP RBT T2 (SP 2.1.1 – 2.6.6) dan
   dek slaid guru. Isi bertanda "contoh guru" datang daripada dek, bukan DSKP. Tiada buku teks RBT T2 dalam sumber,
   jadi rujukan komen = SP DSKP sahaja. Nama global berawalan ap supaya tidak bertembung dengan teras. */

/* =================== pembantu rawak =================== */
const apRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const apRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const apShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const apAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);
const apDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1]);
const apLow = s => s[0].toLowerCase() + s.slice(1);

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const apT = (x, y, t, c = 'tx', z = 18, a = 'middle', w = 700, fam = 'Inter, sans-serif') => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="${fam}" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const apBox = (x, y, w, h, c, t, z = 16, tc = 'tx') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="2.5"/>` + (t ? String(t).split('\n').map((s, i, A) => apT(x + w / 2, y + h / 2 + (i - (A.length - 1) / 2) * z * 1.2, s, tc, z)).join('') : '');
const apLn = (x1, y1, x2, y2, c = 'mu', w = 3, ex = '') => `<line x1="${+x1.toFixed(1)}" y1="${+y1.toFixed(1)}" x2="${+x2.toFixed(1)}" y2="${+y2.toFixed(1)}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"${ex}/>`;
const apArr = (x1, y1, x2, y2, c = 'mu', w = 3) => { const a = Math.atan2(y2 - y1, x2 - x1), s = 13, p1 = [x2 + s * Math.cos(a + Math.PI - .45), y2 + s * Math.sin(a + Math.PI - .45)], p2 = [x2 + s * Math.cos(a + Math.PI + .45), y2 + s * Math.sin(a + Math.PI + .45)]; return apLn(x1, y1, x2 - 8 * Math.cos(a), y2 - 8 * Math.sin(a), c, w) + `<path d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} L${p2[0].toFixed(1)} ${p2[1].toFixed(1)} Z" style="fill:var(--${c});stroke:var(--${c})" stroke-width="2"/>`; };
const apSvg = (vb, inner, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;
function apGearP(cx, cy, r1, r2, n, c) {
  const pts = []; for (let k = 0; k < n * 2; k++) { const a = Math.PI * k / n, r = k % 2 ? r2 : r1; pts.push(`${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`); }
  return `<path d="M${pts.join(' L')} Z" style="fill:color-mix(in srgb,var(--${c}) 18%,transparent);stroke:var(--${c})" stroke-width="3" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="${Math.max(8, r2 * .22).toFixed(1)}" style="fill:var(--bg);stroke:var(--${c})" stroke-width="3"/>`;
}
/* dua gear: a = gigi pemacu, b = gigi dipacu */
function apFigGear(a, b) {
  const ra = 30 + a * 1.4, rb = 30 + b * 1.4, cx1 = 40 + ra, cx2 = cx1 + ra + rb - 6, W = cx2 + rb + 40;
  return apSvg(`0 0 ${W.toFixed(0)} 300`, apGearP(cx1, 140, ra, ra - 14, Math.max(6, Math.round(a / 2)), 'pa') + apGearP(cx2, 140, rb, rb - 14, Math.max(6, Math.round(b / 2)), 'tr') +
    apT(cx1, 270, `Pemacu: ${a} gigi`, 'pa', 17) + apT(cx2, 270, `Dipacu: ${b} gigi`, 'tr', 17), 'Gear pemacu dan gear dipacu');
}
/* plat nama peralatan */
const apFigPlat = (alat, V, P) => apSvg('0 0 420 220', `<rect x="20" y="20" width="380" height="180" rx="14" style="fill:var(--sf);stroke:var(--mu)" stroke-width="3"/>` +
  apT(210, 56, 'PLAT NAMA: ' + alat.toUpperCase(), 'mu', 15) + apT(210, 110, `${V} V ~ 50 Hz`, 'tx', 26) + apT(210, 160, `${P} W`, 'am', 30), 'Plat nama peralatan');
/* aturcara lampu automatik */
function apFigKod(amb, baca) {
  const L = ['void loop() {', '  int bacaan = analogRead(A0);', `  if (bacaan < ${amb}) {`, '    digitalWrite(13, HIGH);', '  } else {', '    digitalWrite(13, LOW);', '  }', '}'];
  const col = ['tx', 'tr', 'am', 'gr', 'am', 'rd', 'am', 'tx'];
  return apSvg('0 0 440 330', `<rect x="6" y="6" width="428" height="318" rx="14" style="fill:var(--sf);stroke:var(--bd)" stroke-width="2"/>` +
    L.map((s, i) => apT(24, 34 + i * 32, s.replace(/ /g, '\u00a0').replace(/</g, '&lt;'), col[i], 16, 'start', 600, 'monospace')).join('') +
    (baca != null ? apT(420, 300, `bacaan = ${baca}`, 'pa', 16, 'end') : ''), 'Contoh aturcara lampu automatik');
}
/* kitaran akuaponik; hide = indeks langkah disembunyikan */
const APKITAR = ['Ikan menghasilkan najis dalam air tangki', 'Pam mengepam air kotor ke bekas tanaman', 'Bakteria dalam media menukar najis kepada nutrien', 'Tumbuhan menyerap nutrien melalui akar', 'Air bersih mengalir semula ke tangki ikan'];
function apFigKitar(hide = -1) {
  let s = ''; APKITAR.forEach((t, i) => { const y = 8 + i * 62; if (i) s += apArr(210, y - 14, 210, y - 2); s += apBox(20, y, 380, 46, i === hide ? 'am' : 'te', i === hide ? '?' : `${i + 1}. ${t}`, 14); });
  return apSvg('0 0 420 316', s, 'Kitaran sistem akuaponik');
}
/* litar tiga mentol */
function apFigLitar(jenis) {
  const B = (x, y) => `<circle cx="${x}" cy="${y}" r="18" style="fill:color-mix(in srgb,var(--am) 25%,transparent);stroke:var(--am)" stroke-width="3"/>` + apLn(x - 12, y - 12, x + 12, y + 12, 'am', 2.5) + apLn(x + 12, y - 12, x - 12, y + 12, 'am', 2.5);
  let s = apLn(40, 60, 40, 220, 'mu', 3) + apLn(28, 130, 52, 130, 'tx', 4) + apLn(33, 146, 47, 146, 'tx', 6);
  if (jenis === 'siri') s += apLn(40, 60, 380, 60) + apLn(380, 60, 380, 220) + apLn(40, 220, 380, 220) + B(140, 60) + B(240, 60) + B(340, 60);
  else if (jenis === 'selari') { s += apLn(40, 60, 380, 60) + apLn(40, 220, 380, 220); [150, 260, 370].forEach(x => { s += apLn(x, 60, x, 220) + B(x, 140); }); }
  else s += apLn(40, 60, 220, 60) + B(130, 60) + apLn(220, 60, 220, 220) + apLn(220, 60, 380, 60) + apLn(380, 60, 380, 220) + apLn(40, 220, 380, 220) + B(220, 140) + B(380, 140);
  return apSvg('0 0 420 260', s + apT(210, 248, jenis === 'sirisel' ? 'Litar siri-selari' : 'Litar ' + jenis, 'mu', 15, 'middle', 600), 'Litar tiga mentol');
}
/* ikon soalan setiap subtopik */
function apFigIkon(k) {
  const I = {
    pembuatan: `<path d="M150 70 L250 70 L200 200 Z" style="fill:color-mix(in srgb,var(--pa) 25%,transparent);stroke:var(--pa)" stroke-width="4" stroke-linejoin="round"/><ellipse cx="200" cy="70" rx="50" ry="14" style="fill:color-mix(in srgb,var(--pa) 30%,transparent);stroke:var(--pa)" stroke-width="4"/>` + apLn(200, 30, 200, 56, 'mu', 6) + apLn(200, 200, 200, 224, 'mu', 6),
    mekanikal: apGearP(160, 120, 70, 54, 10, 'tr') + apGearP(268, 140, 46, 34, 7, 'pa'),
    elektrik: `<path d="M170 140a40 40 0 1 1 60 0q-8 10-8 26h-44q0-16-8-26z" style="fill:color-mix(in srgb,var(--am) 25%,transparent);stroke:var(--am)" stroke-width="4"/><rect x="180" y="172" width="40" height="22" rx="5" style="fill:var(--mu)"/>`,
    elektronik: `<rect x="140" y="60" width="120" height="120" rx="12" style="fill:color-mix(in srgb,var(--gr) 20%,transparent);stroke:var(--gr)" stroke-width="4"/>` + [80, 110, 140, 170].map(x => apLn(x + 80, 60, x + 80, 36, 'gr', 4) + apLn(x + 80, 180, x + 80, 204, 'gr', 4)).join('').replace(/x2="2\d\d/g, m => m) + apT(200, 120, 'MCU', 'gr', 26),
    akuaponik: `<rect x="110" y="130" width="180" height="80" rx="8" style="fill:color-mix(in srgb,var(--tr) 20%,transparent);stroke:var(--tr)" stroke-width="4"/><path d="M170 170 q20 -16 40 0 q-20 16 -40 0 z m40 0 l14 -10 v20 z" style="fill:var(--pa)"/>` + [150, 200, 250].map(x => apLn(x, 120, x, 60, 'gr', 5)).join(''),
    makanan: `<circle cx="200" cy="125" r="90" style="fill:var(--sf);stroke:var(--mu)" stroke-width="4"/><path d="M160 135 A40 40 0 0 1 240 135 Z" style="fill:var(--tx)"/><circle cx="245" cy="160" r="16" style="fill:var(--rd)"/>` + [0, 1, 2].map(k => `<ellipse cx="${150 + k * 22}" cy="${165 + k * 4}" rx="12" ry="7" style="fill:var(--gr)"/>`).join('')
  };
  return apSvg('0 0 400 240', I[k] || I.pembuatan, 'Ikon soalan');
}

/* =================== data bersama (DSKP + dek guru) =================== */
const APDEF = {                                                     // [istilah, takrif, SP]
  tp: ['teknologi pembuatan', 'menghasilkan produk dengan menggunakan mesin atau alatan tangan', '2.1.1'],
  epoxy: ['epoxy', 'bahan cecair polimer (bahan sampingan daripada produk petrokimia) yang bertindak sebagai glu dan perlu dicampur dengan pengeras (hardener)', '2.1.8'],
  estatik: ['electrostatic', 'kajian tentang cas-cas elektrik yang statik (tidak bergerak); cas terdiri daripada cas positif dan cas negatif', '2.1.8'],
  eplat: ['electroplating', 'satu proses untuk menyadur permukaan bahan logam menggunakan kaedah elektron, contohnya menyadur sudu warna emas', '2.1.8'],
  rbm: ['reka bentuk mekanikal', 'satu proses kawalan dan pemindahan tenaga melalui pergerakan mekanikal seperti tuas, gear, mesin atau jentera', '2.2.1'],
  mpw: ['mikropengawal (microcontroller)', 'peranti kawalan dalam satu cip', '2.4.1'],
  mpp: ['mikropemproses (microprocessor)', 'pemprosesan mikro dalam satu cip bersama sokongan cip-cip lain seperti RAM dan ROM', '2.4.1'],
  akp: ['reka bentuk akuaponik', 'susunan komponen dan bahan yang menggabungkan sistem akuakultur dengan sistem hidroponik', '2.5.1'],
  rbmk: ['reka bentuk makanan', 'proses merealisasikan idea kepada bentuk makanan yang melibatkan inovasi dan kreativiti', '2.6.1'],
  alat: ['alat', 'barang yang digunakan untuk membuat atau menghasilkan sesuatu', '2.6.3'],
  perk: ['perkakasan', 'peralatan yang digunakan untuk memudahkan sesuatu kerja yang dilakukan', '2.6.3'],
  tbd: ['tenaga boleh diperbaharui', 'tenaga yang dijana daripada sumber semula jadi seperti cahaya matahari, angin dan hujan', '2.3.3']
};
// 2.1 · SP 2.1.3 jadual DSKP: [kriteria, konvensional, moden]
const APBANDING = [['masa', 'mengambil masa lama untuk siap', 'masa singkat'], ['hasil', 'tidak seragam', 'seragam'], ['kos', 'kos tinggi jika berulang kali untuk betulkan', 'jimat kos'],
  ['tenaga', 'tenaga kerja yang mahir', 'pengendali yang mahir'], ['kuantiti', 'terhad', 'tidak terhad'], ['kualiti', 'tidak piawai', 'piawai'], ['estetika', 'tinggi', 'terhad']];
// 2.1 · SP 2.1.2 kaedah: [kaedah, jenis] (pen 3D, pencetak 3D, acuan, tuangan: DSKP; lain: contoh guru)
const APKAEDAH = [['Mencetak gasing dengan pencetak 3D', 'Moden'], ['Melukis model dengan pen 3D', 'Moden'], ['Memotong kepingan akrilik dengan mesin laser', 'Moden'],
  ['Mengukir gasing kayu dengan pisau ukir', 'Konvensional'], ['Menuang plaster ke dalam acuan tanah liat', 'Konvensional'], ['Memotong papan dengan gergaji tangan', 'Konvensional']];
// 2.1 · SP 2.1.6–2.1.7 bahan (DSKP)
const APBAHAN = [['Tanah liat', 'Bahan acuan'], ['Kayu', 'Bahan acuan'], ['Zink', 'Bahan acuan'], ['Lilin', 'Bahan model'], ['Epoxy dan pengeras', 'Bahan model'], ['Bahan komposit', 'Bahan model'], ['Pelapik', 'Bahan model']];
const APLAKAR = ['prinsip', 'elemen', 'bahan', 'ukuran'];
// 2.2 · SP 2.2.1 komponen DSKP: [BM, English, fungsi (penerangan guru), contoh produk (contoh guru)]
const APKOMP = [['Gear', 'gear', 'memindahkan putaran dan mengubah laju', 'basikal, jam'], ['Pautan', 'linkage', 'memindahkan gerakan ke arah lain', 'tingkap nako, gunting'],
  ['Tuil / tuas', 'lever', 'berayun pada fulkrum untuk mengurangkan daya', 'tuas brek, jongkang-jongket'], ['Takal', 'pulley', 'mengangkat atau mengubah arah daya dengan tali', 'bidai, tiang bendera'],
  ['Tali sawat', 'belting', 'memindahkan putaran antara dua takal', 'mesin jahit'], ['Sesondol', 'cam', 'menukar putaran kepada gerakan naik dan turun', 'mainan automata, enjin'],
  ['Engkol', 'crank', 'menukar tolakan kepada putaran', 'pedal basikal, pemutar tali pancing'], ['Gelongsor', 'slider', 'bergerak ke depan dan belakang dalam laluan', 'pintu gelongsor'],
  ['Galas', 'ball bearing', 'mengurangkan geseran pada paksi', 'kasut roda, roda basikal'], ['Bindu', 'chuck', 'mencengkam mata alat dengan kemas', 'gerudi elektrik'],
  ['Rantai', 'chain', 'melilit sproket untuk memindahkan putaran', 'basikal, motosikal']];
// 2.2 · SP 2.2.4 senario (contoh guru): [senario, komponen, sebab]
const APSEN = [['Bidai tingkap perlu dinaikkan dengan menarik tali ke bawah.', 'Takal', 'Takal mengubah arah daya: tarik ke bawah, bidai naik.'],
  ['Roda kasut roda mesti berputar dengan licin dan laju.', 'Galas', 'Galas mengurangkan geseran pada paksi roda.'],
  ['Mata gerudi mesti dipegang kemas semasa berputar laju.', 'Bindu', 'Bindu mencengkam mata gerudi dengan kemas.'],
  ['Pedal basikal perlu menukar tolakan kaki menjadi pusingan.', 'Engkol', 'Engkol menukar tolakan kepada putaran.'],
  ['Mainan automata perlu menggerakkan patung naik dan turun daripada putaran.', 'Sesondol', 'Sesondol menolak pengikut naik dan turun.']];
// 2.3 · SP 2.3.2 elemen (contoh dek)
const APELEMEN = [['Sel kering', 'Sumber'], ['Panel suria', 'Sumber'], ['Wayar kuprum', 'Medium'], ['Kabel sambungan', 'Medium'], ['Motor kipas', 'Beban'], ['Mentol', 'Beban'], ['Suis togol', 'Kawalan'], ['Butang tekan', 'Kawalan']];
const APELFN = { Sumber: 'membekalkan tenaga elektrik kepada litar', Medium: 'laluan untuk arus mengalir', Beban: 'menukar tenaga elektrik kepada bentuk lain (cahaya, haba, gerakan)', Kawalan: 'menyambung atau memutuskan litar' };
// 2.3 · SP 2.3.4 peralatan domestik (contoh dek)
const APAUAT = [['Televisyen', 'AU'], ['Peti sejuk', 'AU'], ['Seterika', 'AU'], ['Periuk nasi elektrik', 'AU'], ['Kalkulator', 'AT'], ['Lampu suluh', 'AT'], ['Jam dinding bateri', 'AT'], ['Alat kawalan jauh TV', 'AT']];
const APAUN = { AU: 'arus ulang alik (AU)', AT: 'arus terus (AT)' };
// 2.3 · SP 2.3.1 parameter
const APPARAM = [['Voltan', 'V', 'volt (V)'], ['Arus', 'I', 'ampere (A)'], ['Rintangan', 'R', 'ohm (Ω)'], ['Kuasa', 'P', 'watt (W)']];
// 2.3 · SP 2.3.8 istilah (istilah DSKP; huraian penerangan guru)
const APISTILAH = [['Litar tertutup / lengkap', 'laluan arus lengkap dari terminal positif ke terminal negatif; arus mengalir dan beban berfungsi'],
  ['Litar buka', 'laluan arus terputus (suis dibuka atau wayar putus); tiada arus mengalir'],
  ['Litar pintas', 'arus mengambil laluan rintangan sangat rendah tanpa melalui beban; arus sangat tinggi dan berbahaya'],
  ['Litar salah kekutuban', 'terminal positif dan negatif disambung terbalik; komponen berkutub seperti LED tidak berfungsi'],
  ['Litar bocor', 'arus keluar daripada litar ke badan peralatan atau bumi, contohnya kerana penebat rosak'],
  ['Litar bypass', 'arus memintas sesuatu komponen melalui laluan lain, jadi komponen itu tidak berfungsi']];
// 2.3 · SP 2.3.10 bacaan meter pelbagai (dek)
const APMETER = [['hampir 0 Ω pada dua titik yang tidak sepatutnya bersambung', 'Litar pintas'], ['OL (tiada had) pada dua hujung laluan', 'Litar buka'], ['−1.50 V (ada tanda negatif)', 'Litar salah kekutuban']];
// 2.3 · SP 2.3.7 plat nama (nilai contoh; V = 240 V)
const APALAT = ['Cerek elektrik', 'Seterika', 'Pembakar roti', 'Periuk nasi elektrik', 'Pengering rambut', 'Pemanas air'];
// 2.4 · SP 2.4.3 peranti (dek)
const APPERANTI = [['Penderia cahaya (LDR)', 'Input', 'rintangannya berubah mengikut keamatan cahaya'], ['Penderia suhu (termistor)', 'Input', 'rintangannya berubah mengikut suhu'],
  ['Suis tekan', 'Input', 'menyambung litar apabila ditekan'], ['Penderia sentuhan', 'Input', 'mengesan sentuhan jari dan menghantar isyarat kepada mikropengawal'],
  ['LED', 'Output', 'menghasilkan cahaya apabila arus mengalir dalam arah yang betul'], ['Pembaz', 'Output', 'menghasilkan bunyi amaran'],
  ['Motor', 'Output', 'menukar tenaga elektrik kepada gerakan berputar'], ['Lampu', 'Output', 'menghasilkan cahaya']];
// 2.4 · SP 2.4.2 bahagian papan (contoh guru)
const APPAPAN = [['Cip mikropengawal', 'menyimpan dan menjalankan aturcara, membaca input dan mengawal output'], ['Pin input/output digital', 'tempat menyambung peranti seperti LED, suis tekan dan pembaz'],
  ['Pin input analog', 'membaca nilai yang berubah-ubah daripada penderia seperti penderia cahaya'], ['Port USB', 'menyambung ke komputer untuk memuat naik aturcara dan membekalkan kuasa'],
  ['Butang reset', 'memulakan semula aturcara dari awal'], ['Soket kuasa luar', 'membekalkan kuasa daripada bateri atau penyesuai']];
const APPSEUDO = ['Tetapkan pin 13 (LED) sebagai OUTPUT', 'Baca nilai penderia cahaya di pin A0', 'Jika bacaan kurang daripada ambang, nyalakan LED', 'Jika tidak, padamkan LED', 'Ulang semula dari langkah membaca penderia'];
// 2.4 · SP 2.4.7 (contoh guru)
const APBAIK = [['LED berkelip-kelip apabila cahaya hampir sama dengan nilai ambang.', 'Tambah kelewatan (delay) atau guna dua nilai ambang berbeza untuk nyala dan padam.'],
  ['Pengguna mahu menukar kepekaan lampu tanpa mengubah aturcara.', 'Tambah perintang boleh laras (potentiometer) untuk menetapkan nilai ambang.'],
  ['Tiada tanda apabila sistem sedang berfungsi.', 'Tambah LED penunjuk atau pembaz yang berbunyi sekali semasa sistem bermula.'],
  ['Lampu terus menyala walaupun tiada orang di situ.', 'Tambah penderia gerakan atau sentuhan supaya lampu menyala hanya apabila diperlukan.']];
// 2.5 · SP 2.5.3 komponen (pam utama: DSKP; selebihnya contoh guru)
const APAKOMP = [['Pam', 'mengepam air dari tangki ikan ke bekas tanaman (komponen utama)'], ['Tangki ikan', 'tempat ikan hidup; najis ikan menjadi sumber nutrien'],
  ['Media tanaman', 'menyokong akar dan menjadi tempat bakteria hidup'], ['Bekas tanaman', 'tempat tumbuhan ditanam tanpa tanah'],
  ['Paip penghantar', 'membawa air dari pam ke bekas tanaman'], ['Paip air balik', 'mengalirkan air yang telah ditapis kembali ke tangki']];
// 2.5 · SP 2.5.2 kelebihan (contoh guru)
const APKELEB = [['Jimat air', 'air dikitar semula dan tidak perlu ditukar selalu'], ['Tiada baja kimia', 'najis ikan menjadi nutrien untuk tumbuhan'], ['Dua hasil', 'dapat ikan dan sayur daripada satu sistem'],
  ['Jimat ruang', 'boleh dibina di rumah, sekolah atau bandar'], ['Tiada tanah', 'kurang rumpai dan kerja menggembur tanah'], ['Mesra alam', 'kurang sisa air kotor dibuang ke longkang']];
// 2.5 · SP 2.5.8 (contoh guru)
const APEFIS = [['Pam dikuasakan panel solar', 1], ['Pemasa automatik untuk pam', 1], ['Rak bertingkat untuk jimat ruang', 1],
  ['Masukkan ikan sebanyak mungkin', 0], ['Bekas tanaman tanpa lubang saliran', 0], ['Paip dibuat panjang berliku-liku tanpa sebab', 0]];
const APLAKAP = ['label komponen', 'ukuran (dimensi)', 'bahan yang digunakan', 'arah aliran air', 'tajuk, nama dan pandangan'];
const APMODEL = [['Bekas media (media bed)', 'bekas diisi media seperti kelikir; akar tumbuh dalam media'], ['Saluran nipis (NFT)', 'lapisan air yang nipis mengalir dalam paip atau saluran'], ['Rakit terapung (DWC)', 'tumbuhan diletak atas rakit terapung; akar terendam terus dalam air']];
// 2.6 · SP 2.6.2 faktor (DSKP) + situasi (contoh guru)
const APFAKTOR = ['Permintaan', 'Budaya', 'Sosial', 'Tempat', 'Situasi', 'Trend'];
const APFAKSIT = [['Kuih bulan dibentuk dan dihias khas untuk Pesta Tanglung.', 'Budaya'], ['Kedai minuman mencipta air berlapis warna kerana ramai berkongsi gambarnya di media sosial.', 'Trend'],
  ['Makanan untuk pendaki gunung dibungkus kecil, ringan dan tahan lama.', 'Situasi'], ['Kafe menjual lebih banyak menu rendah gula kerana pelanggan memintanya.', 'Permintaan'],
  ['Kek hari jadi dihias mengikut tema kesukaan orang yang diraikan.', 'Sosial'], ['Makanan di kantin sekolah dibungkus kecil supaya mudah dibawa dan dimakan.', 'Tempat'],
  ['Ketupat dianyam untuk sambutan perayaan.', 'Budaya']];
// 2.6 · SP 2.6.3 pengelasan (cadangan guru)
const APALATP = [['Pisau pemotong', 'Alat'], ['Acuan pemotong biskut', 'Alat'], ['Pisau pengukir buah', 'Alat'], ['Beg dan muncung piping', 'Alat'],
  ['Pengisar elektrik', 'Perkakasan'], ['Ketuhar', 'Perkakasan'], ['Pengadun elektrik', 'Perkakasan'], ['Pengukus', 'Perkakasan']];
// 2.6 · teknik (Cadangan Aktiviti DSKP; contoh guru)
const APTEKNIK = [['Roti sandwic dipotong berbentuk bintang dengan acuan.', 'Memotong'], ['Nasi dibentuk kubah atau bentuk haiwan untuk bekal.', 'Membentuk'], ['Tembikai diukir menjadi bakul buah.', 'Mengukir'], ['Lobak diukir menjadi bunga.', 'Mengukir']];
// 2.6 · SP 2.6.6 kriteria (DSKP)
const APKRIT = ['Kecenderungan inovasi, kreativiti dan keaslian reka bentuk', 'Kandungan unsur simbolik, emosi, estetik dan penampilan', 'Kecenderungan fungsi dan praktikal', 'Kekuatan kualiti dan kebolehpasaran', 'Ergonomik'];

/* =================== QV: bank cara tanya =================== */
const QV = {
  defn: [
    ({ istilah }) => ({ q: `Apakah maksud <b>${istilah}</b>?` }),
    ({ istilah }) => ({ q: `Takrifkan <b>${istilah}</b>.` }),
    ({ istilah }) => ({ q: `Lengkapkan ayat: ${vcap(istilah)} ialah …` })
  ],
  bs: [
    ({ s, ok }) => ({ q: `Nyatakan sama ada pernyataan berikut betul atau salah.<br>"${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Betul atau salah? "${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Tandakan (✓) jika betul atau (✗) jika salah: "${s}"`, ans: ok ? '✓ Betul' : '✗ Salah' })
  ],
  kelas: [
    ({ x, pilih }) => ({ q: `Kelaskan <b>${x}</b> sebagai ${pilih}.` }),
    ({ x, pilih }) => ({ q: `<b>${x}</b>: ${pilih}?` }),
    ({ x, pilih }) => ({ q: `Nyatakan sama ada <b>${apLow(x)}</b> ialah ${pilih}.` })
  ],
  fungsi: [
    ({ k, ctx }) => ({ q: `Nyatakan fungsi <b>${apLow(k)}</b>${ctx}.` }),
    ({ k, ctx }) => ({ q: `Apakah fungsi ${apLow(k)}${ctx}?` }),
    ({ f, ctx }) => ({ q: `Komponen manakah yang berfungsi untuk <i>${f}</i>${ctx}?`, tanya: 1 })
  ],
  banding: [
    ({ k }) => ({ q: `Banding beza teknologi pembuatan konvensional dengan moden dari segi <b>${k}</b>.` }),
    ({ k }) => ({ q: `Bagi pembuatan gasing, bezakan kaedah konvensional dan moden berdasarkan <b>${k}</b>.` }),
    ({ k }) => ({ q: `Lengkapkan jadual banding beza: <b>${vcap(k)}</b> · Konvensional: ____ · Moden: ____` })
  ],
  gear: [
    ({ a, b, n }) => ({ q: `Gear pemacu ${a} gigi memacu gear ${b} gigi. Jika gear pemacu berpusing ${n} kali, berapa kali gear dipacu berpusing?` }),
    ({ a, b, n }) => ({ q: `Rajah menunjukkan gear pemacu (${a} gigi) dan gear dipacu (${b} gigi). Hitung bilangan pusingan gear dipacu apabila gear pemacu berpusing ${n} kali.` }),
    ({ a, b, n }) => ({ q: `Sebuah mainan menggunakan dua gear bertaut: ${a} gigi (pemacu) dan ${b} gigi (dipacu). Pemacu berpusing ${n} kali. Nyatakan bilangan pusingan dan arah gear dipacu.` })
  ],
  arus: [
    ({ alat, V, P }) => ({ q: `Plat nama ${apLow(alat)} menunjukkan ${V} V, ${P} W. Hitung arus yang mengalir.` }),
    ({ alat, V, P }) => ({ q: `Berdasarkan plat nama dalam rajah, hitung arus (I) bagi ${apLow(alat)} itu.` }),
    ({ alat, V, P }) => ({ q: `${alat} berkuasa ${P} W disambung kepada bekalan ${V} V. Berapakah arusnya?` })
  ],
  kod: [
    ({ amb, b }) => ({ q: `Dalam aturcara pada rajah, nilai ambang ialah ${amb}. Bacaan penderia ialah ${b}. Adakah LED menyala?` }),
    ({ amb, b }) => ({ q: `Aturcara: <code>if (bacaan &lt; ${amb})</code> LED HIGH, jika tidak LED LOW. Apakah keadaan LED jika bacaan = ${b}?` }),
    ({ amb, b }) => ({ q: `Penderia cahaya memberi bacaan ${b}. Dengan ambang ${amb}, nyatakan sama ada LED nyala atau padam dan terangkan.` })
  ]
};

/* =================== pembina soalan (r = apRG atau apRW; i = indeks tetap untuk Lembaran) =================== */
const AP = {};
AP.defn = (r, keys, i) => { const [ist, df, sp] = APDEF[apAt(r, keys, i)]; return GEN_LQ('defn', { istilah: ist, ans: vcap(df) + '.', work: [`Rujukan: nota DSKP SP ${sp}.`] }); };
AP.bs = (r, bank, i) => { const [s, ok, w] = apAt(r, bank, i); return GEN_LQ('bs', { s, ok, ans: ok ? 'Betul' : 'Salah', work: [w] }); };
AP.kelas = (r, bank, pilih, i, fig, why) => { const [x, k] = apAt(r, bank, i); return GEN_LQ('kelas', { x, pilih, ans: k, work: [why ? why(x, k) : `${x}: ${apLow(k)}.`] }, fig ? { fig } : {}); };
AP.fungsi = (r, bank, ctx, i, fig) => {
  const [k, f] = apAt(r, bank, i), v = vq('fungsi', { k, f, ctx, ans: '', work: [] }), tanya = /manakah/.test(v.q);
  return Object.assign({ q: v.q, ans: tanya ? k : vcap(f) + '.', work: [`${k}: ${f}.`] }, fig ? { fig } : {});
};

/* ---------- 2.1 Teknologi Pembuatan ---------- */
const APBS1 = [
  ['Teknologi pembuatan ialah menghasilkan produk dengan menggunakan mesin atau alatan tangan.', 1, 'Takrif DSKP SP 2.1.1.'],
  ['Teknologi pembuatan produk terdiri daripada konvensional dan moden.', 1, 'Dua jenis teknologi pembuatan (DSKP).'],
  ['Hasil pembuatan moden tidak seragam.', 0, 'Hasil moden seragam; hasil konvensional tidak seragam.'],
  ['Estetika pembuatan konvensional adalah tinggi.', 1, 'Jadual DSKP: estetika konvensional tinggi, moden terhad.'],
  ['Kuantiti pembuatan konvensional tidak terhad.', 0, 'Kuantiti konvensional terhad; moden tidak terhad.'],
  ['Pencetak 3D ialah contoh kaedah konvensional.', 0, 'Pen 3D dan pencetak 3D ialah kaedah moden.'],
  ['Epoxy perlu dicampur dengan pengeras (hardener).', 1, 'Epoxy bertindak sebagai glu dan perlu dicampur dengan pengeras.'],
  ['Model terbahagi kepada model statik dan model berfungsi.', 1, 'Catatan DSKP SP 2.1.7.'],
  ['Zink boleh digunakan sebagai bahan membuat acuan.', 1, 'Bahan acuan: tanah liat, kayu, zink dan POP.']
];
// SP 2.1.3
AP.banding = (r, i) => { const [k, a, b] = apAt(r, APBANDING, i); return GEN_LQ('banding', { k, ans: `Konvensional: ${a}. Moden: ${b}.`, work: ['Jadual banding beza pembuatan gasing dalam DSKP SP 2.1.3.'] }); };
// SP 2.1.4 – 2.1.5
AP.lakar = (r, i) => {
  const j = i == null ? r.i(0, 3) : i % 4, hilang = APLAKAR[j], ada = APLAKAR.filter(x => x !== hilang);
  return { q: `Sebuah lakaran model 3D hanya mengandungi maklumat <b>${apDan(ada)}</b>. Analisis lakaran itu: maklumat apakah yang tiada?`, ans: vcap(hilang) + '.', work: ['Lakaran 3D bermaklumat mesti lengkap dari segi prinsip, elemen, bahan dan ukuran (SP 2.1.4, TP3).'] };
};
// SP 2.1.2
AP.proses = r => {
  const K = ['lakar reka bentuk gasing', 'ukur dan tanda pada kayu', 'potong kayu dengan gergaji', 'ukir bentuk dengan alat tangan', 'lelas dan buat kemasan'];
  let o; do o = apShuf(r, [0, 1, 2, 3, 4]); while (o.every((v, k) => v === k));
  return { q: `Susun langkah pembuatan gasing secara konvensional (contoh guru): ${o.map((k, j) => `(${'abcde'[j]}) ${K[k]}`).join('; ')}.`, ans: [0, 1, 2, 3, 4].map(k => `(${'abcde'[o.indexOf(k)]})`).join(' → '), work: [K.map(vcap).join(' → ') + '.'] };
};
AP.k21 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Sekolah perlu 500 biji gasing yang sama saiz dalam masa seminggu. Cadangkan teknologi pembuatan yang sesuai dan justifikasikan berdasarkan tiga kriteria banding beza DSKP.', ans: 'Teknologi moden. Masa: singkat. Hasil: seragam. Kuantiti: tidak terhad.', work: ['Kaedah konvensional mengambil masa lama, hasilnya tidak seragam dan kuantitinya terhad.'] };
  if (j === 1) return { q: 'Terangkan langkah membuat model 3D gasing menggunakan acuan, bermula dengan lakaran hingga laporan projek.', ans: 'Lakar model 3D bermaklumat → buat acuan (tanah liat / kayu / zink / POP) dengan alat ukiran tangan → tuang bahan model (POP / lilin / epoxy + pengeras) → buat kemasan → nilai model → laporan projek.', work: ['Cadangan Aktiviti DSKP 2.1: tunjuk cara membuat acuan, menghasilkan model dan laporan projek.'] };
  return { q: 'Lakar model 3D gasing yang bermaklumat. Labelkan prinsip, elemen, bahan dan ukuran.', ans: 'Lakaran gasing dengan ukuran (contoh: Ø 70 mm, tinggi 90 mm), bahan (kayu, paksi besi), elemen (bentuk kon) dan prinsip (keseimbangan, simetri).', work: ['TP3: lakaran dengan maklumat lengkap.'], fig: apSvg('0 0 420 260', `<rect x="10" y="10" width="400" height="240" rx="14" fill="none" style="stroke:var(--mu)" stroke-width="2" stroke-dasharray="8 7"/>` + apT(210, 236, 'Ruang lakaran', 'mu', 14, 'middle', 600), 'Ruang lakaran'), kind: 'lukis' };
};

/* ---------- 2.2 Reka Bentuk Mekanikal ---------- */
const APBS2 = [
  ['Reka bentuk mekanikal ialah proses kawalan dan pemindahan tenaga melalui pergerakan mekanikal.', 1, 'Takrif DSKP SP 2.2.1.'],
  ['Galas (ball bearing) digunakan untuk mengurangkan geseran pada paksi.', 1, 'Galas membolehkan roda berputar licin.'],
  ['Bindu (chuck) digunakan untuk mengangkat bidai.', 0, 'Bidai menggunakan takal; bindu mencengkam mata alat.'],
  ['Dua gear yang bertaut berpusing pada arah yang sama.', 0, 'Gear bertaut berpusing pada arah bertentangan.'],
  ['Tingkap nako dan bidai ialah contoh produk reka bentuk mekanikal.', 1, 'Contoh produk dalam nota DSKP.'],
  ['Sesondol (cam) menukar putaran kepada gerakan naik dan turun.', 1, 'Sesondol menolak pengikut naik dan turun.'],
  ['Takal dan tali sawat tidak boleh tergelincir.', 0, 'Kelemahan tali sawat: boleh tergelincir.'],
  ['Gear dan rantai perlu minyak pelincir.', 1, 'Kelemahan rantai: bising, perlu minyak pelincir, boleh berkarat.']
];
AP.nama = (r, i) => { const [bm, en] = apAt(r, APKOMP.slice(1), i); return { q: `Apakah nama komponen mekanikal <i>${en}</i> dalam Bahasa Melayu?`, ans: bm, work: [`${bm} (${en}) disenaraikan dalam nota DSKP SP 2.2.1.`] }; };
AP.kompf = (r, i) => { const [bm, , f] = apAt(r, APKOMP, i); return AP.fungsi(r, [[bm, f]], ' dalam sistem mekanikal', 0, apFigIkon('mekanikal')); };
// SP 2.2.2 nisbah gear (pengayaan guru)
AP.gear = (r, i) => {
  const P = [[20, 40], [40, 20], [10, 30], [30, 10], [20, 60], [60, 20], [40, 10], [15, 30], [30, 15], [12, 36]];
  const [a, b] = apAt(r, P, i); let n = r.i(1, 6); while ((n * a) % b) n++;
  const m = n * a / b;
  return GEN_LQ('gear', { a, b, n, ans: `${m} kali, arah bertentangan`, work: [`Pusingan dipacu = pusingan pemacu × (gigi pemacu ÷ gigi dipacu) = ${n} × ${a} ÷ ${b} = ${m}.`, 'Dua gear yang bertaut berpusing pada arah bertentangan.'] }, { fig: apFigGear(a, b) });
};
// SP 2.2.4
AP.sesuai = (r, i) => { const [s, k, w] = apAt(r, APSEN, i); return { q: `${s} Pilih komponen mekanikal yang paling sesuai dan justifikasikan.`, ans: `${k}. ${w}`, work: ['Justifikasi menerangkan kenapa komponen itu sesuai dengan keperluan produk.'] }; };
// SP 2.2.5
AP.kuat = (r, i) => {
  const L = [['kekuatan sistem gear dan rantai', 'Tidak tergelincir, kuat untuk beban berat dan tahan lama.'], ['kelemahan sistem gear dan rantai', 'Bising, perlu minyak pelincir dan boleh berkarat.'],
    ['kekuatan sistem takal dan tali sawat', 'Senyap, ringan, murah dan tidak perlu minyak pelincir.'], ['kelemahan sistem takal dan tali sawat', 'Boleh tergelincir; tali haus dan longgar lama-kelamaan.']];
  const [k, a] = apAt(r, L, i); return { q: `Nyatakan dua ${k}.`, ans: a, work: ['Jadual rumusan kekuatan dan kelemahan (contoh guru, SP 2.2.5).'] };
};
AP.k22 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Terangkan bagaimana sistem mekanikal basikal memindahkan tenaga daripada kaki penunggang kepada roda. Namakan komponen yang terlibat.', ans: 'Kaki → pedal → engkol (tolakan menjadi pusingan) → gear depan → rantai → gear belakang → roda. Galas pada hab roda mengurangkan geseran.', work: ['SP 2.2.2: menjelaskan bagaimana sistem mekanikal berfungsi pada produk yang dipilih.'] };
  if (j === 1) return { q: 'Basikal satu gear sangat berat dikayuh ketika mendaki bukit. Cadangkan penambahbaikan sistem mekanikalnya dan terangkan cara ia menyelesaikan masalah.', ans: 'Tambah beberapa gear belakang berlainan saiz. Gear besar dipilih semasa mendaki (lebih ringan dikayuh), gear kecil di jalan rata (lebih laju).', work: ['Contoh guru untuk SP 2.2.6. Cadangan datang daripada pandangan murid.'] };
  return { q: 'Lakar gear dalam bentuk 3D (isometri). Tunjukkan lubang paksi, label dan anak panah arah putaran.', ans: 'Lakaran isometri gear: paksi 30°, elips atas dan bawah, gigi di sekeliling elips, lubang paksi di tengah, label dan anak panah arah putaran.', work: ['SP 2.2.3: lakaran 3D komponen sistem mekanikal.'], fig: apSvg('0 0 420 260', `<rect x="10" y="10" width="400" height="240" rx="14" fill="none" style="stroke:var(--mu)" stroke-width="2" stroke-dasharray="8 7"/>` + apT(210, 236, 'Ruang lakaran', 'mu', 14, 'middle', 600), 'Ruang lakaran'), kind: 'lukis' };
};

/* ---------- 2.3 Reka Bentuk Elektrik ---------- */
const APBS3 = [
  ['Elemen elektrik ialah sumber, medium, beban dan kawalan.', 1, 'DSKP SP 2.3.2.'],
  ['Arus terus (AT) mengalir dalam satu arah sahaja.', 1, 'Arah arus AU pula berubah-ubah berulang kali.'],
  ['Kalkulator menggunakan arus ulang alik.', 0, 'Kalkulator menggunakan sel / bateri, iaitu AT.'],
  ['Dalam litar selari, jika satu mentol dicabut, mentol lain masih menyala.', 1, 'Setiap mentol ada laluan sendiri.'],
  ['Dalam litar siri, jika satu mentol dicabut, mentol lain masih menyala.', 0, 'Dalam litar siri, laluan terputus dan semua mentol padam.'],
  ['Tenaga boleh diperbaharui dijana daripada cahaya matahari, angin dan hujan.', 1, 'Catatan DSKP SP 2.3.3.'],
  ['Ujian rintangan dengan meter pelbagai dibuat semasa peralatan bersambung dengan bekalan.', 0, 'Ujian rintangan hanya pada litar tanpa bekalan.'],
  ['Unit bagi rintangan ialah ohm (Ω).', 1, 'V: volt, I: ampere, R: ohm, P: watt.']
];
// SP 2.3.7: V = 240 V; I = P ÷ V (nilai plat nama contoh)
AP.arus = (r, i) => {
  const I = i == null ? r.i(1, 10) : (i % 10) + 1, V = 240, P = V * I, alat = apAt(r, APALAT, i);
  return GEN_LQ('arus', { alat, V, P, ans: `${I} A`, work: ['P = V × I, jadi I = P ÷ V.', `I = ${P} ÷ ${V} = ${I} A.`] }, { fig: apFigPlat(alat, V, P) });
};
AP.rintang = (r, i) => {
  const L = [[12, 2], [12, 3], [6, 2], [9, 3], [12, 4], [24, 4], [24, 6], [6, 3], [240, 5], [240, 8]], [V, I] = apAt(r, L, i), R = V / I;
  return { q: `Voltan merentasi satu beban ialah ${V} V dan arus yang mengalir ialah ${I} A. Hitung rintangan beban itu.`, ans: `${R} Ω`, work: ['V = I × R, jadi R = V ÷ I.', `R = ${V} ÷ ${I} = ${R} Ω.`] };
};
// SP 2.3.6 (model mentol sama, bateri ideal: pemerhatian dek)
const APLITAR = [['siri', 'Satu mentol dalam litar siri dicabut. Apakah yang berlaku kepada mentol lain? Terangkan.', 'Semua mentol padam kerana laluan arus terputus (hanya satu laluan).'],
  ['selari', 'Satu mentol dalam litar selari dicabut. Apakah yang berlaku kepada mentol lain? Terangkan.', 'Mentol lain kekal menyala kerana setiap mentol ada laluan sendiri.'],
  ['sirisel', 'Dalam litar siri-selari pada rajah, mentol yang bersiri dengan bateri dicabut. Apakah yang berlaku?', 'Semua mentol padam kerana arus jumlah melalui mentol itu.'],
  ['siri', 'Nyatakan satu kekuatan dan satu kelemahan litar siri.', 'Kekuatan: mudah disambung dan guna wayar sedikit. Kelemahan: satu beban rosak, semua terhenti; mentol semakin malap.'],
  ['selari', 'Nyatakan satu kekuatan dan satu kelemahan litar selari.', 'Kekuatan: setiap beban dapat voltan penuh; satu rosak, yang lain berfungsi. Kelemahan: lebih banyak wayar; bateri cepat habis.']];
AP.litar = (r, i) => { const [j, q, a] = apAt(r, APLITAR, i); return { q, ans: a, work: ['Hasil sambungan litar (SP 2.3.6). Kekuatan dan kelemahan: cadangan guru.'], fig: apFigLitar(j) }; };
// SP 2.3.10
AP.meter = (r, i) => { const [b, k] = apAt(r, APMETER, i); return { q: `Meter pelbagai menunjukkan bacaan <b>${b}</b>. Apakah kesalahan litar yang dikesan?`, ans: k, work: ['≈ 0 Ω: litar pintas · OL: litar buka · tanda negatif pada voltan: salah kekutuban.'] }; };
AP.istilah = (r, i) => { const [k, f] = apAt(r, APISTILAH, i); return { q: `Namakan istilah kendalian litar ini: <i>${f}</i>.`, ans: k, work: ['Istilah DSKP SP 2.3.8; huraian penerangan guru.'] }; };
AP.k23 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) { const I = i == null ? r.i(2, 10) : [4, 5, 8][Math.floor(i / 3) % 3], P = 240 * I, R = 240 / I; return { q: `Plat nama sebuah cerek elektrik: 240 V, ${P} W.<br>(a) Hitung arus yang mengalir.<br>(b) Hitung rintangan elemen pemanas.<br>(c) Nyatakan jenis arus bekalannya.`, ans: `(a) ${I} A (b) ${+R.toFixed(2)} Ω (c) Arus ulang alik (AU).`, work: [`I = P ÷ V = ${P} ÷ 240 = ${I} A.`, `R = V ÷ I = 240 ÷ ${I} = ${+R.toFixed(2)} Ω.`], fig: apFigPlat('Cerek elektrik', 240, P) }; }
  if (j === 1) return { q: 'Huraikan langkah menguji keterusan elemen seterika dengan meter pelbagai dan cara mentafsir bacaannya.', ans: 'Cabut seterika daripada soket → laras dail ke Ω → sentuh kedua-dua probe (≈ 0 Ω) → letak probe pada dua pin palam → baca nilai. Ada bacaan rintangan: litar bersambung (keterusan). OL: litar buka (elemen putus).', work: ['SP 2.3.9 – 2.3.11.'] };
  return { q: 'Anda mereka bentuk lampu bilik rumah supaya setiap lampu boleh terus menyala walaupun satu lampu rosak. Pilih jenis litar dan justifikasikan berbanding litar siri.', ans: 'Litar selari. Setiap lampu ada laluan sendiri dan mendapat voltan penuh, jadi satu lampu rosak tidak memadamkan yang lain. Dalam litar siri, satu rosak, semua padam.', work: ['SP 2.3.6, TP4.'] };
};

/* ---------- 2.4 Reka Bentuk Elektronik ---------- */
const APBS4 = [
  ['Mikropengawal ialah peranti kawalan dalam satu cip.', 1, 'Takrif DSKP SP 2.4.1.'],
  ['Mikropemproses tidak memerlukan cip sokongan seperti RAM dan ROM.', 0, 'Mikropemproses bekerja bersama cip sokongan seperti RAM dan ROM.'],
  ['Aturcara boleh ditulis menggunakan note pad atau terus dari telefon pintar.', 1, 'Catatan DSKP SP 2.4.2.'],
  ['Penderia cahaya ialah peranti output.', 0, 'Penderia cahaya mengesan keadaan: peranti input.'],
  ['Perintang dipasang bersama LED untuk menghadkan arus.', 1, 'Perintang melindungi LED daripada arus berlebihan.'],
  ['Pembaz ialah peranti output.', 1, 'Pembaz menghasilkan bunyi.'],
  ['Langkah membaca penderia hanya perlu dibuat sekali.', 0, 'Penderia perlu dibaca berterusan, jadi langkah itu berulang.']
];
// SP 2.4.5 – 2.4.6 (aturcara contoh guru)
AP.kod = (r, i) => {
  const amb = apAt(r, [300, 400, 500, 600, 700], i); let b = i == null ? r.i(0, 1023) : wri(0, 1023); if (b === amb) b++;
  const on = b < amb;
  return GEN_LQ('kod', { amb, b, ans: on ? 'LED menyala' : 'LED padam', work: [`Syarat: bacaan < ${amb}. ${b} ${on ? '<' : '≥'} ${amb}, jadi syarat ${on ? 'benar' : 'palsu'}.`, on ? 'digitalWrite(13, HIGH) dijalankan.' : 'Bahagian else dijalankan: digitalWrite(13, LOW).'] }, { fig: apFigKod(amb) });
};
AP.susun4 = r => {
  let o; do o = apShuf(r, [0, 1, 2, 3, 4]); while (o.every((v, k) => v === k));
  return { q: `Susun pseudokod lampu automatik mengikut urutan yang betul: ${o.map((k, j) => `(${'abcde'[j]}) ${apLow(APPSEUDO[k])}`).join('; ')}.`, ans: [0, 1, 2, 3, 4].map(k => `(${'abcde'[o.indexOf(k)]})`).join(' → '), work: [APPSEUDO.join(' → ') + '.'] };
};
AP.baik = (r, i) => { const [m, c] = apAt(r, APBAIK, i); return { q: `Masalah semasa ujian: <i>${m}</i> Cadangkan satu penambahbaikan.`, ans: c, work: ['SP 2.4.7: penambahbaikan litar dan aturcara (contoh guru).'] }; };
AP.k24 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Ambang dalam aturcara lampu automatik dinaikkan daripada 400 kepada 700. Analisis kesan perubahan ini terhadap bila LED menyala.', ans: 'LED kini menyala apabila bacaan kurang daripada 700, iaitu lebih awal (dalam keadaan yang kurang gelap). Bacaan antara 400 hingga 699 kini menyalakan LED.', work: ['Semakin terang, semakin tinggi bacaan (litar contoh).', 'Syarat: bacaan < ambang → LED HIGH.'], fig: apFigKod(700) };
  if (j === 1) return { q: 'Bilik sudah gelap tetapi LED masih padam. Senaraikan tiga perkara yang perlu disemak dan susun mengikut keutamaan.', ans: 'Arah kaki LED (polariti), sambungan wayar dan perintang, aturcara dimuat naik tanpa ralat.', work: ['Senarai semak ujian SP 2.4.6 (contoh guru).'] };
  return { q: 'Lakar litar lampu automatik: mikropengawal, penderia cahaya di pin A0, LED bersama perintang di pin 13 dan sambungan GND. Labelkan setiap peranti.', ans: 'Lakaran: LDR → A0 (input), LED + perintang 220 Ω → pin 13 (output), semua peranti ke GND.', work: ['SP 2.4.3 – 2.4.4.'], fig: apSvg('0 0 420 260', `<rect x="10" y="10" width="400" height="240" rx="14" fill="none" style="stroke:var(--mu)" stroke-width="2" stroke-dasharray="8 7"/>` + apT(210, 236, 'Ruang lakaran', 'mu', 14, 'middle', 600), 'Ruang lakaran'), kind: 'lukis' };
};

/* ---------- 2.5 Reka Bentuk Sistem Akuaponik ---------- */
const APBS5 = [
  ['Akuaponik menggabungkan sistem akuakultur dengan sistem hidroponik.', 1, 'Takrif DSKP SP 2.5.1.'],
  ['Pam merupakan komponen utama dalam akuaponik.', 1, 'Catatan DSKP SP 2.5.3.'],
  ['Hidroponik ialah menanam tumbuhan di dalam tanah.', 0, 'Hidroponik: menanam tumbuhan tanpa tanah menggunakan air bernutrien.'],
  ['Dalam akuaponik, najis ikan menjadi nutrien untuk tumbuhan.', 1, 'Bakteria menukar najis kepada nutrien.'],
  ['Memasukkan ikan sebanyak mungkin menjadikan sistem lebih efisien.', 0, 'Terlalu banyak najis; air kotor dan ikan stres. Ikan dan tanaman perlu seimbang.'],
  ['Urbankit ialah contoh sistem akuaponik komersial.', 1, 'Catatan DSKP SP 2.5.1.'],
  ['Air dalam sistem akuaponik perlu ditukar setiap hari.', 0, 'Air dikitar semula, jadi lebih jimat air.']
];
// SP 2.5.1 (kitaran: penerangan guru)
AP.kitar = (r, i) => { const h = i == null ? r.i(0, 4) : i % 5; return { q: `Rajah menunjukkan kitaran sistem akuaponik. Nyatakan langkah ${h + 1} yang ditanda ?.`, ans: APKITAR[h] + '.', work: ['Urutan: ' + APKITAR.map(apLow).join(' → ') + '.'], fig: apFigKitar(h), figAns: apFigKitar(-1) }; };
AP.keleb = (r, i) => { const [k, w] = apAt(r, APKELEB, i); return { q: `Terangkan kelebihan reka bentuk akuaponik dari segi <b>${apLow(k)}</b>.`, ans: vcap(w) + '.', work: ['SP 2.5.2 (senarai kelebihan: contoh guru).'] }; };
AP.efis = (r, i) => { const [s, y] = apAt(r, APEFIS, i); return { q: `Cadangan penambahbaikan: <i>${s}</i>. Adakah cadangan ini menjadikan sistem lebih efisien? Terangkan.`, ans: y ? 'Ya, lebih efisien.' : 'Tidak, kurang efisien.', work: [y ? 'Cadangan ini menjimatkan tenaga, masa atau ruang.' : 'Cadangan ini mengganggu keseimbangan atau aliran air sistem.'] }; };
AP.k25 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Pam dalam sistem akuaponik sekolah rosak dan berhenti. Ramalkan kesannya kepada ikan dan tumbuhan, dan cadangkan satu cara mengelakkan masalah ini.', ans: 'Tumbuhan tidak mendapat air bernutrien dan layu; air tangki semakin kotor dan ikan terjejas. Cadangan: pam simpanan atau pemeriksaan berkala.', work: ['DSKP: pam merupakan komponen utama dalam akuaponik.'] };
  if (j === 1) return { q: 'Analisis reka bentuk akuaponik yang mempunyai terlalu banyak ikan tetapi kawasan tanaman yang kecil. Apakah masalahnya dan bagaimana membaikinya?', ans: 'Najis terlalu banyak untuk diserap tumbuhan; air kotor dan ikan stres. Kurangkan ikan atau besarkan kawasan tanaman supaya seimbang.', work: ['SP 2.5.5: menganalisis lakaran reka bentuk baharu (simulasi kualitatif guru).'] };
  return { q: 'Lakar reka bentuk baharu sistem akuaponik bermaklumat. Sertakan label komponen, ukuran, bahan, arah aliran air serta tajuk dan pandangan.', ans: 'Lakaran dengan tangki ikan, pam, paip, bekas tanaman dan media, ukuran (cm), bahan, anak panah aliran air, tajuk dan pandangan.', work: ['SP 2.5.4, TP3.'], fig: apSvg('0 0 420 260', `<rect x="10" y="10" width="400" height="240" rx="14" fill="none" style="stroke:var(--mu)" stroke-width="2" stroke-dasharray="8 7"/>` + apT(210, 236, 'Ruang lakaran', 'mu', 14, 'middle', 600), 'Ruang lakaran'), kind: 'lukis' };
};

/* ---------- 2.6 Reka Bentuk Makanan ---------- */
const APBS6 = [
  ['Reka bentuk makanan melibatkan inovasi dan kreativiti.', 1, 'Takrif DSKP SP 2.6.1.'],
  ['Reka bentuk makanan tidak berubah mengikut trend.', 0, 'DSKP: reka bentuk makanan berubah mengikut trend.'],
  ['Perkakasan ialah peralatan yang digunakan untuk memudahkan sesuatu kerja.', 1, 'Takrif DSKP SP 2.6.3.'],
  ['Ergonomik ialah salah satu kriteria penilaian reka bentuk makanan.', 1, 'Lima kriteria DSKP SP 2.6.6.'],
  ['Reka bentuk makanan boleh melanggar tatasusila asalkan menarik.', 0, 'Nilai murni DSKP: reka bentuk tidak melanggar tatasusila.'],
  ['Budaya mempengaruhi reka bentuk makanan.', 1, 'Faktor: permintaan, budaya, sosial, tempat, situasi, trend.'],
  ['Harga ialah sebahagian daripada takrif reka bentuk makanan.', 0, 'Takrif: merealisasikan idea kepada bentuk makanan yang melibatkan inovasi dan kreativiti.']
];
AP.krit = (r, i) => { const j = i == null ? r.i(0, 4) : i % 5; return { q: `Nyatakan kriteria penilaian reka bentuk makanan nombor ${j + 1} dalam DSKP${j ? ` selepas "${apLow(APKRIT[j - 1])}"` : ''}.`, ans: APKRIT[j] + '.', work: ['Kriteria DSKP SP 2.6.6: ' + APKRIT.map(apLow).join('; ') + '.'] }; };
AP.teknik = (r, i) => { const [s, k] = apAt(r, APTEKNIK, i); return { q: `<i>${s}</i> Apakah teknik reka bentuk makanan yang digunakan?`, ans: k, work: ['Teknik dalam Cadangan Aktiviti DSKP 2.6: memotong, membentuk dan mengukir.'] }; };
AP.k26 = (r, i) => {
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Anda menghasilkan kek cawan bertema Hari Malaysia untuk dijual. Huraikan langkah dari lakaran hingga jualan dan nyatakan satu nilai murni yang perlu dijaga.', ans: 'Lakar → potong / bentuk / ukir → hias dan hidang → bungkus → label → pamer → jual. Nilai murni: reka bentuk tidak melanggar tatasusila.', work: ['Cadangan Aktiviti DSKP 2.6 dan nilai murni.'] };
  if (j === 1) return { q: 'Nilai hasil reka bentuk makanan rakan anda menggunakan lima kriteria DSKP. Bagi setiap kriteria, nyatakan satu soalan yang boleh ditanya oleh juri.', ans: 'Inovasi/kreativiti/keaslian: adakah idea ini baharu? · Simbolik/emosi/estetik/penampilan: adakah menarik dan bermakna? · Fungsi dan praktikal: mudah dimakan / dibawa? · Kualiti dan kebolehpasaran: boleh dijual? · Ergonomik: selesa dipegang dan dimakan?', work: ['SP 2.6.6.'] };
  return { q: 'Lakar reka bentuk hidangan nasi lemak. Justifikasikan pemilihan dua elemen dan satu prinsip reka bentuk dalam jadual.', ans: 'Contoh: warna (timun hijau, sambal merah: kontras menonjol), bentuk (nasi kubah: titik fokus), prinsip keseimbangan (susunan tidak berat sebelah).', work: ['SP 2.6.4. Elemen dan prinsip: pilihan guru (DSKP tidak menyenaraikan).'], fig: apSvg('0 0 420 260', `<rect x="10" y="10" width="400" height="240" rx="14" fill="none" style="stroke:var(--mu)" stroke-width="2" stroke-dasharray="8 7"/>` + apT(210, 236, 'Ruang lakaran', 'mu', 14, 'middle', 600), 'Ruang lakaran'), kind: 'lukis' };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '2.1': {
    m: [() => AP.defn(apRG, ['tp', 'epoxy', 'estatik', 'eplat']),                                   // SP 2.1.1, 2.1.8
      () => AP.kelas(apRG, APKAEDAH, 'konvensional atau moden'),                                    // SP 2.1.1 – 2.1.2
      () => AP.kelas(apRG, APBAHAN, 'bahan acuan atau bahan model'),                                // SP 2.1.6 – 2.1.7
      () => AP.bs(apRG, APBS1)],                                                                   // SP 2.1.1 – 2.1.8
    s: [() => AP.banding(apRG), () => AP.lakar(apRG), () => AP.proses(apRG)],                       // SP 2.1.3, 2.1.5, 2.1.2
    k: [() => AP.k21(apRG)]                                                                        // SP 2.1.3, 2.1.4, 2.1.6 – 2.1.10
  },
  '2.2': {
    m: [() => AP.defn(apRG, ['rbm']), () => AP.nama(apRG), () => AP.kompf(apRG), () => AP.bs(apRG, APBS2)],   // SP 2.2.1
    s: [() => AP.gear(apRG), () => AP.sesuai(apRG), () => AP.kuat(apRG)],                           // SP 2.2.2, 2.2.4, 2.2.5
    k: [() => AP.k22(apRG)]                                                                        // SP 2.2.2, 2.2.3, 2.2.6
  },
  '2.3': {
    m: [() => AP.kelas(apRG, APELEMEN, 'sumber, medium, beban atau kawalan', null, apFigIkon('elektrik'), (x, k) => `${k}: ${APELFN[k]}.`),   // SP 2.3.2
      () => AP.kelas(apRG, APAUAT, 'peralatan arus ulang alik (AU) atau arus terus (AT)', null, apFigIkon('elektrik'), (x, k) => `${x} menggunakan ${APAUN[k]}.`),   // SP 2.3.4
      () => AP.bs(apRG, APBS3), () => AP.defn(apRG, ['tbd'])],                                     // SP 2.3.1 – 2.3.10, 2.3.3
    s: [() => AP.arus(apRG), () => AP.rintang(apRG), () => AP.litar(apRG), () => AP.meter(apRG), () => AP.istilah(apRG)],   // SP 2.3.7, 2.3.6, 2.3.10, 2.3.8
    k: [() => AP.k23(apRG)]                                                                        // SP 2.3.7, 2.3.11, 2.3.6
  },
  '2.4': {
    m: [() => AP.defn(apRG, ['mpw', 'mpp']),                                                       // SP 2.4.1
      () => AP.kelas(apRG, APPERANTI.map(x => [x[0], x[1]]), 'peranti input atau peranti output', null, apFigIkon('elektronik'), (x, k) => `${x} ${APPERANTI.find(y => y[0] === x)[2]}.`),   // SP 2.4.3
      () => AP.bs(apRG, APBS4), () => AP.fungsi(apRG, APPAPAN, ' pada papan mikropengawal', null, apFigIkon('elektronik'))],   // SP 2.4.2
    s: [() => AP.kod(apRG), () => AP.susun4(apRG), () => AP.baik(apRG)],                            // SP 2.4.5, 2.4.6, 2.4.7
    k: [() => AP.k24(apRG)]                                                                        // SP 2.4.3 – 2.4.6
  },
  '2.5': {
    m: [() => AP.defn(apRG, ['akp']), () => AP.bs(apRG, APBS5),                                    // SP 2.5.1
      () => AP.fungsi(apRG, APAKOMP, ' dalam sistem akuaponik', null, apFigIkon('akuaponik'))],     // SP 2.5.3
    s: [() => AP.kitar(apRG), () => AP.keleb(apRG), () => AP.efis(apRG)],                           // SP 2.5.1, 2.5.2, 2.5.8
    k: [() => AP.k25(apRG)]                                                                        // SP 2.5.3 – 2.5.5
  },
  '2.6': {
    m: [() => AP.defn(apRG, ['rbmk', 'alat', 'perk']),                                             // SP 2.6.1, 2.6.3
      () => AP.kelas(apRG, APALATP, 'alat atau perkakasan', null, apFigIkon('makanan'), (x, k) => `${k}: ${APDEF[k === 'Alat' ? 'alat' : 'perk'][1]} (pengelasan cadangan guru).`),   // SP 2.6.3
      () => AP.bs(apRG, APBS6)],                                                                   // SP 2.6.1 – 2.6.6
    s: [() => AP.kelas(apRG, APFAKSIT, 'faktor permintaan, budaya, sosial, tempat, situasi atau trend', null, apFigIkon('makanan'), (x, k) => `Faktor: ${apLow(k)} (situasi: contoh guru).`),   // SP 2.6.2
      () => AP.teknik(apRG), () => AP.krit(apRG)],                                                 // SP 2.6.5, 2.6.6
    k: [() => AP.k26(apRG)]                                                                        // SP 2.6.4 – 2.6.6
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const apOff = {};
const apI = (g, i) => { if (apOff[g] == null || i === 0) apOff[g] = wri(0, 50); return i + apOff[g]; };
// 2.1
WG.defn21 = i => AP.defn(apRW, ['tp', 'epoxy', 'estatik', 'eplat'], i);                             // SP 2.1.1, 2.1.8
WG.kaedah = i => AP.kelas(apRW, APKAEDAH, 'konvensional atau moden', apI('kaedah', i));              // SP 2.1.1 – 2.1.2
WG.bahan = i => AP.kelas(apRW, APBAHAN, 'bahan acuan atau bahan model', apI('bahan', i));            // SP 2.1.6 – 2.1.7
WG.bs1 = i => AP.bs(apRW, APBS1, apI('bs1', i));                                                    // SP 2.1.1 – 2.1.8
WG.banding = i => AP.banding(apRW, apI('banding', i));                                              // SP 2.1.3
WG.lakar = i => AP.lakar(apRW, i);                                                                  // SP 2.1.4 – 2.1.5
WG.proses = () => AP.proses(apRW);                                                                  // SP 2.1.2
WG.k21 = i => AP.k21(apRW, i);                                                                      // SP 2.1.3 – 2.1.10
// 2.2
WG.defn22 = () => AP.defn(apRW, ['rbm'], 0);                                                        // SP 2.2.1
WG.nama = i => AP.nama(apRW, apI('nama', i));                                                       // SP 2.2.1
WG.kompf = i => AP.kompf(apRW, apI('kompf', i));                                                    // SP 2.2.1 – 2.2.2
WG.bs2 = i => AP.bs(apRW, APBS2, apI('bs2', i));                                                    // SP 2.2.1 – 2.2.5
WG.gear = i => AP.gear(apRW, apI('gear', i));                                                       // SP 2.2.2
WG.sesuai = i => AP.sesuai(apRW, i);                                                                // SP 2.2.4
WG.kuat = i => AP.kuat(apRW, i);                                                                    // SP 2.2.5
WG.k22 = i => AP.k22(apRW, i);                                                                      // SP 2.2.2, 2.2.3, 2.2.6
// 2.3
WG.elemen = i => AP.kelas(apRW, APELEMEN, 'sumber, medium, beban atau kawalan', apI('elemen', i), apFigIkon('elektrik'), (x, k) => `${k}: ${APELFN[k]}.`);   // SP 2.3.2
WG.auat = i => AP.kelas(apRW, APAUAT, 'peralatan arus ulang alik (AU) atau arus terus (AT)', apI('auat', i), apFigIkon('elektrik'), (x, k) => `${x} menggunakan ${APAUN[k]}.`);   // SP 2.3.4
WG.bs3 = i => AP.bs(apRW, APBS3, apI('bs3', i));                                                    // SP 2.3.1 – 2.3.10
WG.param = i => { const [n, s, u] = APPARAM[i % 4]; return { q: `Nyatakan simbol dan unit bagi parameter <b>${apLow(n)}</b>.`, ans: `Simbol ${s}, unit ${u}`, work: ['Kiraan parameter (watt, volt, ohm, amp) menentukan kuasa beban (SP 2.3.1).'] }; };   // SP 2.3.1
WG.arus = i => AP.arus(apRW, apI('arus', i));                                                       // SP 2.3.7
WG.rintang = i => AP.rintang(apRW, apI('rintang', i));                                              // SP 2.3.7
WG.litar = i => AP.litar(apRW, i);                                                                  // SP 2.3.6
WG.meter = i => AP.meter(apRW, i);                                                                  // SP 2.3.10
WG.istilah = i => AP.istilah(apRW, apI('istilah', i));                                              // SP 2.3.8
WG.k23 = i => AP.k23(apRW, i);                                                                      // SP 2.3.6 – 2.3.11
// 2.4
WG.defn24 = i => AP.defn(apRW, ['mpw', 'mpp'], i);                                                  // SP 2.4.1
WG.peranti = i => AP.kelas(apRW, APPERANTI.map(x => [x[0], x[1]]), 'peranti input atau peranti output', apI('peranti', i), apFigIkon('elektronik'), (x, k) => `${x} ${APPERANTI.find(y => y[0] === x)[2]}.`);   // SP 2.4.3
WG.bs4 = i => AP.bs(apRW, APBS4, apI('bs4', i));                                                    // SP 2.4.1 – 2.4.6
WG.papan = i => AP.fungsi(apRW, APPAPAN, ' pada papan mikropengawal', apI('papan', i), apFigIkon('elektronik'));   // SP 2.4.2
WG.kod = i => AP.kod(apRW, apI('kod', i));                                                          // SP 2.4.5
WG.susun4 = () => AP.susun4(apRW);                                                                  // SP 2.4.5
WG.baik = i => AP.baik(apRW, i);                                                                    // SP 2.4.7
WG.k24 = i => AP.k24(apRW, i);                                                                      // SP 2.4.3 – 2.4.6
// 2.5
WG.defn25 = () => AP.defn(apRW, ['akp'], 0);                                                        // SP 2.5.1
WG.bs5 = i => AP.bs(apRW, APBS5, apI('bs5', i));                                                    // SP 2.5.1 – 2.5.8
WG.akomp = i => AP.fungsi(apRW, APAKOMP, ' dalam sistem akuaponik', apI('akomp', i), apFigIkon('akuaponik'));   // SP 2.5.3
WG.lakap = i => { const j = i % 5; return { q: `Senaraikan maklumat yang perlu ada dalam lakaran reka bentuk sistem akuaponik yang bermaklumat. Nyatakan maklumat ke-${j + 1} dalam senarai: ${APLAKAP.map((x, k) => k === j ? '____' : x).join(', ')}.`, ans: vcap(APLAKAP[j]) + '.', work: ['SP 2.5.4 (senarai: contoh guru).'] }; };   // SP 2.5.4
WG.kitar = i => AP.kitar(apRW, apI('kitar', i));                                                    // SP 2.5.1
WG.keleb = i => AP.keleb(apRW, apI('keleb', i));                                                    // SP 2.5.2
WG.efis = i => AP.efis(apRW, apI('efis', i));                                                       // SP 2.5.8
WG.k25 = i => AP.k25(apRW, i);                                                                      // SP 2.5.3 – 2.5.5
// 2.6
WG.defn26 = i => AP.defn(apRW, ['rbmk', 'alat', 'perk'], i);                                        // SP 2.6.1, 2.6.3
WG.alatp = i => AP.kelas(apRW, APALATP, 'alat atau perkakasan', apI('alatp', i), apFigIkon('makanan'), (x, k) => `${k}: ${APDEF[k === 'Alat' ? 'alat' : 'perk'][1]} (pengelasan cadangan guru).`);   // SP 2.6.3
WG.bs6 = i => AP.bs(apRW, APBS6, apI('bs6', i));                                                    // SP 2.6.1 – 2.6.6
WG.faktor = i => AP.kelas(apRW, APFAKSIT, 'faktor permintaan, budaya, sosial, tempat, situasi atau trend', apI('faktor', i), apFigIkon('makanan'), (x, k) => `Faktor: ${apLow(k)} (situasi: contoh guru).`);   // SP 2.6.2
WG.teknik = i => AP.teknik(apRW, i);                                                                // SP 2.6.5
WG.krit = i => AP.krit(apRW, i);                                                                    // SP 2.6.6
WG.k26 = i => AP.k26(apRW, i);                                                                      // SP 2.6.4 – 2.6.6

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '2.1': [['m', 'defn21', 4], ['m', 'kaedah', 5], ['m', 'bahan', 5], ['m', 'bs1', 4], ['s', 'banding', 4], ['s', 'lakar', 3], ['s', 'proses', 2], ['k', 'k21', 3]],
  '2.2': [['m', 'defn22', 1], ['m', 'nama', 6], ['m', 'kompf', 6], ['m', 'bs2', 5], ['s', 'gear', 4], ['s', 'sesuai', 3], ['s', 'kuat', 2], ['k', 'k22', 3]],
  '2.3': [['m', 'elemen', 5], ['m', 'auat', 5], ['m', 'bs3', 4], ['m', 'param', 4], ['s', 'arus', 3], ['s', 'rintang', 2], ['s', 'litar', 2], ['s', 'meter', 1], ['s', 'istilah', 1], ['k', 'k23', 3]],
  '2.4': [['m', 'defn24', 2], ['m', 'peranti', 6], ['m', 'bs4', 5], ['m', 'papan', 5], ['s', 'kod', 4], ['s', 'susun4', 2], ['s', 'baik', 3], ['k', 'k24', 3]],
  '2.5': [['m', 'defn25', 1], ['m', 'bs5', 6], ['m', 'akomp', 6], ['m', 'lakap', 5], ['s', 'kitar', 4], ['s', 'keleb', 3], ['s', 'efis', 2], ['k', 'k25', 3]],
  '2.6': [['m', 'defn26', 3], ['m', 'alatp', 6], ['m', 'bs6', 5], ['m', 'faktor', 4], ['s', 'teknik', 4], ['s', 'krit', 5], ['k', 'k26', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function apOpts(ans, cands) { const w = shuffle([...new Set(cands.filter(x => x !== ans))]).slice(0, 3); const opts = shuffle([ans, ...w]); return { opts, c: opts.indexOf(ans) }; }
const apMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const CQGEN = {
  pembuatan: [                                                                                     // SP 2.1.1 – 2.1.8
    () => { const [x, k] = pick(APKAEDAH); return apMcq(`<i>${x}</i> ialah teknologi pembuatan …`, apFigIkon('pembuatan'), apOpts(k, ['Konvensional', 'Moden', 'Elektronik', 'Mekanikal'])); },
    () => { const [k, a, b] = pick(APBANDING), m = Math.random() < .5; return apMcq(`Dari segi <b>${k}</b>, pembuatan ${m ? 'moden' : 'konvensional'} …`, apFigIkon('pembuatan'), apOpts(vcap(m ? b : a), APBANDING.map(x => vcap(m ? x[2] : x[1])))); },
    () => { const [x, k] = pick(APBAHAN); return Math.random() < .5 ? apMcq(`${x} digunakan sebagai …`, apFigIkon('pembuatan'), apOpts(k, ['Bahan acuan', 'Bahan model', 'Alat ukiran', 'Bahan kemasan'])) : apMcq('Proses menyadur permukaan logam, contohnya sudu warna emas, ialah …', apFigIkon('pembuatan'), apOpts('Electroplating', ['Electroplating', 'Electrostatic', 'Tuangan', 'Lakaran'])); }
  ],
  mekanikal: [                                                                                     // SP 2.2.1 – 2.2.4
    () => { const [bm, en] = pick(APKOMP); return apMcq(`Komponen <i>${en}</i> dalam Bahasa Melayu ialah …`, apFigIkon('mekanikal'), apOpts(bm, APKOMP.map(x => x[0]))); },
    () => { const [s, k] = pick(APSEN); return apMcq(s + ' Komponen paling sesuai ialah …', apFigIkon('mekanikal'), apOpts(k, APKOMP.map(x => x[0]))); },
    () => { const P = [[20, 40, '½ pusingan'], [40, 20, '2 pusingan'], [10, 30, '⅓ pusingan'], [30, 10, '3 pusingan']], [a, b, m] = pick(P); return apMcq(`Gear pemacu ${a} gigi memacu gear ${b} gigi. Satu pusingan pemacu menghasilkan … gear dipacu.`, apFigGear(a, b), apOpts(m, P.map(x => x[2]))); }
  ],
  elektrik: [                                                                                      // SP 2.3.2 – 2.3.10
    () => { const [x, k] = pick(APELEMEN); return apMcq(`${x} ialah elemen elektrik …`, apFigIkon('elektrik'), apOpts(k, ['Sumber', 'Medium', 'Beban', 'Kawalan'])); },
    () => { const [x, k] = pick(APAUAT); return apMcq(`${x} biasanya menggunakan …`, apFigIkon('elektrik'), apOpts(vcap(APAUN[k]), ['Arus ulang alik (AU)', 'Arus terus (AT)', 'Tenaga angin', 'Litar pintas'])); },
    () => { if (Math.random() < .5) { const I = ri(2, 10), P = 240 * I; return apMcq(`Peralatan 240 V, ${P} W. Berapakah arusnya?`, apFigPlat('Peralatan', 240, P), apOpts(`${I} A`, [`${I} A`, `${I * 2} A`, `${I + 1} A`, `${P} A`, `${I - 1} A`])); } const [b, k] = pick(APMETER); return apMcq(`Bacaan meter pelbagai: ${b}. Ini menunjukkan …`, apFigIkon('elektrik'), apOpts(k, ['Litar pintas', 'Litar buka', 'Litar salah kekutuban', 'Litar lengkap'])); }
  ],
  elektronik: [                                                                                    // SP 2.4.1 – 2.4.5
    () => Math.random() < .5 ? apMcq('Peranti kawalan dalam satu cip dikenali sebagai …', apFigIkon('elektronik'), apOpts('Mikropengawal', ['Mikropengawal', 'Mikropemproses', 'Perintang', 'Penderia'])) : apMcq('Mikropemproses memerlukan sokongan cip lain seperti …', apFigIkon('elektronik'), apOpts('RAM dan ROM', ['RAM dan ROM', 'LED dan motor', 'Suis dan pembaz', 'Bateri dan wayar'])),
    () => { const [x, k] = pick(APPERANTI); return apMcq(`${x} ialah peranti …`, apFigIkon('elektronik'), apOpts(k, ['Input', 'Output', 'Sumber kuasa', 'Pemproses'])); },
    () => { const amb = pick([300, 400, 500, 600]); let b = ri(50, 1000); if (b === amb) b++; return apMcq(`Ambang ${amb}, bacaan penderia ${b}. Keadaan LED?`, apFigKod(amb, b), apOpts(b < amb ? 'LED menyala' : 'LED padam', ['LED menyala', 'LED padam', 'LED berkelip', 'Mikropengawal rosak'])); }
  ],
  akuaponik: [                                                                                     // SP 2.5.1 – 2.5.8
    () => apMcq('Sistem akuaponik menggabungkan sistem …', apFigIkon('akuaponik'), apOpts('Akuakultur dan hidroponik', ['Akuakultur dan hidroponik', 'Akuakultur dan pertanian tanah', 'Hidroponik dan aeroponik', 'Penternakan lembu dan sayur'])),
    () => { const [k, f] = pick(APAKOMP); return apMcq(`Komponen yang berfungsi untuk ${f} ialah …`, apFigIkon('akuaponik'), apOpts(k, APAKOMP.map(x => x[0]))); },
    () => { const h = ri(1, 4); return apMcq(`Dalam kitaran akuaponik, apakah langkah selepas: <i>${apLow(APKITAR[h - 1])}</i>?`, apFigKitar(h), apOpts(APKITAR[h], APKITAR)); }
  ],
  makanan: [                                                                                       // SP 2.6.1 – 2.6.6
    () => Math.random() < .5 ? apMcq('Reka bentuk makanan ialah proses merealisasikan idea kepada bentuk makanan yang melibatkan …', apFigIkon('makanan'), apOpts('Inovasi dan kreativiti', ['Inovasi dan kreativiti', 'Harga dan untung', 'Resipi dan sukatan', 'Masa dan tenaga'])) : apMcq('Nilai murni dalam reka bentuk makanan ialah reka bentuk …', apFigIkon('makanan'), apOpts('Tidak melanggar tatasusila', ['Tidak melanggar tatasusila', 'Paling mahal', 'Meniru jenama lain', 'Paling cepat siap'])),
    () => { const [s, k] = pick(APFAKSIT); return apMcq(`<i>${s}</i> Faktor pengaruh reka bentuk makanan ialah …`, apFigIkon('makanan'), apOpts(k, APFAKTOR)); },
    () => Math.random() < .5 ? apMcq('"Peralatan yang digunakan untuk memudahkan sesuatu kerja" ialah takrif …', apFigIkon('makanan'), apOpts('Perkakasan', ['Alat', 'Perkakasan', 'Bahan', 'Acuan'])) : apMcq('Manakah kriteria penilaian reka bentuk makanan dalam DSKP?', apFigIkon('makanan'), apOpts('Ergonomik', ['Ergonomik', 'Harga paling murah', 'Saiz paling besar', 'Warna paling banyak']))
  ]
};
const CQT = { pembuatan: 'Teknologi pembuatan', mekanikal: 'Reka bentuk mekanikal', elektrik: 'Reka bentuk elektrik', elektronik: 'Reka bentuk elektronik', akuaponik: 'Sistem akuaponik', makanan: 'Reka bentuk makanan' };
function apCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.pembuatan;
  const k = L === 0 ? (Math.random() < .7 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) { return apCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return apCqMake(pick(pool.length ? pool : Object.keys(CQT)), level); }
