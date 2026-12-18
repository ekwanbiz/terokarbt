'use strict';
/* =================== PENYIASAT · SOALAN PROJEK 1 PENYIASAT MUDA (Teknologi dan Digital Tingkatan 1) ===================
   Soalan konsep: bank tetap dipilih secara rawak. Latihan Kelas guna Math.random, Lembaran Kerja guna rawak berbenih
   (wri/wpick/WR) supaya bank sentiasa sama. Fakta ikut DSKP TnD T1 (8 Julai 2025) dan buku teks TnD T1.
   Rujukan: "BT ms N" = nombor halaman bercetak buku teks. Nama global berawalan pz supaya tidak bertembung dengan teras. */

/* =================== pembantu rawak =================== */
const pzRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const pzRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const pzShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pzAt = (r, a, i) => (i == null ? r.p(a) : a[i % a.length]);
const pzLow = s => s[0].toLowerCase() + s.slice(1);
const pzBID = ['Elektrik', 'Perpaipan', 'Perabot'];

/* =================== BANK FAKTA =================== */
// SP 1.1.3 · BT ms 10–11: contoh kerosakan [kerosakan, bidang]
const PZKER = [['Kabel terkoyak dan wayar terdedah', 'Elektrik'], ['Bau hangit atau kesan gelap pada plag 3 pin', 'Elektrik'], ['Suis longgar atau tidak berfungsi semasa ditekan', 'Elektrik'],
  ['Air menitis berterusan daripada pili', 'Perpaipan'], ['Singki tersumbat', 'Perpaipan'], ['Kerusi bergoyang', 'Perabot'], ['Kaki meja patah', 'Perabot'], ['Engsel pintu rosak', 'Perabot']];
// SP 1.1.1 · BT ms 4–5, 12; DSKP Glosari
const PZDEF = {
  teknologi: ['teknologi', 'penggunaan ilmu sains untuk mencipta alat, sistem atau kaedah yang dapat menyelesaikan masalah dan memudahkan urusan harian manusia', 'BT ms 4'],
  kelestarian: ['kelestarian', 'amalan memelihara dan memulihkan persekitaran secara berterusan agar sumber dapat digunakan dengan bijak dan berterusan', 'BT ms 5'],
  borang: ['borang digital', 'borang yang dihasilkan menggunakan aplikasi seperti Google Form atau aplikasi yang sesuai', 'Glosari DSKP'],
  baikpulih: ['kerja baik pulih', 'salah satu amalan kelestarian: peralatan yang rosak dibaiki dan digunakan semula', 'BT ms 5'],
  inovasi: ['inovasi', 'memperkenalkan sesuatu yang baharu atau membaik pulih sesuatu yang sedia ada untuk menjadikannya lebih baik', 'Glosari DSKP'],
  ai: ['kecerdasan buatan (AI)', 'teknologi yang membolehkan komputer melakukan tugas yang biasanya memerlukan kebijaksanaan manusia, seperti mengenal pasti corak, membuat ramalan dan memberikan cadangan', 'BT ms 162'],
  prompt: ['prompt', 'arahan atau soalan yang diberikan oleh pengguna kepada sistem AI untuk melaksanakan sesuatu tugas', 'BT ms 164'],
  beretika: ['beretika', 'amalan menggunakan teknologi seperti kecerdasan buatan (AI) dan Internet berdasarkan nilai moral dan prinsip yang betul', 'Glosari DSKP'],
  laporan: ['laporan kerja baik pulih', 'dokumen rasmi yang merekodkan keseluruhan proses membaiki, mengganti atau menyelenggara peralatan dan perkakasan yang rosak', 'BT ms 56'],
  storan: ['storan awan', 'tempat menyimpan fail atau data yang boleh diakses melalui Internet', 'BT ms 58']
};
// SP 1.1.2 · BT ms 6–7: [amalan, kumpulan]
const PZAMALK = ['Inventori dan pelaporan kerosakan secara digital', 'Pembaikan dan pengurusan sisa elektronik', 'Inovasi baik pulih menggunakan cetakan 3D', 'Penyelenggaraan dan baik pulih kemudahan lestari'];
const PZAMAL = [['Sistem label peralatan bernombor', 0], ['Borang rekod baik pulih', 0], ["Kelab 'Doktor Gajet' sekolah", 1], ['Pengasingan sisa elektronik ke pusat kitar semula', 1],
  ['Pengeluaran alat ganti ringkas dengan pencetak 3D', 2], ['Pembangunan prototaip pembaikan alatan', 2], ['Penyelenggaraan sistem siraman automatik', 3], ['Pemantauan kerosakan kemudahan sekolah pada peta digital', 3]];
// SP 1.1.3 · BT ms 12
const PZCIRI = ['Medan wajib untuk maklumat penting', 'Mudah diakses', 'Boleh memuat naik gambar', 'Bahasa yang jelas dan mudah difahami', 'Selamat (tidak meminta maklumat peribadi)', 'Susun atur yang ringkas'];
const PZKELB = [['Kecekapan maklumat', 'mengurangkan kesilapan dan kehilangan data berbanding borang manual'], ['Akses pantas', 'boleh diakses melalui pelbagai peranti seperti telefon pintar dan komputer'],
  ['Jejak audit', 'memudahkan pemantauan status pembaikan dan rekod sejarah kerosakan'], ['Sokongan kelestarian', 'mengurangkan penggunaan kertas dan menyokong amalan hijau']];
// SP 1.1.3 · DSKP nota: medan borang [medan, sesuai?]
const PZMEDAN = [['Lokasi kerosakan', 1], ['Jenis kerosakan', 1], ['Bukti bergambar', 1], ['Bilangan kerosakan', 1], ['Jenis peralatan yang rosak', 1], ['Fungsi peralatan', 1],
  ['Nombor kad pengenalan murid', 0], ['Alamat rumah murid', 0], ['Nombor telefon ibu bapa', 0]];
const PZLNL = [['Lihat', 'periksa keadaan fizikal'], ['Nilai', 'kenal pasti kerosakan'], ['Lapor', 'catat pemerhatian']];       // SP 1.1.3 · BT ms 9
const PZPENT = ['Mengetahui jenis kerosakan yang paling kerap berlaku dan memerlukan tindakan segera', 'Membantu memilih kerosakan yang perlu dibaiki dahulu berdasarkan tahap risiko, keselamatan dan kekerapan', 'Memudahkan penyediaan bahan, alatan, kos dan tempoh masa yang diperlukan']; // SP 1.1.5 · BT ms 17

// SP 1.2.1 · BT ms 21: [aspek keselamatan, bidang]
const PZSELA = [['Memastikan bekalan elektrik diputuskan sebelum kerja dijalankan', 'Elektrik'], ['Memeriksa keadaan kabel, penebat dan tamatan plag sebelum pemasangan', 'Elektrik'], ['Memastikan wayar hidup, neutral dan bumi disambung pada tamatan yang betul', 'Elektrik'],
  ['Menggunakan pemutar skru dan peralatan berpenebat', 'Elektrik'], ['Menguji plag menggunakan penguji yang sesuai selepas kerja selesai', 'Elektrik'], ['Mengelakkan sentuhan dengan konduktor terdedah', 'Elektrik'],
  ['Menutup bekalan air sebelum memulakan kerja pembaikan', 'Perpaipan'], ['Memastikan kawasan kerja tidak licin akibat tumpahan air', 'Perpaipan'], ['Menggunakan playar cengkam seribu dan pita PTFE', 'Perpaipan'],
  ['Memastikan sambungan paip diketatkan mengikut spesifikasi', 'Perpaipan'], ['Menguji kebocoran selepas kerja pembaikan selesai', 'Perpaipan'], ['Mengelakkan daya berlebihan yang boleh merosakkan paip atau penyambung', 'Perpaipan'],
  ['Memastikan meja kerja baik pulih berada dalam keadaan stabil', 'Perabot'], ['Memakai sarung tangan untuk mengelakkan kecederaan daripada serpihan kayu atau logam', 'Perabot'], ['Mengendalikan paku, skru dan komponen tajam dengan cermat', 'Perabot'],
  ['Memeriksa kestabilan meja selepas proses baik pulih selesai', 'Perabot'], ['Mengemas dan membuang sisa bahan dengan selamat', 'Perabot']];
// SP 1.2.1 · BT ms 19–20: [amalan, jenis]
const PZSDAB = [['Memakai pakaian kerja yang sesuai dan kemas', 'diri'], ['Memakai alat pelindung diri (PPE) seperti gogal keselamatan', 'diri'], ['Tidak bergurau semasa bekerja', 'diri'], ['Memastikan tangan kering sebelum menggunakan peralatan elektrik', 'diri'], ['Mengamalkan postur kerja yang betul', 'diri'],
  ['Menggunakan alatan mengikut fungsi yang betul', 'alat'], ['Memastikan alatan dalam keadaan baik dan tiada kerosakan', 'alat'], ['Menyimpan alatan di tempat yang betul selepas digunakan', 'alat'], ['Melaporkan serta mengasingkan alatan yang rosak', 'alat'],
  ['Memastikan kawasan bengkel sentiasa bersih dan tersusun', 'bengkel'], ['Menyediakan laluan kecemasan yang tidak dihalang', 'bengkel'], ['Memastikan pencahayaan dan pengudaraan yang baik', 'bengkel'], ['Menyediakan peti pertolongan cemas dan alat pemadam api', 'bengkel']];
