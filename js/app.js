/* Mesin aplikasi: masuk, menu, memuat data, dialog, foto. Halaman ada di halaman.js. Semua data pengguna WAJIB lewat E(). */
let SAYA = null, SEQ = 0, KINI = '', DATA = {};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const E = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const TENANG = matchMedia('(prefers-reduced-motion:reduce)').matches;
const admin = () => SAYA && SAYA.peran === 'superadmin';
const PERAN = { superadmin: 'Admin', staf: 'Staf' };

/* ---- tanggal (tanggal server WIB, tidak memakai jam HP) ---- */
const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'], HR = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const hariIni = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date());
const utc = s => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10));
const tambah = (s, n) => new Date(utc(s) + n * 864e5).toISOString().slice(0, 10);
const beda = s => Math.round((utc(s) - utc(hariIni())) / 864e5);
const tgl = s => s ? HR[new Date(utc(s)).getUTCDay()] + ', ' + +s.slice(8, 10) + ' ' + BLN[+s.slice(5, 7) - 1] : '';
const waktu = s => s ? tgl(s) + ' ' + s.slice(11, 16).replace(':', '.') : '';

/* ---- dialog & pesan ---- */
function toast(m, salah) { const d = document.createElement('div'); d.className = 'toast' + (salah ? ' galat' : ''); d.setAttribute('role', salah ? 'alert' : 'status'); d.textContent = m; const T = $('#toast'); T.replaceChildren(d); try { T.hidePopover(); } catch (e) { } try { T.showPopover(); } catch (e) { } setTimeout(() => { d.remove(); if (!T.children.length) try { T.hidePopover(); } catch (e) { } }, salah ? 6000 : 3500); }
function galat(x) { if (x.code === 'AUTH' && SAYA) return keluar(x.message); toast(x.message || 'Terjadi kesalahan.', true); }
function dialog(h) { const D = $('#dialog'); D.innerHTML = h; if (!D.open) D.showModal(); }
const tutup = () => { const D = $('#dialog'); if (D.open) D.close(); };
/* Simpan diulang dengan isi sama = nomor sama, jadi tidak dobel walau jawaban server hilang */
const OPS = {};
function nomorOp(aksi, p) { const sidik = JSON.stringify(p); if (!OPS[aksi] || OPS[aksi].sidik !== sidik) OPS[aksi] = { sidik, op: crypto.randomUUID() }; return OPS[aksi].op; }
async function simpan(btn, aksi, buat) {
  if (btn.disabled) return null;
  const teks = btn.innerHTML; btn.disabled = true; btn.textContent = 'Menyimpan…';
  try { const p = await buat(), r = await panggil(aksi, p, { tulis: 1, op: nomorOp(aksi, p) }); delete OPS[aksi]; return r; }
  catch (x) { galat(x); return null; } finally { btn.disabled = false; btn.innerHTML = teks; }
}
/* kolom: [nama, label, nilai, jenis] jenis: angka | sandi | sandiopsi | opsi | tanggal | [[nilai,label]] */
function form(judul, kolom, kirim, tombol) {
  dialog(`<form method="dialog"><h2>${E(judul)}</h2><div class="form" style="margin-top:14px">${kolom.map(([k, l, v, t]) => `<label class="f wide">${E(l)}${Array.isArray(t) ? `<select name="${k}">${t.map(o => `<option value="${E(o[0])}"${String(o[0]) === String(v) ? ' selected' : ''}>${E(o[1])}</option>`).join('')}</select>` : `<input name="${k}" value="${E(v)}" ${t === 'angka' ? 'inputmode="numeric" pattern="[0-9]+" title="Angka saja"' : t === 'tanggal' ? 'type="date"' : /^sandi/.test(t || '') ? 'type="password" autocomplete="new-password"' : ''} ${/opsi$/.test(t || '') ? '' : 'required'}>`}</label>`).join('')}</div><div class="bye"><button type="button" class="btn alt" data-klik="tutup">Batal</button><button class="btn utama">${E(tombol || 'Simpan')}</button></div></form>`);
  const f = $('#dialog form'), btn = f.querySelector('.utama'), teks = btn.textContent;
  let op = '', isiOp = '';
  f.onsubmit = async e => {
    e.preventDefault(); if (btn.disabled) return; btn.disabled = true; btn.textContent = 'Menyimpan…';
    const v = Object.fromEntries(new FormData(f)), sidik = JSON.stringify(v);
    if (sidik !== isiOp) { op = crypto.randomUUID(); isiOp = sidik; }
    try { const r = await kirim(v, op); if (f.isConnected) tutup(); toast(r.message || 'Tersimpan.'); buka(KINI); }
    catch (x) { galat(x); btn.disabled = false; btn.textContent = teks; }
  };
}

