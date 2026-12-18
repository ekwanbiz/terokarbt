'use strict';
/* =================== ADIWIRA · SOALAN PROJEK 3 ADIWIRA DIGITAL (Teknologi dan Digital Tingkatan 1) ===================
   Soalan konsep (bukan nombor): bank tetap dipilih secara rawak. Latihan Kelas guna Math.random,
   Lembaran Kerja guna rawak berbenih (wri/wpick/WR) supaya bank sentiasa sama.
   Semua fakta ikut DSKP TnD T1 (SP 3.1.1–3.5.2) dan buku teks TnD T1 (ms = nombor halaman bercetak).
   Nama global berawalan aw supaya tidak bertembung dengan teras. */

/* =================== pembantu rawak =================== */
const awRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const awRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const awShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const awAt = (r, a, i) => (i == null ? r.p(a) : a[((i % a.length) + a.length) % a.length]);
const awDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1]);
const awLow = s => s[0].toLowerCase() + s.slice(1);

/* =================== rajah (var(--…) supaya ikut mod cerah/gelap) =================== */
const awT = (x, y, t, c = 'tx', z = 17, a = 'middle', w = 700) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${z}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const awBox = (x, y, w, h, c, t, z = 16, rx = 12) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="2.5"/>` + (t ? String(t).split('\n').map((s, i, A) => awT(x + w / 2, y + h / 2 + (i - (A.length - 1) / 2) * z * 1.25, s, 'tx', z)).join('') : '');
const awArr = (x1, y1, x2, y2, c = 'mu') => { const a = Math.atan2(y2 - y1, x2 - x1), s = 12, p = k => `${(x2 + s * Math.cos(a + Math.PI + k)).toFixed(1)} ${(y2 + s * Math.sin(a + Math.PI + k)).toFixed(1)}`; return `<line x1="${x1}" y1="${y1}" x2="${(x2 - 7 * Math.cos(a)).toFixed(1)}" y2="${(y2 - 7 * Math.sin(a)).toFixed(1)}" style="stroke:var(--${c})" stroke-width="3" stroke-linecap="round"/><path d="M${p(-.45)} L${x2} ${y2} L${p(.45)} Z" style="fill:var(--${c})"/>`; };
const awSvg = (vb, inner, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;
function awWrap(s, n, max = 3) { const w = String(s).split(' '), out = []; let cur = ''; w.forEach(x => { if ((cur + ' ' + x).trim().length > n && cur) { out.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }); if (cur) out.push(cur); return out.slice(0, max).join('\n'); }
/* aliran langkah menegak (jawapan soalan susun) */
function awFigLangkah(L, c = 'tr') {
  const h = 46, g = 16, H = L.length * (h + g) + 10;
  return awSvg(`0 0 440 ${H}`, L.map((s, i) => (i ? awArr(220, 10 + i * (h + g) - g + 1, 220, 10 + i * (h + g) - 2) : '') + awBox(30, 10 + i * (h + g), 380, h, c, `${i + 1}. ${awWrap(s, 38, 1)}`, 15)).join(''), 'Urutan langkah');
}
/* IPO tiga kotak; tanya = indeks kotak '?' */
function awFigIPO(I, P, O, tanya = -1) {
  const L = [['INPUT', I, 'tr'], ['PROSES', P, 'pu'], ['OUTPUT', O, 'gr']];
  return awSvg('0 0 440 330', L.map(([k, v, c], i) => (i ? awArr(220, 16 + i * 108 - 26, 220, 16 + i * 108 - 4) : '') + awBox(20, 16 + i * 108, 400, 80, i === tanya ? 'am' : c, null) + awT(40, 34 + i * 108, k, i === tanya ? 'am' : c, 13, 'start', 800) + awT(220, 64 + i * 108, i === tanya ? '?' : awWrap(v, 44, 1), 'tx', i === tanya ? 28 : 14)).join(''), 'Input, proses dan output');
}
/* simbol carta alir */
function awFigSimbol(k) {
  const c = 'pu'; let s = '';
  if (k === 0) s = `<rect x="110" y="50" width="220" height="80" rx="40" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="3"/>`;
  if (k === 1) s = `<rect x="110" y="50" width="220" height="80" rx="3" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="3"/>`;
  if (k === 2) s = `<path d="M140 50 L330 50 L300 130 L110 130 Z" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="3"/>`;
  if (k === 3) s = `<path d="M220 30 L330 90 L220 150 L110 90 Z" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="3"/>`;
  if (k === 4) s = awArr(100, 90, 340, 90, 'pu');
  if (k === 5) s = `<circle cx="220" cy="90" r="40" style="fill:color-mix(in srgb,var(--${c}) 14%,transparent);stroke:var(--${c})" stroke-width="3"/>` + awT(220, 90, 'A', 'tx', 22);
  return awSvg('0 0 440 180', s, 'Simbol carta alir');
}
/* kod (Python / blok) */
function awFigKod(lines, bahasa) {
  return awSvg(`0 0 440 ${lines.length * 30 + 56}`, `<rect x="10" y="10" width="420" height="${lines.length * 30 + 36}" rx="12" style="fill:var(--sf2,var(--bg));stroke:var(--mu)" stroke-width="2"/>` + awT(24, 28, bahasa, 'mu', 12, 'start', 800) +
    lines.map((l, i) => `<text x="28" y="${56 + i * 30}" style="fill:var(--tx)" font-size="16" font-weight="700" font-family="JetBrains Mono, monospace" xml:space="preserve" dominant-baseline="central">${l}</text>`).join(''), 'Kod arahan');
}
/* ikon topik (untuk soalan games tanpa rajah khusus) */
function awFigIkon(j) {
  const pad = `<path d="M120 70h200c34 0 54 26 58 56l8 50c3 22-14 38-32 38-14 0-24-8-32-22l-12-20H150l-12 20c-8 14-18 22-32 22-18 0-35-16-32-38l8-50c4-30 24-56 58-56z" style="fill:color-mix(in srgb,var(--pu) 16%,transparent);stroke:var(--pu)" stroke-width="5"/><path d="M150 110v40M130 130h40" style="stroke:var(--tr)" stroke-width="9" stroke-linecap="round"/><circle cx="292" cy="118" r="10" style="fill:var(--gr)"/><circle cx="318" cy="144" r="10" style="fill:var(--pa)"/>`;
  const doc = awBox(150, 40, 140, 170, 'pu', null) + [70, 100, 130, 160].map(y => `<line x1="172" y1="${y}" x2="268" y2="${y}" style="stroke:var(--mu)" stroke-width="5" stroke-linecap="round"/>`).join('');
  const bug = `<ellipse cx="220" cy="130" rx="50" ry="64" style="fill:color-mix(in srgb,var(--rd) 18%,transparent);stroke:var(--rd)" stroke-width="5"/><line x1="170" y1="130" x2="270" y2="130" style="stroke:var(--rd)" stroke-width="4"/>` + [[-1, 100], [-1, 140], [-1, 175], [1, 100], [1, 140], [1, 175]].map(([s, y]) => `<line x1="${220 + s * 48}" y1="${y}" x2="${220 + s * 84}" y2="${y - 14}" style="stroke:var(--rd)" stroke-width="5" stroke-linecap="round"/>`).join('');
  const roket = `<path d="M220 30 Q262 70 262 140 L262 200 L178 200 L178 140 Q178 70 220 30 Z" style="fill:color-mix(in srgb,var(--pa) 16%,transparent);stroke:var(--pa)" stroke-width="5"/><circle cx="220" cy="120" r="20" style="fill:none;stroke:var(--tr)" stroke-width="5"/>`;
  const borang = awBox(140, 30, 160, 190, 'pk', null) + [70, 110, 150].map(y => `<circle cx="168" cy="${y}" r="9" style="fill:none;stroke:var(--pk)" stroke-width="4"/><line x1="190" y1="${y}" x2="276" y2="${y}" style="stroke:var(--mu)" stroke-width="5" stroke-linecap="round"/>`).join('') + `<path d="M162 110 l6 7 12-13" style="fill:none;stroke:var(--gr)" stroke-width="4"/>`;
  return awSvg('0 0 440 240', { pad, doc, bug, roket, borang }[j] || pad, 'Ikon topik');
}

/* =================== BANK FAKTA (ikut buku teks) =================== */
// SP 3.1.1 · BT ms 104–105: lima ciri
const AWCIRI = [
  ['Interaktif', 'pemain memberikan input untuk mengawal atau mempengaruhi permainan', 'Watak melompat apabila pemain menekan kekunci Space.'],
  ['Mempunyai peraturan', 'permainan mempunyai peraturan yang perlu dipatuhi oleh pemain', 'Pemain mempunyai tiga nyawa sebelum permainan tamat.'],
  ['Mempunyai objektif', 'permainan mempunyai matlamat yang perlu dicapai oleh pemain', 'Pemain perlu mengumpul 20 bintang untuk menamatkan tahap.'],
  ['Memberikan maklum balas', 'permainan memberi tindak balas terhadap tindakan pemain melalui paparan, bunyi atau perubahan markah', 'Markah bertambah apabila pemain mengutip syiling.'],
  ['Menyediakan cabaran', 'permainan menyediakan cabaran yang menguji kemahiran pemain', 'Kelajuan halangan meningkat pada tahap yang lebih tinggi.']
];
// SP 3.1.1 · BT ms 105: Model MDA
const AWMDA = { Mekanik: 'peraturan, kawalan dan fungsi asas dalam permainan', Dinamik: 'perubahan atau keadaan yang berlaku apabila pemain berinteraksi dengan permainan', Estetika: 'pengalaman dan perasaan pemain semasa bermain' };
const AWMDAX = [['Pergerakan watak', 'Mekanik'], ['Sistem mata', 'Mekanik'], ['Bilangan nyawa', 'Mekanik'], ['Kawalan permainan', 'Mekanik'], ['Musuh mengejar watak', 'Dinamik'], ['Tahap permainan menjadi semakin sukar', 'Dinamik'], ['Pemain berasa seronok', 'Estetika'], ['Pemain berasa teruja', 'Estetika'], ['Pemain berasa tercabar', 'Estetika']];
// SP 3.1.2 · BT ms 106–107: contoh permainan, perisian, perkakasan
const AWCONTOH = [
  ['Permainan kuiz digital', 'Kahoot!, Wayground, Wordwall', 'komputer riba, tablet atau telefon pintar'],
  ['Permainan padanan dan menyusun urutan', 'Wordwall, LearningApps', 'komputer riba, tablet atau telefon pintar'],
  ['Permainan berasaskan pilihan', 'Genially, PowerPoint', 'komputer riba, tablet atau telefon pintar'],
  ['Permainan pengembaraan berasaskan misi', 'Scratch, Roblox Studio, Genially', 'komputer riba'],
  ['Permainan simulasi interaktif litar elektrik', 'Tinkercad Circuits, PhET Interactive Simulations', 'komputer riba atau tablet'],
  ['Permainan membina dunia digital', 'Minecraft Education, Roblox Studio', 'komputer riba'],
  ['Permainan pengaturcaraan dan kawalan watak', 'Scratch, Code.org, MakeCode Arcade', 'komputer riba atau tablet; papan kekunci dan tetikus'],
  ['Permainan berasaskan realiti terimbuh (AR)', 'Quiver, Merge EDU', 'telefon pintar atau tablet berkamera']
];
// SP 3.1.3 · BT ms 109–110: etika dan amalan sihat
const AWETIKA = [['Pemilihan permainan yang sesuai dengan peringkat umur', 'menyediakan had umur yang sesuai bagi setiap permainan'], ['Bahasa dan komunikasi yang baik', 'menyediakan penapisan bahasa dan kemudahan melaporkan tingkah laku negatif'],
  ['Menjaga privasi', 'melindungi data peribadi pemain'], ['Bersikap inklusif', 'mereka bentuk permainan yang menghormati kepelbagaian pemain'], ['Menghormati waktu orang lain', 'menyediakan ciri yang menggalakkan keseimbangan masa bermain'],
  ['Tidak menipu', 'mereka bentuk permainan yang adil dan bebas daripada eksploitasi'], ['Semangat kesukanan', 'menggalakkan kerjasama dan persaingan yang sihat']];
const AWSIHAT = [['Postur badan yang betul', 'memaparkan mesej atau animasi tentang postur badan yang betul sebelum permainan bermula'], ['Minum air secukupnya', 'memaparkan peringatan untuk minum air secara berkala'],
  ['Tidur yang mencukupi', 'mereka bentuk permainan yang tidak menggalakkan permainan berlebihan'], ['Berehat dan bergerak', 'memaparkan peringatan untuk berehat dan melakukan regangan'], ['Hadkan masa bermain', 'menyediakan ciri kawalan masa bermain atau had masa skrin']];
// SP 3.1.4 · BT ms 112–113
const AWJENIS = [['Strategi', 'Pemain merancang strategi dan membuat keputusan untuk mencapai matlamat permainan.'], ['Main peranan', 'Pemain mengawal watak tertentu untuk menyelesaikan pelbagai misi atau cabaran.'],
  ['Perlumbaan', 'Pemain bersaing dalam perlumbaan untuk menamatkan saingan di tempat pertama.'], ['Aksi', 'Pemain menguji kepantasan, refleks dan kemahiran mengawal watak bagi mengatasi cabaran.'],
  ['Sukan', 'Permainan meniru aktiviti sukan sebenar dalam persekitaran digital.'], ['Puzzle', 'Permainan menguji kemahiran berfikir dan menyelesaikan masalah melalui teka-teki.'], ['Simulasi', 'Permainan meniru situasi atau aktiviti sebenar dalam kehidupan harian atau pekerjaan.']];
const AWHW = ['Komputer meja atau komputer riba', 'Monitor', 'Pembesar suara', 'Fon kepala', 'Pen digital (stylus)'];
const AWSW = [['Perisian pembangunan permainan', ['Scratch', 'mBlock', 'Godot', 'Unity'], 'membangunkan permainan serta menentukan arahan, peraturan dan aliran permainan'], ['Perisian grafik', ['Canva', 'GIMP', 'Inkscape'], 'menghasilkan dan menyunting grafik seperti watak, objek, ikon dan latar belakang'],
  ['Perisian audio', ['Audacity', 'Ocenaudio'], 'merakam dan menyunting muzik latar, kesan bunyi dan rakaman suara'], ['Sistem operasi', ['Windows', 'macOS', 'Linux'], 'mengurus perkakasan komputer dan membolehkan perisian dijalankan']];
const AWSASAR = [['Kanak-kanak', 'grafik yang menarik, arahan mudah, kawalan ringkas dan tahap kesukaran rendah'], ['Remaja', 'cabaran lebih tinggi yang memerlukan strategi, penyelesaian masalah dan interaksi'], ['Orang dewasa', 'situasi lebih realistik, perancangan, membuat keputusan dan pengurusan sumber']];
// SP 3.1.5 · BT ms 114–115 (juga contoh IPO dalam BT ms 123–126)
const AWIPO = [
  ['Pemain menekan kekunci anak panah ke kanan', 'Sistem menggerakkan watak ke arah kanan', 'Watak bergerak ke kanan pada skrin'],
  ['Watak menyentuh syiling', 'Sistem mengesan sentuhan, menambah markah dan menghapuskan syiling', 'Markah bertambah dan syiling hilang daripada skrin'],
  ['Pemain menggerakkan watak untuk mengumpul syiling emas', 'Sistem menambah bilangan syiling setiap kali pemain mengumpul syiling', 'Peti harta karun dibuka apabila pemain mendapat 5 syiling emas'],
  ['Pemain memilih satu daripada tiga laluan', 'Sistem menyemak laluan yang dipilih dan menentukan hasil permainan', 'Mesej hasil laluan dipaparkan, contohnya "Anda tersesat di dalam hutan."']
];
const AWIPOK = ['Input', 'Proses', 'Output'];
const AWIPOD = { Input: 'tindakan pemain atau maklumat yang diterima oleh sistem permainan', Proses: 'tindakan yang dilakukan oleh sistem berdasarkan input yang diterima', Output: 'hasil atau maklum balas yang dipaparkan kepada pemain' };

// SP 3.2.1 · BT ms 116–120
const AWELEMEN = [['Konsep', 'menentukan tema, jenis permainan, jalan cerita, objektif dan sasaran pengguna'], ['Reka bentuk watak', 'mereka bentuk rupa, pergerakan, kebolehan dan peranan setiap watak'],
  ['Aliran permainan', 'merancang urutan permainan daripada menu utama hingga permainan tamat'], ['Mekanik permainan', 'menentukan peraturan permainan, sistem pemarkahan dan tindakan pemain'],
  ['Gaya permainan', 'merancang cara permainan dimainkan, cabaran, misi dan tahap kesukaran'], ['Antara muka pengguna', 'mereka bentuk paparan menu, butang, ikon dan maklumat supaya mudah digunakan'],
  ['Pengalaman pengguna', 'merancang pengalaman bermain yang menyeronokkan, mencabar dan sesuai dengan sasaran pengguna'], ['Enjin permainan', 'memilih enjin permainan yang sesuai berdasarkan jenis permainan dan fungsi yang diperlukan'],
  ['Manual pengguna', 'menyediakan panduan memasang, memulakan, mengawal dan bermain permainan']];
const AWMEK = [['Peraturan', 'menentukan syarat permainan'], ['Tindakan pemain', 'menentukan tindakan yang boleh dilakukan oleh pemain'], ['Halangan', 'menentukan cabaran dalam permainan'], ['Objektif', 'menentukan matlamat pemain'], ['Ganjaran', 'menentukan ganjaran yang diterima pemain'], ['Maklum balas', 'menentukan tindak balas sistem terhadap tindakan pemain']];
const AWALIRAN = ['Menu utama', 'Mula permainan', 'Tahap 1', 'Tahap 2', 'Tamat permainan', 'Main semula'];
const AWGAYA = [['Kawalan', 'cara pemain mengawal permainan'], ['Interaksi', 'interaksi antara watak dengan objek'], ['Perkembangan permainan', 'susunan cabaran'], ['Tahap kesukaran', 'peningkatan cabaran']];
// SP 3.2.2 · BT ms 121–127
const AWALGO = ['Kenal pasti fungsi permainan', 'Tentukan input, proses dan output (IPO)', 'Susun langkah algoritma (pseudokod atau carta alir)', 'Semak algoritma'];
const AWKATA = [['MULA', 'memulakan atur cara'], ['TAMAT', 'menamatkan atur cara'], ['PAPAR', 'memaparkan output'], ['MASUKKAN', 'menerima input pemain'], ['JIKA', 'membuat pilihan atau syarat'], ['JIKA TIDAK', 'pilihan lain jika syarat tidak benar'],
  ['ULANG', 'mengulangi arahan'], ['SELAGI', 'ulangan selagi syarat benar'], ['UNTUK', 'ulangan berdasarkan bilangan tertentu'], ['SET', 'menetapkan nilai kepada pemboleh ubah']];
const AWSIMBOL = [['Mula / Tamat', 'memulakan atau menamatkan proses', 'bujur'], ['Proses', 'menjalankan arahan atau pengiraan', 'segi empat tepat'], ['Input / Output', 'menerima input atau memaparkan output', 'segi empat selari'],
  ['Keputusan', 'membuat keputusan berdasarkan syarat', 'berlian'], ['Aliran', 'menunjukkan arah proses', 'anak panah'], ['Penyambung', 'menyambungkan aliran proses ke bahagian lain carta alir', 'bulatan kecil']];
const AWSTRUK = [['Jujukan', 'arahan dilaksanakan mengikut urutan yang ditetapkan', 'Penyelamat Istana: ambil pedang, buka pintu istana, lawan naga, selamatkan puteri'],
  ['Pilihan', 'sistem memberi tindak balas berbeza berdasarkan syarat atau pilihan pemain', 'Pulau Misteri: pemain memilih satu daripada tiga laluan'],
  ['Ulangan', 'arahan diulang selagi syarat benar', 'Kumpul syiling emas berulang kali sehingga mendapat 5 syiling']];
const AWISTANA = ['Mengambil pedang', 'Membuka pintu istana', 'Menewaskan naga yang menjaga puteri', 'Menyelamatkan puteri'];
const AWCIRIPS = [['Bentuk teks', 'ditulis menggunakan teks tanpa simbol khas'], ['Bahasa mudah', 'menggunakan bahasa yang mudah difahami'], ['Tersusun', 'langkah ditulis mengikut urutan yang logik'], ['Mudah diterjemahkan', 'boleh diterjemahkan kepada kod arahan']];
// SP 3.2.3 · BT ms 119–120, 128–129
const AWUI = [['Konsistensi', 'menggunakan susun atur, warna dan ikon yang seragam', 'Semua butang kawalan sama bentuk dan warna.'], ['Kebolehan menjangka', 'memastikan fungsi butang dan ikon mudah difahami', 'Ikon ❚❚ difahami sebagai butang jeda.'],
  ['Kebolehan membuat pemerhatian', 'memaparkan maklumat penting dengan jelas', 'Skor dan nyawa dipaparkan dengan jelas di atas skrin.'], ['Mudah dipelajari', 'menyediakan paparan yang ringkas dan jelas', 'Arahan permainan pendek dan jelas.'],
  ['Maklum balas', 'memberikan tindak balas terhadap tindakan pemain', 'Bunyi dan mesej "+10" muncul apabila bintang dikutip.']];
const AWUX = [['Arahan yang jelas', 'paparkan objektif dan cara bermain'], ['Maklum balas yang jelas', 'paparkan skor, nyawa dan mesej semasa permainan'], ['Pengalaman yang menyeronokkan', 'gunakan grafik, audio dan animasi yang sesuai']];
const AWENJIN = [['Mengurus aset dan logik permainan', 'mengurus grafik, audio, animasi dan logik permainan'], ['Mempercepat pembangunan', 'menyediakan komponen sedia ada untuk pembangunan permainan'], ['Menyokong pengujian', 'membolehkan permainan diuji dan ralat diperbaiki']];
const AWUIKEP = [['Mengetahui markah semasa', 'Paparkan skor pada skrin'], ['Mengetahui baki nyawa', 'Paparkan bar nyawa atau ikon hati'], ['Mengawal pergerakan watak', 'Gunakan papan kekunci atau butang kawalan'], ['Menjeda permainan', 'Sediakan butang Jeda (Pause)']];

// SP 3.3.1 · BT ms 130–141
const AWBLOK = ['Scratch', 'Blockly', 'Gamefroot', 'MakeCode', 'PictoBlox'], AWTEKS = ['Python', 'JavaScript', 'C++', 'HTML'];
const AWBLOKC = ['Seret dan lepas blok (drag and drop)', 'Mudah difahami oleh murid', 'Tidak perlu menaip kod', 'Sesuai untuk permainan asas'];
const AWTEKSC = ['Perlu menaip arahan', 'Sintaks lebih tepat dan teratur', 'Sesuai untuk permainan kompleks', 'Memberi kawalan penuh kepada pembangun'];
const AWLANGKAH = ['Daftar dan log masuk ke laman Scratch', 'Mencipta permainan baharu', 'Memilih watak dan latar belakang', 'Kod untuk watak bergerak', 'Memasukkan pemboleh ubah', 'Kod untuk objek jatuh, skor, nyawa dan tahap', 'Lakukan pengujian'];
const AWSITU = [['Permainan bermula apabila watak dipaparkan pada skrin', 'bila bendera hijau diklik'], ['Watak boleh digerakkan ke kiri dan ke kanan', 'ubah x sebanyak 10 (atau −10)'], ['Objek muncul di bahagian atas skrin dan bergerak ke bawah', 'ubah y sebanyak −5'],
  ['Markah bertambah satu mata setiap kali watak menyentuh objek', 'jika menyentuh watak maka ubah SKOR sebanyak 1'], ['Nyawa berkurang satu sekiranya objek menyentuh tanah', 'ubah NYAWA sebanyak −1'], ['Permainan tamat apabila nyawa pemain menjadi sifar', 'hentikan semua']];
const AWPUBAH = ['LEVEL', 'SKOR', 'NYAWA'];
// SP 3.3.2 · BT ms 142–143
const AWRALAT = { 'Ralat sintaks': 'kesalahan dalam penulisan sintaks bahasa pengaturcaraan yang menyebabkan kod arahan tidak dapat dilaksanakan', 'Ralat logik': 'kod arahan dapat dijalankan tetapi menghasilkan keputusan yang tidak seperti yang dikehendaki', 'Ralat masa larian': 'kod arahan dapat dimulakan, tetapi ralat berlaku semasa kod sedang dijalankan dan boleh menyebabkan atur cara terhenti' };
const AWRALATN = Object.keys(AWRALAT);
const AWRALATX = [['Salah ejaan arahan', 'Ralat sintaks'], ['Tanda kurungan tidak lengkap', 'Ralat sintaks'], ['Salah penggunaan huruf besar atau kecil', 'Ralat sintaks'], ['Pernyataan else tidak diakhiri tanda titik bertindih (:)', 'Ralat sintaks'],
  ['Formula yang salah', 'Ralat logik'], ['Syarat dalam pernyataan if yang salah', 'Ralat logik'], ['Susunan atau logik algoritma yang salah', 'Ralat logik'], ['Monyet menyentuh pisang tetapi skor berkurang (ubah skor sebanyak −1)', 'Ralat logik'],
  ['Membahagi nombor dengan sifar', 'Ralat masa larian'], ['Mengakses fail yang tiada', 'Ralat masa larian'], ['Mengakses data yang tidak wujud', 'Ralat masa larian']];
const AWKODEG = [
  { kod: ['skor = 3', 'if skor == 5:', '    print("Tahniah!")', 'else', '    print("Teruskan Bermain")'], bhs: 'PYTHON', j: 'Ralat sintaks', baiki: 'Tambah tanda titik bertindih (:) selepas else.' },
  { kod: ['bila bendera hijau diklik', 'ulang selamanya', '  jika menyentuh pisang? maka', '    ubah skor sebanyak −1'], bhs: 'SCRATCH', j: 'Ralat logik', baiki: 'Tukar ubah skor sebanyak −1 kepada ubah skor sebanyak 1.' },
  { kod: ['nombor = 10', 'jawapan = nombor / 0', 'print(jawapan)'], bhs: 'PYTHON', j: 'Ralat masa larian', baiki: 'Bahagi dengan nombor yang bukan sifar, contohnya nombor / 2.' }
];
const AWTANDA = ['Watak tidak bergerak', 'Skor tidak bertambah', 'Permainan berhenti secara tiba-tiba'];

// SP 3.4.1 · BT ms 145
const AWPASANG = [['Memastikan permainan berfungsi sempurna', 'semua fungsi seperti watak bergerak, skor dan bunyi berjalan lancar'], ['Menguji pergerakan dan interaksi', 'semak setiap elemen permainan agar tiada ralat'],
  ['Membolehkan permainan dimainkan oleh pemain', 'permainan boleh dibuka dan dimainkan oleh murid lain'], ['Mencegah ralat sebelum dihantar', 'murid boleh mengenal pasti masalah dan membetulkannya'], ['Membolehkan permainan dikongsi atau dipersembahkan', 'permainan bersedia untuk dihantar, dipaparkan atau diterbitkan']];
// SP 3.4.2 · BT ms 146–153
const AWDALAM = ['Log masuk ke laman Scratch (akaun DELIMa)', 'Buka projek permainan di My Stuff', 'Klik Share, kemudian Proceed with share', 'Salin pautan projek atau klik Copy Link', 'Kongsi pautan projek dengan rakan'];
const AWLUAR = ['Log masuk ke laman Scratch (akaun DELIMa)', 'Klik See inside pada projek di My Stuff', 'Klik File, kemudian Save to your computer (.sb3)', 'Tukar .sb3 kepada .html dengan TurboWarp (Package project, Plain HTML)', 'Pindahkan fail HTML ke pemacu pena dan kongsi'];
const AWCARA = [['Klik Share, kemudian Proceed with share', 'Dalam talian'], ['Klik Copy Link', 'Dalam talian'], ['Salin URL pada bar alamat pelayar', 'Dalam talian'], ['Rakan klik pautan untuk bermain', 'Dalam talian'],
  ['Save to your computer (fail .sb3)', 'Luar talian'], ['Package project dalam TurboWarp', 'Luar talian'], ['Salin fail HTML ke pemacu pena', 'Luar talian'], ['Buka fail HTML dengan pelayar tanpa internet', 'Luar talian']];
const AWISTILAH = [['Pautan (URL)', 'alamat projek pada bar alamat pelayar yang boleh disalin dan dikongsi'], ['Fail .sb3', 'format fail projek Scratch yang disimpan dalam komputer'], ['Fail HTML', 'fail yang boleh dibuka dengan pelayar sesawang walaupun tiada internet'],
  ['TurboWarp', 'versi ubah suai Scratch untuk menukar fail .sb3 kepada .html'], ['Pemacu pena', 'storan mudah alih untuk memindahkan fail HTML ke peranti lain'], ['Storan awan', 'tempat menyimpan fail yang boleh diakses melalui internet']];
const AWPUSTAKA = [['Keperluan perkakasan', 'peranti fizikal yang diperlukan untuk menjalankan dan memainkan permainan', 'Komputer, tablet'], ['Keperluan sistem', 'perisian yang diperlukan untuk memainkan permainan', 'Pelayar sesawang Chrome, Firefox dan Safari'],
  ['Cara mengakses permainan', 'pautan (URL) atau fail HTML serta langkah untuk mengakses permainan', 'Buka pelayar, layari pautan dan klik butang Mula'], ['Menyelesaikan masalah', 'senarai masalah biasa dan cara mengatasinya', 'Jika permainan tidak bergerak, mula semula (refresh) halaman'],
  ['Maklumat pembangun', 'maklumat asas tentang pembangun dan permainan', 'Nama pembangun, tarikh dibangunkan']];
const AWMANUAL = [['Pengenalan permainan', 'nama permainan, tujuan permainan dan ringkasan cara permainan berfungsi', 'Permainan ini menguji ketangkasan pemain mengelak halangan sambil mengumpul mata.'], ['Cara bermain', 'arahan asas untuk bermain permainan', 'Tekan anak panah kiri atau kanan untuk bergerak.'],
  ['Peraturan permainan', 'senarai syarat atau peraturan permainan', 'Pemain menang apabila mencapai 20 mata.'], ['Antara muka permainan', 'penerangan elemen antara muka permainan dan fungsinya', 'Skor menunjukkan jumlah mata yang dikumpul.']];

// SP 3.5.1 · BT ms 154–155
const AWFUNGSI = ['Menilai pengalaman sebenar pemain ketika menggunakan permainan', 'Mengenal pasti bahagian permainan yang berfungsi dengan baik', 'Mengesan ralat, masalah teknikal atau bahagian yang mengelirukan pemain', 'Memberi petunjuk kepada pembangun tentang aspek yang perlu ditambah baik atau diubah suai'];
const AWPENTING = ['Membantu meningkatkan kualiti permainan supaya lebih menarik dan mudah dimainkan', 'Memastikan permainan mencapai objektif yang ditetapkan', 'Membantu membina permainan yang lebih mesra pemain', 'Mengurangkan kesilapan atau kekeliruan apabila permainan digunakan dalam situasi sebenar'];
const AWKAEDAH = [['Meminta pemain mencuba permainan dan memberi maklum balas selepas selesai bermain', 'Rakan bermain di makmal komputer, kemudian terus memberi komen.'], ['Mengedarkan borang soal selidik dalam talian kepada pemain', 'Pautan borang dihantar kepada pemain melalui aplikasi mesej.'],
  ['Menjalankan sesi soal jawab berkumpulan untuk memahami pendapat pemain', 'Pemain duduk dalam kumpulan dan menjawab soalan tentang bahagian paling seronok.']];
const AWBORANG = [['Maklumat peribadi', 'nama penuh dan alamat e-mel pemain'], ['Penilaian permainan', 'pernyataan dengan skala sangat tidak setuju hingga sangat setuju'], ['Cadangan penambahbaikan', 'ruang komen dan cadangan pemain'], ['Soalan syor', 'adakah pemain akan mengesyorkan permainan: Ya, Tidak atau Mungkin']];
// SP 3.5.2 · BT ms 156–158
const AWANALISIS = ['Mengumpulkan semua maklum balas', 'Mengelaskan maklum balas', 'Menilai tahap kepuasan pemain', 'Mengenal pasti cadangan pemain', 'Membuat kesimpulan dan tindakan'];
const AWTUJUAN = [['Mengenal pasti kekuatan permainan', 'grafik yang menarik, jalan cerita yang jelas dan kawalan yang mudah'], ['Mengesan kelemahan atau masalah', 'pergerakan atau skor tidak berfungsi dan tahap permainan yang terlalu sukar'], ['Menambah baik pengalaman pemain', 'penambahbaikan berdasarkan cadangan dan maklum balas pemain']];
const AWBAIKI = ['Mengenal pasti kelemahan permainan', 'Mendapatkan maklum balas pemain', 'Merancang penambahbaikan', 'Melaksanakan penambahbaikan', 'Menguji semula permainan'];
const AWBAIKIT = ['Menjadikan permainan lebih menarik', 'Memudahkan kawalan oleh pemain', 'Meningkatkan keseronokan dan kepuasan pemain', 'Mengurangkan ralat dalam permainan', 'Menambah ciri baharu yang lebih kreatif'];
// komen pemain: contoh rekaan (BT ms 156 memberi jenis kekuatan / kelemahan sahaja)
const AWKOMEN = [['"Grafik syiling berkilat dan cantik."', 'Kekuatan'], ['"Kawalan anak panah mudah difahami."', 'Kekuatan'], ['"Jalan cerita permainan jelas."', 'Kekuatan'],
  ['"Skor tidak bertambah apabila saya ambil syiling."', 'Kelemahan'], ['"Tahap 1 terlalu sukar, objek jatuh terlalu laju."', 'Kelemahan'], ['"Watak tidak bergerak apabila saya tekan anak panah."', 'Kelemahan'],
  ['"Tambah bunyi apabila dapat syiling."', 'Cadangan'], ['"Buatlah tahap bonus selepas 20 mata."', 'Cadangan'], ['"Besarkan butang kawalan di telefon."', 'Cadangan']];

/* =================== QV: kepelbagaian ayat =================== */
const QV = {
  maksud: [
    ({ x }) => ({ q: `Apakah maksud <b>${x}</b>?` }),
    ({ x }) => ({ q: `Terangkan maksud <b>${x}</b>.` }),
    ({ x }) => ({ q: `Lengkapkan ayat: <b>${x}</b> ialah …` })
  ],
  istilah: [
    ({ d }) => ({ q: `Namakan istilah bagi pernyataan berikut:<br><i>${d}</i>` }),
    ({ d, jenis }) => ({ q: jenis ? `${vcap(jenis)} manakah yang ${awLow(d).replace(/\.$/, '')}?` : `Apakah istilah bagi: <i>${d}</i>` }),
    ({ d }) => ({ q: `"<i>${vcap(d)}</i>" Apakah istilah yang dimaksudkan?` })
  ],
  kelas: [
    ({ s, kat }) => ({ q: `Kelaskan pernyataan berikut sebagai ${awDan(kat.map(k => `<b>${awLow(k)}</b>`)).replace(' dan ', ' atau ')}.<br><i>${s}</i>` }),
    ({ s, tajuk }) => ({ q: `<i>${s}</i><br>Termasuk dalam ${tajuk} yang manakah pernyataan ini?` }),
    ({ s, ans, kat }) => { const N = vnama(), w = kat.filter(k => k !== ans)[0]; return Object.assign({ q: `${N} berkata "<i>${s}</i>" ialah <b>${awLow(w)}</b>. Adakah ${N} betul?` }, salah(N, ans, 'Semak semula maksud setiap kategori.')); }
  ],
  bs: [
    ({ s, ok }) => ({ q: `Nyatakan sama ada pernyataan berikut betul atau salah.<br>"${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Betul atau salah? "${s}"`, ans: ok ? 'Betul' : 'Salah' }),
    ({ s, ok }) => ({ q: `Tandakan (✓) jika betul atau (✗) jika salah: "${s}"`, ans: ok ? '✓ Betul' : '✗ Salah' })
  ],
  susun: [
    ({ ls, apa }) => ({ q: `Susun ${apa} berikut mengikut urutan yang betul.<br>${ls}` }),
    ({ ls, apa }) => ({ q: `${vcap(apa)} berikut tidak teratur: ${ls}. Susun semula mengikut urutan.` }),
    ({ ls, apa }) => ({ q: `Tulis urutan huruf yang betul bagi ${apa}:<br>${ls}` })
  ],
  senarai: [
    ({ n, apa }) => ({ q: `Senaraikan <b>${n}</b> ${apa}.` }),
    ({ n, apa }) => ({ q: `Nyatakan ${n} ${apa}.` }),
    ({ n, apa }) => ({ q: `Tuliskan ${n} ${apa}.` })
  ]
};