// SP 1.2.3 · BT ms 23–24: [kemahiran, bidang]
const PZKEM = [['Menyambung wayar secara selamat', 'Elektrik'], ['Menguji kehadiran arus pada litar', 'Elektrik'], ['Membaik pulih plag 3 pin', 'Elektrik'], ['Mengenal pasti komponen elektrik', 'Elektrik'],
  ['Membaiki perangkap singki', 'Perpaipan'], ['Membaiki tangki simbah', 'Perpaipan'], ['Menggunakan alat pemotong paip', 'Perpaipan'], ['Menguji kebocoran dan aliran air', 'Perpaipan'], ['Membaiki pili singki', 'Perpaipan'],
  ['Mengukur dan menanda bahan', 'Perabot'], ['Menyambung atau menampal bahagian patah', 'Perabot'], ['Menguji kestabilan dan fungsi perabot', 'Perabot'], ['Mengecat atau mengemas permukaan', 'Perabot']];
// SP 1.2.4 · BT ms 27, 32, 36: [alat, fungsi, bidang]
const PZALAT = [['Playar gabung', 'memegang, mencengkam, memotong, membengkok dan membentuk wayar', 'Elektrik'], ['Pemutar skru Phillips', 'membuka dan memasang skru alur silang', 'Elektrik'], ['Pemotong sisi', 'memotong wayar elektrik dan lebihan kaki komponen elektronik', 'Elektrik'],
  ['Pena ujian', 'menguji kehadiran arus elektrik dan mengesan kebocoran arus', 'Elektrik'], ['Playar muncung tirus', 'memegang benda kecil dan membentuk wayar halus', 'Elektrik'], ['Penjalur wayar', 'menanggalkan penebat dari hujung wayar elektrik', 'Elektrik'],
  ['Perengkuh paip', 'mencengkam, memegang dan memutar batang paip', 'Perpaipan'], ['Gergaji besi', 'memotong paip PVC', 'Perpaipan'], ['Kikir separuh bulat', 'melicinkan, meratakan dan membentuk permukaan yang melengkung', 'Perpaipan'],
  ['Kunci heksagon', 'membuka dan mengetatkan skru heksagon', 'Perpaipan'], ['Sepana boleh laras', 'melonggarkan dan mengetatkan nat pada paip dan pili', 'Perpaipan'], ['Pelocok', 'membuka sumbatan pada singki atau mangkuk tandas', 'Perpaipan'],
  ['Mesin gerudi tanpa wayar', 'menggerudi lubang pada permukaan kayu', 'Perabot'], ['Ragum meja', 'memegang bahan kerja semasa memotong, menggerudi atau mengikir', 'Perabot'], ['Tukul kuku kambing', 'mengetuk paku dan mencabut paku lama daripada kayu', 'Perabot'],
  ['Sesiku L', 'mengukur, memeriksa dan menanda sudut tepat 90°', 'Perabot'], ['Apit G', 'memegang dan mencengkam objek seperti kayu atau logam dengan kuat', 'Perabot'], ['Gergaji tangan', 'memotong kayu mengikut saiz dan bentuk', 'Perabot'],
  ['Kertas pasir', 'menghaluskan permukaan kayu sebelum kemasan', 'Perabot'], ['Tukul Warrington', 'mengetuk paku kecil pada ruang sempit', 'Perabot'], ['Pita pengukur', 'mengukur panjang, lebar, tinggi atau jarak objek', 'Perabot']];
// SP 1.2.4 · BT ms 26, 31, 35: [bahan, fungsi, bidang]
const PZBAHAN = [['Fius', 'melindungi litar elektrik daripada arus berlebihan', 'Elektrik'], ['Suis', 'menyambung dan memutuskan litar elektrik', 'Elektrik'], ['Plag', 'menyambungkan peralatan elektrik kepada soket', 'Elektrik'],
  ['Pita penebat elektrik', 'menebat dan melindungi sambungan wayar elektrik', 'Elektrik'], ['Terminal penyambung', 'menyambungkan dua atau lebih wayar elektrik dengan selamat', 'Elektrik'], ['Lampu kalimantang', 'memberi pencahayaan kepada sesuatu ruang', 'Elektrik'],
  ['Perangkap', 'menghalang bau busuk daripada memasuki ruang rumah', 'Perpaipan'], ['Pili', 'membuka, menutup atau melaras kadar aliran air', 'Perpaipan'], ['Pita PTFE', 'mengelakkan kebocoran pada sambungan paip berulir', 'Perpaipan'],
  ['Injap', 'mengawal tekanan air', 'Perpaipan'], ['Simen pelarut PVC', 'menyambungkan paip PVC dengan kuat dan kedap air', 'Perpaipan'], ['Penyambung paip', 'menyambung, mengubah arah, membahagi atau menutup aliran paip', 'Perpaipan'],
  ['Breket', 'menyokong, mengukuh dan menyambungkan bahagian perabot', 'Perabot'], ['Gam PVA', 'melekatkan dan mencantumkan bahagian kayu', 'Perabot'], ['Engsel', 'menyambungkan dua bahagian perabot supaya boleh dibuka dan ditutup', 'Perabot'],
  ['Syelek', 'melindungi dan mencantikkan permukaan kayu', 'Perabot'], ['Papan lapis', 'kayu berlapis-lapis untuk perabot dan binaan ringan', 'Perabot']];
const PZRANCANG = ['Menetapkan urutan kerja baik pulih', 'Membuat lakaran proses baik pulih (jika perlu)', 'Menentukan kaedah baik pulih mengikut kategori', 'Menyediakan jadual rancangan kerja', 'Menyemak semula rancangan sebelum memulakan kerja']; // SP 1.2.5 · BT ms 40–41
const PZKOSP = ['Memilih bahan yang sesuai dan mesra alam', 'Mengetahui anggaran kos yang diperlukan', 'Menyiapkan kerja dengan lebih pantas dan kemas', 'Mengelakkan pembaziran bahan dan sumber', 'Menyimpan rekod dan membuat semakan']; // SP 1.2.6 · BT ms 43
// SP 1.2.6 · BT ms 44 (baris 1–2 buku teks; harga lain contoh rekaan): [bahan, unit, harga, buku?]
const PZHARGA = [['Plag 3 pin 13 Ampere', 'unit', 5.00, 1], ['Kabel 3 teras berpenebat PVC', 'meter', 4.50, 1], ['Pita PTFE', 'gulung', 2.50, 0], ['Pili singki', 'unit', 15.00, 0], ['Skru kayu', 'pek', 4.00, 0], ['Gam PVA', 'botol', 6.50, 0], ['Kertas pasir', 'keping', 1.20, 0], ['Simen pelarut PVC', 'tin', 8.00, 0]];

// SP 1.3.1 · BT ms 45
const PZATUR = ['Kenal pasti punca kerosakan', 'Kenal pasti prosedur keselamatan', 'Kenal pasti bahan dan alatan', 'Baik pulih kerosakan', 'Kemasan', 'Ujian kefungsian', 'Penilaian dan rumusan'];
// SP 1.3.1 · BT ms 26, 46–47: [warna wayar, tamatan]
const PZWAYAR = [['coklat (perang)', 'hidup', 'wayar hidup'], ['biru', 'neutral', 'wayar neutral'], ['hijau–kuning', 'bumi', 'wayar bumi']];
// SP 1.3.1 · BT ms 47, 49, 51: langkah misi
const PZLANGKAH = {
  plag: ['Plag 3 pin', ['Buat potongan pada penebat luar kabel tiga teras', 'Tanggalkan penebat luar kabel', 'Kupas sedikit penebat hujung setiap wayar dengan penjalur wayar', 'Pintalkan dawai tembaga yang terdedah', 'Buka penutup plag', 'Sambungkan setiap wayar pada tamatan yang betul', 'Pasangkan penutup plag 3 pin', 'Pasang plag pada soket, hidupkan suis dan uji'], 'BT ms 47'],
  paip: ['Paip PVC bocor', ['Tandakan bahagian paip yang bocor', 'Potong dan keluarkan bahagian paip yang bocor', 'Ukur dan potong paip baharu', 'Ratakan tepi potongan dengan kikir separuh bulat', 'Sapukan simen pelarut PVC pada permukaan sambungan', 'Pasangkan soket penyambung pada kedua-dua hujung paip baharu', 'Sambungkan paip baharu pada paip lama', 'Buka bekalan air dan periksa kebocoran'], 'BT ms 49'],
  meja: ['Papan meja murid', ['Tanggalkan skru dan papan lama', 'Ukur dan tanda papan baharu', 'Potong papan baharu mengikut tanda', 'Buat lubang pandu untuk skru', 'Pasang papan baharu menggunakan skru', 'Isi lubang skru dengan dempul kayu', 'Gosok permukaan dengan kertas pasir', 'Sapu syelek dan biarkan kering', 'Periksa kerataan dan kestabilan meja'], 'BT ms 51']
};
// SP 1.3.1 · BT ms 46, 48, 50: prosedur keselamatan misi
const PZPROS = [['Plag 3 pin', ['Matikan suis utama', 'Cabut plag sepenuhnya daripada soket', 'Gunakan alatan berpenebat']], ['Paip PVC', ['Tutup injap utama', 'Keringkan lantai', 'Pastikan pengudaraan baik semasa guna simen pelarut PVC']], ['Meja murid', ['Pakai gogal keselamatan', 'Gunakan alatan yang sesuai dengan cara yang betul', 'Sapu syelek atau cat di kawasan terbuka']]];
// SP 1.3.1 · BT ms 47–51: [alat/bahan, kegunaan dalam misi]
const PZGUNA = [['Penjalur wayar', 'mengupas penebat hujung wayar'], ['Kikir separuh bulat', 'meratakan tepi potongan paip dan membuang gerigis'], ['Simen pelarut PVC', 'menyambung paip PVC dengan soket penyambung'],
  ['Dempul kayu', 'mengisi lubang skru pada papan meja'], ['Kertas pasir', 'menggosok permukaan dan tepi papan sehingga licin'], ['Syelek', 'melapisi permukaan papan meja'], ['Gogal keselamatan', 'melindungi mata daripada habuk kayu'], ['Soket penyambung', 'menyambung paip baharu dengan paip lama']];