/* ---- foto: dikecilkan di HP, diunggah saat Simpan, jalurnya tetap bila diulang ---- */
const FOTO = {};
async function kecilkan(file) {
  const url = URL.createObjectURL(file);
  try {
    const im = new Image(); im.src = url;
    try { await im.decode(); } catch (e) { throw new Error('Foto tidak bisa dibaca. Coba foto lain.'); }
    const s = Math.min(1, 1280 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(im.naturalWidth * s)); c.height = Math.max(1, Math.round(im.naturalHeight * s));
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
    const b = await new Promise(r => c.toBlob(r, 'image/jpeg', .78)); if (!b) throw new Error('Foto gagal diproses.');
    return b;
  } finally { URL.revokeObjectURL(url); }
}
function pilihFoto(dir, selesai) {
  const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.hidden = true; document.body.append(i);
  i.onchange = async () => {
    const f = i.files[0]; i.remove(); if (!f) return;
    try { const blob = await kecilkan(f); hapusFoto(dir); FOTO[dir] = { blob, url: URL.createObjectURL(blob), jalur: `${dir}/${hariIni().slice(0, 7)}/${crypto.randomUUID()}/foto.jpg`, sudah: false }; selesai(FOTO[dir]); }
    catch (x) { galat(x); }
  };
  i.oncancel = () => i.remove(); i.click();
}
function hapusFoto(dir) { if (FOTO[dir]) { URL.revokeObjectURL(FOTO[dir].url); delete FOTO[dir]; } }
async function unggah(dir) {
  const f = FOTO[dir]; if (!f) throw new Error('Ambil foto dulu.'); if (f.sudah) return f.jalur;
  for (let i = 0; ; i++) {
    let r; try { r = await sb.storage.from('foto').upload(f.jalur, f.blob, { contentType: 'image/jpeg', upsert: false }); } catch (e) { r = { error: e }; }
    if (!r.error || /exist|duplicate/i.test(r.error.message || '')) { f.sudah = true; return f.jalur; }
    if (i >= 2) throw new Error('Foto gagal diunggah. Periksa jaringan lalu tekan Simpan lagi.');
    await jeda(800 * (i + 1));
  }
}
const kotakFoto = (dir, label) => { const f = FOTO[dir]; return `<div class="foto">${f ? `<img src="${f.url}" alt="">` : ''}<button type="button" class="btn sm alt" data-klik="ambilFoto" data-dir="${dir}">${ic('cam')} ${f ? 'Ganti foto' : E(label)}</button>${f ? '<b>Foto siap</b>' : '<small>Wajib</small>'}</div>`; };
async function lihatFoto(jalur) {
  const L = $('#lihat'); L.innerHTML = '<p class="kosong">Memuat foto…</p>'; L.showModal();
  const r = await sb.storage.from('foto').download(jalur).catch(e => ({ error: e }));
  if (!L.open) return;
  if (r.error || !r.data) { L.innerHTML = '<p class="kosong">Foto gagal dimuat.</p>'; return; }
  const u = URL.createObjectURL(r.data); L.innerHTML = `<img src="${u}" alt="Foto bukti">`; L.addEventListener('close', () => URL.revokeObjectURL(u), { once: true });
}