/* =================== pembina soalan generik =================== */
const AW = {};
AW.maksud = (r, bank, i, work) => { const [x, d] = awAt(r, bank, i); return GEN_LQ('maksud', { x, ans: vcap(d) + '.', work: [work || `${x}: ${d}.`] }); };
AW.istilah = (r, bank, i, jenis, work) => { const [x, d] = awAt(r, bank, i); return GEN_LQ('istilah', { d: vcap(d) + '.', jenis, ans: x, work: [work || `${x}: ${d}.`] }); };
AW.kelas = (r, items, kat, tajuk, i, ex, fig) => { const [s, k] = awAt(r, items, i); return GEN_LQ('kelas', { s, kat, tajuk, ans: k, work: [ex ? ex(k) : `${k}.`] }, fig ? { fig } : undefined); };
AW.bs = (r, bank, i) => { const [s, ok, w] = awAt(r, bank, i); return GEN_LQ('bs', { s, ok, ans: ok ? 'Betul' : 'Salah', work: [w] }); };
AW.susun = (r, L, apa, c) => {
  let o; do o = awShuf(r, L.map((_, k) => k)); while (o.every((v, k) => v === k));
  const H = 'abcdefg', ls = o.map((k, j) => `(${H[j]}) ${awLow(L[k])}`).join('; ');
  return GEN_LQ('susun', { ls, apa, ans: L.map((_, k) => `(${H[o.indexOf(k)]})`).join(' → '), work: [L.join(' → ') + '.'] }, { figAns: awFigLangkah(L, c) });
};
AW.senarai = (r, L, n, apa, i) => {
  const s = i == null ? awShuf(r, L).slice(0, n) : L.slice(0, n);
  return GEN_LQ('senarai', { n: ['', 'satu', 'dua', 'tiga', 'empat', 'lima'][n] || n, apa, ans: 'Mana-mana ' + n + ': ' + (i == null ? s : L).join('; ') + '.', work: [`Jawapan penuh: ${L.join('; ')}.`] });
};