// SP 1.3.2 · BT ms 47, 49, 51
const PZUJI = [['Elektrik', 'pasang plag pada soket dinding, hidupkan suis dan uji sama ada peralatan berfungsi'], ['Perpaipan', 'buka bekalan air dan periksa kawasan sambungan: pastikan tiada kebocoran'], ['Perabot', 'periksa kerataan dan kestabilan meja supaya selamat digunakan']];
const PZTUJ = ['Menentukan keberkesanan baik pulih', 'Memastikan keselamatan pengguna', 'Membantu mengenal pasti kelemahan atau kesilapan semasa baik pulih', 'Memberi panduan untuk penyelenggaraan pada masa hadapan', 'Merekod hasil kerja']; // SP 1.3.3 · BT ms 52

// SP 1.4.1 · BT ms 54–55: [ciri, fungsi, inovasi]
const PZCIRI4 = [['Sensor pergerakan', 'mengesan pergerakan tangan untuk operasi tanpa sentuh yang bersih dan cekap', 'Pili Pintar Jimat Air'], ['Penapis mini', 'menyingkir kekotoran dalam air', 'Pili Pintar Jimat Air'],
  ['Aerator', 'mencampurkan udara dengan aliran air supaya aliran lembut dan penggunaan air berkurang', 'Pili Pintar Jimat Air'], ['Modular', 'pelbagai jenis soket boleh disambung dan dicabut mengikut kehendak pengguna', 'Soket Pelbagai Bentuk'],
  ['Sandaran melengkung bentuk S', 'menyokong tulang belakang', 'Kerusi Ergonomik Bermeja'], ['Meja lipat modular', 'boleh dilipat dan disimpan di bawah kerusi apabila tidak digunakan', 'Kerusi Ergonomik Bermeja'], ['Penyangkut beg', 'membolehkan beg digantung di sisi kerusi untuk memudahkan capaian', 'Kerusi Ergonomik Bermeja']];
const PZAKUA = [['Lampu pertumbuhan tanaman', 'Elektrik'], ['Sensor aras air yang disambung pada telefon pintar', 'Elektrik'], ['Papan litar mikro pengawal', 'Elektrik'],
  ['Air dan nutrien mengalir melalui paip mikro ke pasu', 'Perpaipan'], ['Air bersih kembali ke akuarium untuk dikitar semula', 'Perpaipan'], ['Rak bertingkat daripada kayu dan besi', 'Perabot']]; // SP 1.4.1 · BT ms 55
const PZAIB = [['Mengumpul maklumat saintifik', 'mencari, menapis, menyusun dan meringkaskan maklumat'], ['Menjana idea', 'menghasilkan idea baharu untuk mencipta atau menambah baik produk'], ['Simulasi dan ujian maya', 'menguji idea inovasi sebelum produk sebenar dihasilkan']]; // BT ms 162
// SP 1.4.1 · BT ms 163: etika; senario contoh rekaan
const PZETIKA = [['Menyemak maklumat', 'merujuk sumber yang sahih dan dipercayai'], ['Menjaga privasi', 'tidak memasukkan maklumat peribadi yang sensitif'], ['Menilai hasil AI', 'menilai cadangan AI secara kritis supaya munasabah, selamat dan sesuai'],
  ['Menghormati kepelbagaian', 'menghormati budaya, nilai dan keperluan masyarakat'], ['Kekal kreatif', 'menggunakan AI sebagai alat bantu, bukan pengganti pemikiran sendiri'], ['Bertanggungjawab', 'bertanggungjawab terhadap hasil kerja yang dibantu AI']];
const PZSEN = [['menyemak fakta daripada AI dengan buku teks dan laman web rasmi', 0, 1], ['menaip nombor kad pengenalan ke dalam aplikasi AI', 1, 0], ['menolak cadangan AI untuk memasang soket di dalam singki kerana tidak selamat', 2, 1],
  ['menyalin bulat-bulat jawapan AI dan menghantarnya sebagai hasil kerja sendiri', 4, 0], ['memastikan idea inovasi daripada AI sesuai dengan budaya dan keperluan masyarakat setempat', 3, 1], ['mengaku bertanggungjawab apabila laporan yang dibantu AI mengandungi kesilapan', 5, 1],
  ['terus menggunakan maklumat AI tanpa menyemak sumbernya', 0, 0], ['menggunakan AI untuk mencari idea, kemudian melakar inovasi dengan idea sendiri', 4, 1]];
// SP 1.4.1 · BT ms 164: [elemen, contoh]
const PZELEM = [['Peranan (role)', '"Anda ialah seorang guru mata pelajaran Teknologi dan Digital Tingkatan 1."'], ['Tugasan (task)', '"Sediakan nota tentang teknologi Internet Benda (IoT)"'], ['Konteks (context)', '"untuk membantu murid Tingkatan 1 memahami topik ini."'],
  ['Format (format)', '"Susunkan nota mengikut tajuk dan subtajuk dalam bentuk jadual"'], ['Batasan (constraint)', '"Guna Bahasa Melayu dan tidak melebihi 300 patah perkataan."']];
const PZELEM2 = [['Peranan (role)', '"Anda ialah pereka perabot sekolah."'], ['Tugasan (task)', '"Cadangkan tiga inovasi untuk kerusi kelas."'], ['Konteks (context)', '"Murid Tingkatan 1 sukar menyimpan beg."'], ['Format (format)', '"Susun dalam jadual: ciri dan fungsi."'], ['Batasan (constraint)', '"Guna Bahasa Melayu, maksimum 150 patah perkataan."']]; // contoh rekaan
const PZSILAP = [['Prompt terlalu ringkas dan tidak jelas', '"Kerusi."', 'AI tidak memahami tugasan dengan baik'], ['Tidak menyatakan format output', '"Cadangkan inovasi pili air untuk sekolah."', 'AI mungkin menghasilkan jawapan dalam bentuk yang tidak dikehendaki'],
  ['Tidak menyatakan tahap atau sasaran pembaca', '"Terangkan cara kerja sensor pergerakan."', 'maklumat tidak disesuaikan dengan tahap pembaca'], ['Menggabungkan terlalu banyak tugasan dalam satu prompt', '"Cadang idea kerusi, lukis poster, tulis lagu dan kira kos."', 'jawapan AI kurang teratur']]; // contoh prompt rekaan

// SP 1.5.1 · DSKP nota + BT ms 57–58: [bahagian, isi contoh]
const PZBHG = [['Nama murid/kumpulan', 'Muhammad Farid, 1 Ibnu Sina'], ['Pengenalan', 'Plag 3 pin 13 ampere digunakan untuk menyambungkan peralatan elektrik kepada sumber kuasa dengan selamat'], ['Objektif baik pulih', 'Menggantikan plag 3 pin yang pecah'],
  ['Senarai alat dan bahan', 'Plag 3 pin 13 ampere; pena ujian, penjalur wayar, pemotong sisi'], ['Kos bahan', '1 unit × RM5.00 = RM5.00'], ['Langkah-langkah baik pulih', 'Buka penutup plag, masukkan wayar tiga teras pada tamatan yang betul'],
  ['Hasil baik pulih', 'Plag berfungsi dengan baik dan selamat digunakan'], ['Cabaran dihadapi', 'Skru tamatan plag terlalu kecil dan sukar diketatkan (contoh rekaan)'], ['Cadangan inovasi', 'Plag dengan lampu penunjuk apabila ada arus (contoh rekaan)'],
  ['Kesimpulan', 'Kerja baik pulih memberi pengalaman praktikal dan memupuk semangat kerjasama'], ['Lampiran', 'Gambar plag sebelum dan selepas baik pulih serta resit pembelian']];
const PZKELP = ['Mudah untuk mengedit dan menyusun laporan', 'Boleh memasukkan gambar, jadual dan lampiran dengan kemas', 'Memudahkan penyimpanan laporan dalam bentuk digital dan cetakan', 'Memudahkan perkongsian laporan melalui e-mel atau pelantar pembelajaran']; // BT ms 56
// SP 1.5.1 · BT ms 56: tip laporan berkualiti; contoh ayat rekaan
const PZTIP = [['Gunakan bahasa yang ringkas, jelas dan mudah difahami', '"Plag dah ok la kot, boleh guna."'], ['Susun laporan mengikut urutan logik', 'Bahagian Kesimpulan ditulis sebelum Langkah-langkah baik pulih.'],
  ['Gunakan pemformatan yang kemas (tajuk jelas, senarai bernombor, jadual)', 'Langkah kerja ditulis dalam satu perenggan panjang tanpa nombor.'], ['Sertakan gambar untuk menyokong keterangan teks', 'Hasil baik pulih diterangkan tanpa sebarang gambar sebelum dan selepas.'], ['Semak laporan sebelum dihantar', 'Laporan dihantar dengan banyak kesalahan ejaan.']];

