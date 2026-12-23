/* TerokaRBT · service worker (boleh guna tanpa internet).
   Semua laluan relatif kepada folder laman, jadi ia jalan di domain sendiri atau di github.io/terokarbt/.
   Tambah bab baharu: tambah nama folder dalam BABS, kemudian naikkan nombor CACHE. */
const CACHE = 'terokarbt-v30';
const B = new URL('./', self.location).pathname;            // contoh '/terokarbt/' atau '/'
const BABS = ['pmsi', 'penyiasat', 'promosaji', 'adiwira', 'apt', 'pemasaran', 'mekatronik', 'produk', 'r4-keselamatan', 'r4-rekabentuk', 'r4-teknologi', 'r4-pembungkusan', 'r4-makanan', 'r4-kod', 'r5-jahitan', 'r5-tenaga', 'r5-kod', 'r5-pertanian', 'r6-elektro', 'r6-robotik', 'r6-produk'];                                        // folder bab
const DEKF = { pmsi: ['pmsi'], penyiasat: ['1-1', '1-2', '1-3', '1-4', '1-5'], promosaji: ['2-1', '2-2', '2-3', '2-4', '2-5'], adiwira: ['3-1', '3-2', '3-3', '3-4', '3-5'], apt: ['2-1', '2-2', '2-3', '2-4', '2-5', '2-6'], pemasaran: ['3-1a', '3-1b', '3-1c'], mekatronik: ['1-1a', '1-1b', '1-1c'], produk: ['2-1a', '2-1b', '2-1c', '2-1d', '2-1e'], 'r4-keselamatan': ['1-1a',  '1-1b'], 'r4-rekabentuk': ['2-1',  '2-2a',  '2-2b'], 'r4-teknologi': ['3-1a',  '3-1b',  '3-1c'], 'r4-pembungkusan': ['4-1a',  '4-1b',  '4-1c'], 'r4-makanan': ['5-1a',  '5-1b',  '5-1c'], 'r4-kod': ['6-1',  '6-2'], 'r5-jahitan': ['4-3a',  '4-3b',  '4-3c'], 'r5-tenaga': ['5-1a',  '5-1b',  '5-1c'], 'r5-kod': ['6-3',  '6-4'], 'r5-pertanian': ['7-1a',  '7-1b',  '7-1c'], 'r6-elektro': ['5-2a',  '5-2b',  '5-2c'], 'r6-robotik': ['6-5a',  '6-5b',  '6-5c'], 'r6-produk': ['8-1a',  '8-1b',  '8-1c'] };   // fail dek/<nama>.html setiap bab (slaid interaktif)
const SIMS = {};   // tab TEROKA dimatikan   // fail simulasi/<nama>.html setiap bab
const TERAS = ['teras.css','tema-bab.css','hp.css','asas.js','bahasa.js','lembaran.js','app.js','muka.js','kelas.js','ajar.js','bebas.js','ga.js','kuiz.js','qrcode.js','fx.js','hp.js','kunci.js','tema-bab.js',
  'tema/angkasa.js','tema/permainan.js','tema/bandar.js','tema/gunung.js','tema/kampung.js','tema/lautan.js','tema/makmal.js','tema/mesin.js','tema/pasar.js','tema/pembinaan.js','tema/seni.js','tema/sukan.js','tema/taman.js',
  'fonts/inter-latin-400-normal.woff2','fonts/inter-latin-600-normal.woff2','fonts/inter-latin-700-normal.woff2','fonts/space-grotesk-latin-500-normal.woff2','fonts/space-grotesk-latin-700-normal.woff2'].map(f => B + 'teras/' + f);
const HUB = ['', 'index.html', 'manifest.webmanifest', 'icons/logo.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-180.png', 'icons/maskable-192.png', 'icons/maskable-512.png',
  'teras/fonts/nunito-latin-700-normal.woff2', 'teras/fonts/nunito-latin-800-normal.woff2', 'teras/fonts/nunito-latin-900-normal.woff2', 'teras/bahasa.js', 'teras/ga.js', 'teras/kunci.js'].map(f => B + f);
const GROUPS = { [B + 'teras/']: TERAS };
BABS.forEach(id => { GROUPS[B + id + '/'] = ['', 'index.html', 'bab.js', 'slides.js', 'soalan.js', 'logo.svg', 'muka.js'].concat((SIMS[id] || []).map(s => 'simulasi/' + s + '.html')).concat((DEKF[id] || []).map(s => 'dek/' + s + '.html')).map(f => B + id + '/' + f); });
const GKEYS = Object.keys(GROUPS).sort((a, b) => b.length - a.length);
function warmKey(k) { return caches.open(CACHE).then(c => Promise.allSettled(GROUPS[k].map(u => c.match(u).then(m => m || c.add(u))))); }
function warm(path) { const k = GKEYS.find(k => path.startsWith(k)); if (!k) return Promise.resolve(); if (k !== B + 'teras/') warmKey(B + 'teras/'); return warmKey(k); }
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(HUB))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('terokarbt-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') e.waitUntil(warm(new URL(r.url).pathname));
  e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(res => {
    if (res && res.redirected) return Response.redirect(res.url, 301);
    if (res && res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match(B) : undefined))));
});