/* =================== 3.1 =================== */
const AWBS1 = [ // SP 3.1.1–3.1.5 · BT ms 104–115
  ['Permainan digital interaktif membolehkan pemain memberi input dan menerima tindak balas daripada permainan.', 1, 'Ini konsep permainan digital interaktif (BT ms 104).'],
  ['Menonton video kartun ialah contoh permainan digital interaktif.', 0, 'Penonton tidak memberi input dan tiada objektif atau peraturan.'],
  ['Estetika dalam Model MDA ialah pengalaman dan perasaan pemain semasa bermain.', 1, 'Contoh: pemain berasa seronok, teruja atau tercabar.'],
  ['Musuh mengejar watak ialah contoh elemen mekanik.', 0, 'Ia contoh dinamik: perubahan semasa pemain berinteraksi.'],
  ['Tinkercad Circuits boleh digunakan untuk permainan simulasi litar elektrik.', 1, 'BT ms 107: Tinkercad Circuits dan PhET.'],
  ['Menyediakan had umur yang sesuai ialah peranan pembangun bagi etika pemilihan permainan ikut peringkat umur.', 1, 'BT ms 109.'],
  ['Audacity ialah perisian grafik.', 0, 'Audacity ialah perisian audio. Contoh perisian grafik: Canva, GIMP, Inkscape.'],
  ['Pen digital (stylus) ialah contoh perkakasan.', 1, 'Perkakasan ialah komponen fizikal (BT ms 112).'],
  ['Output ialah tindakan pemain yang diterima oleh sistem permainan.', 0, 'Itu maksud input. Output ialah hasil atau maklum balas kepada pemain.'],
  ['Permainan untuk kanak-kanak perlu mempunyai kawalan yang ringkas dan tahap kesukaran yang rendah.', 1, 'BT ms 113.']
];
const AW1 = {};
AW1.ciri = (r, i) => { const [n, d, e] = awAt(r, AWCIRI, i); return GEN_LQ('istilah', { d: vcap(d) + '.', ans: n, work: [`Contoh: ${e}`, 'Lima ciri: interaktif, mempunyai peraturan, mempunyai objektif, memberikan maklum balas, menyediakan cabaran.'] }); };       // SP 3.1.1 · BT ms 104–105
AW1.mda = (r, i) => AW.kelas(r, AWMDAX, ['Mekanik', 'Dinamik', 'Estetika'], 'elemen Model MDA', i, k => `${k}: ${AWMDA[k]}.`);                                                          // SP 3.1.1 · BT ms 105
AW1.konsep = () => GEN_LQ('maksud', { x: 'permainan digital interaktif', ans: 'Permainan yang membolehkan pemain memberikan input dan menerima tindak balas daripada permainan untuk mencapai objektif berdasarkan peraturan tertentu.', work: ['Contoh: menjawab kuiz Wordwall di tablet.'] }); // SP 3.1.1 · BT ms 104
AW1.perisian = (r, i) => { const [j, sw, hw] = awAt(r, AWCONTOH, i); return { q: `Nyatakan satu perisian dan satu perkakasan yang sesuai untuk <b>${awLow(j)}</b>.`, ans: `Perisian: ${sw}. Perkakasan: ${hw}.`, work: ['Setiap jenis permainan mempunyai keperluan perkakasan dan perisian yang berbeza (BT ms 106–107).'], fig: awFigIkon('pad') }; }; // SP 3.1.2 · BT ms 106–107
AW1.etika = (r, i) => { const [e, p] = awAt(r, AWETIKA, i); return { q: `Pembangun permainan ${p}. Etika bermain yang manakah disokong oleh tindakan ini?`, ans: e, work: [`Peranan pembangun bagi etika "${awLow(e)}": ${p}.`] }; }; // SP 3.1.3 · BT ms 109
AW1.sihat = (r, i) => { const [a, p] = awAt(r, AWSIHAT, i); return { q: `Amalan sihat: <b>${awLow(a)}</b>. Apakah peranan pembangun untuk menyokong amalan ini?`, ans: vcap(p) + '.', work: ['Amalan sihat: postur betul, minum air, tidur cukup, berehat dan bergerak, hadkan masa bermain (BT ms 110).'] }; }; // SP 3.1.3 · BT ms 110
AW1.jenis = (r, i) => { const [j, d] = awAt(r, AWJENIS, i); return GEN_LQ('istilah', { d, ans: j, work: ['Tujuh jenis: strategi, main peranan, perlumbaan, aksi, sukan, puzzle, simulasi.'] }); };   // SP 3.1.4 · BT ms 112
AW1.alat = (r, i) => { const L = AWHW.map(x => [x, 'Perkakasan']).concat(AWSW.flatMap(([j, ex]) => ex.slice(0, 2).map(x => [x, 'Perisian']))); return AW.kelas(r, L, ['Perkakasan', 'Perisian'], 'kumpulan alat', i, k => k === 'Perkakasan' ? 'Perkakasan ialah komponen fizikal.' : 'Perisian ialah aplikasi: pembangunan permainan, grafik, audio atau sistem operasi.'); }; // SP 3.1.4 · BT ms 112–113
AW1.sasar = (r, i) => { const [s, d] = awAt(r, AWSASAR, i); return { q: `Permainan yang mempunyai ${d} paling sesuai untuk sasaran pengguna yang manakah?`, ans: s, work: ['Sasaran pengguna mempengaruhi reka bentuk, tahap kesukaran, kandungan dan ciri permainan (BT ms 113).'] }; }; // SP 3.1.4 · BT ms 113
AW1.ipo = (r, i) => { const n = i == null ? r.i(0, 11) : i, [I, P, O] = AWIPO[Math.floor(n / 3) % AWIPO.length], k = n % 3, s = [I, P, O][k];                                      // SP 3.1.5 · BT ms 114–115
  return GEN_LQ('kelas', { s, kat: AWIPOK, tajuk: 'konsep IPO', ans: AWIPOK[k], work: [`${AWIPOK[k]}: ${AWIPOD[AWIPOK[k]]}.`] }, { figAns: awFigIPO(I, P, O) }); };