/* =================== QV: kepelbagaian ayat =================== */
const QV = {
  kat: [
    ({ x }) => ({ q: `Kerosakan berikut termasuk dalam bidang apa: elektrik, perpaipan atau perabot?<br><i>${x}</i>` }),
    ({ x }) => ({ q: `Seorang penyiasat muda menemui kerosakan ini: <i>${pzLow(x)}</i>. Kategorikan kerosakan ini.` }),
    ({ x }) => ({ q: `Dalam borang digital data kerosakan, pilih kategori yang betul bagi: <i>${x}</i>.` })
  ],
  defn: [
    ({ istilah }) => ({ q: `Apakah maksud <b>${istilah}</b>?` }),
    ({ istilah }) => ({ q: `Terangkan maksud <b>${istilah}</b>.` }),
    ({ istilah }) => ({ q: `Lengkapkan ayat: ${vcap(istilah)} ialah …` })
  ],
  bs: [
    ({ s }) => ({ q: `Nyatakan sama ada pernyataan berikut betul atau salah.<br>"${s}"` }),
    ({ s }) => ({ q: `Betul atau salah? "${s}"` }),
    ({ s }) => ({ q: `Tandakan (✓) jika betul atau (✗) jika salah: "${s}"`, ans: undefined })
  ],
  bidang: [
    ({ x, apa }) => ({ q: `${apa} berikut paling berkaitan dengan bidang apa?<br><i>${x}</i>` }),
    ({ x, apa }) => ({ q: `Nyatakan bidang kerja baik pulih (elektrik, perpaipan atau perabot) bagi ${apa.toLowerCase()} ini: <i>${pzLow(x)}</i>.` }),
    ({ x }) => ({ q: `<i>${x}</i>. Ini perlu diberi perhatian dalam kerja baik pulih bidang apa?` })
  ],
  fungsi: [
    ({ n }) => ({ q: `Nyatakan fungsi <b>${pzLow(n)}</b>.` }),
    ({ n }) => ({ q: `Apakah kegunaan <b>${pzLow(n)}</b> dalam kerja baik pulih?` }),
    ({ f, jenis }) => ({ q: `Namakan ${jenis} yang berfungsi untuk <i>${f}</i>.`, nama: true })
  ]
};

/* =================== pembina soalan (r = pzRG / pzRW; i = indeks tetap untuk Lembaran) =================== */
const PZ = {};
const pzBS = (r, bank, i) => { const [s, ok, w] = pzAt(r, bank, i); const v = vq('bs', { s, ans: ok ? 'Betul' : 'Salah', work: [w] }); if (/Tandakan/.test(v.q)) v.ans = ok ? '✓ Betul' : '✗ Salah'; delete v.rev; return v; };
const pzDef = (r, keys, i) => { const k = pzAt(r, keys, i), [ist, m, src] = PZDEF[k]; return GEN_LQ('defn', { istilah: ist, ans: vcap(m) + '.', work: [`Rujukan: ${src}.`] }); };
const pzFungsi = (r, bank, i, jenis) => {
  const [n, f, b] = pzAt(r, bank, i), v = vq('fungsi', { n, f, jenis, ans: '', work: [] }), tanyaNama = /^Namakan/.test(v.q);
  return { q: v.q, ans: tanyaNama ? n : vcap(f) + '.', work: [`${n}: ${f} (bidang ${b.toLowerCase()}).`] };
};

/* ---------- 1.1 ---------- */
PZ.kat = (r, i) => { const [x, b] = pzAt(r, PZKER, i); return GEN_LQ('kat', { x, ans: b, work: [b === 'Elektrik' ? 'Melibatkan kabel, wayar, plag atau suis.' : b === 'Perpaipan' ? 'Melibatkan pili, paip atau singki.' : 'Melibatkan kerusi, meja atau pintu.'] }); }; // SP 1.1.3 · BT ms 10–11
PZ.def11 = (r, i) => pzDef(r, ['teknologi', 'kelestarian', 'borang', 'baikpulih'], i); // SP 1.1.1, 1.1.3 · BT ms 4–5
const PZBS1 = [ // SP 1.1.1–1.1.5 · BT ms 4–17
  ['Kerja baik pulih ialah salah satu amalan kelestarian.', 1, 'Peralatan yang dibaiki boleh digunakan semula dan mengurangkan sisa (BT ms 5).'],
  ['Borang digital yang baik meminta nombor kad pengenalan murid.', 0, 'Borang yang selamat tidak meminta maklumat peribadi (BT ms 12).'],
  ['Data kerosakan dianalisis menggunakan aplikasi hamparan elektronik.', 1, 'Nota DSKP SP 1.1.5.'],
  ['Singki tersumbat ialah kerosakan bidang elektrik.', 0, 'Singki ialah komponen perpaipan (BT ms 11).'],
  ['Langkah mengenal pasti kerosakan ialah lihat, nilai dan lapor.', 1, 'Lihat: periksa fizikal; nilai: kenal pasti kerosakan; lapor: catat pemerhatian (BT ms 9).'],
  ['Borang digital mengurangkan penggunaan kertas.', 1, 'Sokongan kelestarian: kurang kertas, amalan hijau (BT ms 12).'],
  ['Kajian lapangan boleh dijalankan untuk mengumpul data kerosakan di sekolah.', 1, 'Nota DSKP SP 1.1.4 (BT ms 14).'],
  ['Hasil analisis data tidak membantu memilih kerosakan yang perlu dibaiki dahulu.', 0, 'Analisis membantu memilih ikut risiko, keselamatan dan kekerapan (BT ms 17).'],
  ['Sisa elektronik yang tidak dapat dibaiki boleh dihantar ke pusat kitar semula.', 1, 'Amalan pengurusan sisa elektronik (BT ms 6).']
];
PZ.bs11 = (r, i) => pzBS(r, PZBS1, i);
PZ.lnl = (r, i) => { // SP 1.1.3 · BT ms 9
  const j = i == null ? r.i(0, 2) : i % 3, [k, d] = PZLNL[j], ke = ['pertama', 'kedua', 'ketiga'][j];
  return (i == null ? r.f() < .5 : i % 2) ? { q: `Apakah langkah <b>${ke}</b> untuk mengenal pasti kerosakan, dan apakah yang dilakukan?`, ans: `${k}: ${d}.`, work: ['Tiga langkah: Lihat → Nilai → Lapor (BT ms 9).'] }
    : { q: `Dalam langkah mengenal pasti kerosakan, murid ${d}. Ini ialah langkah apa?`, ans: k, work: ['Lihat: periksa keadaan fizikal. Nilai: kenal pasti kerosakan. Lapor: catat pemerhatian.'] };
};
PZ.amal = (r, i) => { const [a, k] = pzAt(r, PZAMAL, i); return { q: `<i>${a}</i> ialah contoh amalan kelestarian di sekolah. Di bawah kumpulan amalan manakah ia?`, ans: PZAMALK[k], work: ['Empat kumpulan amalan: ' + PZAMALK.join('; ') + ' (BT ms 6–7).'] }; }; // SP 1.1.2 · BT ms 6–7
PZ.borang = (r, i) => { // SP 1.1.3 · BT ms 12–13
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) { const [m, ok] = pzAt(r, PZMEDAN, i == null ? null : Math.floor(i / 3) * 4 + 6); return { q: `Adakah medan <b>${m}</b> sesuai dimasukkan dalam borang digital data kerosakan? Berikan sebab.`, ans: ok ? 'Sesuai. Ia maklumat kerosakan yang dicadangkan dalam DSKP.' : 'Tidak sesuai. Borang yang selamat tidak meminta maklumat peribadi.', work: ['Kandungan DSKP: nama murid/kumpulan, jenis peralatan, fungsi, jenis kerosakan, lokasi, bilangan, bukti bergambar.'] }; }
  if (j === 1) { const [k, d] = pzAt(r, PZKELB, i == null ? null : Math.floor(i / 3)); return { q: `Terangkan kelebihan borang digital dari segi <b>${pzLow(k)}</b>.`, ans: vcap(d) + '.', work: ['Kelebihan: kecekapan maklumat, akses pantas, jejak audit, sokongan kelestarian (BT ms 12).'] }; }
  return { q: 'Nyatakan tiga ciri borang digital yang baik.', ans: PZCIRI.slice(0, 3).join('; ') + '.', work: ['Ciri lain: ' + PZCIRI.slice(3).join('; ') + ' (BT ms 12).'] };
};
PZ.graf = (r) => { // SP 1.1.5 · BT ms 16 (data contoh rekaan)
  let v; do v = [r.i(2, 9), r.i(2, 9), r.i(2, 9)]; while (new Set(v).size < 3);
  const mx = Math.max(...v), mn = Math.min(...v), tot = v[0] + v[1] + v[2], tbl = pzBID.map((b, k) => `${b}: ${v[k]}`).join(', ');
  return { q: `Data kerosakan sekolah (contoh rekaan) dalam hamparan elektronik: ${tbl}.<br>(a) Kategori manakah paling banyak rosak?<br>(b) Berapakah jumlah kerosakan?`, ans: `(a) ${pzBID[v.indexOf(mx)]} (${mx}). (b) ${v.join(' + ')} = ${tot}.`, work: [`Paling sedikit: ${pzBID[v.indexOf(mn)]} (${mn}).`, 'Graf bar sesuai untuk membandingkan bilangan kerosakan setiap kategori.'] };
};
PZ.k11 = (r, i) => { // SP 1.1.3–1.1.5 · BT ms 9–17
  const sets = [[0, 6, 4], [1, 5, 3], [2, 7, 4]], s = pzAt(r, sets, i), it = s.map(k => PZKER[k]);
  return { q: `Penyiasat muda menemui tiga kerosakan: (i) ${pzLow(it[0][0])}; (ii) ${pzLow(it[1][0])}; (iii) ${pzLow(it[2][0])}.<br>(a) Kategorikan setiap kerosakan.<br>(b) Kerosakan manakah perlu dibaiki dahulu? Justifikasikan.<br>(c) Nyatakan dua medan borang digital untuk merekodnya.`,
    ans: `(a) (i) ${it[0][1]}, (ii) ${it[1][1]}, (iii) ${it[2][1]}. (b) (i): kerosakan elektrik paling berisiko kepada keselamatan (contoh: renjatan atau kebakaran). (c) Contoh: jenis kerosakan, lokasi kerosakan, bukti bergambar.`,
    work: ['Pilih keutamaan berdasarkan tahap risiko, keselamatan dan kekerapan (BT ms 17).', 'Medan DSKP: nama, jenis peralatan, fungsi, jenis kerosakan, lokasi, bilangan, bukti bergambar.'] };
};

