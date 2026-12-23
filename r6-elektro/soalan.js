'use strict';
/* R6-ELEKTRO · SOALAN BAB 5 REKA BENTUK PRODUK ELEKTROMEKANIKAL (RBT Tahun 6, SK 5.2). Soalan konsep: bank tetap. Latihan Kelas guna Math.random, Lembaran Kerja guna rawak berbenih (wri) supaya bank sentiasa sama. Semua fakta ikut DSKP RBT Tahun 6 (SP 5.2.1 – 5.2.6) dan buku teks RBT Tahun 6 (ms 1 – 22). Jawapan bertanda "cadangan guru" bukan daripada sumber. Nama global berawalan r6e. Dijana rbt-tools/r6-elektro/gen_soalan.py. */

/* =================== pembantu rawak =================== */
const r6eRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const r6eRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const r6eAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);
const r6eShuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const r6eT = (x, y, t, c = 'tx', z = 16, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const r6eBox = (x, y, w, h, c, t, z = 15) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:color-mix(in srgb,var(--${c}) 16%,transparent);stroke:var(--${c})" stroke-width="2.5"/>` + (t ? String(t).split('\n').map((s, i, A) => r6eT(x + w / 2, y + h / 2 + (i - (A.length - 1) / 2) * z * 1.25, s, 'tx', z)).join('') : '');
const r6eArr = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), s = 10, p = k => `${(x2 + s * Math.cos(a + Math.PI + k)).toFixed(1)} ${(y2 + s * Math.sin(a + Math.PI + k)).toFixed(1)}`; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--mu)" stroke-width="3"/><path d="M${p(-.45)} L${x2} ${y2} L${p(.45)} Z" style="fill:var(--mu)"/>`; };
const r6eSvg = (inner, label, vb = '0 0 450 240') => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;
const r6eCirc = (cx, cy, r, c, f = 18) => `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:color-mix(in srgb,var(--${c}) ${f}%,transparent);stroke:var(--${c})" stroke-width="3"/>`;
function r6eFig(k) {
  if (k === 'em') return r6eSvg(r6eBox(10, 20, 130, 54, 'tr', 'Elektrik') + r6eBox(160, 20, 130, 54, 'am', 'Elektronik') + r6eBox(310, 20, 130, 54, 'gr', 'Mekanikal') + r6eArr(75, 80, 200, 150) + r6eArr(225, 80, 225, 150) + r6eArr(375, 80, 250, 150) + r6eBox(120, 156, 210, 64, 'pu', 'Elemen\nelektromekanikal', 15), 'Elemen elektromekanikal');
  if (k === 'mesin') return r6eSvg(`<rect x="140" y="10" width="170" height="220" rx="12" style="fill:none;stroke:var(--tx)" stroke-width="3"/><rect x="140" y="10" width="170" height="36" rx="10" style="fill:color-mix(in srgb,var(--am) 25%,transparent);stroke:var(--tx)" stroke-width="3"/>` + r6eCirc(225, 120, 52, 'tr') + r6eCirc(225, 120, 22, 'am', 40) + `<rect x="165" y="190" width="54" height="30" rx="6" style="fill:color-mix(in srgb,var(--gr) 30%,transparent);stroke:var(--gr)" stroke-width="3"/>` + r6eT(70, 28, 'Panel kawalan', 'mu', 13) + r6eT(70, 120, 'Dram', 'mu', 13) + r6eT(370, 205, 'Motor', 'mu', 13) + r6eT(370, 120, 'Takal', 'mu', 13), 'Mesin basuh');
  if (k === 'plag') return r6eSvg(`<rect x="160" y="20" width="130" height="160" rx="18" style="fill:color-mix(in srgb,var(--mu) 15%,transparent);stroke:var(--tx)" stroke-width="3"/><rect x="214" y="40" width="22" height="46" rx="3" style="fill:var(--tx)"/><rect x="178" y="120" width="40" height="20" rx="3" style="fill:var(--tx)"/><rect x="232" y="120" width="40" height="20" rx="3" style="fill:var(--tx)"/>` + r6eT(258, 63, 'E', 'am', 18, 'start') + r6eT(198, 160, 'N', 'am', 18) + r6eT(252, 160, 'L', 'am', 18) + `<line x1="225" y1="180" x2="225" y2="230" style="stroke:var(--tx)" stroke-width="8"/>`, 'Plag 3 pin');
  if (k === 'takal') return r6eSvg(`<path d="M120 62 L330 92 M120 178 L330 148" style="stroke:var(--mu)" stroke-width="8"/>` + r6eCirc(120, 120, 58, 'am', 30) + r6eCirc(330, 120, 28, 'tr', 30) + r6eT(120, 215, 'Takal', 'tx', 15) + r6eT(330, 215, 'Motor', 'tx', 15) + r6eT(225, 50, 'Tali sawat', 'mu', 14), 'Takal dan tali sawat');
  if (k === 'gear') { const g = (cx, cy, r, n, c) => { let d = ''; for (let i = 0; i < n * 4; i++) { const t = 2 * Math.PI * i / (n * 4), rr = (i % 4 === 1 || i % 4 === 2) ? r + 8 : r - 6; d += (i ? 'L' : 'M') + (cx + rr * Math.cos(t)).toFixed(1) + ' ' + (cy + rr * Math.sin(t)).toFixed(1); } return `<path d="${d}Z" style="fill:color-mix(in srgb,var(--${c}) 25%,transparent);stroke:var(--${c})" stroke-width="3"/>`; }; return r6eSvg(g(170, 120, 70, 14, 'am') + g(292, 120, 44, 9, 'tr'), 'Sepasang gear'); }
  if (k === 'lakar') return r6eSvg(`<rect x="90" y="40" width="270" height="160" rx="30" style="fill:color-mix(in srgb,var(--am) 12%,transparent);stroke:var(--am)" stroke-width="3"/>` + [[100, 22], [310, 22], [100, 196], [310, 196]].map(([x, y]) => `<rect x="${x}" y="${y}" width="44" height="24" rx="6" style="fill:var(--tx)"/>`).join('') + r6eBox(120, 70, 100, 40, 'tr', 'Bateri', 13) + r6eBox(240, 70, 100, 40, 'pu', 'Penerima', 13) + r6eBox(120, 130, 100, 40, 'gr', 'Motor', 13) + r6eBox(240, 136, 60, 30, 'am', 'Gear', 12) + r6eT(225, 228, '20 cm', 'mu', 13), 'Lakaran kereta kawalan jauh');
  if (k === 'nilai') return r6eSvg(r6eBox(10, 20, 205, 90, 'tr', 'Rupa', 18) + r6eBox(235, 20, 205, 90, 'am', 'Bentuk', 18) + r6eBox(10, 130, 205, 90, 'gr', 'Saiz', 18) + r6eBox(235, 130, 205, 90, 'pu', 'Ruang', 18), 'Empat elemen reka bentuk');
  if (k === 'bina') { const S = ['Ukur', 'Tanda', 'Potong', 'Cantum', 'Bina', 'Uji', 'Kemasan']; return r6eSvg(S.map((s, i) => r6eBox(8 + (i % 4) * 110, 20 + Math.floor(i / 4) * 110, 96, 70, i < 4 ? 'tr' : i < 6 ? 'am' : 'gr', `${i + 1}. ${s}`, 14) + (i % 4 < 3 && i < 6 ? r6eArr(106 + (i % 4) * 110, 55 + Math.floor(i / 4) * 110, 116 + (i % 4) * 110, 55 + Math.floor(i / 4) * 110) : '')).join(''), 'Langkah penghasilan projek'); }
  return r6eSvg(r6eBox(20, 70, 120, 100, 'pu', 'Alat\nkawalan', 15) + r6eArr(150, 120, 290, 120) + r6eT(220, 100, 'isyarat', 'mu', 13) + r6eBox(300, 60, 130, 120, 'am', 'Kereta', 16), 'Alat kawalan jauh dan kereta');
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
const r6eQB = {};
r6eQB['5.2a'] = {
  m: [
    ["Elemen elektromekanikal ialah gabungan tiga jenis komponen. Namakan ketiga-tiganya.", "Komponen elektrik, elektronik dan mekanikal.", "Buku teks ms 2.", "em"],   // SP 5.2.1 · BT ms 2
    ["Plag 3 pin ialah komponen elektrik, elektronik atau mekanikal?", "Komponen elektrik", "Plag 3 pin dan motor ialah komponen elektrik mesin basuh (ms 3).", "plag"],   // SP 5.2.1 · BT ms 3
    ["Motor ialah komponen elektrik, elektronik atau mekanikal?", "Komponen elektrik", "Buku teks ms 3–4.", ""],   // SP 5.2.1 · BT ms 3
    ["Panel kawalan ialah komponen elektrik, elektronik atau mekanikal?", "Komponen elektronik", "Panel kawalan dan sensor keseimbangan dram ialah komponen elektronik (ms 3).", "mesin"],   // SP 5.2.1 · BT ms 3
    ["Sensor ialah komponen elektrik, elektronik atau mekanikal?", "Komponen elektronik", "Buku teks ms 3–4.", ""],   // SP 5.2.1 · BT ms 3
    ["Takal ialah komponen elektrik, elektronik atau mekanikal?", "Komponen mekanikal", "Takal dan tali sawat ialah komponen mekanikal (ms 3).", "takal"],   // SP 5.2.1 · BT ms 3
    ["Tali sawat ialah komponen elektrik, elektronik atau mekanikal?", "Komponen mekanikal", "Buku teks ms 3, 5.", ""],   // SP 5.2.1 · BT ms 3
    ["Gear ialah komponen elektrik, elektronik atau mekanikal?", "Komponen mekanikal", "Gear, gegancu dan rantai ialah komponen mekanikal lain (ms 5).", "gear"],   // SP 5.2.1 · BT ms 5
    ["Bateri pada kereta kawalan jauh ialah komponen jenis apa?", "Komponen elektrik", "Motor dan bateri sebagai komponen elektrik (ms 6).", ""],   // SP 5.2.1 · BT ms 6
    ["Papan litar isyarat penerima ialah komponen jenis apa?", "Komponen elektronik", "Papan litar isyarat penerima dan pemancar sebagai komponen elektronik (ms 6).", ""],   // SP 5.2.1 · BT ms 6
    ["Nyatakan satu perkakasan di rumah yang mempunyai elemen elektromekanikal.", "Mesin basuh (terima juga contoh lain yang sesuai).", "Mesin basuh ialah contoh dalam buku teks (ms 2).", "mesin"],   // SP 5.2.1 · BT ms 2
    ["Plag 3 pin mempunyai tiga tamatan. Namakan tamatan-tamatan itu.", "Hidup (L), neutral (N) dan bumi (E).", "Buku teks ms 4.", "plag"],   // SP 5.2.2 · BT ms 4
    ["Motor menukarkan tenaga elektrik kepada tenaga apa?", "Tenaga kinetik", "Motor menghasilkan pergerakan (ms 4).", ""],   // SP 5.2.2 · BT ms 4
    ["Apakah fungsi tali sawat?", "Memindahkan putaran yang dihasilkan oleh motor ke takal.", "Buku teks ms 5.", "takal"],   // SP 5.2.2 · BT ms 5
  ],
  s: [
    ["Terangkan fungsi panel kawalan pada mesin basuh.", "Panel kawalan mengawal keseluruhan sistem elektromekanikal, contohnya mengawal kelajuan putaran dram.", "Panel kawalan: papan litar dengan komponen elektronik dan mikropengawal (ms 4).", "mesin"],   // SP 5.2.2 · BT ms 4
    ["Terangkan fungsi sensor dalam perkakasan elektromekanikal.", "Sensor mengesan perubahan persekitaran dan menghantar isyarat elektrik kepada panel kawalan untuk tindakan selanjutnya.", "Buku teks ms 4.", ""],   // SP 5.2.2 · BT ms 4
    ["Apakah yang berlaku apabila sensor keseimbangan dram mengesan putaran dram yang tidak seimbang?", "Putaran dram dihentikan.", "Langkah 6 operasi SPIN (ms 3).", "mesin"],   // SP 5.2.2 · BT ms 3
    ["Terangkan fungsi takal pada mesin basuh.", "Takal menggerakkan objek, iaitu memutarkan dram mesin basuh setelah dihubungkan dengan motor menggunakan tali sawat.", "Buku teks ms 5.", "takal"],   // SP 5.2.2 · BT ms 5
    ["Terangkan fungsi plag 3 pin.", "Menyambungkan perkakasan elektrik kepada bekalan kuasa elektrik.", "Buku teks ms 4.", "plag"],   // SP 5.2.2 · BT ms 4
    ["Apakah fungsi gear dalam produk elektromekanikal?", "Memindahkan kuasa supaya kelajuan atau arah pergerakan mesin dapat ditukar.", "Buku teks ms 5.", "gear"],   // SP 5.2.2 · BT ms 5
    ["Bagaimanakah gegancu digerakkan dan dihubungkan?", "Dua gegancu dihubungkan melalui rantai dan digerakkan oleh motor.", "Buku teks ms 5.", ""],   // SP 5.2.2 · BT ms 5
    ["Apakah yang dilakukan oleh panel kawalan selepas butang START ditekan?", "Panel kawalan menghantar arahan kepada motor dan sensor keseimbangan dram.", "Langkah 4 operasi SPIN (ms 3).", "mesin"],   // SP 5.2.2 · BT ms 3
    ["Nyatakan dua contoh perkakasan elektromekanikal selain mesin basuh yang disebut dalam buku teks.", "Contoh: basikal elektrik, kren, kereta kabel, kereta kawalan jauh.", "Nota Guru ms 5; kereta kawalan jauh ms 6.", ""],   // SP 5.2.1 · BT ms 5–6
    ["Apakah maksud tenaga kinetik?", "Tenaga yang ada pada sesuatu objek akibat pergerakannya.", "Nota Guru ms 4.", ""],   // SP 5.2.2 · BT ms 4
  ],
  k: [
    ["Terangkan bagaimana komponen elektrik, elektronik dan mekanikal bekerjasama untuk mengeringkan pakaian dalam mesin basuh.", "Bekalan kuasa masuk melalui plag 3 pin (elektrik). Panel kawalan menghantar arahan kepada motor dan sensor (elektronik). Motor memusingkan takal melalui tali sawat (mekanikal) untuk memutar dram. Sensor menghentikan dram jika tidak seimbang.", "Operasi SPIN ms 3.", "mesin"],   // SP 5.2.2 · BT ms 3
    ["Kenal pasti satu komponen elektrik, satu komponen elektronik dan satu komponen mekanikal pada kereta kawalan jauh. Nyatakan fungsi setiap satu.", "Contoh: bateri membekalkan tenaga elektrik (elektrik); papan isyarat penerima menerima isyarat dari alat kawalan jauh (elektronik); gear memindahkan putaran motor ke roda (mekanikal).", "Buku teks ms 5–6, 10.", "lakar"],   // SP 5.2.1–5.2.2 · BT ms 5–6
    ["Seorang murid berkata pembaris ialah perkakasan elektromekanikal. Adakah dia betul? Berikan sebab.", "Tidak betul. Pembaris tiada gabungan komponen elektrik, elektronik dan mekanikal.", "Maksud elemen elektromekanikal (ms 2). Pembaris ialah contoh guru.", "em"],   // SP 5.2.1 · BT ms 2
    ["Bandingkan fungsi motor dengan fungsi sensor dalam mesin basuh.", "Motor menukarkan tenaga elektrik kepada tenaga kinetik untuk memusingkan dram; sensor mengesan perubahan (contoh dram tidak seimbang) dan menghantar isyarat kepada panel kawalan.", "Buku teks ms 3–4.", "mesin"],   // SP 5.2.2 · BT ms 3–4
  ],
};
r6eQB['5.2b'] = {
  m: [
    ["Lakaran idea dibuat dengan pembaris atau secara bebas?", "Secara bebas, tanpa pembaris.", "Nota Guru ms 7.", "lakar"],   // SP 5.2.3 · BT ms 7
    ["Apakah komponen mekanikal dalam Lakaran Idea 1?", "Gear", "Lakaran Idea 1 (ms 7).", ""],   // SP 5.2.3 · BT ms 7
    ["Apakah komponen mekanikal dalam Lakaran Idea 2?", "Gegancu dan rantai", "Lakaran Idea 2 (ms 7).", ""],   // SP 5.2.3 · BT ms 7
    ["Apakah komponen mekanikal dalam Lakaran Idea 3?", "Takal dan tali sawat", "Lakaran Idea 3 (ms 8).", ""],   // SP 5.2.3 · BT ms 8
    ["Lakaran idea manakah menggunakan alat kawalan berwayar?", "Lakaran Idea 1", "Buku teks ms 7.", ""],   // SP 5.2.3 · BT ms 7
    ["Lakaran idea manakah menggunakan panel solar?", "Lakaran Idea 2", "Buku teks ms 7.", ""],   // SP 5.2.3 · BT ms 7
    ["Lakaran idea manakah menggunakan pemegang bateri?", "Lakaran Idea 3", "Buku teks ms 8.", ""],   // SP 5.2.3 · BT ms 8
    ["Namakan empat elemen reka bentuk yang digunakan untuk menilai lakaran.", "Rupa, bentuk, saiz dan ruang.", "Jadual penilaian ms 9.", "nilai"],   // SP 5.2.4 · BT ms 9
    ["Dalam jadual penilaian, apakah maksud S dan TS?", "S = Sesuai, TS = Tidak Sesuai.", "Buku teks ms 9.", "nilai"],   // SP 5.2.4 · BT ms 9
    ["Berapakah panjang kereta kawalan jauh dalam lakaran buku teks?", "20 cm", "Ukuran lakaran ms 7.", "lakar"],   // SP 5.2.3 · BT ms 7
    ["Apakah sumber kuasa dalam lakaran yang ditambah baik?", "Bateri (dalam pemegang bateri).", "Buku teks ms 10.", "lakar"],   // SP 5.2.4 · BT ms 10
    ["Apakah komponen mekanikal yang dipilih dalam lakaran yang ditambah baik?", "Gear (bersama motor)", "Buku teks ms 10.", "lakar"],   // SP 5.2.4 · BT ms 10
    ["Papan isyarat pemancar dipasang pada apa?", "Alat kawalan jauh", "Buku teks ms 10.", ""],   // SP 5.2.4 · BT ms 10
  ],
  s: [
    ["Mengapakah motor dan gear dipilih dalam lakaran yang ditambah baik?", "Kerana ruang dan saiznya yang kecil.", "Buku teks ms 10.", "lakar"],   // SP 5.2.4 · BT ms 10
    ["Mengapakah Lakaran Idea 2 tidak sesuai dari segi saiz komponen elektronik?", "Panel solar memerlukan saiz yang besar.", "Jadual penilaian ms 9.", "nilai"],   // SP 5.2.4 · BT ms 9
    ["Mengapakah gegancu, rantai, takal dan tali sawat tidak sesuai bagi kereta kecil ini?", "Komponen ini memerlukan saiz produk dan ruang yang besar.", "Jadual penilaian ms 9.", "nilai"],   // SP 5.2.4 · BT ms 9
    ["Apakah cadangan penambahbaikan bagi elemen rupa komponen elektrik?", "Kemaskan susunan wayar.", "Jadual penilaian ms 9.", ""],   // SP 5.2.4 · BT ms 9
    ["Nyatakan perbezaan Lakaran Idea 1 dengan Lakaran Idea 3 dari segi komponen mekanikal.", "Idea 1 menggunakan gear; Idea 3 menggunakan takal dan tali sawat.", "Buku teks ms 7–8.", ""],   // SP 5.2.3 · BT ms 7–8
    ["Susun kerja berikut: (a) membina produk (b) melakarkan idea (c) menilai lakaran.", "(b) → (c) → (a)", "Urutan kerja Aiman ms 6.", ""],   // SP 5.2.3 · BT ms 6
    ["Apakah yang dinilai bagi elemen ruang komponen elektrik?", "Ruang jarak antara wayar sesuai.", "Jadual penilaian ms 9.", "nilai"],   // SP 5.2.4 · BT ms 9
    ["Selepas lakaran dinilai, apakah langkah seterusnya?", "Membuat lakaran yang ditambah baik.", "Buku teks ms 6, 10.", ""],   // SP 5.2.4 · BT ms 10
    ["Nyatakan dua maklumat yang mesti ada pada lakaran bermaklumat.", "Label komponen dan ukuran (dimensi) produk.", "Lakaran ms 7–8; Nota Guru ms 7.", "lakar"],   // SP 5.2.3 · BT ms 7
    ["Apakah yang dinilai bagi elemen bentuk komponen elektronik?", "Reka letak papan litar tidak mengganggu bentuk produk.", "Jadual penilaian ms 9.", "nilai"],   // SP 5.2.4 · BT ms 9
  ],
  k: [
    ["Kamu diberi kad: bateri, papan isyarat penerima, motor, gegancu dan rantai. Senaraikan label yang perlu ada pada lakaran bermaklumat kamu dan nyatakan jenis setiap komponen.", "Bateri dan motor (elektrik); papan isyarat penerima dan antena (elektronik); gegancu dan rantai (mekanikal). Tulis juga ukuran produk.", "Medan Aktiviti Kad 2 (ms 8).", "lakar"],   // SP 5.2.3 · BT ms 8
    ["Nilai Lakaran Idea 2 menggunakan elemen saiz dan ruang, kemudian cadangkan satu penambahbaikan.", "Saiz: panel solar, gegancu dan rantai memerlukan saiz besar (TS). Ruang: gegancu dan rantai perlu ruang besar (TS). Cadangan: guna bateri dan gear yang lebih kecil.", "Jadual penilaian ms 9; lakaran ditambah baik ms 10.", "nilai"],   // SP 5.2.4 · BT ms 9–10
    ["Terangkan mengapa lakaran yang ditambah baik lebih sesuai daripada Lakaran Idea 1.", "Lakaran ditambah baik menggunakan papan isyarat penerima dan pemancar (tanpa wayar) dan bateri, sambil mengekalkan motor dan gear yang kecil.", "Buku teks ms 7, 10.", "lakar"],   // SP 5.2.4 · BT ms 7, 10
  ],
};
r6eQB['5.2c'] = {
  m: [
    ["Apakah langkah pertama penghasilan projek elektromekanikal?", "Mengukur", "Nota DSKP: mengukur, menanda, memotong, mencantum, membina, menguji kefungsian, membuat kemasan.", "bina"],   // SP 5.2.5 · BT ms 12
    ["Apakah langkah terakhir penghasilan projek elektromekanikal?", "Membuat kemasan", "Nota DSKP; buku teks ms 12, 20.", "bina"],   // SP 5.2.5 · BT ms 12
    ["Alatan apakah digunakan untuk menebuk hujung batang aiskrim?", "Gerudi mudah alih", "Langkah 4 (ms 13).", ""],   // SP 5.2.5 · BT ms 13
    ["Apakah bahan yang digunakan untuk mencantum dua batang aiskrim?", "Glu sentuh", "Langkah 3 (ms 13).", ""],   // SP 5.2.5 · BT ms 13
    ["Apakah yang digunakan untuk menyambung wayar motor, papan isyarat penerima dan pemegang bateri?", "Tiub pengecutan haba", "Langkah 11 (ms 15).", ""],   // SP 5.2.5 · BT ms 15
    ["Pelucut wayar ialah alatan atau bahan?", "Alatan", "Senarai alatan ms 11.", ""],   // SP 5.2.5 · BT ms 11
    ["Kertas kotak ialah alatan atau bahan?", "Bahan", "Senarai bahan ms 11.", ""],   // SP 5.2.5 · BT ms 11
    ["Antena pemancar dipasang pada apa?", "Papan isyarat pemancar (pada alat kawalan jauh).", "Langkah 16 (ms 17).", "kereta"],   // SP 5.2.5 · BT ms 17
    ["Butang apakah yang ada pada alat kawalan jauh?", "Butang maju dan butang undur.", "Langkah 18 (ms 17).", "kereta"],   // SP 5.2.5 · BT ms 17
    ["Namakan dua bahan kemasan.", "Contoh: cat sembur, cat licau, pen penanda, kertas pelekat.", "Buku teks ms 20.", ""],   // SP 5.2.5 · BT ms 20
    ["Apakah yang perlu dipakai semasa membuat kemasan?", "Apron", "Nota Guru ms 20.", ""],   // SP 5.2.5 · BT ms 20
    ["Badan kereta dicantum dengan kerangka menggunakan apa?", "Pita perekat", "Langkah 27 (ms 20).", ""],   // SP 5.2.5 · BT ms 20
    ["Nyatakan dua kaedah pembentangan produk.", "Pembentangan secara lisan dan persembahan multimedia.", "Buku teks ms 21.", ""],   // SP 5.2.6 · BT ms 21
  ],
  s: [
    ["Susun langkah berikut: (a) memotong (b) mengukur (c) mencantum (d) menanda.", "(b) → (d) → (a) → (c)", "Nota DSKP SP 5.2.", "bina"],   // SP 5.2.5 · BT ms 12
    ["Namakan tiga bahagian utama dalam membina kereta kawalan jauh.", "Mereka bentuk kereta, mereka bentuk alat kawalan jauh dan membina badan kereta.", "Buku teks ms 12.", ""],   // SP 5.2.5 · BT ms 12
    ["Bagaimanakah cara menggunakan glu sentuh dengan betul?", "Sapu pada kedua-dua permukaan, biarkan seketika, kemudian cantumkan.", "Wadah Ilmu ms 14.", ""],   // SP 5.2.5 · BT ms 14
    ["Apakah yang perlu dilakukan sebelum memotong kertas kotak?", "Letakkan komponen pada kertas kotak yang ditanda untuk melihat kesesuaian saiz potongan.", "Nota Guru ms 12.", ""],   // SP 5.2.5 · BT ms 12
    ["Terangkan cara menguji kefungsian kereta kawalan jauh.", "Masukkan bateri pada kereta dan alat kawalan jauh, tekan butang maju dan undur, dan perhatikan pergerakan kereta.", "Langkah 25–27 (ms 19–20).", "kereta"],   // SP 5.2.5 · BT ms 19–20
    ["Apakah kesan jika wayar papan isyarat pemancar salah disambung?", "Pergerakan maju dan undur kereta akan terjejas.", "Nota Guru ms 17.", "kereta"],   // SP 5.2.5 · BT ms 17
    ["Bilakah kerja membuat kemasan dilakukan?", "Pada peringkat akhir, apabila produk telah berfungsi dengan baik.", "Buku teks ms 20.", ""],   // SP 5.2.5 · BT ms 20
    ["Nyatakan tiga perkara dalam senarai panduan pembentangan produk.", "Contoh: memperkenalkan diri, tajuk projek, lakaran, komponen dan fungsi, alatan dan bahan, demonstrasi, masalah dan penyelesaian, soal jawab.", "Buku teks ms 21.", ""],   // SP 5.2.6 · BT ms 21
    ["Komponen elektrik apakah dipasang pada kerangka kereta dalam langkah 9?", "Motor dan pemegang bateri.", "Langkah 9 (ms 14).", ""],   // SP 5.2.5 · BT ms 14
    ["Komponen elektronik apakah dipasang pada kereta dalam langkah 10?", "Papan isyarat penerima dan antena penerima.", "Langkah 10 (ms 15).", "kereta"],   // SP 5.2.5 · BT ms 15
  ],
  k: [
    ["Kereta tidak bergerak tetapi ada bunyi putaran motor. Cadangkan punca dan cara membaikinya.", "Punca yang mungkin: gigi gear tidak bersentuhan atau longgar. Baiki dengan merapatkan gear supaya gigi saling bersentuhan, kemudian uji semula.", "Soalan ms 20; langkah 8 ms 14. Jawapan cadangan guru (buku teks tidak memberi jawapan).", "gear"],   // SP 5.2.5 · BT ms 14, 20
    ["Mengapakah badan kereta tidak dicantum dengan kerangka menggunakan glu sentuh?", "Supaya badan boleh dibuka semula untuk membaiki komponen atau menukar bateri (jawapan cadangan guru).", "Soalan langkah 27 ms 20.", ""],   // SP 5.2.5 · BT ms 20
    ["Rancang pembentangan kumpulan kamu. Senaraikan empat perkara yang akan kamu bentangkan dan siapa yang membentangkannya.", "Jawapan terbuka: contoh ahli 1 memperkenalkan kumpulan dan tajuk; ahli 2 lakaran; ahli 3 komponen elektrik, elektronik, mekanikal; ahli 4 demonstrasi dan masalah.", "Senarai panduan ms 21; Nota Guru: setiap murid memainkan peranan.", ""],   // SP 5.2.6 · BT ms 21
    ["Aiman menggantikan bateri dengan panel solar yang bersesuaian. Adakah kereta akan berfungsi? Mengapa?", "Boleh berfungsi jika panel solar membekalkan tenaga elektrik yang mencukupi (contoh di bawah cahaya matahari), kerana panel solar juga sumber kuasa elektrik. Terima jawapan bersebab.", "Imbas Kembali soalan 5 (ms 22). Jawapan terbuka.", "kereta"],   // SP 5.2.5 · BT ms 22
  ],
};
// betul / salah: [pernyataan, betul?, sebab]
const r6eBS = {};
r6eBS['5.2a'] = [
  ["Mesin basuh ialah contoh perkakasan yang mempunyai elemen elektromekanikal.", 1, "Buku teks ms 2."],   // SP 5.2.1 · BT ms 2
  ["Takal ialah komponen elektronik.", 0, "Takal ialah komponen mekanikal (ms 3)."],   // SP 5.2.1 · BT ms 3
  ["Sensor keseimbangan dram ialah komponen elektronik.", 1, "Buku teks ms 3."],   // SP 5.2.1 · BT ms 3
  ["Motor menukarkan tenaga kinetik kepada tenaga elektrik.", 0, "Motor menukarkan tenaga elektrik kepada tenaga kinetik (ms 4)."],   // SP 5.2.2 · BT ms 4
  ["Sensor boleh mengesan perubahan cahaya, haba, tekanan dan kelembapan.", 1, "Buku teks ms 4."],   // SP 5.2.2 · BT ms 4
  ["Terdapat dua jenis motor, iaitu motor arus terus dan motor arus ulang-alik.", 1, "Jejak TMK ms 4."],   // SP 5.2.2 · BT ms 4
  ["Gear boleh menukarkan kelajuan atau arah pergerakan mesin.", 1, "Buku teks ms 5."],   // SP 5.2.2 · BT ms 5
  ["Panel kawalan mengawal kelajuan putaran dram mesin basuh.", 1, "Buku teks ms 4."],   // SP 5.2.2 · BT ms 4
];
r6eBS['5.2b'] = [
  ["Lakaran perlu dibuat menggunakan pembaris.", 0, "Lakaran dibuat secara bebas tanpa pembaris (ms 7)."],   // SP 5.2.3 · BT ms 7
  ["Lakaran bermaklumat mempunyai label dan ukuran.", 1, "Nota Guru ms 7: pastikan lakaran bermaklumat."],   // SP 5.2.3 · BT ms 7
  ["Semua elemen elektromekanikal ada pada kereta kawalan jauh.", 1, "Buku teks ms 6."],   // SP 5.2.3 · BT ms 6
  ["Lakaran Idea 2 menggunakan takal dan tali sawat.", 0, "Lakaran Idea 2 menggunakan gegancu dan rantai (ms 7)."],   // SP 5.2.3 · BT ms 7
  ["Panel solar memerlukan saiz yang besar.", 1, "Catatan jadual penilaian ms 9."],   // SP 5.2.4 · BT ms 9
  ["Dalam ketiga-tiga lakaran, susunan wayar tidak kemas.", 1, "Rupa elektrik: TS bagi ketiga-tiga lakaran, catatan \"Kemaskan susunan wayar\" (ms 9)."],   // SP 5.2.4 · BT ms 9
  ["Lakaran yang ditambah baik menggabungkan elemen daripada Lakaran Idea 1, 2 dan 3.", 1, "Buku teks ms 10."],   // SP 5.2.4 · BT ms 10
  ["Gegancu dan rantai dipilih kerana saiznya kecil.", 0, "Motor dan gear dipilih kerana ruang dan saiznya kecil (ms 10)."],   // SP 5.2.4 · BT ms 10
];
r6eBS['5.2c'] = [
  ["Kemasan dibuat sebelum produk diuji.", 0, "Kemasan dibuat apabila produk telah berfungsi (ms 20)."],   // SP 5.2.5 · BT ms 20
  ["Gigi gear mesti saling bersentuhan antara satu sama lain.", 1, "Langkah 8 (ms 14)."],   // SP 5.2.5 · BT ms 14
  ["Glu sentuh disapu pada satu permukaan sahaja.", 0, "Glu sentuh disapu pada kedua-dua permukaan (Wadah Ilmu ms 14)."],   // SP 5.2.5 · BT ms 14
  ["Walkie-talkie dan pagar automatik menggunakan frekuensi.", 1, "Wadah Ilmu ms 15."],   // SP 5.2.5 · BT ms 15
  ["Ukuran badan kereta mestilah padan dengan kerangka kereta.", 1, "Langkah 21 (ms 18)."],   // SP 5.2.5 · BT ms 18
  ["Jika kereta gagal bergerak, kenal pasti kesilapan pemasangan dan lakukan penambahbaikan.", 1, "Langkah 27 (ms 20)."],   // SP 5.2.5 · BT ms 20
  ["Sesi soal jawab tidak perlu dalam pembentangan produk.", 0, "Sesi soal jawab ialah perkara 8 dalam senarai panduan (ms 21)."],   // SP 5.2.6 · BT ms 21
  ["Demonstrasi kefungsian produk ialah sebahagian daripada pembentangan.", 1, "Senarai panduan ms 21."],   // SP 5.2.6 · BT ms 21
];

/* =================== pembina soalan =================== */
const r6eQ = (it) => ({ q: it[0], ans: it[1], work: [it[2]], fig: it[3] ? r6eFig(it[3]) : '' });
const r6eB = (it) => GEN_LQ('bs', { s: it[0], ok: it[1], ans: it[1] ? 'Betul' : 'Salah', work: [it[2]] });

/* =================== GEN: Latihan Kelas =================== */
const GEN = {};
GEN['5.2a'] = {
  m: [() => r6eQ(pick(r6eQB['5.2a'].m)), () => r6eB(pick(r6eBS['5.2a']))],   // SP 5.2.1, 5.2.2 · rujuk komen setiap item bank
  s: [() => r6eQ(pick(r6eQB['5.2a'].s))],   // SP 5.2.1, 5.2.2
  k: [() => r6eQ(pick(r6eQB['5.2a'].k))]    // SP 5.2.1, 5.2.1–5.2.2, 5.2.2
};
GEN['5.2b'] = {
  m: [() => r6eQ(pick(r6eQB['5.2b'].m)), () => r6eB(pick(r6eBS['5.2b']))],   // SP 5.2.3, 5.2.4 · rujuk komen setiap item bank
  s: [() => r6eQ(pick(r6eQB['5.2b'].s))],   // SP 5.2.3, 5.2.4
  k: [() => r6eQ(pick(r6eQB['5.2b'].k))]    // SP 5.2.3, 5.2.4
};
GEN['5.2c'] = {
  m: [() => r6eQ(pick(r6eQB['5.2c'].m)), () => r6eB(pick(r6eBS['5.2c']))],   // SP 5.2.5, 5.2.6 · rujuk komen setiap item bank
  s: [() => r6eQ(pick(r6eQB['5.2c'].s))],   // SP 5.2.5, 5.2.6
  k: [() => r6eQ(pick(r6eQB['5.2c'].k))]    // SP 5.2.5, 5.2.6
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const r6eOff = {};
const r6eI = (g, i) => { if (r6eOff[g] == null || i === 0) r6eOff[g] = wri(0, 50); return i + r6eOff[g]; };
const r6eMS = sub => r6eQB[sub].m.map(x => ({ t: 0, x })).concat(r6eBS[sub].map(x => ({ t: 1, x })));   // kolam mudah = soalan tetap + betul/salah
WG.m52a = i => { const pool = r6eMS('5.2a'), it = pool[r6eI('m52a', i) % pool.length]; return it.t ? r6eB(it.x) : r6eQ(it.x); };   // SP ikut komen item r6eQB['5.2a'].m / r6eBS['5.2a']
WG.s52a = i => r6eQ(r6eQB['5.2a'].s[r6eI('s52a', i) % r6eQB['5.2a'].s.length]);   // SP ikut komen item r6eQB['5.2a'].s
WG.k52a = i => r6eQ(r6eQB['5.2a'].k[r6eI('k52a', i) % r6eQB['5.2a'].k.length]);   // SP ikut komen item r6eQB['5.2a'].k
WG.m52b = i => { const pool = r6eMS('5.2b'), it = pool[r6eI('m52b', i) % pool.length]; return it.t ? r6eB(it.x) : r6eQ(it.x); };   // SP ikut komen item r6eQB['5.2b'].m / r6eBS['5.2b']
WG.s52b = i => r6eQ(r6eQB['5.2b'].s[r6eI('s52b', i) % r6eQB['5.2b'].s.length]);   // SP ikut komen item r6eQB['5.2b'].s
WG.k52b = i => r6eQ(r6eQB['5.2b'].k[r6eI('k52b', i) % r6eQB['5.2b'].k.length]);   // SP ikut komen item r6eQB['5.2b'].k
WG.m52c = i => { const pool = r6eMS('5.2c'), it = pool[r6eI('m52c', i) % pool.length]; return it.t ? r6eB(it.x) : r6eQ(it.x); };   // SP ikut komen item r6eQB['5.2c'].m / r6eBS['5.2c']
WG.s52c = i => r6eQ(r6eQB['5.2c'].s[r6eI('s52c', i) % r6eQB['5.2c'].s.length]);   // SP ikut komen item r6eQB['5.2c'].s
WG.k52c = i => r6eQ(r6eQB['5.2c'].k[r6eI('k52c', i) % r6eQB['5.2c'].k.length]);   // SP ikut komen item r6eQB['5.2c'].k
// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {"5.2a": [["m", "m52a", 18], ["s", "s52a", 9], ["k", "k52a", 3]], "5.2b": [["m", "m52b", 18], ["s", "s52b", 9], ["k", "k52b", 3]], "5.2c": [["m", "m52c", 18], ["s", "s52c", 9], ["k", "k52c", 3]]};

/* =================== GAMES: soalan pilih jawapan =================== */
// item: [aras 0/1/2, soalan, jawapan, [pengganggu x3]]
const r6eCQ = {};
r6eCQ['5.2a'] = [
  [0, "Elemen elektromekanikal ialah gabungan komponen …", "elektrik, elektronik dan mekanikal", ["kayu, besi dan plastik", "air, udara dan cahaya", "kertas, gam dan pita"]],   // SP 5.2.1 · BT ms 2
  [0, "Plag 3 pin ialah komponen …", "elektrik", ["elektronik", "mekanikal", "pertanian"]],   // SP 5.2.1 · BT ms 3
  [0, "Takal ialah komponen …", "mekanikal", ["elektrik", "elektronik", "kawalan"]],   // SP 5.2.1 · BT ms 3
  [0, "Panel kawalan ialah komponen …", "elektronik", ["mekanikal", "elektrik", "kemasan"]],   // SP 5.2.1 · BT ms 3
  [0, "Contoh perkakasan elektromekanikal ialah …", "mesin basuh", ["pembaris", "buku", "pinggan"]],   // SP 5.2.1 · BT ms 2
  [1, "Motor menukarkan tenaga elektrik kepada tenaga …", "kinetik", ["bunyi", "haba", "cahaya"]],   // SP 5.2.2 · BT ms 4
  [1, "Tamatan plag 3 pin ialah hidup, neutral dan …", "bumi", ["motor", "sensor", "takal"]],   // SP 5.2.2 · BT ms 4
  [1, "Komponen yang memindahkan putaran motor ke takal ialah …", "tali sawat", ["panel kawalan", "sensor", "plag 3 pin"]],   // SP 5.2.2 · BT ms 5
  [1, "Komponen yang mengesan perubahan persekitaran ialah …", "sensor", ["takal", "gear", "tali sawat"]],   // SP 5.2.2 · BT ms 4
  [2, "Sensor keseimbangan dram mengesan putaran tidak seimbang. Apakah tindakan seterusnya?", "Dram berhenti berputar", ["Dram berputar lebih laju", "Plag tertanggal", "Air bertambah"]],   // SP 5.2.2 · BT ms 3
  [2, "Komponen yang mengawal kelajuan putaran dram ialah …", "panel kawalan", ["tali sawat", "plag 3 pin", "takal"]],   // SP 5.2.2 · BT ms 4
  [2, "Komponen yang menukarkan kelajuan atau arah pergerakan mesin ialah …", "gear", ["bateri", "sensor", "plag 3 pin"]],   // SP 5.2.2 · BT ms 5
];
r6eCQ['5.2b'] = [
  [0, "Lakaran idea dibuat secara …", "bebas tanpa pembaris", ["dengan pembaris sahaja", "dengan komputer sahaja", "tanpa label"]],   // SP 5.2.3 · BT ms 7
  [0, "Komponen mekanikal dalam Lakaran Idea 1 ialah …", "gear", ["rantai", "takal", "tali sawat"]],   // SP 5.2.3 · BT ms 7
  [0, "Lakaran idea yang menggunakan panel solar ialah …", "Lakaran Idea 2", ["Lakaran Idea 1", "Lakaran Idea 3", "Lakaran ditambah baik"]],   // SP 5.2.3 · BT ms 7
  [0, "TS dalam jadual penilaian bermaksud …", "Tidak Sesuai", ["Tidak Siap", "Tali Sawat", "Tambah Saiz"]],   // SP 5.2.4 · BT ms 9
  [1, "Elemen reka bentuk ialah rupa, bentuk, saiz dan …", "ruang", ["warna", "harga", "bau"]],   // SP 5.2.4 · BT ms 9
  [1, "Panel solar tidak sesuai kerana …", "memerlukan saiz besar", ["terlalu ringan", "tiada warna", "terlalu murah"]],   // SP 5.2.4 · BT ms 9
  [1, "Komponen mekanikal dalam lakaran ditambah baik ialah …", "gear", ["rantai", "tali sawat", "gegancu"]],   // SP 5.2.4 · BT ms 10
  [1, "Cadangan bagi rupa komponen elektrik ialah …", "kemaskan susunan wayar", ["tambah panel solar", "buang motor", "besarkan roda"]],   // SP 5.2.4 · BT ms 9
  [2, "Motor dan gear dipilih kerana …", "ruang dan saiznya kecil", ["warnanya cantik", "harganya mahal", "boleh terapung"]],   // SP 5.2.4 · BT ms 10
  [2, "Papan isyarat pemancar dipasang pada …", "alat kawalan jauh", ["roda kereta", "gear", "badan kereta"]],   // SP 5.2.4 · BT ms 10
  [2, "Gegancu, rantai, takal dan tali sawat memerlukan …", "saiz produk yang besar", ["panel solar", "kertas pelekat", "wayar pendek"]],   // SP 5.2.4 · BT ms 9
];
r6eCQ['5.2c'] = [
  [0, "Langkah terakhir penghasilan projek ialah …", "membuat kemasan", ["mengukur", "menanda", "memotong"]],   // SP 5.2.5 · BT ms 12
  [0, "Alatan untuk menebuk lubang ialah …", "gerudi mudah alih", ["pita perekat", "pen penanda", "kertas kotak"]],   // SP 5.2.5 · BT ms 13
  [0, "Bahan untuk mencantum batang aiskrim ialah …", "glu sentuh", ["gerudi", "pelucut wayar", "pembaris keluli"]],   // SP 5.2.5 · BT ms 13
  [0, "Kemasan boleh dibuat dengan …", "cat sembur", ["gerudi", "tiub pengecutan haba", "pelucut wayar"]],   // SP 5.2.5 · BT ms 20
  [1, "Wayar disambung dengan menggunakan …", "tiub pengecutan haba", ["batang aiskrim", "kertas pelekat", "glu sentuh"]],   // SP 5.2.5 · BT ms 15
  [1, "Antena pemancar dipasang pada …", "papan isyarat pemancar", ["roda", "motor", "gandar"]],   // SP 5.2.5 · BT ms 17
  [1, "Semasa membuat kemasan, murid perlu memakai …", "apron", ["topi keledar", "kasut sukan", "jam"]],   // SP 5.2.5 · BT ms 20
  [1, "Badan kereta dicantum dengan kerangka menggunakan …", "pita perekat", ["glu sentuh", "paku", "skru"]],   // SP 5.2.5 · BT ms 20
  [2, "Perkakasan yang menggunakan frekuensi ialah …", "walkie-talkie", ["pembaris", "gunting", "pensel"]],   // SP 5.2.5 · BT ms 15
  [2, "Perkara dalam panduan pembentangan ialah …", "demonstrasi kefungsian produk", ["nyanyian lagu", "jualan produk", "cabutan bertuah"]],   // SP 5.2.6 · BT ms 21
  [2, "Jika kereta gagal bergerak semasa diuji, murid perlu …", "kenal pasti kesilapan dan baiki", ["terus buat kemasan", "buang kereta", "bentang sahaja"]],   // SP 5.2.5 · BT ms 20
];
const CQT = {"5.2a": "Elemen elektromekanikal", "5.2b": "Lakar dan nilai lakaran", "5.2c": "Bina dan bentang produk"};
const r6eCQF = {"5.2a": "em", "5.2b": "nilai", "5.2c": "bina"};
function r6eMcq(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), all = r6eCQ[ty] || r6eCQ[Object.keys(CQT)[0]];
  const lv = L === 0 ? (Math.random() < .75 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  let pool = all.filter(x => x[0] === lv); if (!pool.length) pool = all;
  const it = pick(pool), opts = r6eShuf([it[2]].concat(it[3]));
  return { type: 'mcq', q: it[1], fig: r6eFig(r6eCQF[ty]), opts, c: opts.indexOf(it[2]) };
}
function gq(level) { return r6eMcq(pick(Object.keys(CQT)), level); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => r6eCQ[t]); return r6eMcq(pick(pool.length ? pool : Object.keys(CQT)), level); }