AW1.lengkapIPO = (r, i) => { const n = i == null ? r.i(0, 11) : i, [I, P, O] = AWIPO[n % AWIPO.length], k = Math.floor(n / 4) % 3;                                                     // SP 3.1.5 · BT ms 114–115
  return { q: `Lengkapkan bahagian <b>${AWIPOK[k].toLowerCase()}</b> bagi fungsi permainan dalam rajah.`, ans: [I, P, O][k] + '.', work: ['Input (tindakan pemain) → Proses (tindakan sistem) → Output (maklum balas kepada pemain).'], fig: awFigIPO(I, P, O, k), figAns: awFigIPO(I, P, O) }; };
AW1.k = (r, i) => { const j = i == null ? r.i(0, 2) : i % 3;                                                                                                                         // SP 3.1.4–3.1.5 · BT ms 112–115
  if (j === 0) return { q: 'Sebuah kumpulan membina permainan pengembaraan berasaskan misi untuk murid Tingkatan 1 <i>(contoh rekaan)</i>.<br>(a) Nyatakan jenis permainan yang sesuai.<br>(b) Senaraikan satu perkakasan dan satu perisian.<br>(c) Kenal pasti input, proses dan output bagi fungsi menggerakkan watak ke kanan.', ans: '(a) Main peranan. (b) Perkakasan: komputer riba; perisian: Scratch. (c) Input: pemain menekan anak panah kanan; Proses: sistem menggerakkan watak ke kanan; Output: watak bergerak ke kanan pada skrin.', work: ['Main peranan: pemain mengawal watak untuk menyelesaikan misi (BT ms 112).', 'Contoh IPO dalam BT ms 115.'], figAns: awFigIPO(...AWIPO[0]) };
  if (j === 1) return { q: 'Terangkan Model MDA bagi sebuah permainan kutip syiling. Beri satu contoh bagi setiap elemen: mekanik, dinamik dan estetika.', ans: 'Mekanik: sistem mata / bilangan nyawa / pergerakan watak. Dinamik: musuh mengejar watak / tahap semakin sukar. Estetika: pemain berasa seronok, teruja atau tercabar.', work: ['Mekanik: peraturan, kawalan dan fungsi asas.', 'Dinamik: perubahan semasa pemain berinteraksi. Estetika: pengalaman dan perasaan pemain.'] };
  return { q: 'Sebagai pembangun permainan, cadangkan <b>dua</b> ciri permainan yang menyokong etika dan <b>dua</b> ciri yang menyokong amalan sihat pemain. Justifikasikan.', ans: 'Etika: had umur yang sesuai; penapis bahasa dan butang lapor (atau lindungi data peribadi, permainan adil). Amalan sihat: peringatan minum air dan berehat; had masa skrin (atau mesej postur betul).', work: ['Etika dan peranan pembangun: BT ms 109.', 'Amalan sihat dan peranan pembangun: BT ms 110.'] };
};