/* ---------- 1.2 ---------- */
PZ.sela = (r, i) => { const [x, b] = pzAt(r, PZSELA, i); return GEN_LQ('bidang', { x, apa: 'Aspek keselamatan', ans: b, work: [`Aspek keselamatan kerja baik pulih ${b.toLowerCase()} (BT ms 21).`] }); }; // SP 1.2.1 · BT ms 21
PZ.sdab = (r, i) => { const [x, j] = pzAt(r, PZSDAB, i); return { q: `<i>${x}</i>. Ini ialah aspek keselamatan diri, keselamatan alat atau keselamatan bengkel?`, ans: `Keselamatan ${j}`, work: ['Keselamatan diri, alat dan bengkel perlu diketahui sebelum keselamatan ikut bidang (BT ms 19–20).'] }; }; // SP 1.2.1 · BT ms 19–20
PZ.alat = (r, i) => pzFungsi(r, PZALAT, i, 'alatan'); // SP 1.2.4 · BT ms 27, 32, 36
PZ.bahan = (r, i) => pzFungsi(r, PZBAHAN, i, 'bahan'); // SP 1.2.4 · BT ms 26, 31, 35
PZ.kem = (r, i) => { const [x, b] = pzAt(r, PZKEM, i); return GEN_LQ('bidang', { x, apa: 'Kemahiran', ans: b, work: [`Contoh kemahiran kerja baik pulih ${b.toLowerCase()} (BT ms 23–24).`, 'Kemahiran yang betul: lebih selamat, lebih berkesan, jimat kos.'] }); }; // SP 1.2.3 · BT ms 23–24
PZ.rancang = (r, i) => { // SP 1.2.5 · BT ms 40–41
  if (i != null && i % 3 === 2 || i == null && r.f() < .3) return { q: 'Apakah yang perlu ada dalam jadual rancangan kerja baik pulih?', ans: 'Tugasan; bahan dan alatan; anggaran masa; langkah kerja dan tip keselamatan.', work: ['Langkah 4 merancang proses baik pulih (BT ms 41).'] };
  let o; do o = pzShuf(r, [0, 1, 2, 3, 4]); while (o.every((v, k) => v === k));
  const ls = o.map((k, j) => `(${'abcde'[j]}) ${pzLow(PZRANCANG[k])}`).join('; '), a = [0, 1, 2, 3, 4].map(k => `(${'abcde'[o.indexOf(k)]})`).join(' → ');
  return { q: `Susun langkah merancang proses baik pulih mengikut urutan: ${ls}.`, ans: a, work: [PZRANCANG.join(' → ') + '.'] };
};
PZ.kos = (r, i) => { // SP 1.2.6 · BT ms 44 (harga selain baris buku teks: contoh rekaan)
  const pk = pzShuf(r, PZHARGA).slice(0, 2), q = [r.i(1, 4), r.i(1, 5)], j = pk.map((b, k) => b[2] * q[k]), tot = j[0] + j[1];
  const rk = pk.some(b => !b[3]) ? ' (harga contoh rekaan)' : ' (harga buku teks)';
  return { q: `Anggaran kos bahan${rk}: ${pk[0][0]} ${q[0]} ${pk[0][1]} × RM${pk[0][2].toFixed(2)}; ${pk[1][0]} ${q[1]} ${pk[1][1]} × RM${pk[1][2].toFixed(2)}. Hitung jumlah kos bahan.`, ans: `RM${tot.toFixed(2)}`, work: [`${q[0]} × ${pk[0][2].toFixed(2)} = ${j[0].toFixed(2)}; ${q[1]} × ${pk[1][2].toFixed(2)} = ${j[1].toFixed(2)}.`, `Jumlah = ${j[0].toFixed(2)} + ${j[1].toFixed(2)} = RM${tot.toFixed(2)}. Dalam hamparan elektronik: Jumlah = Kuantiti × Kos seunit.`] };
};
const PZBS2 = [ // SP 1.2.1–1.2.6 · BT ms 18–44
  ['Bekalan air perlu ditutup sebelum memulakan kerja pembaikan paip.', 1, 'Aspek keselamatan perpaipan (BT ms 21).'],
  ['Pena ujian digunakan untuk memotong wayar elektrik.', 0, 'Pena ujian menguji kehadiran arus; pemotong sisi memotong wayar (BT ms 27).'],
  ['Pita PTFE mengelakkan kebocoran pada sambungan paip berulir.', 1, 'Bahan perpaipan (BT ms 31).'],
  ['Anggaran kos bahan dibuat sebelum merancang proses baik pulih.', 0, 'Anggaran kos disediakan selepas selesai merancang proses baik pulih (BT ms 43).'],
  ['Alat pelindung diri (PPE) termasuk gogal, sarung tangan dan kasut keselamatan.', 1, 'Keselamatan diri (BT ms 19).'],
  ['Fius melindungi litar elektrik daripada arus berlebihan.', 1, 'Bahan elektrik (BT ms 26).'],
  ['Laluan kecemasan di bengkel boleh dihalang oleh bahan kerja.', 0, 'Laluan kecemasan tidak boleh dihalang (BT ms 20).'],
  ['Engsel menyambungkan dua bahagian perabot supaya boleh dibuka dan ditutup.', 1, 'Bahan perabot (BT ms 35).']
];
PZ.bs12 = (r, i) => pzBS(r, PZBS2, i);
PZ.k12 = (r, i) => { // SP 1.2.1–1.2.6 · BT ms 21–44
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Plag 3 pin di makmal komputer retak dan kabelnya terkoyak. Rancang kerja baik pulihnya: (a) dua aspek keselamatan, (b) dua bahan, (c) tiga alatan, (d) cara menguji hasilnya.', ans: '(a) Putuskan bekalan elektrik; guna pemutar skru dan peralatan berpenebat. (b) Plag 3 pin 13 Ampere; kabel 3 teras berpenebat PVC. (c) Penjalur wayar, pemotong sisi, pemutar skru, pena ujian. (d) Uji plag dengan penguji yang sesuai.', work: ['BT ms 21 (keselamatan), 26–27 (bahan dan alatan), 44 (contoh kos).'] };
  if (j === 1) return { q: 'Paip PVC di tandas sekolah bocor. Rancang kerja baik pulihnya: (a) dua aspek keselamatan, (b) dua bahan, (c) dua alatan dan fungsinya.', ans: '(a) Tutup bekalan air; pastikan lantai tidak licin. (b) Paip PVC, simen pelarut PVC (atau penyambung paip). (c) Gergaji besi: memotong paip PVC; kikir separuh bulat: meratakan tepi potongan.', work: ['BT ms 21, 31–32.'] };
  return { q: 'Kaki kerusi murid patah. Rancang kerja baik pulihnya: (a) satu kemahiran, (b) dua bahan, (c) dua alatan, (d) satu aspek keselamatan.', ans: '(a) Menyambung atau menampal bahagian patah. (b) Kayu, gam PVA (atau paku/skru, breket). (c) Gergaji tangan, sesiku L, tukul kuku kambing (mana-mana dua). (d) Pakai sarung tangan untuk elak serpihan kayu.', work: ['BT ms 21, 24, 35–36.'] };
};