/* ---- memuat halaman: tampil dulu dari salinan perangkat, lalu perbarui dari server ---- */
const sibuk = () => $('#dialog').open || (HAL[KINI] && HAL[KINI].sibuk && HAL[KINI].sibuk()) || (document.activeElement && document.activeElement.matches('#isi input, #isi textarea, #isi select')) || $$('#isi [data-cari]').some(i => i.value);
function gambar(baru) {
  const h = HAL[KINI]; if (!h || !DATA[KINI]) return;
  const ae = document.activeElement, dalam = ae && ae.closest('#isi'), k = dalam && ae.dataset.k, d = dalam && ae.dataset.d, id = dalam && ae.id, cr = $('#isi [data-cari]'), q = cr && cr.value;
  $('#isi').classList.toggle('masuk', !!baru); $('#isi').innerHTML = h.html(...DATA[KINI]); if (h.pasang) h.pasang(...DATA[KINI]);
  if (baru) { scrollTo(0, 0); hitungNaik(); setTimeout(() => $('#isi').classList.remove('masuk'), 1200); }
  else if (q && $('#isi [data-cari]')) { $('#isi [data-cari]').value = q; saring(q); }
  if (k) { const t = $$('#isi [data-k]').find(b => b.dataset.k === k && b.dataset.d === d); if (t) t.focus({ preventScroll: true }); } else if (id && document.getElementById(id)) document.getElementById(id).focus({ preventScroll: true });
  if (h.sesudah) h.sesudah();
}
function hitungNaik() {
  if (TENANG) return;
  $$('#isi [data-n]').forEach(e => { const n = +e.dataset.n, t0 = performance.now(), f = t => { const p = Math.max(0, Math.min(1, (t - t0) / 800)); e.textContent = Math.round(n * (1 - (1 - p) ** 3)); if (p < 1 && e.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); setTimeout(() => { e.textContent = n; }, 950); });
}
const saring = q => { q = q.trim().toLowerCase(); $$('#isi [data-q]').forEach(x => { x.hidden = !x.dataset.q.includes(q); }); };
function indikator() { const b = $('#menu [aria-current]'), i = $('#menu .ind'); if (b && i) { i.style.width = b.offsetWidth + 'px'; i.style.transform = `translateX(${b.offsetLeft}px)`; } }
async function ambil(id, q) {
  if (id === 'umum') { const r = await panggilUmum(); return [r]; }
  if (!q.length) return [];
  const r = (await panggil('batch', { calls: q.map(([a, p]) => ({ a, p })) })).data, x = r.find(y => !y.success);
  if (x) throw Object.assign(new Error(x.message), { code: x.code });
  return r.map(y => y.data);
}
async function buka(id, latar) {
  const h = HAL[id]; if (!h || (!SAYA && id !== 'umum')) return;
  const seq = latar ? SEQ : ++SEQ, q = h.baca(), dulu = q.map(x => CACHE.ambil(...x)), ada = dulu.every(x => x !== null);
  if (KINI !== id) {
    KINI = id; const akar = h.induk || id; $$('#menu [data-buka]').forEach(b => { if (b.dataset.buka === akar) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }); indikator();
    document.body.classList.toggle('sub', !['umum', 'beranda'].includes(id));
    if (ada) { DATA[id] = dulu; gambar(true); } else { delete DATA[id]; $('#isi').innerHTML = '<p class="kosong">Memuat…</p>'; scrollTo(0, 0); }
  }
  try {
    const baru = await ambil(id, q);
    if (!SAYA && id !== 'umum') return;
    baru.forEach((d, i) => CACHE.simpan(...q[i], d));
    if (seq !== SEQ || KINI !== id) return;
    const pertama = !DATA[id], lain = pertama || JSON.stringify(DATA[id]) !== JSON.stringify(baru);
    if (lain && !(latar && !pertama && sibuk())) { DATA[id] = baru; gambar(pertama); }
  } catch (x) { if (seq !== SEQ || KINI !== id) return; if (!latar || x.code === 'AUTH') galat(x); if (!DATA[id] && KINI === id) $('#isi').innerHTML = `<p class="kosong">${E(x.message)}<br><br><button class="btn" data-buka="${E(id)}">Coba lagi</button></p>`; }
}

/* ---- masuk & keluar ---- */
function kepala() {
  $('#akunku').innerHTML = SAYA ? `<span class="s">${E(SAYA.nama)}</span>` : '<button class="btn sm" data-klik="masuk">Masuk staf</button>';
  $('#menu').hidden = !SAYA;
  $('#menu').innerHTML = SAYA ? '<span class="ind"></span>' + MENU.map(m => `<button data-buka="${m.id}">${ic(m.ikon)}<span>${E(m.l)}</span></button>`).join('') : '';
  $$('#menu button').forEach(b => dockRO.observe(b));
}
async function keluar(pesan) {
  SAYA = null; SEQ++; KINI = ''; DATA = {}; tutup(); CACHE.bersih(); Object.keys(FOTO).forEach(hapusFoto); if (typeof resetDraf === 'function') resetDraf();
  try { await sb.auth.signOut({ scope: 'local' }); } catch (e) { }
  localStorage.removeItem(INGAT); localStorage.removeItem('gpmb-sesi'); sessionStorage.removeItem('gpmb-sesi');
  kepala(); if (typeof pesan === 'string') toast(pesan, true); buka('umum');
}
async function mulai() {
  let s = null; try { s = (await sb.auth.getSession()).data.session; } catch (e) { }
  if (!s) { kepala(); return buka('umum'); }
  try { SAYA = JSON.parse(gudangSesi().getItem('gpmb-c:saya')); } catch (e) { }
  const segar = panggil('saya', {}).then(r => { SAYA = r.data; gudangSesi().setItem('gpmb-c:saya', JSON.stringify(SAYA)); });
  if (!SAYA) { try { await segar; } catch (x) { if (x.code === 'AUTH') return keluar(x.message); kepala(); buka('umum'); throw x; } } else segar.catch(x => { if (x.code === 'AUTH') galat(x); });
  KINI = ''; kepala(); buka('beranda');
}
function formMasuk() {
  dialog(`<form method="dialog" id="fm"><h2>Masuk staf Pembangunan</h2><div class="form" style="margin-top:14px"><label class="f wide">Username<input name="user" autocomplete="username" autocapitalize="none" required></label><label class="f wide">Password<input name="pass" type="password" autocomplete="current-password" required></label><label class="centang wide"><input type="checkbox" name="ingat"> Ingat saya di perangkat ini</label></div><div class="bye"><button type="button" class="btn alt" data-klik="tutup">Batal</button><button class="btn utama">Masuk</button></div></form>`);
  $('#fm').onsubmit = async e => {
    e.preventDefault(); const f = e.target, b = f.querySelector('.utama'); if (b.disabled) return; b.disabled = true;
    try {
      if (f.ingat.checked) localStorage.setItem(INGAT, '1'); else localStorage.removeItem(INGAT);
      const r = await sb.auth.signInWithPassword({ email: f.user.value.trim().toLowerCase() + EMAIL_AKUN, password: f.pass.value });
      if (r.error) throw new Error(r.error.status === 400 ? 'Username atau password salah.' : 'Gagal masuk. Periksa jaringan lalu coba lagi.');
      await mulai(); tutup();
    } catch (x) { galat(x); } finally { b.disabled = false; }
  };
}

document.addEventListener('click', e => {
  if (e.target.id === 'lihat' || (e.target.parentElement && e.target.parentElement.id === 'lihat')) return $('#lihat').close();
  const t = e.target.closest('[data-buka],[data-klik]'); if (!t || t.disabled) return;
  if (t.dataset.buka) { if (KINI === t.dataset.buka) { scrollTo(0, 0); } buka(t.dataset.buka); } else KLIK[t.dataset.klik](t.dataset, t);
});
document.addEventListener('input', e => { if (e.target.matches('#isi [data-cari]')) saring(e.target.value); if (typeof ketik === 'function') ketik(e.target); });
document.addEventListener('net', () => { const n = $('#net'); n.textContent = NET.gagal ? 'Gagal tersambung' : NET.aktif ? 'Memuat…' : ''; n.className = NET.gagal ? 'galat' : ''; });
const segarkan = () => { if (document.visibilityState === 'visible' && KINI) buka(KINI, true); };
document.addEventListener('visibilitychange', segarkan); setInterval(segarkan, 60000);
addEventListener('resize', indikator); const dockRO = new ResizeObserver(indikator);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });
mulai().catch(galat);