/* =================== 3.2 =================== */
const AWBS2 = [ // SP 3.2.1–3.2.3 · BT ms 116–129
  ['Dokumen reka bentuk permainan disediakan sebelum membangunkan permainan.', 1, 'Ia menjadi panduan merancang setiap elemen secara sistematik (BT ms 116).'],
  ['Aliran permainan menentukan rupa dan kebolehan watak.', 0, 'Itu reka bentuk watak. Aliran permainan merancang urutan dari menu utama hingga tamat.'],
  ['Kata kunci MASUKKAN digunakan untuk menerima input pemain.', 1, 'BT ms 122.'],
  ['Simbol berbentuk berlian dalam carta alir digunakan untuk proses.', 0, 'Berlian = keputusan berdasarkan syarat. Proses = segi empat tepat.'],
  ['Struktur kawalan ulangan mengulangi arahan selagi syarat benar.', 1, 'Contoh: kumpul syiling sehingga 5 (BT ms 124–125).'],
  ['Pseudokod ditulis menggunakan simbol khas seperti carta alir.', 0, 'Pseudokod ditulis dalam bentuk teks tanpa simbol khas (BT ms 121).'],
  ['Konsistensi bermaksud susun atur, warna dan ikon yang seragam.', 1, 'Prinsip UI (BT ms 119).'],
  ['Enjin permainan membantu membina, menguji dan mengurus permainan.', 1, 'BT ms 120.'],
  ['Langkah terakhir membina algoritma ialah menyemak algoritma.', 1, 'Pastikan output betul sebelum ditukar kepada kod arahan (BT ms 121).']
];
const AW2 = {};
AW2.elemen = (r, i) => AW.istilah(r, AWELEMEN, i, 'elemen dokumen reka bentuk');                                                    // SP 3.2.1 · BT ms 116
AW2.mek = (r, i) => AW.istilah(r, AWMEK, i, 'komponen mekanik permainan');                                                          // SP 3.2.1 · BT ms 118
AW2.aliran = r => AW.susun(r, AWALIRAN, 'urutan aliran permainan', 'pu');                                                                    // SP 3.2.1 · BT ms 118
AW2.kata = (r, i) => { const [k, f] = awAt(r, AWKATA, i); const tanya = i == null ? r.f() < .5 : i % 2 === 0;                          // SP 3.2.2 · BT ms 122
  return tanya ? { q: `Apakah fungsi kata kunci pseudokod <b>${k}</b>?`, ans: vcap(f) + '.', work: ['Kata kunci pseudokod: BT ms 122.'] } : { q: `Kata kunci pseudokod manakah yang digunakan untuk ${f}?`, ans: k, work: ['Kata kunci pseudokod: BT ms 122.'] }; };
AW2.simbol = (r, i) => { const k = i == null ? r.i(0, 5) : i % 6, [n, f, b] = AWSIMBOL[k];                                             // SP 3.2.2 · BT ms 122
  return { q: 'Namakan simbol carta alir dalam rajah dan nyatakan fungsinya.', ans: `${n}: ${f}.`, work: [`Simbol ${n} berbentuk ${b}.`], fig: awFigSimbol(k) }; };
AW2.algo = r => AW.susun(r, AWALGO, 'langkah membina algoritma', 'pu');                                                                       // SP 3.2.2 · BT ms 121
AW2.struk = (r, i) => { const [n, d, e] = awAt(r, AWSTRUK, i); return { q: `Situasi: <i>${e}</i>. Apakah struktur kawalan yang digunakan?`, ans: `Struktur kawalan ${awLow(n)}`, work: [`${n}: ${d}.`, 'Tiga struktur kawalan: jujukan, pilihan dan ulangan (BT ms 123).'] }; }; // SP 3.2.2 · BT ms 123–127
AW2.istana = r => AW.susun(r, AWISTANA, 'urutan tindakan dalam permainan Penyelamat Istana', 'pu');                                         // SP 3.2.2 · BT ms 123
AW2.ui = (r, i) => { const [n, d, e] = awAt(r, AWUI, i); return { q: `<i>${e}</i> Prinsip antara muka pengguna (UI) yang manakah ditunjukkan?`, ans: n, work: [`${n}: ${d}.`] }; }; // SP 3.2.3 · BT ms 119, 128
AW2.ux = (r, i) => { const [n, d] = awAt(r, AWUX, i); return { q: `Bagi aspek UX <b>${awLow(n)}</b>, apakah perancangan pembangun?`, ans: vcap(d) + '.', work: ['UI yang baik perlu disokong UX yang baik (BT ms 129).'] }; };     // SP 3.2.3 · BT ms 129
AW2.k = (r, i) => { const j = i == null ? r.i(0, 2) : i % 3;                                                                         // SP 3.2.2–3.2.3 · BT ms 122–128
  if (j === 0) return { q: 'Pemain perlu mengumpul 5 syiling emas untuk membuka peti harta karun.<br>(a) Tulis pseudokod menggunakan struktur kawalan ulangan.<br>(b) Nyatakan simbol carta alir bagi semakan "bilangan_syiling &lt; 5?".', ans: '(a) MULA; SETKAN bilangan_syiling kepada 0; SELAGI bilangan_syiling < 5: kumpul syiling emas, TAMBAH 1 kepada bilangan_syiling; TAMAT SELAGI; PAPAR "Peti harta karun berjaya dibuka."; TAMAT. (b) Keputusan (berlian).', work: ['Pseudokod dan carta alir dalam BT ms 125.'], fig: awFigSimbol(3) };
  if (j === 1) return { q: 'Permainan Pulau Misteri: pemain memilih laluan 1 (Gua Misteri), 2 (Hutan Tebal) atau 3 (Paya Beracun). Tulis pseudokod menggunakan struktur kawalan pilihan, termasuk mesej bagi pilihan tidak sah.', ans: 'MULA; PAPAR "Pilih laluan"; MASUKKAN pilihan; JIKA pilihan = 1 PAPAR "Tahniah! Anda menemui jalan keluar."; JIKA TIDAK JIKA pilihan = 2 PAPAR "Anda tersesat di dalam hutan."; JIKA TIDAK JIKA pilihan = 3 PAPAR "Anda terperangkap di dalam paya."; JIKA TIDAK PAPAR "Pilihan tidak sah."; TAMAT JIKA; TAMAT.', work: ['BT ms 126.'] };
  return { q: 'Lakar antara muka pengguna bagi permainan Tangkap Bintang. Labelkan paparan skor, paparan nyawa, butang jeda, arahan dan kawalan pergerakan. Nyatakan dua prinsip UI yang digunakan.', ans: 'Skor dan nyawa di atas skrin, butang jeda (❚❚), arahan ringkas, butang kawalan kiri/kanan yang seragam. Prinsip: kebolehan membuat pemerhatian, konsistensi (atau kebolehan menjangka, mudah dipelajari, maklum balas).', work: ['Lakaran UI Tangkap Bintang: BT ms 128.'], kind: 'lukis' };
};