/* ---------- 1.3 ---------- */
PZ.wayar = (r, i) => { // SP 1.3.1 · BT ms 26, 46–47
  const j = i == null ? r.i(0, 2) : i % 3, [w, tm, nm] = PZWAYAR[j];
  return (i == null ? r.f() < .5 : Math.floor(i / 3) % 2) ? { q: `Wayar berwarna <b>${w}</b> dalam kabel tiga teras disambung ke tamatan apa pada plag 3 pin?`, ans: `Tamatan ${tm}`, work: ['Coklat → hidup (bersama fius); biru → neutral; hijau–kuning → bumi (BT ms 26).'] }
    : { q: `Apakah warna ${nm} dalam kabel tiga teras?`, ans: vcap(w), work: ['Wayar hidup coklat, wayar neutral biru, wayar bumi hijau–kuning (BT ms 26).'] };
};
PZ.aturan = (r, i) => { // SP 1.3.1 · BT ms 45
  const k = i == null ? r.i(0, 6) : i % 7;
  return (i == null ? r.f() < .5 : i % 2) ? { q: `Dalam tujuh aturan proses baik pulih, apakah aturan ke-${k + 1}?`, ans: PZATUR[k], work: [PZATUR.map((x, j) => `${j + 1} ${x}`).join(' · ') + '.'] }
    : { q: `Aturan <b>${pzLow(PZATUR[k])}</b> ialah aturan ke berapa dalam proses baik pulih?`, ans: `Aturan ke-${k + 1}`, work: [PZATUR.map((x, j) => `${j + 1} ${x}`).join(' · ') + '.'] };
};
PZ.uji = (r, i) => { const [b, u] = pzAt(r, PZUJI, i); return { q: `Bagaimanakah hasil baik pulih <b>${b.toLowerCase()}</b> diuji mengikut prosedur keselamatan?`, ans: vcap(u) + '.', work: ['Pengujian dibuat ke atas set simulasi (nota DSKP SP 1.3.2).'] }; }; // SP 1.3.2 · BT ms 47, 49, 51
const PZBS3 = [ // SP 1.3.1–1.3.3 · BT ms 45–53
  ['Suis utama perlu dimatikan sebelum membaiki plag 3 pin.', 1, 'Prosedur keselamatan misi Penyelamat Arus (BT ms 46).'],
  ['Kikir separuh bulat digunakan untuk meratakan tepi potongan paip PVC.', 1, 'Langkah 4 misi Aliran Sempurna (BT ms 49).'],
  ['Syelek disapu sebelum lubang skru diisi dengan dempul kayu.', 0, 'Dempul diisi dahulu, kemudian gosok kertas pasir dan sapu syelek (BT ms 51).'],
  ['Simen pelarut PVC perlu digunakan di tempat yang berpengudaraan baik.', 1, 'Simen pelarut PVC berwap (BT ms 48).'],
  ['Wayar biru disambung ke tamatan hidup.', 0, 'Wayar biru ialah neutral (BT ms 26).'],
  ['Kemasan ialah aturan pertama dalam proses baik pulih.', 0, 'Aturan pertama ialah mengenal pasti punca kerosakan (BT ms 45).'],
  ['Kerja membaik pulih dibuat ke atas set simulasi.', 1, 'Nota DSKP SP 1.3.1.'],
  ['Senarai semak kefungsian direkod dengan jawapan Ya atau Tidak.', 1, 'Senarai semak kefungsian (BT ms 53).'],
  ['Penilaian baik pulih membantu mengenal pasti kelemahan atau kesilapan.', 1, 'Tujuan penilaian dan rumusan (BT ms 52).']
];
PZ.bs13 = (r, i) => pzBS(r, PZBS3, i);
PZ.langkah = (r, i) => { // SP 1.3.1 · BT ms 47, 49, 51
  const key = pzAt(r, ['plag', 'paip', 'meja'], i), [nm, L, src] = PZLANGKAH[key], st = i == null ? r.i(0, L.length - 4) : (i * 2) % (L.length - 3), sub = L.slice(st, st + 4);
  let o; do o = pzShuf(r, [0, 1, 2, 3]); while (o.every((v, k) => v === k));
  return { q: `Misi baik pulih <b>${nm.toLowerCase()}</b>. Susun langkah berikut mengikut urutan: ${o.map((k, j) => `(${'abcd'[j]}) ${pzLow(sub[k])}`).join('; ')}.`, ans: [0, 1, 2, 3].map(k => `(${'abcd'[o.indexOf(k)]})`).join(' → '), work: [sub.join(' → ') + ` (${src}).`] };
};
PZ.prosedur = (r, i) => { const [m, L] = pzAt(r, PZPROS, i); return { q: `Nyatakan tiga prosedur keselamatan sebelum membaik pulih <b>${m.toLowerCase()}</b>.`, ans: L.join('; ') + '.', work: ['Prosedur keselamatan misi (BT ms 46, 48, 50).'] }; }; // SP 1.3.1–1.3.2 · BT ms 46, 48, 50
PZ.guna = (r, i) => { const [n, f] = pzAt(r, PZGUNA, i); return (i == null ? r.f() < .5 : i % 2) ? { q: `Dalam misi baik pulih, apakah kegunaan <b>${pzLow(n)}</b>?`, ans: vcap(f) + '.', work: ['Rujuk langkah misi (BT ms 47–51).'] } : { q: `Alat atau bahan apakah digunakan untuk <i>${f}</i>?`, ans: n, work: ['Rujuk langkah misi (BT ms 47–51).'] }; }; // SP 1.3.1 · BT ms 47–51
PZ.k13 = (r, i) => { // SP 1.3.2–1.3.3 · BT ms 52–53
  const j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) return { q: 'Selepas membaik pulih plag 3 pin, bina senarai semak kefungsian dengan tiga aspek dan tulis satu rumusan.', ans: 'Aspek: plag 3 pin berfungsi; setiap wayar pada tamatan yang betul; penutup plag dipasang kemas (Ya/Tidak). Rumusan contoh: plag berfungsi dengan baik dan selamat digunakan.', work: ['Senarai semak kefungsian: Bil., aspek baik pulih, Ya/Tidak, rumusan (BT ms 53).'] };
  if (j === 1) return { q: 'Terangkan tiga tujuan membuat penilaian dan rumusan kerja baik pulih.', ans: PZTUJ.slice(0, 3).join('; ') + '.', work: ['Tujuan lain: ' + PZTUJ.slice(3).join('; ') + ' (BT ms 52).'] };
  return { q: 'Paip PVC yang dibaiki masih menitis di sambungan selepas bekalan air dibuka. (a) Apakah keputusan ujian ini dalam senarai semak? (b) Cadangkan satu tindakan berdasarkan langkah baik pulih.', ans: '(a) "Paip PVC tidak bocor": Tidak. (b) Tutup bekalan air, semak sambungan: sapu semula simen pelarut PVC dan pasang soket penyambung dengan rapat, kemudian uji semula.', work: ['Penilaian membantu mengenal pasti kelemahan atau kesilapan (BT ms 52, 49).'] };
};

/* ---------- 1.4 ---------- */
PZ.def14 = (r, i) => pzDef(r, ['inovasi', 'ai', 'prompt', 'beretika'], i); // SP 1.4.1 · Glosari DSKP, BT ms 162–164
PZ.ciri = (r, i) => { const [c, f, n] = pzAt(r, PZCIRI4, i); return { q: `Inovasi <b>${n}</b> mempunyai ciri <i>${pzLow(c)}</i>. Apakah fungsinya?`, ans: vcap(f) + '.', work: ['Contoh inovasi elektrik, perpaipan dan perabot (BT ms 54).'] }; }; // SP 1.4.1 · BT ms 54
const PZBS4 = [ // SP 1.4.1 · BT ms 54–55, 162–164
  ['Inovasi yang melibatkan gabungan antara bidang amat digalakkan.', 1, 'Nota DSKP SP 1.4.1.'],
  ['AI boleh menggantikan pemikiran dan hasil kerja murid sepenuhnya.', 0, 'Kekal kreatif: AI ialah alat bantu, bukan pengganti (BT ms 163).'],
  ['Maklumat daripada AI perlu disemak dengan sumber yang dipercayai.', 1, 'Etika menyemak maklumat (BT ms 162–163).'],
  ['Prompt yang baik ditulis dengan jelas, khusus dan mudah difahami.', 1, 'Seni prompt (BT ms 164).'],
  ['Murid boleh memasukkan nombor kad pengenalan ketika menggunakan AI.', 0, 'Menjaga privasi (BT ms 163).'],
  ['Sistem akuaponik dinding interaktif menggabungkan bidang elektrik, perpaipan dan perabot.', 1, 'Inovasi 3 bidang (BT ms 55).'],
  ['Aerator pada pili pintar berfungsi menapis kekotoran dalam air.', 0, 'Aerator mencampurkan udara dengan air; penapis mini menyingkir kekotoran (BT ms 54).']
];
PZ.bs14 = (r, i) => pzBS(r, PZBS4, i);
PZ.elemen = (r, i) => { const bank = (i == null ? r.f() < .5 : i % 2) ? PZELEM : PZELEM2, [e, c] = pzAt(r, bank, i == null ? null : Math.floor(i / 2) + i); return { q: `Bahagian prompt ${c} ialah elemen apa?`, ans: e, work: ['Lima elemen prompt: peranan, tugasan, konteks, format, batasan (BT ms 164).'] }; }; // SP 1.4.1 · BT ms 164
PZ.etika = (r, i) => { const [s, k, ok] = pzAt(r, PZSEN, i), N = vnama(); return { q: `${N} ${s} (contoh rekaan). Adakah ini beretika? Namakan etika penggunaan AI yang berkaitan.`, ans: `${ok ? 'Beretika' : 'Tidak beretika'}. Etika: ${pzLow(PZETIKA[k][0])}.`, work: [`${PZETIKA[k][0]}: ${PZETIKA[k][1]} (BT ms 163).`] }; }; // SP 1.4.1 · BT ms 163
PZ.kesilapan = (r, i) => { const [e, c, w] = pzAt(r, PZSILAP, i); return { q: `Prompt berikut kurang baik (contoh rekaan): <i>${c}</i> Apakah kesilapannya?`, ans: e + '.', work: [`Kesan: ${w} (BT ms 164).`] }; }; // SP 1.4.1 · BT ms 164
PZ.akua = (r, i) => { const [x, b] = pzAt(r, PZAKUA, i); return GEN_LQ('bidang', { x, apa: 'Bahagian sistem akuaponik dinding interaktif', ans: b, work: ['Sistem ini menggabungkan elektrik, perpaipan dan perabot (BT ms 55).'] }); }; // SP 1.4.1 · BT ms 55
PZ.k14 = (r, i) => { // SP 1.4.1 · BT ms 55, 164
  const b = pzAt(r, ['perabot', 'perpaipan', 'elektrik'], i);
  return { q: `Kumpulan kamu mahu mencadangkan inovasi bidang <b>${b}</b> dengan bantuan AI. (a) Tulis satu prompt yang mengandungi lima elemen. (b) Nyatakan dua etika yang perlu diamalkan semasa menggunakan hasil AI.`,
    ans: `(a) Contoh: "Anda ialah pereka ${b === 'perabot' ? 'perabot sekolah' : b === 'perpaipan' ? 'sistem perpaipan sekolah' : 'peralatan elektrik sekolah'} (peranan). Cadangkan tiga inovasi untuk meningkatkan fungsi produk (tugasan). Untuk kegunaan murid Tingkatan 1 di sekolah (konteks). Susun dalam jadual ciri dan fungsi (format). Guna Bahasa Melayu, maksimum 150 patah perkataan (batasan)." (contoh rekaan) (b) Menyemak maklumat dengan sumber sahih; menilai hasil AI supaya selamat dan sesuai.`,
    work: ['Lima elemen prompt (BT ms 164); etika AI (BT ms 163).'] };
};

