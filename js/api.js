/* Jalur data: satu pintu app_api. Baca & tulis diulang bila sinyal putus; tulis aman karena membawa nomor _op. */
const INGAT = 'gpmb-ingat';
const gudangSesi = () => (localStorage.getItem(INGAT) === '1' ? localStorage : sessionStorage);
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: 'gpmb-sesi', storage: { getItem: k => gudangSesi().getItem(k), setItem: (k, v) => gudangSesi().setItem(k, v), removeItem: k => { localStorage.removeItem(k); sessionStorage.removeItem(k); } } }
});
const jeda = ms => new Promise(r => setTimeout(r, ms));
const NET = { aktif: 0, gagal: false };
function netTampil() { document.dispatchEvent(new CustomEvent('net')); }

/* Halaman umum: satu-satunya data tanpa login */
async function panggilUmum() {
  for (let i = 0; ; i++) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 20000); let r;
    try { r = await sb.rpc('app_umum').abortSignal(c.signal); } catch (e) { r = { error: e }; } finally { clearTimeout(t); }
    if (!r.error && r.data && r.data.success) { NET.gagal = false; netTampil(); return r.data.data; }
    if (i >= 2) { NET.gagal = true; netTampil(); throw Object.assign(new Error('Koneksi gagal. Periksa jaringan lalu coba lagi.'), { code: 'NET' }); }
    await jeda(700 * (i + 1));
  }
}
async function panggil(aksi, p, o) {
  const op = o && o.tulis ? { _op: o.op || crypto.randomUUID() } : {};
  NET.aktif++; netTampil();
  try {
    for (let i = 0; ; i++) {
      const c = new AbortController(), t = setTimeout(() => c.abort(), 20000);
      let r; try { r = await sb.rpc('app_api', { aksi, p: { ...p, ...op } }).abortSignal(c.signal); } catch (e) { r = { error: { message: e.message }, status: 0 }; } finally { clearTimeout(t); }
      if (!r.error && r.data) {
        NET.gagal = false;
        if (r.data.success) return r.data;
        throw Object.assign(new Error(r.data.message), { code: r.data.code });
      }
      if (r.status === 401) throw Object.assign(new Error('Sesi berakhir. Silakan masuk kembali.'), { code: 'AUTH' });
      if ((r.status && r.status < 500) || i >= 2) {
        NET.gagal = true;
        throw Object.assign(new Error(r.status && r.status < 500 ? 'Server menolak permintaan (' + r.status + ').' : 'Koneksi gagal. Periksa jaringan lalu coba lagi.'), { code: 'NET' });
      }
      await jeda(700 * (i + 1));
    }
  } finally { NET.aktif--; netTampil(); }
}
/* Aksi yang butuh kunci rahasia (kelola akun) lewat Apps Script. text/plain = tanpa CORS preflight. */
async function panggilGas(aksi, p, ms) {
  if (!GAS_URL) throw new Error('Apps Script belum dipasang.');
  const s = (await sb.auth.getSession()).data.session;
  const c = new AbortController(), t = setTimeout(() => c.abort(), ms || 60000); let r;
  try { r = await (await fetch(GAS_URL, { signal: c.signal, method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ aksi, p, token: s && s.access_token }) })).json(); } catch (e) { throw new Error(c.signal.aborted ? 'Server terlalu lama menjawab. Coba lagi.' : 'Koneksi ke Apps Script gagal.'); } finally { clearTimeout(t); }
  if (!r.success) throw Object.assign(new Error(r.message), { code: r.code });
  return r;
}
/* Salinan data di perangkat, per pengguna; dihapus saat keluar. */
const CACHE = {
  k: (a, p) => 'gpmb-c:' + (SAYA ? SAYA.username : '') + ':' + a + ':' + JSON.stringify(p || {}),
  ambil(a, p) { try { return JSON.parse(gudangSesi().getItem(this.k(a, p))); } catch (e) { return null; } },
  simpan(a, p, d) { try { gudangSesi().setItem(this.k(a, p), JSON.stringify(d)); } catch (e) { } },
  bersih() { [localStorage, sessionStorage].forEach(s => Object.keys(s).filter(k => k.startsWith('gpmb-c:')).forEach(k => s.removeItem(k))); }
};