/* =================== 3.3 =================== */
const AWBS3 = [ // SP 3.3.1–3.3.2 · BT ms 130–143
  ['Scratch ialah contoh pengaturcaraan berasaskan blok.', 1, 'BT ms 130.'],
  ['Pengaturcaraan berasaskan teks tidak perlu menaip kod.', 0, 'Berasaskan teks perlu menaip arahan. Berasaskan blok tidak perlu menaip kod.'],
  ['Python ialah contoh bahasa pengaturcaraan berasaskan teks.', 1, 'Contoh lain: JavaScript, C++, HTML.'],
  ['Ralat logik menyebabkan kod tidak dapat dilaksanakan langsung.', 0, 'Itu ralat sintaks. Ralat logik: kod berjalan tetapi hasil salah.'],
  ['Membahagi nombor dengan sifar menyebabkan ralat masa larian.', 1, 'BT ms 142–143.'],
  ['Pemboleh ubah SKOR digunakan untuk menyimpan markah pemain.', 1, 'Pemboleh ubah LEVEL, SKOR dan NYAWA (BT ms 138).'],
  ['Pengaturcaraan berasaskan blok sesuai untuk permainan kompleks.', 0, 'Berasaskan blok sesuai untuk permainan asas; berasaskan teks untuk permainan kompleks.'],
  ['Langkah terakhir membina permainan dalam Scratch ialah melakukan pengujian.', 1, 'Langkah 7: klik bendera hijau untuk uji (BT ms 141).']
];
const AW3 = {};
AW3.bahasa = (r, i) => { const L = AWBLOK.map(x => [x, 'Berasaskan blok']).concat(AWTEKS.map(x => [x, 'Berasaskan teks'])); return AW.kelas(r, L, ['Berasaskan blok', 'Berasaskan teks'], 'jenis bahasa pengaturcaraan', i, k => k === 'Berasaskan blok' ? 'Blok visual disusun; seret dan lepas.' : 'Kod ditaip secara manual.'); }; // SP 3.3.1 · BT ms 130
AW3.ciri = (r, i) => { const L = AWBLOKC.map(x => [x, 'Berasaskan blok']).concat(AWTEKSC.map(x => [x, 'Berasaskan teks'])); return AW.kelas(r, L, ['Berasaskan blok', 'Berasaskan teks'], 'jenis pengaturcaraan', i, k => `Ciri pengaturcaraan ${awLow(k)} (BT ms 130).`); }; // SP 3.3.1 · BT ms 130
AW3.langkah = r => AW.susun(r, AWLANGKAH, 'langkah membina permainan dalam Scratch', 'gr');                                                  // SP 3.3.1 · BT ms 131–141
AW3.situ = (r, i) => { const [s, b] = awAt(r, AWSITU, i); return { q: `Keperluan permainan: <i>${s}</i>. Nyatakan blok kod Scratch yang sesuai.`, ans: b, work: ['Kod dibina berpandukan dokumen reka bentuk (BT ms 131, 140).'] }; }; // SP 3.3.1 · BT ms 131–140
AW3.ralatM = (r, i) => AW.maksud(r, Object.entries(AWRALAT), i);                                                                     // SP 3.3.2 · BT ms 142
AW3.ralatK = (r, i) => AW.kelas(r, AWRALATX, AWRALATN, 'jenis ralat', i, k => `${k}: ${AWRALAT[k]}.`);                                 // SP 3.3.2 · BT ms 142–143
AW3.kod = (r, i) => { const e = awAt(r, AWKODEG, i); return { q: 'Kenal pasti jenis ralat dalam kod arahan ini dan cadangkan pembetulan.', ans: `${e.j}. ${e.baiki}`, work: [`${e.j}: ${AWRALAT[e.j]}.`], fig: awFigKod(e.kod, e.bhs) }; }; // SP 3.3.2 · BT ms 142–143
AW3.k = (r, i) => { const j = i == null ? r.i(0, 2) : i % 3;                                                                         // SP 3.3.1–3.3.2 · BT ms 130–143
  if (j === 0) return { q: 'Bandingkan pengaturcaraan berasaskan blok dengan pengaturcaraan berasaskan teks dari segi cara menulis kod, kesesuaian permainan dan contoh aplikasi.', ans: 'Blok: susun blok visual (seret dan lepas), tidak perlu menaip, sesuai untuk permainan asas, contoh Scratch/MakeCode. Teks: menaip kod secara manual, sintaks tepat, sesuai untuk permainan kompleks dan kawalan penuh, contoh Python/JavaScript.', work: ['BT ms 130.'] };
  if (j === 1) return { q: 'Bina kod blok (urutan blok) bagi permainan kutip pisang: skor bermula 0, watak bergerak ke kiri dan kanan dengan anak panah, dan skor bertambah 1 apabila menyentuh pisang. Kenal pasti satu ralat logik yang mungkin berlaku.', ans: 'bila bendera hijau diklik → tetapkan SKOR kepada 0 → ulang selamanya [jika anak panah kanan ditekan ubah x sebanyak 10; jika anak panah kiri ditekan ubah x sebanyak −10; jika menyentuh pisang ubah SKOR sebanyak 1]. Ralat logik: ubah SKOR sebanyak −1 menyebabkan skor berkurang.', work: ['Langkah 4–6 dalam BT ms 137–140; ralat logik BT ms 143.'] };
  return { q: 'Seorang murid menulis kod Python berikut. (a) Kenal pasti dua ralat. (b) Nyatakan jenis setiap ralat. (c) Tulis kod yang betul.<br><code>Print("Mula")</code><br><code>nombor = 10</code><br><code>jawapan = nombor / 0</code>', ans: '(a) Print (huruf besar) dan pembahagian dengan sifar. (b) Print: ralat sintaks (salah huruf besar/kecil); / 0: ralat masa larian. (c) print("Mula"); nombor = 10; jawapan = nombor / 2.', work: ['Contoh ralat: BT ms 142–143 (kod Print ialah contoh rekaan).'] };
};

/* =================== 3.4 =================== */
const AWBS4 = [ // SP 3.4.1–3.4.2 · BT ms 145–153
  ['Memasang aplikasi memastikan permainan berfungsi sempurna sebelum dikongsi.', 1, 'Tujuan memasang aplikasi (BT ms 145).'],
  ['Perkongsian secara luar talian memerlukan sambungan internet.', 0, 'Fail HTML boleh dibuka dengan pelayar walaupun tiada internet.'],
  ['Butang Share menjadikan projek Scratch umum (public).', 1, 'BT ms 147.'],
  ['TurboWarp digunakan untuk menukar fail .sb3 kepada HTML.', 1, 'BT ms 150.'],
  ['Pelayar Chrome, Firefox dan Safari disenaraikan di bawah maklumat pembangun.', 0, 'Ia disenaraikan di bawah keperluan sistem (BT ms 152).'],
  ['Manual pengguna menerangkan syarat menang dan kalah dalam bahagian peraturan permainan.', 1, 'BT ms 153.'],
  ['Pautan projek boleh disalin daripada bar alamat pelayar.', 1, 'Atau klik Copy Link (BT ms 148).']
];
const AW4 = {};
AW4.pasang = (r, i) => { const [t, d] = awAt(r, AWPASANG, i); return { q: `"<i>${vcap(d)}.</i>" Tujuan memasang aplikasi permainan yang manakah diterangkan?`, ans: t, work: ['Lima tujuan memasang aplikasi: BT ms 145.'] }; }; // SP 3.4.1 · BT ms 145
AW4.cara = (r, i) => AW.kelas(r, AWCARA, ['Dalam talian', 'Luar talian'], 'cara perkongsian', i, k => k === 'Dalam talian' ? 'Dalam talian: perlu internet, kongsi pautan (URL).' : 'Luar talian: tanpa internet, fail HTML dipindahkan dengan pemacu pena.'); // SP 3.4.2 · BT ms 146–151
AW4.istilah = (r, i) => AW.istilah(r, AWISTILAH, i);                                                                                     // SP 3.4.2 · BT ms 146–151
AW4.dalam = r => AW.susun(r, AWDALAM, 'langkah perkongsian secara dalam talian', 'pa');                                                        // SP 3.4.2 · BT ms 146–148
AW4.luar = r => AW.susun(r, AWLUAR, 'langkah perkongsian secara luar talian', 'pa');                                                           // SP 3.4.2 · BT ms 149–151
AW4.pustaka = (r, i) => { const [n, d, e] = awAt(r, AWPUSTAKA, i); return { q: `Dalam dokumen pustaka, item manakah yang mengandungi contoh berikut: <i>${e}</i>?`, ans: n, work: [`${n}: ${d}.`] }; }; // SP 3.4.2 · BT ms 152
AW4.manual = (r, i) => { const [n, d, e] = awAt(r, AWMANUAL, i); return { q: `Bahagian manual pengguna yang manakah sesuai bagi ayat ini: <i>"${e}"</i>`, ans: n, work: [`${n}: ${d}.`] }; }; // SP 3.4.2 · BT ms 153
AW4.k = (r, i) => { const j = i == null ? r.i(0, 2) : i % 3;                                                                          // SP 3.4.1–3.4.2 · BT ms 145–153
  if (j === 0) return { q: 'Sepupu Mei Ling tinggal di rumah tanpa internet dan mahu mencuba permainan kumpulan kamu <i>(contoh rekaan)</i>. Cadangkan cara perkongsian dan terangkan langkah-langkahnya.', ans: 'Luar talian: log masuk Scratch → See inside → File, Save to your computer (.sb3) → buka dalam TurboWarp, Package project (Plain HTML) → salin fail HTML ke pemacu pena → buka dengan pelayar.', work: ['BT ms 149–151.'] };
  if (j === 1) return { q: 'Sediakan manual pengguna ringkas bagi permainan kutip syiling yang mengandungi empat bahagian.', ans: 'Pengenalan permainan (nama, tujuan); cara bermain (anak panah kiri/kanan, kumpul syiling); peraturan (menang: 20 mata; kalah: terkena halangan 3 kali); antara muka (skor, nyawa).', work: ['Kandungan manual pengguna: BT ms 153.'] };
  return { q: 'Bandingkan perkongsian permainan secara dalam talian dengan luar talian dari segi keperluan internet, bahan yang dikongsi dan cara pemain membukanya.', ans: 'Dalam talian: perlu internet, kongsi pautan (URL), pemain klik pautan. Luar talian: tidak perlu internet, kongsi fail HTML melalui pemacu pena, pemain buka fail dengan pelayar.', work: ['BT ms 146–151.'] };
};