/* ---------- 1.5 ---------- */
PZ.bahagian = (r, i) => { const [b, x] = pzAt(r, PZBHG, i); return { q: `Dalam laporan kerja baik pulih plag 3 pin, isi berikut diletakkan di bahagian apa?<br><i>${x}</i>`, ans: b, work: ['Kandungan laporan ikut nota DSKP SP 1.5.1 (BT ms 57–58).'] }; }; // SP 1.5.1 · BT ms 57–58
PZ.def15 = (r, i) => pzDef(r, ['laporan', 'storan'], i); // SP 1.5.1 · BT ms 56, 58
PZ.kelebihan = (r, i) => { const k = i == null ? r.i(0, 3) : i % 4, asp = ['mengedit dan menyusun laporan', 'memasukkan gambar, jadual dan lampiran', 'menyimpan laporan', 'berkongsi laporan'][k]; return { q: `Terangkan kelebihan aplikasi pemprosesan kata dari segi <b>${asp}</b>.`, ans: PZKELP[k] + '.', work: ['Kelebihan lain: ' + PZKELP.filter((_, j) => j !== k).join('; ') + ' (BT ms 56).'] }; }; // SP 1.5.1 · BT ms 56
const PZBS5 = [ // SP 1.5.1 · BT ms 56–59
  ['Laporan kerja baik pulih disediakan menggunakan aplikasi pemprosesan kata.', 1, 'Nota DSKP SP 1.5.1.'],
  ['Laporan yang lengkap dimuat naik ke storan awan.', 1, 'Nota DSKP SP 1.5.1.'],
  ['Resit pembelian bahan diletakkan dalam bahagian Pengenalan.', 0, 'Resit diletakkan dalam Lampiran (BT ms 57).'],
  ['Laporan perlu disemak sebelum dihantar.', 1, 'Tip laporan berkualiti (BT ms 56).'],
  ['Kos bahan dikira dengan mendarab kuantiti dengan kos seunit.', 1, 'Contoh: 1 unit × RM5.00 = RM5.00 (BT ms 57).'],
  ['Membalut fius dengan kerajang aluminium menjadikan cerek lebih selamat.', 0, 'Salah dan berbahaya: fius tidak lagi melindungi litar daripada arus berlebihan (BT ms 59, 26).'],
  ['Bahagian Kesimpulan ialah bahagian pertama laporan.', 0, 'Laporan bermula dengan nama murid/kumpulan dan pengenalan.']
];
PZ.bs15 = (r, i) => pzBS(r, PZBS5, i);
PZ.urutan = (r, i) => { const k = i == null ? r.i(0, 9) : (i * 3) % 10; return { q: `Mengikut susunan kandungan laporan, bahagian apakah yang datang selepas <b>${PZBHG[k][0]}</b>?`, ans: PZBHG[k + 1][0], work: [PZBHG.map(x => x[0]).join(' → ') + '.'] }; }; // SP 1.5.1 · BT ms 58
PZ.kos15 = (r, i) => PZ.kos(r, i); // SP 1.5.1 (bahagian kos bahan) · BT ms 57
PZ.tip = (r, i) => { const [t, c] = pzAt(r, PZTIP, i); return { q: `Laporan seorang murid (contoh rekaan): <i>${c}</i> Tip laporan berkualiti manakah yang tidak dipatuhi?`, ans: t + '.', work: ['Lima tip laporan berkualiti (BT ms 56).'] }; }; // SP 1.5.1 · BT ms 56
PZ.k15 = (r, i) => { // SP 1.5.1 · BT ms 47–58
  const key = pzAt(r, ['plag', 'paip', 'meja'], i), [nm, L] = PZLANGKAH[key];
  const obj = { plag: 'Menggantikan plag 3 pin yang pecah', paip: 'Membaiki paip PVC yang bocor', meja: 'Menggantikan papan meja murid yang rosak' }[key];
  const hasil = { plag: 'Plag berfungsi dengan baik dan selamat digunakan', paip: 'Paip PVC tidak bocor dan air mengalir dengan lancar', meja: 'Meja rata, stabil dan selamat digunakan' }[key];
  return { q: `Tulis kerangka laporan kerja baik pulih <b>${nm.toLowerCase()}</b>: nyatakan isi bagi bahagian (a) objektif, (b) tiga langkah utama, (c) hasil baik pulih, (d) lampiran.`, ans: `(a) ${obj}. (b) ${L[0]}; ${L[Math.floor(L.length / 2)]}; ${L[L.length - 1]}. (c) ${hasil}. (d) Gambar sebelum dan selepas, resit pembelian.`, work: ['Bahagian laporan ikut nota DSKP SP 1.5.1 (BT ms 57–58).'] };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '1.1': { m: [() => PZ.kat(pzRG), () => PZ.def11(pzRG), () => PZ.bs11(pzRG), () => PZ.lnl(pzRG)], s: [() => PZ.amal(pzRG), () => PZ.borang(pzRG), () => PZ.graf(pzRG)], k: [() => PZ.k11(pzRG)] },
  '1.2': { m: [() => PZ.sela(pzRG), () => PZ.sdab(pzRG), () => PZ.alat(pzRG), () => PZ.bahan(pzRG), () => PZ.bs12(pzRG)], s: [() => PZ.kem(pzRG), () => PZ.rancang(pzRG), () => PZ.kos(pzRG)], k: [() => PZ.k12(pzRG)] },
  '1.3': { m: [() => PZ.wayar(pzRG), () => PZ.aturan(pzRG), () => PZ.uji(pzRG), () => PZ.bs13(pzRG)], s: [() => PZ.langkah(pzRG), () => PZ.prosedur(pzRG), () => PZ.guna(pzRG)], k: [() => PZ.k13(pzRG)] },
  '1.4': { m: [() => PZ.def14(pzRG), () => PZ.ciri(pzRG), () => PZ.bs14(pzRG), () => PZ.elemen(pzRG)], s: [() => PZ.etika(pzRG), () => PZ.kesilapan(pzRG), () => PZ.akua(pzRG)], k: [() => PZ.k14(pzRG)] },
  '1.5': { m: [() => PZ.bahagian(pzRG), () => PZ.def15(pzRG), () => PZ.bs15(pzRG), () => PZ.kelebihan(pzRG)], s: [() => PZ.urutan(pzRG), () => PZ.kos15(pzRG), () => PZ.tip(pzRG)], k: [() => PZ.k15(pzRG)] }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const pzOff = {};
const pzI = (g, i) => { if (pzOff[g] == null || i === 0) pzOff[g] = wri(0, 50); return i + pzOff[g]; };
['kat', 'bs11', 'amal', 'sela', 'sdab', 'alat', 'bahan', 'kem', 'bs12', 'bs13', 'guna', 'ciri', 'bs14', 'etika', 'akua', 'bahagian', 'bs15', 'tip'].forEach(k => { WG[k] = i => PZ[k](pzRW, pzI(k, i)); });
['def11', 'lnl', 'borang', 'k11', 'rancang', 'k12', 'wayar', 'aturan', 'uji', 'langkah', 'prosedur', 'k13', 'def14', 'elemen', 'kesilapan', 'k14', 'def15', 'kelebihan', 'urutan', 'k15'].forEach(k => { WG[k] = i => PZ[k](pzRW, i); });
WG.graf = () => PZ.graf(pzRW);
WG.kos = () => PZ.kos(pzRW);
WG.kos15 = () => PZ.kos15(pzRW);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '1.1': [['m', 'kat', 6], ['m', 'def11', 4], ['m', 'bs11', 5], ['m', 'lnl', 3], ['s', 'amal', 4], ['s', 'borang', 3], ['s', 'graf', 2], ['k', 'k11', 3]],         // SP 1.1.1–1.1.5
  '1.2': [['m', 'sela', 5], ['m', 'sdab', 3], ['m', 'alat', 4], ['m', 'bahan', 3], ['m', 'bs12', 3], ['s', 'kem', 3], ['s', 'rancang', 3], ['s', 'kos', 3], ['k', 'k12', 3]], // SP 1.2.1–1.2.6
  '1.3': [['m', 'wayar', 4], ['m', 'aturan', 5], ['m', 'uji', 3], ['m', 'bs13', 6], ['s', 'langkah', 3], ['s', 'prosedur', 3], ['s', 'guna', 3], ['k', 'k13', 3]],    // SP 1.3.1–1.3.3
  '1.4': [['m', 'def14', 4], ['m', 'ciri', 6], ['m', 'bs14', 4], ['m', 'elemen', 4], ['s', 'etika', 4], ['s', 'kesilapan', 3], ['s', 'akua', 2], ['k', 'k14', 3]],  // SP 1.4.1
  '1.5': [['m', 'bahagian', 6], ['m', 'def15', 2], ['m', 'bs15', 6], ['m', 'kelebihan', 4], ['s', 'urutan', 4], ['s', 'kos15', 3], ['s', 'tip', 2], ['k', 'k15', 3]] // SP 1.5.1
};

/* =================== GAMES: soalan pilih jawapan =================== */
function pzOpts(ans, cands) { const w = shuffle([...new Set(cands.filter(x => x !== ans))]).slice(0, 3), opts = shuffle([ans, ...w]); return { opts, c: opts.indexOf(ans) }; }
const pzMcq = (q, o) => ({ type: 'mcq', q, fig: '', opts: o.opts, c: o.c });
const CQGEN = {
  kelestarian: [ // SP 1.1.1–1.1.2 · BT ms 4–7
    () => { const t = Math.random() < .5; return pzMcq(`${vcap(PZDEF[t ? 'teknologi' : 'kelestarian'][1])}. Ini maksud …`, pzOpts(t ? 'Teknologi' : 'Kelestarian', ['Teknologi', 'Kelestarian', 'Inovasi', 'Borang digital'])); },
    () => pzMcq('Antara berikut, yang manakah amalan kelestarian di sekolah?', pzOpts("Kelab 'Doktor Gajet' membaiki peralatan rosak", ["Kelab 'Doktor Gajet' membaiki peralatan rosak", 'Membuang kerusi yang skrunya longgar', 'Membiarkan pili menitis', 'Mencampak gajet rosak ke tong sampah biasa'])),
    () => { const [a, k] = pick(PZAMAL); return pzMcq(`<i>${a}</i> tergolong dalam kumpulan amalan …`, pzOpts(PZAMALK[k], PZAMALK)); }
  ],
  kerosakan: [ // SP 1.1.3–1.1.5 · BT ms 9–17
    () => { const b = pick(pzBID), [x] = pick(PZKER.filter(y => y[1] === b)); return pzMcq(`Antara berikut, yang manakah kerosakan bidang <b>${b.toLowerCase()}</b>?`, pzOpts(x, shuffle(PZKER.filter(y => y[1] !== b)).slice(0, 3).map(y => y[0]))); },
    () => pzMcq('Medan manakah TIDAK sesuai dalam borang digital data kerosakan?', pzOpts('Nombor kad pengenalan murid', ['Nombor kad pengenalan murid', 'Lokasi kerosakan', 'Jenis kerosakan', 'Bukti bergambar'])),
    () => pzMcq('Kerosakan manakah perlu dibaiki dahulu?', pzOpts('Kabel terkoyak dan wayar terdedah', ['Kabel terkoyak dan wayar terdedah', 'Meja bercalar sedikit', 'Engsel pintu almari longgar', 'Cat dinding pudar']))
  ],
  keselamatan: [ // SP 1.2.1 · BT ms 19–21
    () => pzMcq('Langkah keselamatan pertama sebelum membaiki paip ialah …', pzOpts('Menutup bekalan air', ['Menutup bekalan air', 'Memutuskan bekalan elektrik', 'Menyapu syelek', 'Menguji kebocoran'])),
    () => { const [x, b] = pick(PZSELA); return pzMcq(`Antara berikut, aspek keselamatan manakah untuk kerja baik pulih <b>${b.toLowerCase()}</b>?`, pzOpts(x, shuffle(PZSELA.filter(y => y[1] !== b)).slice(0, 3).map(y => y[0]))); },
    () => { const [x, j] = pick(PZSDAB); return pzMcq(`Antara berikut, yang manakah keselamatan <b>${j}</b>?`, pzOpts(x, shuffle(PZSDAB.filter(y => y[1] !== j)).slice(0, 3).map(y => y[0]))); }
  ],
  alatan: [ // SP 1.2.4 · BT ms 26–36
    () => { const [n, f] = pick(PZALAT); return pzMcq(`Alatan untuk <i>${f}</i> ialah …`, pzOpts(n, PZALAT.map(x => x[0]))); },
    () => { const [n, f] = pick(PZBAHAN); return pzMcq(`Bahan yang berfungsi <i>${f}</i> ialah …`, pzOpts(n, PZBAHAN.map(x => x[0]))); },
    () => { const b = pick(pzBID), A = PZALAT.concat(PZBAHAN), [n] = pick(A.filter(y => y[2] === b)); return pzMcq(`Antara berikut, yang manakah bahan atau alatan bidang <b>${b.toLowerCase()}</b>?`, pzOpts(n, shuffle(A.filter(y => y[2] !== b)).slice(0, 3).map(y => y[0]))); }
  ],
  baikpulih: [ // SP 1.3.1–1.3.3 · BT ms 26, 45–53
    () => { const [w, tm] = pick(PZWAYAR); return pzMcq(`Wayar <b>${w}</b> disambung ke tamatan …`, pzOpts(vcap(tm), ['Hidup', 'Neutral', 'Bumi', 'Fius'])); },
    () => pzMcq('Apakah yang perlu dibuat SEBELUM membaik pulih plag 3 pin?', pzOpts('Matikan suis utama dan cabut plag', ['Matikan suis utama dan cabut plag', 'Pasang penutup plag', 'Hidupkan suis untuk menguji', 'Sapu simen pelarut PVC'])),
    () => { const [n, f] = pick(PZGUNA); return pzMcq(`Dalam misi baik pulih, <i>${f}</i> menggunakan …`, pzOpts(n, PZGUNA.map(x => x[0]))); }
  ],
  inovasi: [ // SP 1.4.1 · BT ms 54–55
    () => pzMcq('Inovasi bermaksud …', pzOpts('Memperkenalkan sesuatu yang baharu atau membaik pulih yang sedia ada supaya lebih baik', ['Memperkenalkan sesuatu yang baharu atau membaik pulih yang sedia ada supaya lebih baik', 'Membeli produk yang paling mahal', 'Menyalin rekaan orang lain', 'Membuang produk yang rosak'])),
    () => { const [c, f] = pick(PZCIRI4); return pzMcq(`Ciri inovasi yang berfungsi <i>${f}</i> ialah …`, pzOpts(c, PZCIRI4.map(x => x[0]))); },
    () => { const [x, b] = pick(PZAKUA.filter(y => y[1] !== 'Perabot')); return pzMcq(`Dalam sistem akuaponik dinding interaktif, bahagian manakah termasuk bidang <b>${b.toLowerCase()}</b>?`, pzOpts(x, PZAKUA.filter(y => y[1] !== b).map(y => y[0]))); }
  ],
  ai: [ // SP 1.4.1 · BT ms 162–164
    () => pzMcq('Etika AI: murid dilarang memasukkan …', pzOpts('Maklumat peribadi yang sensitif', ['Maklumat peribadi yang sensitif', 'Soalan tentang inovasi', 'Tajuk projek', 'Nama bidang'])),
    () => { const [e, c] = pick(PZELEM); return pzMcq(`Bahagian prompt ${c} ialah elemen …`, pzOpts(e, PZELEM.map(x => x[0]))); },
    () => { const [s, k] = pick(PZSEN); return pzMcq(`Seorang murid ${s} (contoh rekaan). Etika AI yang berkaitan ialah …`, pzOpts(PZETIKA[k][0], PZETIKA.map(x => x[0]))); }
  ],
  laporan: [ // SP 1.5.1 · BT ms 56–58
    () => pzMcq('Laporan kerja baik pulih disediakan menggunakan aplikasi …', pzOpts('Pemprosesan kata', ['Pemprosesan kata', 'Hamparan elektronik', 'Lukisan', 'Permainan'])),
    () => { const [b, x] = pick(PZBHG); return pzMcq(`<i>${x}</i> diletakkan dalam bahagian …`, pzOpts(b, PZBHG.map(y => y[0]))); },
    () => pzMcq('Laporan yang lengkap perlu dimuat naik ke …', pzOpts('Storan awan', ['Storan awan', 'Papan kenyataan', 'Kertas mahjung', 'Peti surat']))
  ]
};
const CQT = { kelestarian: 'Teknologi & kelestarian', kerosakan: 'Kerosakan & data', keselamatan: 'Keselamatan', alatan: 'Bahan & alatan', baikpulih: 'Baik pulih & menguji', inovasi: 'Inovasi', ai: 'AI & prompt', laporan: 'Laporan' };
function pzCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.kelestarian;
  const k = L === 0 ? (Math.random() < .7 ? 0 : 1) : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) { return pzCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return pzCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