/* =================== 3.5 =================== */
const AWBS5 = [ // SP 3.5.1–3.5.2 · BT ms 154–158
  ['Maklum balas pemain membantu mengesan ralat dan bahagian yang mengelirukan.', 1, 'Fungsi maklum balas (BT ms 155).'],
  ['Maklum balas hanya boleh dikumpul secara bersemuka.', 0, 'Ia boleh dikumpul secara bersemuka atau dalam talian (DSKP SP 3.5.1).'],
  ['Langkah pertama menganalisis maklum balas ialah membuat kesimpulan.', 0, 'Langkah pertama: mengumpulkan semua maklum balas.'],
  ['Selepas melaksanakan penambahbaikan, permainan perlu diuji semula.', 1, 'Langkah 5 penambahbaikan (BT ms 157).'],
  ['Borang soal selidik boleh menggunakan skala sangat tidak setuju hingga sangat setuju.', 1, 'Bahagian penilaian permainan (BT ms 154).'],
  ['"Skor tidak bertambah" ialah kekuatan permainan.', 0, 'Ia kelemahan atau masalah permainan.'],
  ['Penambahbaikan dirancang mengikut keutamaan, bermula dengan masalah paling ketara.', 1, 'Langkah 3 penambahbaikan (BT ms 157).']
];
const AW5 = {};
AW5.fungsi = (r, i) => AW.senarai(r, AWFUNGSI, 2, 'fungsi maklum balas pemain', i);                                                     // SP 3.5.1 · BT ms 155
AW5.kaedah = (r, i) => { const [k, s] = awAt(r, AWKAEDAH, i); return { q: `Situasi: <i>${s}</i> <i>(contoh rekaan)</i>. Kaedah mendapatkan maklum balas yang manakah digunakan?`, ans: k, work: ['Tiga contoh kaedah: BT ms 155.'] }; }; // SP 3.5.1 · BT ms 155
AW5.borang = (r, i) => { const [b, d] = awAt(r, AWBORANG, i); return { q: `Bahagian borang maklum balas yang manakah mengandungi ${d}?`, ans: b, work: ['Contoh borang: BT ms 154.'] }; };          // SP 3.5.1 · BT ms 154
AW5.penting = (r, i) => AW.senarai(r, AWPENTING, 2, 'kepentingan mengumpul maklum balas', i);                                          // SP 3.5.1 · BT ms 155
AW5.komen = (r, i) => AW.kelas(r, AWKOMEN, ['Kekuatan', 'Kelemahan', 'Cadangan'], 'hasil analisis', i, k => `Komen ini ialah ${awLow(k)} permainan (komen ialah contoh rekaan).`); // SP 3.5.2 · BT ms 156
AW5.analisis = r => AW.susun(r, AWANALISIS, 'langkah menganalisis maklum balas', 'pk');                                                        // SP 3.5.2 · BT ms 156
AW5.baiki = r => AW.susun(r, AWBAIKI, 'langkah melakukan penambahbaikan', 'pk');                                                               // SP 3.5.2 · BT ms 157
AW5.tujuan = (r, i) => { const [t, e] = awAt(r, AWTUJUAN, i); return { q: `Contoh hasil analisis: <i>${e}</i>. Tujuan analisis yang manakah berkaitan?`, ans: t, work: ['Tiga tujuan analisis maklum balas: BT ms 156.'] }; }; // SP 3.5.2 · BT ms 156
AW5.k = (r, i) => { const j = i == null ? r.i(0, 2) : i % 3;                                                                          // SP 3.5.1–3.5.2 · BT ms 154–158
  if (j === 0) return { q: 'Reka satu borang maklum balas digital bagi permainan kumpulan kamu. Nyatakan empat bahagian borang dan beri satu contoh soalan bagi setiap bahagian.', ans: 'Maklumat peribadi (nama, e-mel); penilaian permainan (contoh: "Kawalan permainan mudah difahami" skala 1–5); cadangan penambahbaikan (komen terbuka); soalan syor (Ya / Tidak / Mungkin).', work: ['Contoh borang: BT ms 154.'] };
  if (j === 1) return { q: 'Maklum balas pemain <i>(contoh rekaan)</i>: "Grafik cantik", "Skor tidak bertambah", "Tambah muzik latar". (a) Kelaskan setiap komen. (b) Cadangkan langkah seterusnya mengikut keutamaan.', ans: '(a) Grafik cantik: kekuatan; skor tidak bertambah: kelemahan; tambah muzik: cadangan. (b) Baiki ralat skor dahulu (masalah paling ketara), laksanakan, kemudian uji semula; tambah muzik selepas itu.', work: ['Tujuan analisis: BT ms 156. Langkah penambahbaikan: BT ms 157.'] };
  return { q: 'Terangkan lima langkah menganalisis maklum balas dan kaitkan dengan objektif permainan.', ans: 'Kumpul semua maklum balas → kelaskan → nilai tahap kepuasan pemain → kenal pasti cadangan → buat kesimpulan dan tindakan. Analisis menilai sejauh mana permainan membantu pemain mencapai objektif.', work: ['BT ms 156; DSKP SP 3.5.2.'] };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '3.1': { // SP 3.1.1–3.1.5 · BT ms 104–115
    m: [() => AW1.ciri(awRG), () => AW1.mda(awRG), () => AW1.konsep(awRG), () => AW1.jenis(awRG), () => AW.bs(awRG, AWBS1), () => AW1.ipo(awRG)],
    s: [() => AW1.perisian(awRG), () => AW1.etika(awRG), () => AW1.sihat(awRG), () => AW1.sasar(awRG), () => AW1.lengkapIPO(awRG)],
    k: [() => AW1.k(awRG)]
  },
  '3.2': { // SP 3.2.1–3.2.3 · BT ms 116–129
    m: [() => AW2.elemen(awRG), () => AW2.mek(awRG), () => AW2.kata(awRG), () => AW2.simbol(awRG), () => AW.bs(awRG, AWBS2)],
    s: [() => AW2.aliran(awRG), () => AW2.algo(awRG), () => AW2.struk(awRG), () => AW2.ui(awRG), () => AW2.ux(awRG)],
    k: [() => AW2.k(awRG)]
  },
  '3.3': { // SP 3.3.1–3.3.2 · BT ms 130–143
    m: [() => AW3.bahasa(awRG), () => AW3.ciri(awRG), () => AW3.ralatM(awRG), () => AW3.ralatK(awRG), () => AW.bs(awRG, AWBS3)],
    s: [() => AW3.langkah(awRG), () => AW3.situ(awRG), () => AW3.kod(awRG)],
    k: [() => AW3.k(awRG)]
  },
  '3.4': { // SP 3.4.1–3.4.2 · BT ms 145–153
    m: [() => AW4.pasang(awRG), () => AW4.cara(awRG), () => AW4.istilah(awRG), () => AW.bs(awRG, AWBS4)],
    s: [() => AW4.dalam(awRG), () => AW4.luar(awRG), () => AW4.pustaka(awRG), () => AW4.manual(awRG)],
    k: [() => AW4.k(awRG)]
  },
  '3.5': { // SP 3.5.1–3.5.2 · BT ms 154–158
    m: [() => AW5.fungsi(awRG), () => AW5.kaedah(awRG), () => AW5.borang(awRG), () => AW5.komen(awRG), () => AW.bs(awRG, AWBS5)],
    s: [() => AW5.penting(awRG), () => AW5.analisis(awRG), () => AW5.baiki(awRG), () => AW5.tujuan(awRG)],
    k: [() => AW5.k(awRG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const awOff = {};
const awI = (g, i) => { if (awOff[g] == null || i === 0) awOff[g] = wri(0, 50); return i + awOff[g]; };
// 3.1
WG.ciri = i => AW1.ciri(awRW, awI('ciri', i));             // SP 3.1.1 · BT ms 104–105
WG.mda = i => AW1.mda(awRW, awI('mda', i));                // SP 3.1.1 · BT ms 105
WG.bs1 = i => AW.bs(awRW, AWBS1, awI('bs1', i));           // SP 3.1.1–3.1.5 · BT ms 104–115
WG.jenis = i => AW1.jenis(awRW, awI('jenis', i));          // SP 3.1.4 · BT ms 112
WG.ipo = i => AW1.ipo(awRW, awI('ipo', i));                // SP 3.1.5 · BT ms 114–115
WG.perisian = i => AW1.perisian(awRW, awI('perisian', i)); // SP 3.1.2 · BT ms 106–107
WG.etika = i => AW1.etika(awRW, awI('etika', i));          // SP 3.1.3 · BT ms 109
WG.sihat = i => AW1.sihat(awRW, awI('sihat', i));          // SP 3.1.3 · BT ms 110
WG.lengkapIPO = i => AW1.lengkapIPO(awRW, awI('lipo', i)); // SP 3.1.5 · BT ms 114–115
WG.k31 = i => AW1.k(awRW, i);                              // SP 3.1.4–3.1.5 · BT ms 105–115
// 3.2
WG.elemen = i => AW2.elemen(awRW, awI('elemen', i));       // SP 3.2.1 · BT ms 116
WG.mek = i => AW2.mek(awRW, awI('mek', i));                // SP 3.2.1 · BT ms 118
WG.kata = i => AW2.kata(awRW, awI('kata', i));             // SP 3.2.2 · BT ms 122
WG.simbol = i => AW2.simbol(awRW, i);                      // SP 3.2.2 · BT ms 122
WG.bs2 = i => AW.bs(awRW, AWBS2, awI('bs2', i));           // SP 3.2.1–3.2.3 · BT ms 116–129
WG.aliran = () => AW2.aliran(awRW);                        // SP 3.2.1 · BT ms 118
WG.algo = () => AW2.algo(awRW);                            // SP 3.2.2 · BT ms 121
WG.struk = i => AW2.struk(awRW, i);                        // SP 3.2.2 · BT ms 123–127
WG.ui = i => AW2.ui(awRW, awI('ui', i));                   // SP 3.2.3 · BT ms 119, 128
WG.k32 = i => AW2.k(awRW, i);                              // SP 3.2.2–3.2.3 · BT ms 122–128
// 3.3
WG.bahasa = i => AW3.bahasa(awRW, awI('bahasa', i));       // SP 3.3.1 · BT ms 130
WG.ciri3 = i => AW3.ciri(awRW, awI('ciri3', i));           // SP 3.3.1 · BT ms 130
WG.ralatM = i => AW3.ralatM(awRW, i);                      // SP 3.3.2 · BT ms 142
WG.ralatK = i => AW3.ralatK(awRW, awI('ralatK', i));       // SP 3.3.2 · BT ms 142–143
WG.bs3 = i => AW.bs(awRW, AWBS3, awI('bs3', i));           // SP 3.3.1–3.3.2 · BT ms 130–143
WG.langkah = () => AW3.langkah(awRW);                      // SP 3.3.1 · BT ms 131–141
WG.situ = i => AW3.situ(awRW, awI('situ', i));             // SP 3.3.1 · BT ms 131–140
WG.kod = i => AW3.kod(awRW, i);                            // SP 3.3.2 · BT ms 142–143
WG.k33 = i => AW3.k(awRW, i);                              // SP 3.3.1–3.3.2 · BT ms 130–143
// 3.4
WG.pasang = i => AW4.pasang(awRW, awI('pasang', i));       // SP 3.4.1 · BT ms 145
WG.cara = i => AW4.cara(awRW, awI('cara', i));             // SP 3.4.2 · BT ms 146–151
WG.istilah4 = i => AW4.istilah(awRW, awI('ist4', i));      // SP 3.4.2 · BT ms 146–151
WG.bs4 = i => AW.bs(awRW, AWBS4, awI('bs4', i));           // SP 3.4.1–3.4.2 · BT ms 145–153
WG.dalam = () => AW4.dalam(awRW);                          // SP 3.4.2 · BT ms 146–148
WG.luar = () => AW4.luar(awRW);                            // SP 3.4.2 · BT ms 149–151
WG.pustaka = i => AW4.pustaka(awRW, awI('pust', i));       // SP 3.4.2 · BT ms 152
WG.manual = i => AW4.manual(awRW, awI('man', i));          // SP 3.4.2 · BT ms 153
WG.k34 = i => AW4.k(awRW, i);                              // SP 3.4.1–3.4.2 · BT ms 145–153
// 3.5
WG.fungsi = i => AW5.fungsi(awRW, i);                      // SP 3.5.1 · BT ms 155
WG.kaedah = i => AW5.kaedah(awRW, awI('kaedah', i));       // SP 3.5.1 · BT ms 155
WG.borang = i => AW5.borang(awRW, awI('borang', i));       // SP 3.5.1 · BT ms 154
WG.komen = i => AW5.komen(awRW, awI('komen', i));          // SP 3.5.2 · BT ms 156
WG.bs5 = i => AW.bs(awRW, AWBS5, awI('bs5', i));           // SP 3.5.1–3.5.2 · BT ms 154–158
WG.penting = i => AW5.penting(awRW, i);                    // SP 3.5.1 · BT ms 155
WG.analisis = () => AW5.analisis(awRW);                    // SP 3.5.2 · BT ms 156
WG.baiki = () => AW5.baiki(awRW);                          // SP 3.5.2 · BT ms 157
WG.tujuan = i => AW5.tujuan(awRW, awI('tujuan', i));       // SP 3.5.2 · BT ms 156
WG.k35 = i => AW5.k(awRW, i);                              // SP 3.5.1–3.5.2 · BT ms 154–158

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '3.1': [['m', 'ciri', 3], ['m', 'mda', 5], ['m', 'bs1', 4], ['m', 'jenis', 3], ['m', 'ipo', 3], ['s', 'perisian', 2], ['s', 'etika', 2], ['s', 'sihat', 2], ['s', 'lengkapIPO', 3], ['k', 'k31', 3]],
  '3.2': [['m', 'elemen', 5], ['m', 'mek', 3], ['m', 'kata', 4], ['m', 'simbol', 3], ['m', 'bs2', 3], ['s', 'aliran', 1], ['s', 'algo', 1], ['s', 'struk', 3], ['s', 'ui', 4], ['k', 'k32', 3]],
  '3.3': [['m', 'bahasa', 5], ['m', 'ciri3', 3], ['m', 'ralatM', 3], ['m', 'ralatK', 4], ['m', 'bs3', 3], ['s', 'langkah', 1], ['s', 'situ', 5], ['s', 'kod', 3], ['k', 'k33', 3]],
  '3.4': [['m', 'pasang', 4], ['m', 'cara', 5], ['m', 'istilah4', 5], ['m', 'bs4', 4], ['s', 'dalam', 1], ['s', 'luar', 1], ['s', 'pustaka', 4], ['s', 'manual', 3], ['k', 'k34', 3]],
  '3.5': [['m', 'fungsi', 1], ['m', 'kaedah', 3], ['m', 'borang', 4], ['m', 'komen', 6], ['m', 'bs5', 4], ['s', 'penting', 1], ['s', 'analisis', 1], ['s', 'baiki', 1], ['s', 'tujuan', 3], ['s', 'struk5', 3], ['k', 'k35', 3]]
};
// 3.5 sederhana tambahan: tujuan penambahbaikan (situasi = contoh rekaan) // SP 3.5.2 · BT ms 158
const AWBAIKIX = [['Pembangun membesarkan butang kawalan', 'Memudahkan kawalan oleh pemain'], ['Pembangun membaiki skor yang tidak bertambah', 'Mengurangkan ralat dalam permainan'], ['Pembangun menambah tahap bonus', 'Menambah ciri baharu yang lebih kreatif']];
WG.struk5 = i => { const [x, t] = AWBAIKIX[i % 3]; return { q: `${x} selepas menerima maklum balas <i>(contoh rekaan)</i>. Nyatakan tujuan penambahbaikan ini.`, ans: t, work: ['Tujuan penambahbaikan: ' + AWBAIKIT.join('; ') + ' (BT ms 158).'] }; };

/* =================== GAMES: soalan pilih jawapan =================== */
function awOpts(ans, cands) {
  const w = shuffle([...new Set(cands.filter(x => x !== ans))]).slice(0, 3);
  const opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const awMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const CQGEN = {
  konsep: [ // SP 3.1.1 · BT ms 104–105
    () => { const [n, d] = pick(AWCIRI); return awMcq(`Ciri permainan digital interaktif: <i>${d}</i>. Ciri ini ialah …`, awFigIkon('pad'), awOpts(n, AWCIRI.map(x => x[0]))); },
    () => { const [s, k] = pick(AWMDAX); return awMcq(`"<i>${s}</i>" ialah elemen Model MDA yang mana?`, awFigIkon('pad'), awOpts(k, ['Mekanik', 'Dinamik', 'Estetika', 'Output'])); },
    () => { const k = pick(Object.keys(AWMDA)); return awMcq(`Dalam Model MDA, <i>${AWMDA[k]}</i> ialah …`, awFigIkon('pad'), awOpts(k, ['Mekanik', 'Dinamik', 'Estetika', 'Input'])); }
  ],
  etika: [ // SP 3.1.2–3.1.3 · BT ms 106–110
    () => { const [e, p] = pick(AWETIKA); return awMcq(`Pembangun ${p}. Ini menyokong etika …`, awFigIkon('pad'), awOpts(e, AWETIKA.map(x => x[0]))); },
    () => { const [a, p] = pick(AWSIHAT); return awMcq(`Pembangun ${p}. Amalan sihat yang disokong ialah …`, awFigIkon('pad'), awOpts(a, AWSIHAT.map(x => x[0]))); },
    () => { const [j, sw] = pick(AWCONTOH); return awMcq(`Perisian yang boleh digunakan untuk <b>${awLow(j)}</b> ialah …`, awFigIkon('pad'), awOpts(sw.split(', ')[0], AWCONTOH.map(x => x[1].split(', ')[0]).concat(['Audacity']))); }
  ],
  jenis: [ // SP 3.1.4 · BT ms 112–113
    () => { const [j, d] = pick(AWJENIS); return awMcq(`${d} Jenis permainan ini ialah …`, awFigIkon('pad'), awOpts(j, AWJENIS.map(x => x[0]))); },
    () => { const s = pick(AWSW), x = pick(s[1]); return awMcq(`<b>${x}</b> ialah contoh …`, awFigIkon('pad'), awOpts(s[0], AWSW.map(y => y[0]))); },
    () => { const hw = Math.random() < .5, x = hw ? pick(AWHW) : pick(['Scratch', 'GIMP', 'Audacity', 'Windows']); return awMcq(`<b>${x}</b> ialah …`, awFigIkon('pad'), awOpts(hw ? 'Perkakasan' : 'Perisian', ['Perkakasan', 'Perisian', 'Sasaran pengguna', 'Jenis permainan'])); }
  ],
  ipo: [ // SP 3.1.5 · BT ms 114–115
    () => { const row = pick(AWIPO), k = ri(0, 2); return awMcq(`"<i>${row[k]}</i>" ialah …`, awFigIPO(...row, k), awOpts(AWIPOK[k], ['Input', 'Proses', 'Output', 'Peraturan'])); },
    () => { const k = ri(0, 2); return awMcq(`${vcap(AWIPOD[AWIPOK[k]])} dikenali sebagai …`, awFigIPO(...AWIPO[0], k), awOpts(AWIPOK[k], ['Input', 'Proses', 'Output', 'Objektif'])); }
  ],
  dokumen: [ // SP 3.2.1, 3.2.3 · BT ms 116–129
    () => { const [n, d] = pick(AWELEMEN); return awMcq(`Elemen dokumen reka bentuk yang ${d} ialah …`, awFigIkon('doc'), awOpts(n, AWELEMEN.map(x => x[0]))); },
    () => { const [n, , e] = pick(AWUI); return awMcq(`<i>${e}</i> Prinsip UI ini ialah …`, awFigIkon('doc'), awOpts(n, AWUI.map(x => x[0]))); },
    () => { const [n, d] = pick(AWMEK); return awMcq(`Komponen mekanik permainan yang ${d} ialah …`, awFigIkon('doc'), awOpts(n, AWMEK.map(x => x[0]))); }
  ],
  algoritma: [ // SP 3.2.2 · BT ms 121–127
    () => { const [k, f] = pick(AWKATA); return awMcq(`Kata kunci pseudokod untuk <i>${f}</i> ialah …`, awFigIkon('doc'), awOpts(k, AWKATA.map(x => x[0]))); },
    () => { const k = ri(0, 5); return awMcq('Simbol carta alir ini digunakan untuk …', awFigSimbol(k), awOpts(vcap(AWSIMBOL[k][1]), AWSIMBOL.map(x => vcap(x[1])))); },
    () => { const [n, , e] = pick(AWSTRUK); return awMcq(`<i>${e}</i>. Struktur kawalan ini ialah …`, awFigIkon('doc'), awOpts(n, ['Jujukan', 'Pilihan', 'Ulangan', 'Output'])); }
  ],
  kod: [ // SP 3.3.1–3.3.2 · BT ms 130–143
    () => { const b = Math.random() < .5, x = pick(b ? AWBLOK : AWTEKS); return awMcq(`<b>${x}</b> ialah contoh pengaturcaraan …`, awFigIkon('bug'), awOpts(b ? 'Berasaskan blok' : 'Berasaskan teks', ['Berasaskan blok', 'Berasaskan teks', 'Berasaskan kertas', 'Berasaskan suara'])); },
    () => { const [s, k] = pick(AWRALATX); return awMcq(`<i>${s}</i> menyebabkan …`, awFigIkon('bug'), awOpts(k, AWRALATN.concat(['Ralat perkakasan']))); },
    () => { const e = pick(AWKODEG); return awMcq('Jenis ralat dalam kod ini ialah …', awFigKod(e.kod, e.bhs), awOpts(e.j, AWRALATN.concat(['Tiada ralat']))); }
  ],
  lancar: [ // SP 3.4.1–3.4.2 · BT ms 145–153
    () => { const [s, k] = pick(AWCARA); return awMcq(`<i>${s}</i>: perkongsian secara …`, awFigIkon('roket'), awOpts(k, ['Dalam talian', 'Luar talian', 'Bersemuka', 'Bertulis'])); },
    () => { const [n, d] = pick(AWISTILAH); return awMcq(`${vcap(d)} ialah …`, awFigIkon('roket'), awOpts(n, AWISTILAH.map(x => x[0]))); },
    () => { const [n, , e] = pick(AWMANUAL); return awMcq(`Bahagian manual pengguna bagi ayat "<i>${e}</i>" ialah …`, awFigIkon('roket'), awOpts(n, AWMANUAL.map(x => x[0]))); }
  ],
  nilai: [ // SP 3.5.1–3.5.2 · BT ms 154–158
    () => { const [s, k] = pick(AWKOMEN); return awMcq(`Komen pemain ${s} <i>(contoh rekaan)</i> ialah …`, awFigIkon('borang'), awOpts(k, ['Kekuatan', 'Kelemahan', 'Cadangan', 'Objektif'])); },
    () => { const k = ri(0, 4); return awMcq(`Langkah ${k + 1} menganalisis maklum balas ialah …`, awFigIkon('borang'), awOpts(AWANALISIS[k], AWANALISIS)); },
    () => { const [k, s] = pick(AWKAEDAH); return awMcq(`<i>${s}</i> Kaedah ini ialah …`, awFigIkon('borang'), awOpts(k, AWKAEDAH.map(x => x[0]).concat(['Menulis manual pengguna']))); }
  ]
};
const CQT = { konsep: 'Konsep & Model MDA', etika: 'Contoh, etika & amalan sihat', jenis: 'Jenis, perkakasan & perisian', ipo: 'Input, proses & output', dokumen: 'Dokumen reka bentuk & UI', algoritma: 'Pseudokod & carta alir', kod: 'Bahasa & ralat', lancar: 'Melancarkan permainan', nilai: 'Maklum balas & penambahbaikan' };
function awCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.konsep;
  const k = Math.min(fns.length - 1, L === 0 ? (Math.random() < .7 ? 0 : 1) : Math.random() < .7 ? L : L - 1);
  return fns[k]();
}
function gq(level) { return awCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return awCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
