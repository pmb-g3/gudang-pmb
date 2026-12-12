/* Semua halaman & tombol. Dimuat SEBELUM app.js; isinya baru dijalankan setelah app.js siap. */
const IKON = { hitung: 'M5 3h14v18H5zM8 7h8M8 11h2M12 11h2M16 11v6M8 15h2M12 15h2M8 18.5h6', home: 'M3 11 12 4l9 7v9H3zM9 20v-6h6v6', plus: 'M12 5v14M5 12h14', box: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8', cek: 'M9 4h6v3H9zM9 5H5v16h14V5h-4M8 14l3 3 5-6', log: 'M12 7v5l3 2M4 12a8 8 0 1 0 3-6.2M4 4v4h4', key: 'M8 8a4 4 0 1 0 .01 0M11 11l9-7M16 7l3 4', cam: 'M4 8h4l2-3h4l2 3h4v11H4zM12 10a3 3 0 1 0 .01 0', ai: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z', cart: 'M3 4h3l2 11h10l2-8H7M9 20h.01M17 20h.01', lain: 'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z', lap: 'M5 20V10M12 20V4M19 20v-7', orang: 'M12 4a4 4 0 1 0 .01 0M4 21c1-5 4-7 8-7s7 2 8 7', atur: 'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4', kunci: 'M6 11h12v9H6zM9 11V7a3 3 0 0 1 6 0v4', pergi: 'M10 4H5v16h5M14 8l4 4-4 4M18 12H9' };
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${IKON[n]}"/></svg>`;
const GBR = { Rigging: 'M4 12h28M4 24h28M4 12l7 12 7-12 7 12 7-12M4 12v12M32 12v12', Panggung: 'M3 14l15-7 15 7-15 7zM3 14v5l15 7 15-7v-5M7 21v9M18 26v7M29 21v9', 'Kaki panggung': 'M14 4h8M18 4v22M11 32h14M18 26l-7 6M18 26l7 6', Scaffolding: 'M7 33V5h22v28M7 12h22M7 5l22 28M29 5 7 33', Tangga: 'M9 33 15 3M27 33 21 3M14 10h8M13 18h10M11 26h14', Lampu: 'M18 33V15M11 33h14M11 4h14l3 11H8zM18 19h.01' };
const pic = k => `<span class="pic"><svg viewBox="0 0 36 36" aria-hidden="true"><path d="${GBR[k] || 'M4 12l14-7 14 7v13l-14 7-14-7zM4 12l14 7 14-7M18 19v13'}"/></svg></span>`;
const GUD = ['PMB', 'Wakaf'];
/* Barang dihitung/diambil di gudang asalnya, atau di gudang lain bila ternyata ada stoknya di sana */
const diGudang = (b, g) => b.gudang === g || b.stok[g].baik + b.stok[g].rusak > 0;
const gudangnya = b => [b.gudang, ...GUD.filter(g => g !== b.gudang)];
const MENU = [{ id: 'beranda', l: 'Beranda', ikon: 'home' }, { id: 'peminjam', l: 'Peminjam', ikon: 'orang' }, { id: 'hitung', l: 'Hitung', ikon: 'hitung' }, { id: 'barang', l: 'Barang', ikon: 'box' }, { id: 'audit', l: 'Audit', ikon: 'cek' }, { id: 'lain', l: 'Lainnya', ikon: 'lain' }];
const judul = (t, p) => `<div class="hero mini"><h1>${t}</h1>${p ? `<p>${p}</p>` : ''}</div>`;
const num = (a, k, n) => `<span class="num"><button type="button" data-klik="${a}" data-k="${k}" data-d="-1" aria-label="Kurangi">−</button><input data-num="${a}" data-k="${k}" data-d="0" inputmode="numeric" value="${n}" aria-label="Jumlah"><button type="button" data-klik="${a}" data-k="${k}" data-d="1" aria-label="Tambah">+</button></span>`;
const seg = (aksi, list, kini) => `<div class="seg">${list.map(([v, l]) => `<button type="button" data-klik="${aksi}" data-v="${E(v)}" aria-pressed="${v === kini}">${E(l)}</button>`).join('')}</div>`;
const baris = L => L.filter(x => x[1]).map(([a, b]) => `<div class="line"><small>${E(a)}</small><b>${E(b)}</b></div>`).join('');

/* ---- kartu peminjaman (umum & staf) ---- */
const chip = l => { if (l.status === 'Rencana') return l.lewat ? '<span class="chip r">Belum diambil</span>' : '<span class="chip b">Rencana</span>'; if (l.status === 'Selesai' || l.status === 'Batal') return `<span class="chip">${E(l.status)}</span>`; if (l.status === 'Disetujui') return '<span class="chip y">Siap diambil</span>'; if (l.status === 'Tanggungan') return '<span class="chip r">Ada tanggungan</span>'; if (l.status !== 'Keluar') return `<span class="chip">${E(l.status)}</span>`; const b = beda(l.kembali); return b < 0 ? `<span class="chip r">Terlambat ${-b} hari</span>` : b === 0 ? '<span class="chip y">Kembali hari ini</span>' : `<span class="chip">${b} hari lagi</span>`; };
const diluar = x => x.jumlah - x.baik - x.rusak - x.hilang;
const isiKartu = l => `<div class="things">${(l.isi || []).map(x => { const n = l.status === 'Keluar' ? diluar(x) : l.status === 'Tanggungan' ? x.rusak + x.hilang - x.beres_rusak - x.beres_hilang : x.jumlah; return n ? `<span>${E(x.barang)} <b>${n}</b></span>` : ''; }).join('')}</div>`;
function kartu(l, i) {
  const t = (l.isi || []).reduce((a, x) => a + x.jumlah, 0), k = t - l.sisa, b = `<div class="row"><h3 class="x">${E(l.jenis === 'pmb' ? l.acara : l.nama)}</h3>${chip(l)}</div>${l.jenis === 'pmb' ? '' : `<div class="s">${E(l.acara)}</div>`}${isiKartu(l)}<div class="s">${l.pj ? `Dibawa <b>${E(l.pj)}</b>, ` : ''}${l.status === 'Tanggungan' ? 'rusak atau hilang belum diganti' : 'kembali ' + tgl(l.kembali)}</div>${l.status === 'Keluar' && k ? `<div class="prog"><i style="width:${k / t * 100}%"></i></div><small>${k} dari ${t} sudah kembali</small>` : ''}`;
  return l.id ? `<button class="card in" style="--i:${i}" data-klik="detail" data-id="${E(l.id)}">${b}</button>` : `<div class="card in" style="--i:${i}">${b}</div>`;
}
/* Kartu menu Peminjam: kotak tanggal, status berwarna di tepi kiri (A21: versi umum tanpa nama orang) */
const warnaP = l => l.status === 'Rencana' ? (l.lewat ? 'telat' : 'rencana') : l.status === 'Disetujui' ? 'siap' : l.status === 'Keluar' ? (beda(l.kembali) < 0 ? 'telat' : 'keluar') : l.status === 'Tanggungan' ? 'utang' : 'selesai';
const rentang = l => l.mulai === l.kembali ? tgl(l.mulai) : tgl(l.mulai) + ' s.d. ' + tgl(l.kembali);
function kartuP(l, i) {
  const r = (l.rencana || []).filter(x => x.jumlah > (x.diambil || 0)), kurang = (l.rencana || []).filter(x => x.kurang > 0), m = l.mulai || hariIni();
  const b = `<div class="tgl"><small>${BLN[+m.slice(5, 7) - 1]}</small><b>${+m.slice(8, 10)}</b></div><div class="x"><div class="row"><h3 class="x">${E(l.jenis === 'pmb' ? l.acara : l.nama)}</h3>${chip(l)}</div>
    <div class="meta">${l.jenis === 'pmb' ? '<span>Bagian Pembangunan</span>' : `<span>${E(l.acara)}</span>`}${l.pj ? `<span>PJ: ${E(l.pj)}</span>` : ''}<span>${rentang(l)}</span></div>
    ${l.status === 'Rencana' || (l.status === 'Keluar' && r.length) ? `<div class="things rc">${l.status === 'Keluar' ? '<small>Belum diambil:</small>' : ''}${r.map(x => `<span>${E(x.barang)} <b>${x.jumlah - (x.diambil || 0)}</b></span>`).join('') || '<span>Barang belum dipilih</span>'}</div>` : ''}
    ${l.status !== 'Rencana' && (l.isi || []).length ? isiKartu(l) : ''}${kurang.length ? `<div class="kurang">Stok mungkin kurang: ${kurang.map(x => `${E(x.barang)} (kurang ${x.kurang})`).join(', ')}</div>` : ''}</div>`;
  return l.id ? `<button class="card kp ${warnaP(l)} in" style="--i:${Math.min(i, 9)}" data-klik="detail" data-id="${E(l.id)}" data-q="${E((l.nama + ' ' + l.acara + ' ' + (l.pj || '')).toLowerCase())}">${b}</button>` : `<div class="card kp ${warnaP(l)} in" style="--i:${Math.min(i, 9)}">${b}</div>`;
}
let SARING = '', SARP = '';
function papan(P, tengah) {
  const o = P.filter(l => l.status === 'Keluar'), a = o.filter(l => l.jenis === 'pmb'), b = o.filter(l => l.jenis !== 'pmb'), sum = z => z.reduce((q, l) => q + l.sisa, 0), A = sum(a), B = sum(b), nl = o.filter(l => beda(l.kembali) < 0).length, nh = o.filter(l => beda(l.kembali) === 0).length, pilih = z => SARING === 'telat' ? z.filter(l => beda(l.kembali) < 0) : SARING === 'hari' ? z.filter(l => beda(l.kembali) === 0) : z;
  const kol = (j, k, z) => `<section class="glass pan"><div class="row"><div class="x"><h2>${j}</h2><small>${k}</small></div></div><div class="list">${pilih(z).map(kartu).join('') || '<p class="s">Tidak ada.</p>'}</div></section>`;
  const st = (v, n, l, c, i) => `<button class="stat glass in ${c}" style="--i:${i}" data-klik="saringBeranda" data-v="${v}" aria-pressed="${!!v && SARING === v}"><b data-n="${n}">${n}</b><span class="s">${l}</span></button>`;
  return `<div class="hero"><h1>Barang yang sedang keluar</h1><p>${nl ? `${nl} peminjaman sudah lewat tanggal kembali.` : o.length ? 'Semua peminjaman masih dalam waktunya.' : 'Semua barang ada di gudang.'}</p></div>
    <div class="stats"><div class="stat glass big in"><span class="s">Di luar gudang</span><b data-n="${A + B}">${A + B}</b><div class="bar"><i style="flex:${A}"></i><i style="flex:${B}"></i></div><span class="s">Pembangunan ${A}, panitia ${B} unit</span></div>${st('', o.length, 'Peminjaman aktif', '', 1)}${st('telat', nl, 'Terlambat', nl ? 'late' : '', 2)}${st('hari', nh, 'Kembali hari ini', '', 3)}</div>${tengah || ''}
    <div class="two">${kol('Dipakai Pembangunan', 'Pekerjaan Bagian Pembangunan sendiri', a)}${kol('Dipinjam panitia dan bagian', 'Dengan surat izin', b)}</div>`;
}

/* ---- draf peminjaman & hitungan audit ---- */
const drafBaru = jenis => ({ jenis: jenis || 'panitia', step: 0, nama: '', acara: '', pj: '', wa: '', mulai: tambah(hariIni(), 1), kembali: tambah(hariIni(), 2), alasan: '', bantuan: '', suratTeks: '', cart: {}, perlu: {}, ai: null });
let D = null, AUD = { g: 'PMB', c: {} }, RET = null, LAP = null;
function resetDraf() { D = null; AUD = { g: 'PMB', c: {} }; RET = null; LAP = null; SARING = ''; try { localStorage.removeItem('gpmb-audit'); localStorage.removeItem('gpmb-hitung-menu'); } catch (e) { } HGM = null; }
const simpanAud = () => { try { localStorage.setItem('gpmb-audit', JSON.stringify(AUD)); } catch (e) { } };
/* Alat hitung (hitung.js) <-> daftar barang: cocokkan nama, jumlah stok bebas, isi keranjang */
const hgCocok = (B, k) => { const f = HitungAlat.ITEM.find(x => x[0] === k)[3]; return B.filter(b => f(b.nama.toLowerCase().replace(/\s+/g, ' '))); };
const hgStok = B => k => { const L = hgCocok(B, k); return L.length ? L.reduce((a, b) => a + GUD.reduce((x, g) => x + Math.max(0, b.stok[g].bebas), 0), 0) : null; };
function hgIsi(dr, perlu, B) {
  const kurang = [];
  for (const b of HitungAlat.ITEM.flatMap(x => hgCocok(B, x[0]))) for (const g of GUD) delete dr.cart[b.id + '|' + g];
  dr.perlu = {};
  for (const [k, label] of HitungAlat.ITEM) {
    const n = perlu[k] || 0, L = hgCocok(B, k), nm = label.replace('Panggung Rigging ', ''); if (!n) continue;
    if (!L.length) { kurang.push(`${label} belum ada di daftar barang`); continue; }
    dr.perlu[nm] = { n, id: L.map(b => b.id) };
    let sisa = n;
    for (const b of L) for (const g of gudangnya(b)) { if (!sisa) break; const j = Math.min(sisa, Math.max(0, b.stok[g].bebas)); if (j) { dr.cart[b.id + '|' + g] = j; sisa -= j; } }
    if (sisa && dr.mode !== 'ambil') { const k2 = L[0].id + '|' + L[0].gudang; dr.cart[k2] = (dr.cart[k2] || 0) + sisa; sisa = 0; }
    if (sisa) kurang.push(`${nm} kurang ${sisa}`);
  }
  return kurang;
}
let HGM = null;   // keadaan menu Hitung (disimpan di gpmb-hitung-menu)
const brgSemua = () => ((DATA[KINI] || [])[0] || []).filter(b => b.aktif);
const totalCart = () => Object.values(D.cart).reduce((a, b) => a + b, 0);
const kunciCart = k => { const i = k.lastIndexOf('|'); return [k.slice(0, i), k.slice(i + 1)]; };
const isiCart = () => Object.entries(D.cart).filter(x => x[1] > 0).map(([k, jumlah]) => { const [barang_id, gudang] = kunciCart(k); return { barang_id, gudang, jumlah }; });

const HAL = {
  umum: { baca: () => [['umum', {}]], html: d => papan(d.pinjam) + ((d.rencana || []).length ? `<section class="glass pan" style="margin-top:16px"><div class="row"><div class="x"><h2>Rencana peminjaman</h2><small>Sudah tercatat, barang belum diambil</small></div></div><div class="two" style="gap:10px">${d.rencana.map(kartuP).join('')}</div></section>` : '') },
  peminjam: {
    baca: () => [['pinjam.list', {}]],
    html(L) {
      const grup = { rencana: l => l.status === 'Rencana' || l.status === 'Disetujui', dipinjam: l => l.status === 'Keluar', perlu: l => l.lewat || l.status === 'Tanggungan' || (l.status === 'Keluar' && beda(l.kembali) < 0), selesai: l => l.status === 'Selesai' || l.status === 'Batal' }, n = k => L.filter(grup[k]).length;
      const aktif = L.filter(l => !grup.selesai(l)).sort((a, b) => (a.mulai < b.mulai ? -1 : 1)), lalu = L.filter(grup.selesai), z = SARP ? L.filter(grup[SARP]) : [...aktif, ...lalu];
      return judul('Peminjam', 'Daftarkan dulu, barang diambil saat datang ke gudang.') + `<section class="glass pan"><div class="row" style="margin-bottom:12px"><input class="cari" type="search" placeholder="Cari peminjam atau acara" aria-label="Cari peminjam" data-cari style="flex:1 1 200px"><button class="btn sm" data-klik="baru">${ic('plus')} Peminjam baru</button></div>
        <div class="row saring" style="margin-bottom:12px">${seg('saringP', [['', 'Semua ' + L.length], ['rencana', 'Rencana ' + n('rencana')], ['dipinjam', 'Dipinjam ' + n('dipinjam')], ['perlu', 'Perlu ditindak ' + n('perlu')], ['selesai', 'Selesai ' + n('selesai')]], SARP)}</div>
        <div class="list">${z.map(kartuP).join('') || '<p class="s">Belum ada peminjam.</p>'}</div></section>`;
    }
  },
  beranda: {
    baca: () => [['beranda', {}]],
    html(d) {
      const t = d.pinjam.filter(l => l.status === 'Disetujui' || l.status === 'Tanggungan'), am = d.pinjam.filter(l => l.status === 'Rencana' && beda(l.mulai) <= 1);
      return papan(d.pinjam, `<div class="keys">${d.kunci.map(k => `<div class="glass key">${ic('key')}<div class="x"><b>Kunci Gudang ${E(k.gudang)}</b><br><small>${k.pemegang ? `Dibawa ${E(k.pemegang)} sejak ${waktu(k.sejak)}` : 'Tersimpan di kantor'}</small></div><button class="btn sm ${k.pemegang ? '' : 'alt'}" data-klik="kunci" data-g="${E(k.gudang)}" data-p="${k.pemegang ? 1 : ''}">${k.pemegang ? 'Kembalikan' : 'Ambil'}</button></div>`).join('')}</div>
        ${d.audit && admin() ? `<button class="box tbl" data-buka="audit">${d.audit} audit menunggu persetujuan Anda. Ketuk untuk memeriksa.</button>` : ''}${d.wa_gagal ? `<button class="box r tbl" ${admin() ? 'data-buka="atur"' : 'disabled'}>${d.wa_gagal} pesan WA gagal terkirim.</button>` : ''}
        ${am.length ? `<section class="glass pan" style="margin-bottom:16px"><div class="row"><div class="x"><h2>Akan mengambil</h2><small>Rencana hari ini dan besok, juga yang belum diambil</small></div><button class="btn sm alt" data-buka="peminjam">Semua peminjam</button></div><div class="two" style="gap:10px">${am.map(kartuP).join('')}</div></section>` : ''}
        ${t.length ? `<section class="glass pan" style="margin-bottom:16px"><div class="row"><h2>Perlu ditindak</h2></div><div class="two" style="gap:10px">${t.map(kartu).join('')}</div></section>` : ''}`);
    }
  },
  pinjam: {
    induk: 'peminjam',
    baca: () => [['barang.list', {}], ['beranda', {}]],
    sibuk: () => !!D && (D.step > 0 || ['nama', 'acara', 'pj', 'wa'].some(k => D[k]) || !!FOTO.surat),
    sesudah: () => peringatan(),
    html(B, H) {
      if (!D) D = drafBaru();
      const pm = D.jenis === 'pmb', am = D.mode === 'ambil', ub = D.mode === 'ubah', aktif = B.filter(b => b.aktif), peta = Object.fromEntries(aktif.map(b => [b.id, b])), ent = Object.entries(D.cart).filter(x => x[1] > 0 && peta[kunciCart(x[0])[0]]);
      if (D.awalUbah) { D.awalUbah.forEach(r => { const b = peta[r.barang_id]; if (b) D.cart[b.id + '|' + b.gudang] = r.jumlah; }); D.awalUbah = null; }
      const fl = (k, l, t, c) => `<label class="f ${c || ''}">${l}<input id="f-${k}" data-f="${k}" type="${t || 'text'}" value="${E(D[k])}" maxlength="150"${ub && k === 'mulai' && D.st === 'Keluar' ? ' disabled' : ''}></label>`;
      const lebih = ent.filter(([k, n]) => { const [i, g] = kunciCart(k); return n > Math.max(0, peta[i].stok[g].bebas); });
      const brs = kanan => ent.map(([k, n]) => { const [i, g] = kunciCart(k); return `<div class="line"><span>${E(peta[i].nama)}<br><small>Gudang ${E(g)}</small></span>${kanan(k, n)}</div>`; }).join('');
      let isi;
      if (D.step === 0) {
        const f = FOTO.surat, a = D.ai;
        isi = `${ub ? '' : `<div style="margin-bottom:14px">${seg('jenis', [['panitia', 'Panitia, pakai surat'], ['pmb', 'Pembangunan']], D.jenis)}</div>`}<div class="two">${pm || ub ? '' : `<section class="glass pan"><div class="row"><h2 class="x">Surat permohonan</h2>${f ? `<button class="btn sm" data-klik="ai">${ic('ai')} Baca dengan AI</button>` : ''}</div>${f ? `<div class="surat" id="surat"><img src="${f.url}" alt="Foto surat"></div><div class="aimodel"><label for="ai-model">Model AI</label><select id="ai-model">${opsiModel()}</select></div><button class="btn sm alt" data-klik="ambilFoto" data-dir="surat">${ic('cam')} Ganti foto</button>` : `<button class="kosongfoto" data-klik="ambilFoto" data-dir="surat">${ic('cam')}<b>Foto surat panitia</b><small>Ambil dengan kamera atau pilih dari galeri</small></button>`}
          ${a ? `<div class="box" style="margin-top:12px"><b>Mohon diperiksa sebelum disimpan.</b><br>${a.barang.map(x => `${E(x.teks)}: ${x.jumlah || '?'} ${x.plong ? `&rarr; dihitung per plong ${x.plong}${x.plong === 'panggung' ? ' <b>(pilih rangkanya di langkah 2)</b>' : ''}` : x.cocok ? `&rarr; ${E(x.cocok)}${x.yakin ? '' : ' <b>(kurang yakin)</b>'}${x.kurang ? ` <b>(${E(x.kurang)})</b>` : ''}` : '<b>(tidak ada di daftar, pilih sendiri)</b>'}`).join('<br>') || 'Daftar barang tidak terbaca.'}</div>` : ''}</section>`}
          <section class="glass pan"><div class="row"><h2>${pm ? 'Siapa dan untuk apa' : 'Data peminjam'}</h2></div><div class="form">${pm ? `<label class="f wide">Staf yang membawa<select id="f-pj" data-f="pj"><option value="">Pilih staf</option>${H.staf.map(s => `<option${D.pj === s.nama ? ' selected' : ''}>${E(s.nama)}</option>`).join('')}</select></label>${fl('acara', 'Pekerjaan', '', 'wide')}` : `${fl('nama', 'Bagian atau panitia', '', 'wide')}<div class="box r wide" id="w-utang" hidden></div>${fl('acara', 'Acara', '', 'wide')}${fl('pj', 'Penanggung jawab')}`}${fl('wa', pm ? 'Nomor WA (untuk pengingat, boleh kosong)' : 'Nomor WA', 'tel', pm ? 'wide' : '')}${fl('mulai', 'Dipakai mulai', 'date')}${fl('kembali', 'Harus kembali', 'date')}${pm ? '' : `<label class="f wide">Barang tertulis di surat (satu per baris, diisi AI atau ketik sendiri)<textarea id="f-suratTeks" data-f="suratTeks" rows="4" maxlength="4000" placeholder="Contoh: Stage 1 m: 3 plong">${E(D.suratTeks)}</textarea></label>`}<div class="wide list" id="w-mepet" hidden><div class="box">SOP: pengajuan paling lambat sehari sebelumnya. Tulis alasan untuk melanjutkan.</div>${fl('alasan', 'Alasan mendadak')}</div></div><div class="bye"><button class="btn" data-klik="langkah" data-v="1">Lanjut pilih barang</button></div></section></div>`;
      } else if (D.step === 1) {
        const sl = suratBaris(), rk = am ? (D.rek || []).filter(r => r.jumlah > (r.diambil || 0)) : [];
        const kotakSurat = sl.length || rk.length ? `<div class="two surek" style="margin-bottom:12px">${sl.length ? `<div class="box biru"><b>Tertulis di surat</b>${sl.map(x => `<div class="line"><span>${E(x)}</span></div>`).join('')}</div>` : ''}${rk.length ? `<div class="box"><div class="row"><b class="x">Rekomendasi aplikasi</b><button class="btn sm" data-klik="ikutRek">Ikuti rekomendasi</button></div>${rk.map(r => { const b = peta[r.barang_id], sisa = r.jumlah - (r.diambil || 0), ada = b ? GUD.reduce((a, g) => a + Math.max(0, b.stok[g].bebas), 0) : 0; return `<div class="line"><span>${E(r.barang)}<br><small>${ada >= sisa ? `tersedia ${ada}` : `<b class="merah">hanya ${ada} tersedia</b>`}</small></span><b>${sisa}</b></div>`; }).join('')}</div>` : ''}</div>` : '';
        isi = `<div class="shop"><section>${kotakSurat}<div class="row" style="margin-bottom:12px"><input class="cari" type="search" placeholder="Cari barang" aria-label="Cari barang" data-cari style="flex:1 1 170px"><button class="btn sm" data-klik="hitungGambar">${ic('plus')} Hitung dengan gambar</button>${ent.length ? '<button class="btn sm alt" data-klik="kosongCart">Kosongkan</button>' : ''}</div>${kotakPerlu()}<div class="list">${aktif.flatMap(b => gudangnya(b).filter(g => g === b.gudang || b.stok[g].bebas > 0 || D.cart[b.id + '|' + g]).map(g => { const k = b.id + '|' + g, n = D.cart[k] || 0, ada = b.stok[g].bebas; return `<div class="card item" data-q="${E(b.nama.toLowerCase())}">${pic(b.kelompok)}<div class="x"><h3>${E(b.nama)}</h3><small>${Math.max(0, ada)} ${E(b.satuan)} tersedia, Gudang ${g}${n > Math.max(0, ada) ? ' <b class="merah">(melebihi stok, untuk rencana)</b>' : ''}</small></div>${n ? num('cart', k, n) : `<button class="btn alt sm" data-klik="cart" data-k="${k}" data-d="1" ${ada > 0 || !am ? '' : 'disabled'}>${ic('plus')} Tambah</button>`}</div>`; })).join('')}</div></section>
          <aside class="glass pan side" id="cart"><div class="row">${ic('cart')}<h2 class="x">Keranjang</h2><span class="chip pop"><span data-total>${totalCart()}</span> unit</span></div>${brs((k, n) => num('cart', k, n)) || '<p class="s">Belum ada barang. Ketuk Tambah di daftar.</p>'}<div class="bye"><button class="btn" data-klik="langkah" data-v="2" ${ent.length || !am ? '' : 'disabled'}>Lanjut periksa</button></div></aside></div><div class="glass mobar"><b><span data-total>${totalCart()}</span> unit</b><button class="btn" data-klik="langkah" data-v="2" ${ent.length || !am ? '' : 'disabled'}>Lanjut periksa</button></div>`;
      } else isi = `<div class="two"><section class="glass pan"><div class="row"><h2>Barang</h2></div>${kotakPerlu()}${brs((k, n) => `<b>${n}</b>`) || '<p class="s">Belum ada barang. Boleh disimpan sebagai rencana, barang dipilih saat diambil.</p>'}</section><section class="glass pan"><div class="row"><h2>${E(pm ? 'Bagian Pembangunan' : D.nama)}</h2></div>${baris([[pm ? 'Pekerjaan' : 'Acara', D.acara], ['Penanggung jawab', D.pj], ['Nomor WA', D.wa], ['Dipakai', tgl(D.mulai)], ['Harus kembali', tgl(D.kembali)], ['Alasan mendadak', D.mulai <= hariIni() && !pm ? D.alasan : '']])}${pm || am || ub ? '' : `<label class="f" style="margin-top:12px">Bantuan yang diminta<select id="f-bantuan" data-f="bantuan">${['', 'Truk', 'Pemasangan', 'Truk dan pemasangan'].map(x => `<option value="${x}"${D.bantuan === x ? ' selected' : ''}>${x || 'Tidak ada'}</option>`).join('')}</select></label>`}${ub ? `<div class="bye"><button class="btn alt" data-klik="batalAmbil">Batal</button><button class="btn" data-klik="simpanPinjam" data-v="ubah">Simpan perubahan</button></div>` : `${lebih.length ? `<div class="box" style="margin-top:12px">${lebih.map(([k]) => E(peta[kunciCart(k)[0]].nama)).join(', ')} melebihi stok yang tersedia, jadi hanya bisa disimpan sebagai rencana. Barang diambil setelah stok ada.</div>` : ''}${ent.length && !lebih.length ? `<h3 style="margin:16px 0 8px">Foto barang saat diserahkan <small>(opsional)</small></h3>${kotakFoto('keluar', 'Foto barang')}` : ''}<div class="bye">${am ? '<button class="btn alt" data-klik="batalAmbil">Batal</button>' : '<button class="btn alt" data-klik="simpanPinjam" data-v="rencana">Simpan sebagai rencana</button>'}${ent.length && !lebih.length ? '<button class="btn" data-klik="simpanPinjam" data-v="serah">Serahkan sekarang</button>' : ''}</div>`}</section></div>`;
      const langkahnya = am ? [['Pilih barang', 1], ['Periksa', 2]] : ub ? [['Data', 0], ...(D.st === 'Disetujui' ? [] : [['Rencana barang', 1]]), ['Periksa', 2]] : [[pm ? 'Pekerjaan' : 'Surat', 0], ['Pilih barang', 1], ['Periksa', 2]];
      return judul(am ? 'Ambil barang' : ub ? 'Ubah peminjam' : 'Peminjam baru', am ? `${E(pm ? D.acara : D.nama)}. Pilih barang yang dibawa sekarang; sisanya boleh diambil lain waktu.` : ub ? `${E(pm ? D.acara : D.nama)}. Ubah data atau rencana barang, lalu simpan.${D.st === 'Keluar' ? ' Barang yang sudah dibawa tidak berubah.' : ''}` : 'Isi data peminjam. Barang boleh dipilih sekarang atau saat diambil.') + `<div class="steps">${langkahnya.map(([x, i]) => `<button data-klik="langkah" data-v="${i}" ${D.step === i ? 'aria-current="step"' : ''}>${x}</button>`).join('')}</div>` + isi;
    }
  },
  hitung: {
    baca: () => [['barang.list', {}]],
    sibuk: () => true,   // jangan digambar ulang saat sedang menggambar
    html: () => judul('Hitung kebutuhan', 'Gambar scaffolding dan panggung; jumlah barang langsung dibandingkan dengan stok gudang.') + `<div id="hitung-alat"></div>
      <div class="hgbawah glass"><span data-hgsingkat></span><button class="btn sm" data-klik="hitungPinjam">${ic('plus')} Jadikan peminjaman</button></div>
      <p style="text-align:center;margin-top:14px"><button class="btn alt sm" data-klik="hitungKosong">Kosongkan gambar</button></p>`,
    pasang: B => {
      if (HGM === null) { try { HGM = JSON.parse(localStorage.getItem('gpmb-hitung-menu')); } catch (e) { } }
      const singkat = () => { const n = Object.values(HitungAlat.butuh(HGM || {})).reduce((a, b) => a + b, 0); const e = $('#isi [data-hgsingkat]'); if (e) e.textContent = n ? n + ' barang menurut gambar' : 'Belum ada yang dihitung'; };
      HitungAlat.pasang($('#hitung-alat'), { keadaan: HGM, stok: hgStok(B.filter(b => b.aktif)), ubah: k => { HGM = k; try { localStorage.setItem('gpmb-hitung-menu', JSON.stringify(k)); } catch (e) { } singkat(); } });
      singkat();
    }
  },
  barang: {
    baca: () => [['barang.list', {}]],
    html: B => judul('Barang di gudang', 'Ketuk barang untuk melihat rincian atau mencatat perubahan.') + `<section class="glass pan"><div class="row"><input class="cari" type="search" placeholder="Cari barang" aria-label="Cari barang" data-cari style="flex:1 1 180px">${admin() ? `<button class="btn sm" data-klik="barangForm">${ic('plus')} Jenis barang</button><button class="btn sm alt" data-klik="ekspor">Ekspor Excel</button><button class="btn sm alt" data-klik="impor">Impor Excel</button>` : ''}</div><div class="scroll"><table><thead><tr><th>Barang</th><th>PMB</th><th>Wakaf</th><th>Rusak</th><th>Keluar</th></tr></thead><tbody>${B.map(b => `<tr data-q="${E(b.nama.toLowerCase())}"${b.aktif ? '' : ' class="redup"'}><td><button class="tautan" data-klik="barang" data-id="${E(b.id)}">${E(b.nama)}</button>${b.aktif ? '' : ' <small>nonaktif</small>'}</td><td>${b.stok.PMB.baik}</td><td>${b.stok.Wakaf.baik}</td><td>${b.stok.PMB.rusak + b.stok.Wakaf.rusak || '-'}</td><td>${b.keluar ? `<span class="chip y">${b.keluar}</span>` : '-'}</td></tr>`).join('')}</tbody></table></div></section>`
  },
  audit: {
    baca: () => [['barang.list', {}], ['opname.list', {}]],
    sibuk: () => Object.keys(AUD.c).length > 0,
    html(B, O) {
      const tunggu = O.filter(o => o.status === 'Menunggu'), g = AUD.g, ada = tunggu.find(o => o.gudang === g), aktif = B.filter(b => b.aktif && diGudang(b, g)), isi = aktif.filter(b => AUD.c[g + '|b|' + b.id]).length;
      const tabel = z => z.length ? `<div class="scroll"><table><thead><tr><th>Barang</th><th>Sistem</th><th>Hitung</th><th>Selisih</th></tr></thead><tbody>${z.flatMap(x => [['baik', x.sb, x.hb], ['rusak', x.sr, x.hr]].filter(y => y[1] !== y[2]).map(y => `<tr><td>${E(x.barang)} <small>${y[0]}</small></td><td>${y[1]}</td><td>${y[2]}</td><td><span class="chip ${y[2] < y[1] ? 'r' : ''}">${y[2] > y[1] ? '+' : ''}${y[2] - y[1]}</span></td></tr>`)).join('')}</tbody></table></div>` : '<p class="s">Semua barang cocok.</p>';
      return judul('Audit gudang', 'Hitung barang yang ada di gudang. Angka sistem sengaja disembunyikan.')
        + `<div class="row alat" style="margin-bottom:14px">${admin() ? `<button class="btn sm" data-klik="barangForm">${ic('plus')} Tambah barang</button><button class="btn sm alt" data-klik="ekspor">Ekspor Excel</button><button class="btn sm alt" data-klik="impor">Impor Excel</button>` : ''}<button class="btn sm alt" data-klik="lembar">Lembar audit PDF</button></div>`
        + tunggu.map(o => `<section class="glass pan" style="margin-bottom:16px"><div class="row"><div class="x"><h2>Gudang ${E(o.gudang)}: ${o.beda.length ? o.beda.length + ' barang tidak cocok' : 'semua cocok'}</h2><small>Dihitung ${E(o.oleh)}, ${waktu(o.waktu)}</small></div></div>${tabel(o.beda)}${admin() ? `<div class="bye"><button class="btn alt" data-klik="putus" data-id="${E(o.id)}" data-v="tidak">Tolak, hitung ulang</button><button class="btn" data-klik="putus" data-id="${E(o.id)}" data-v="ya">Setujui</button></div>` : '<div class="box" style="margin-top:12px">Menunggu persetujuan admin.</div>'}</section>`).join('')
        + `<section class="glass pan" style="margin-bottom:16px"><div class="row">${seg('audG', GUD.map(x => [x, 'Gudang ' + x]), g)}</div>${ada ? `<p class="s">Audit Gudang ${E(g)} sedang menunggu admin.</p>` : `<div class="prog"><i id="ap" style="width:${isi / aktif.length * 100}%"></i></div><div class="g3" style="border:0"><small>Barang</small><small class="t">Baik</small><small class="t">Rusak</small></div>${aktif.map(b => `<div class="g3">${admin() ? `<button class="tautan" data-klik="barangForm" data-id="${E(b.id)}" title="Ubah barang"><b>${E(b.nama)}</b></button>` : `<b>${E(b.nama)}</b>`}${['b', 'r'].map(x => { const k = g + '|' + x + '|' + b.id; return `<input class="hit" id="h-${k}" inputmode="numeric" data-h="${k}" value="${E(AUD.c[k] ?? '')}" placeholder="${x === 'r' ? '0' : ''}" aria-label="${E(b.nama)} ${x === 'b' ? 'baik' : 'rusak'}">`; }).join('')}</div>`).join('')}<div class="bye"><button class="btn" data-klik="simpanAudit">Kirim hasil hitungan</button></div>`}</section>`
        + (O.length > tunggu.length ? `<section class="glass pan"><div class="row"><h2>Audit sebelumnya</h2></div><div class="list">${O.filter(o => o.status !== 'Menunggu').map(o => `<details class="card"><summary><b>Gudang ${E(o.gudang)}, ${waktu(o.waktu)}</b> <span class="chip">${E(o.status)}</span><br><small>${o.beda.length} selisih. ${E(o.alasan)}</small></summary>${tabel(o.beda)}</details>`).join('')}</div></section>` : '');
    }
  },
  lain: { baca: () => [], html: () => judul('Lainnya', 'Masuk sebagai ' + E(SAYA.nama) + ' (' + PERAN[SAYA.peran] + ')') + `<div class="kisi">${[['riwayat', 'Riwayat', 'log'], ...(admin() ? [['laporan', 'Laporan', 'lap'], ['akun', 'Akun staf', 'orang'], ['atur', 'Pengaturan WA', 'atur']] : [])].map(([i, l, k], n) => `<button class="glass ubin in" style="--i:${n}" data-buka="${i}">${ic(k)}<b>${l}</b></button>`).join('')}<button class="glass ubin in" data-klik="sandi">${ic('kunci')}<b>Ganti password</b></button><button class="glass ubin in" data-klik="keluar">${ic('pergi')}<b>Keluar</b></button></div>` },
  riwayat: { induk: 'lain', baca: () => [['riwayat', {}]], html: R => judul('Riwayat', 'Setiap perubahan tercatat dan tidak bisa dihapus.') + `<section class="glass pan"><input class="cari" type="search" placeholder="Cari riwayat" aria-label="Cari riwayat" data-cari><div class="list" style="margin-top:12px">${R.map((x, i) => `<div class="card in" style="--i:${Math.min(i, 9)}" data-q="${E((x.ringkas + ' ' + x.oleh).toLowerCase())}"><div class="row"><div class="x"><b>${E(x.ringkas)}</b><br><small>${waktu(x.waktu)}, ${E(x.oleh)}</small></div>${x.tabel === 'pinjam' ? `<button class="btn sm alt" data-klik="detail" data-id="${E(x.rid)}">Lihat</button>` : ''}</div></div>`).join('') || '<p class="s">Belum ada riwayat.</p>'}</div></section>` },
  laporan: {
    induk: 'lain', baca: () => [], sibuk: () => true,
    html() {
      const L = LAP || (LAP = { jenis: 'keluar', dari: hariIni().slice(0, 8) + '01', sampai: hariIni(), q: '', d: null }), tg = ['peminjaman', 'mutasi', 'audit'].includes(L.jenis);
      return judul('Laporan') + `<section class="glass pan"><div class="form"><label class="f wide">Jenis laporan<select id="l-jenis" data-l="jenis">${[['keluar', 'Barang sedang keluar'], ['terlambat', 'Terlambat'], ['tanggungan', 'Tanggungan rusak dan hilang'], ['peminjaman', 'Riwayat peminjaman'], ['mutasi', 'Riwayat barang'], ['audit', 'Hasil audit']].map(x => `<option value="${x[0]}"${x[0] === L.jenis ? ' selected' : ''}>${x[1]}</option>`).join('')}</select></label>${tg ? `<label class="f">Dari<input id="l-dari" type="date" data-l="dari" value="${E(L.dari)}"></label><label class="f">Sampai<input id="l-sampai" type="date" data-l="sampai" value="${E(L.sampai)}"></label>` : ''}<label class="f wide">Cari panitia atau barang (boleh kosong)<input id="l-q" data-l="q" value="${E(L.q)}"></label></div><div class="bye"><button class="btn" data-klik="laporan">Tampilkan</button>${L.d && L.d.baris.length ? '<button class="btn alt" data-klik="excel">Unduh Excel</button>' : ''}</div></section>${L.d ? `<section class="glass pan" style="margin-top:16px">${L.d.baris.length ? `<div class="scroll"><table class="lap"><thead><tr>${L.d.kolom.map(k => `<th>${E(k)}</th>`).join('')}</tr></thead><tbody>${L.d.baris.slice(0, 300).map(r => `<tr>${r.map(v => `<td>${E(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${L.d.baris.length > 300 ? `<small>Menampilkan 300 dari ${L.d.baris.length} baris. Semuanya ada di Excel.</small>` : ''}` : '<p class="s">Tidak ada data.</p>'}</section>` : ''}`;
    }
  },
  akun: { induk: 'lain', baca: () => [['akun.list', {}]], html: L => judul('Akun staf') + `<section class="glass pan"><div class="row"><span class="x"></span><button class="btn sm" data-klik="akunForm">${ic('plus')} Akun</button></div><div class="list">${L.map(a => `<div class="card"><div class="row"><div class="x"><b>${E(a.nama)}</b><br><small>${E(a.username)}, ${E(PERAN[a.peran])}${a.status === 'Aktif' ? '' : ', nonaktif'}</small></div><button class="btn sm alt" data-klik="akunForm" data-id="${E(a.id)}">Ubah</button></div></div>`).join('')}</div></section>` },
  atur: { induk: 'lain', baca: () => [['atur', {}]], sesudah: () => { if (!KST) cekKunci(); }, html: a => judul('Pengaturan WA') + `<section class="glass pan" style="margin-bottom:16px"><div class="row"><h2 class="x">Pengingat otomatis</h2><button class="btn sm alt" data-klik="aturForm">Ubah</button></div>${baris([['Kirim WA', a.wa_aktif === 'ya' ? 'Aktif' : 'Dimatikan'], ['Jam pengingat', String(a.wa_jam).padStart(2, '0') + '.00 WIB'], ['Penutup pesan', a.wa_penutup]])}</section><section class="glass pan" style="margin-bottom:16px"><div class="row"><h2 class="x">Token Fonnte dan kunci AI</h2></div><div id="k-status">${isiKunci()}</div><div class="row" style="margin-top:12px"><button class="btn sm" data-klik="kunciForm">Isi atau ganti</button><button class="btn sm alt" data-klik="waUji">Kirim WA uji</button></div><p class="s" style="margin-top:10px">Token Fonnte: fonnte.com, menu Device, salin Token (nomor WA Pembangunan harus tersambung). Kunci Gemini: aistudio.google.com/apikey. Keduanya disimpan di Apps Script dan tidak pernah ditampilkan lagi.</p></section><section class="glass pan" style="margin-bottom:16px"><div class="row"><h2 class="x">Contoh pesan WA</h2></div><p class="s">Nama, barang, dan tanggal diisi otomatis dari data peminjaman. Penutup bisa diubah lewat tombol Ubah di atas.</p><div class="list" style="margin-top:10px">${a.contoh.map(c => `<details class="card"><summary><b>${E(c.judul)}</b></summary><div class="wa">${E(c.isi)}</div></details>`).join('')}</div></section><section class="glass pan"><div class="row"><h2>Antrean dan pesan gagal</h2></div><div class="list">${a.gagal.map(w => `<div class="card"><div class="row"><div class="x"><b>${E(w.nama)}</b><br><small>${waktu(w.waktu)}, ${E(w.tujuan)}. ${E(w.galat)}</small></div><span class="chip ${w.status === 'Gagal' ? 'r' : 'y'}">${E(w.status)}</span>${w.status === 'Gagal' ? `<button class="btn sm alt" data-klik="waUlang" data-id="${E(w.id)}">Kirim ulang</button>` : ''}</div></div>`).join('') || '<p class="s">Tidak ada. Semua pesan sudah terkirim.</p>'}</div></section>` }
};

/* ---- peminjaman ---- */
function peringatan() {
  if (KINI !== 'pinjam' || !D || D.step) return;
  const u = $('#w-utang'), m = $('#w-mepet'), H = DATA.pinjam[1], nm = D.nama.trim().toLowerCase();
  if (m) m.hidden = D.jenis === 'pmb' || !D.mulai || D.mulai > hariIni();
  if (u) { const l = nm && H.pinjam.filter(x => x.jenis !== 'pmb' && x.nama.trim().toLowerCase() === nm && (x.utang > 0 || (x.status === 'Keluar' && beda(x.kembali) < 0))); u.hidden = !(l && l.length); if (!u.hidden) u.textContent = D.nama.trim() + ' masih punya barang terlambat atau tanggungan. Pertimbangkan dulu sebelum meminjamkan lagi.'; }
}
const ringkasGambar = gb => {
  if (!gb) return ''; const k = HitungAlat.bersih(gb), sc = k.sc.titik.filter(t => t.w > 0), pg = k.pg.st;
  if (!sc.length && !pg.length) return '';
  return `<h3 style="margin:12px 0 6px">Gambar kebutuhan</h3><div class="box">${[...sc.map((t, i) => `Scaffolding titik ${i + 1}: ${t.w} set x ${t.h} tingkat (panjang ${String(t.w * 1.8).replace('.', ',')} m)`), ...pg.map(s => `${HitungAlat.JENIS[s.t]}: ${String(s.c).replace('.', ',')} x ${s.r} plong`)].map(E).join('<br>')}<br><small>Buka lewat Ambil barang atau Ubah, tombol Hitung dengan gambar.</small></div>`;
};
const suratBaris = () => String(D.suratTeks || '').split('\n').map(x => x.trim()).filter(Boolean).slice(0, 60);
/* Mode ambil: "Ikuti rekomendasi" mengisi keranjang dari sisa rencana, gudang asal barang dulu. */
function isiAwal(B) {
  const kurang = [];
  for (const r of D.rek || []) {
    const b = B.find(x => x.id === r.barang_id && x.aktif); let sisa = r.jumlah - (r.diambil || 0) - GUD.reduce((a, g) => a + (D.cart[r.barang_id + '|' + g] || 0), 0); if (!b || sisa <= 0) continue;
    for (const g of gudangnya(b)) { const j = Math.min(sisa, Math.max(0, b.stok[g].bebas)); if (j) { D.cart[b.id + '|' + g] = j; sisa -= j; } }
    if (sisa > 0) kurang.push(`${b.nama} kurang ${sisa}`);
  }
  return kurang;
}
function aturCart(k, n, dari) {
  const [id, g] = kunciCart(k), b = brgSemua().find(x => x.id === id); if (!b) return false;
  const maks = D.mode === 'ambil' ? Math.max(0, b.stok[g].bebas) : 9999;   // rencana boleh melebihi stok
  if (n > maks) { toast(D.mode === 'ambil' ? `Hanya ${maks} yang tersedia` : 'Paling banyak 9999', true); n = maks; if (dari) dari.value = n; }
  D.cart[k] = Math.max(0, n);
  $$('[data-total]').forEach(x => { x.textContent = totalCart(); }); $$('[data-perlu]').forEach(x => { x.innerHTML = isiPerlu(); });
  return true;
}
/* ---- hitungan per plong (A16, isi dari pemilik). Tiap baris: nama tampilan, pola nama barang, jumlah per plong ---- */
const PLONG = {
  scaffolding: [['Main frame', /main frame/i, 2], ['Joinpin', /join ?pin/i, 4], ['Cross', /^cross/i, 2]],
  panggung: [['Rangka panggung bulat', /^panggung rigging.*bulat/i, 2], ['Rangka panggung kotak', /^panggung rigging.*kotak/i, 2], ['Jari-jari', /jari/i, 10], ['Multi panggung', /^multi panggung/i, 2]]
};
const KAKI = /^kaki panggung/i;
/* Barang yang jelas langsung masuk keranjang; yang punya beberapa ukuran atau sisi (rangka) dipilih staf. */
function tambahPlong(jenis, n, kaki) {
  const B = brgSemua(), resep = PLONG[jenis].map(([l, p, x]) => [l, B.filter(b => p.test(b.nama)), x]);
  if (jenis === 'panggung') resep.push([kaki ? kaki.nama : 'Kaki panggung (ukuran belum jelas)', kaki ? [kaki] : B.filter(b => KAKI.test(b.nama)), 4]);
  for (const [l, cocok, x] of resep) {
    const p = D.perlu[l] || (D.perlu[l] = { n: 0, id: cocok.map(b => b.id) }); p.n += n * x;
    let sisa = cocok.length === 1 ? n * x : 0;
    for (const g of GUD) { if (!sisa) break; const k = cocok[0].id + '|' + g, lama = D.cart[k] || 0, j = Math.min(sisa, Math.max(0, cocok[0].stok[g].bebas - lama)); if (j) { D.cart[k] = lama + j; sisa -= j; } }
    if (sisa && D.mode !== 'ambil') { const k = cocok[0].id + '|' + cocok[0].gudang; D.cart[k] = (D.cart[k] || 0) + sisa; }   // rencana: sisanya tetap dicatat
  }
}
const isiPerlu = () => Object.entries(D.perlu).map(([l, p]) => { const ada = Object.entries(D.cart).reduce((a, [k, n]) => a + (p.id.includes(kunciCart(k)[0]) ? n : 0), 0); return `<div class="line"><span>${E(l)}</span><span>perlu ${p.n}, dipilih ${ada} ${ada < p.n ? `<b>(kurang ${p.n - ada})</b>` : ada > p.n ? `<b>(lebih ${ada - p.n})</b>` : '(pas)'}</span></div>`; }).join('');
const kotakPerlu = () => Object.keys(D.perlu).length ? `<div class="box" style="margin-bottom:12px"><div class="row"><b class="x">Hitungan kebutuhan</b>${D.step === 1 ? '<button class="btn sm alt" data-klik="hapusPlong">Hapus hitungan</button>' : ''}</div><div data-perlu>${isiPerlu()}</div></div>` : '';
function terbang(el) {
  const s = el.closest('.item'), p = s && s.querySelector('.pic'); if (!p || TENANG) return () => { };
  const r = p.getBoundingClientRect(), c = p.cloneNode(true);
  return () => {
    const t = innerWidth > 820 ? $('#cart .chip') : $('.mobar'); if (!t) return;
    const q = t.getBoundingClientRect(), x = q.left - r.left, y = Math.min(q.top, innerHeight - 90) - r.top;
    c.classList.add('fly'); c.style.left = r.left + 'px'; c.style.top = r.top + 'px'; document.body.append(c);
    c.animate([{}, { transform: `translate(${x * .5}px,${y * .5 - 60}px) scale(.8)` }, { transform: `translate(${x}px,${y}px) scale(.25)`, opacity: .3 }], { duration: 520, easing: 'cubic-bezier(.4,0,.3,1)' }); setTimeout(() => c.remove(), 510);
  };
}
function sukses(j, pesan) {
  dialog(`<svg class="tick" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34"/><path d="M25 41l11 11 20-23"/></svg><h2 style="text-align:center">${E(pesan)}</h2><p class="s" style="text-align:center">${E(j.nama)}, ${E(j.acara)}</p>${isiKartu(j)}<div class="bye"><button class="btn" data-klik="tutup">Selesai</button></div>`);
}
/* Mengolah jawaban AI. Semua isinya dianggap belum pasti; staf yang memeriksa. */
function pakaiAi(a) {
  const B = brgSemua(), t = (v, n) => String(v ?? '').trim().slice(0, n || 100), tg = v => /^20\d\d-\d\d-\d\d$/.test(v || '') ? v : '';
  if (t(a.nama)) D.nama = t(a.nama); if (t(a.acara)) D.acara = t(a.acara, 150); if (t(a.pj)) D.pj = t(a.pj, 80); if (/^[\d+ -]{9,18}$/.test(t(a.wa))) D.wa = t(a.wa);
  if (tg(a.mulai)) D.mulai = a.mulai; if (tg(a.kembali)) D.kembali = a.kembali; else if (tg(a.mulai)) D.kembali = tambah(a.mulai, 1);
  D.cart = {}; D.perlu = {};
  if (Array.isArray(a.barang) && a.barang.length) D.suratTeks = a.barang.slice(0, 60).map(x => `${t(x.teks)}${Number(x.jumlah) ? ': ' + Math.floor(Number(x.jumlah)) : ''}${x.plong === true && !/plong/i.test(t(x.teks)) ? ' plong' : ''}`).join('\n');
  D.ai = { barang: (Array.isArray(a.barang) ? a.barang : []).slice(0, 60).map(x => {
    const b = B.find(y => y.nama.toLowerCase() === t(x.cocok).toLowerCase()), n = Math.max(0, Math.min(100000, Math.floor(Number(x.jumlah) || 0))), o = { teks: t(x.teks), jumlah: n, cocok: b ? b.nama : '', yakin: x.yakin === true };
    if (x.plong === true || /plong/i.test(o.teks)) {
      const s = `${b ? b.nama + ' ' + b.kelompok : ''} ${o.teks}`; o.plong = /sca?f|steger|stager/i.test(s) ? 'scaffolding' : /panggung|stage/i.test(s) ? 'panggung' : '';
      if (o.plong) { if (n) tambahPlong(o.plong, n, b && KAKI.test(b.nama) ? b : null); return o; }
      o.yakin = false;
    }
    if (b && n) { const [g1, g2] = gudangnya(b), g = b.stok[g1].bebas >= n || b.stok[g1].bebas >= b.stok[g2].bebas ? g1 : g2, k = b.id + '|' + g, maks = Math.max(0, b.stok[g].bebas), lama = D.cart[k] || 0, j = Math.min(maks, lama + n); if (j) D.cart[k] = j; if (lama + n > maks) o.kurang = `hanya ${maks} tersedia di Gudang ${g}`; }
    return o;
  }) };
}

/* ---- rincian peminjaman ---- */
let RINCI = null;
function gambarDetail() {
  const l = RINCI, f = (j, t) => j ? `<button class="btn sm alt" data-klik="foto" data-j="${E(j)}">${ic('cam')} ${t}</button>` : '', k = l.status === 'Keluar', s = l.status === 'Disetujui', rc = l.status === 'Rencana';
  dialog(`<div class="row"><h2 class="x">${E(l.nama)}</h2>${chip(l)}</div><p class="s">No. ${l.nomor}, ${E(l.acara)}</p>${(l.surat_isi || []).length ? `<h3 style="margin:12px 0 6px">Tertulis di surat</h3><div class="box biru">${l.surat_isi.map(E).join('<br>')}</div>` : ''}${ringkasGambar(l.gambar)}${l.rencana.length ? `<h3 style="margin:12px 0 6px">Rekomendasi aplikasi</h3>${l.rencana.map(x => `<div class="line"><span>${E(x.barang)}${x.kurang ? ` <b class="merah">(stok mungkin kurang ${x.kurang})</b>` : ''}</span><span>${x.diambil ? `${x.diambil} dari ` : ''}${x.jumlah} ${E(x.satuan)}${x.diambil ? ' diambil' : ''}</span></div>`).join('')}` : rc ? '<p class="s">Barang belum dipilih.</p>' : ''}${(l.isi || []).length ? `<h3 style="margin:12px 0 6px">Sudah dibawa</h3>${isiKartu(l)}` : ''}${baris([['Penanggung jawab', l.pj], ['Nomor WA', l.wa], ['Dipakai', tgl(l.mulai)], ['Harus kembali', tgl(l.kembali)], [l.status === 'Rencana' || l.rencana.length ? 'Dicatat' : 'Disetujui', l.disetujui + ', ' + waktu(l.dibuat)], ['Diserahkan', l.serahan.length > 1 ? '' : l.diserahkan && l.diserahkan + ', ' + waktu(l.waktu_serah)], ['Alasan mendadak', l.alasan], ['Bantuan', l.bantuan], ['Keterangan', l.ket]])}
    <div class="row" style="margin-top:12px">${f(l.surat, 'Surat')}${l.serahan.length > 1 ? '' : f(l.foto, 'Foto keluar')}</div>
    ${l.serahan.length > 1 ? `<h3 style="margin-top:16px">Pengambilan</h3>${l.serahan.map(x => `<div class="line"><span>${x.jumlah} unit<br><small>${waktu(x.waktu)}, ${E(x.oleh)}</small></span>${f(x.foto, 'Foto')}</div>`).join('')}` : ''}
    ${l.kembalian.length ? `<h3 style="margin-top:16px">Pengembalian</h3>${l.kembalian.map(x => { const n = x.rinci.reduce((a, r) => [a[0] + r.baik, a[1] + r.rusak, a[2] + r.hilang], [0, 0, 0]); return `<div class="line"><span class="${x.batal ? 'coret' : ''}">${n[0]} baik, ${n[1]} rusak, ${n[2]} hilang<br><small>${waktu(x.waktu)}, ${E(x.oleh)}${x.ket ? '. ' + E(x.ket) : ''}${x.batal ? '. Dibatalkan: ' + E(x.batal) : ''}</small></span><span class="row">${f(x.foto, 'Foto')}${admin() && !x.batal ? `<button class="btn sm alt" data-klik="kembaliBatal" data-id="${E(x.id)}">Batalkan</button>` : ''}</span></div>`; }).join('')}` : ''}
    ${l.pesan.length ? `<details style="margin-top:14px"><summary>Pesan WA (${l.pesan.length})</summary>${l.pesan.map(w => `<div class="wa">${E(w.isi)}\n\n<small>${waktu(w.waktu)}: ${E(w.status)}${w.galat ? ', ' + E(w.galat) : ''}</small></div>`).join('')}</details>` : ''}
    ${s ? `<h3 style="margin:16px 0 8px">Foto barang saat diserahkan <small>(opsional)</small></h3>${kotakFoto('keluar', 'Foto barang')}` : ''}
    <div class="bye">${s || rc ? '<button class="btn alt" data-klik="batal">Batalkan</button>' : ''}${s || k || rc ? '<button class="btn alt" data-klik="tanggal">Ubah tanggal</button>' : ''}${k ? '<button class="btn alt" data-klik="ambilBarang">Ambil barang lagi</button>' : ''}${k && l.wa ? '<button class="btn alt" data-klik="ingat">Ingatkan WA</button>' : ''}${l.utang && admin() ? '<button class="btn alt" data-klik="beres">Bereskan tanggungan</button>' : ''}${s || k || rc ? '<button class="btn alt" data-klik="ubahPinjam">Ubah</button>' : ''}<button class="btn alt" data-klik="cetakPinjam">Cetak / PDF</button><button class="btn alt" data-klik="tutup">Tutup</button>${s ? `<button class="btn" data-klik="serah">Serahkan barang</button>` : ''}${k ? '<button class="btn" data-klik="terima">Terima kembali</button>' : ''}${rc ? '<button class="btn" data-klik="ambilBarang">Ambil barang</button>' : ''}</div>`);
}
function gambarTerima() {
  const l = RINCI, jelek = Object.values(RET.c).some(q => q[1] + q[2] > 0);
  dialog(`<h2>Terima barang kembali</h2><p class="s">${E(l.nama)}. Yang belum kembali biarkan nol.</p><div class="list">${l.isi.filter(diluar).map(x => `<div class="card"><div class="row"><h3 class="x">${E(x.barang)}<br><small>${diluar(x)} di luar, kembali ke Gudang ${E(x.gudang)}</small></h3><button class="btn sm alt" data-klik="semuaBaik" data-k="${x.id}">Semua baik</button></div>${['Baik', 'Rusak', 'Hilang'].map((t, z) => `<div class="row" style="margin-top:6px"><span class="x">${t}</span>${num('ret', x.id + '|' + z, RET.c[x.id][z])}</div>`).join('')}</div>`).join('')}</div><label class="f" id="w-ket" style="margin-top:12px" ${jelek ? '' : 'hidden'}>Keterangan rusak atau hilang<input id="ket" value="${E(RET.ket)}" maxlength="300"></label><h3 style="margin:16px 0 8px">Foto barang di gudang</h3>${kotakFoto('kembali', 'Foto barang')}<div class="bye"><button class="btn alt" data-klik="detailLagi">Kembali</button><button class="btn" data-klik="simpanKembali">Simpan pengembalian</button></div>`);
}
function aturRet(k, n, dari) {
  const [id, z] = k.split('|'), x = RINCI.isi.find(y => y.id === id), q = RET.c[id], maks = diluar(x) - q.reduce((a, b, i) => a + (i === +z ? 0 : b), 0);
  if (n > maks) { toast(`Hanya ${diluar(x)} yang di luar`, true); n = maks; if (dari) dari.value = n; }
  q[z] = Math.max(0, n); const w = $('#w-ket'); if (w) w.hidden = !Object.values(RET.c).some(a => a[1] + a[2] > 0);
}
function ketik(t) {
  if (t.id === 'ai-model') { try { localStorage.setItem('gpmb-ai-surat', t.value); } catch (e) { } return; }
  const d = t.dataset, n = () => Math.floor(Number(t.value.replace(/\D/g, '')) || 0);
  if (d.f && D) { D[d.f] = t.value; if (d.f === 'pj' && D.jenis === 'pmb') { const s = DATA.pinjam[1].staf.find(x => x.nama === t.value); if (s && s.wa && !D.wa) { D.wa = s.wa; const w = $('#f-wa'); if (w) w.value = s.wa; } } peringatan(); }
  if (d.num === 'cart') aturCart(d.k, n(), t);
  if (d.num === 'ret') aturRet(d.k, n(), t);
  if (t.id === 'ket' && RET) RET.ket = t.value;
  if (d.h) { AUD.c[d.h] = t.value.trim(); if (!AUD.c[d.h]) delete AUD.c[d.h]; simpanAud(); const B = brgSemua().filter(b => diGudang(b, AUD.g)), p = $('#ap'); if (p) p.style.width = B.filter(b => AUD.c[AUD.g + '|b|' + b.id]).length / B.length * 100 + '%'; }
  if (d.l && LAP) { LAP[d.l] = t.value; if (d.l === 'jenis') { LAP.d = null; gambar(); } }
}
const segarDetail = async () => { RINCI = (await panggil('pinjam.detail', { id: RINCI.id })).data; };

/* ---- Excel & lembar audit ---- */
async function muatXlsx() {
  if (!window.XLSX) await new Promise((r, x) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js'; s.onload = r; s.onerror = () => x(new Error('Gagal memuat pembuat Excel. Periksa jaringan.')); document.head.append(s); });
}
const daftarBarang = () => (KINI === 'audit' || KINI === 'barang' ? DATA[KINI][0] : DATA.barang && DATA.barang[0]) || [];
const KOL = ['ID (jangan diubah)', 'No', 'Nama barang', 'Kelompok', 'Satuan', 'Letak', 'Gudang asal', 'Status', 'Baik PMB', 'Rusak PMB', 'Baik Wakaf', 'Rusak Wakaf', 'Sedang dipinjam'];
async function eksporBarang() {
  await muatXlsx();
  const B = daftarBarang(), w = XLSX.utils.book_new();
  const h = XLSX.utils.aoa_to_sheet([KOL, ...B.map((b, i) => [b.id, i + 1, b.nama, b.kelompok, b.satuan, b.letak || '', b.gudang || 'PMB', b.aktif ? 'Dipakai' : 'Nonaktif', b.stok.PMB.baik, b.stok.PMB.rusak, b.stok.Wakaf.baik, b.stok.Wakaf.rusak, b.keluar])]);
  h['!cols'] = [8, 5, 34, 16, 10, 16, 12, 10, 10, 10, 11, 11, 15].map(wch => ({ wch })); h['!freeze'] = { xSplit: 0, ySplit: 1 };
  const p = XLSX.utils.aoa_to_sheet([['Cara memakai berkas ini'], [''],
    ['1. Ubah nama, kelompok, satuan, letak, atau status langsung di lembar Barang.'],
    ['2. Barang baru: tambah baris di bawah dan kosongkan kolom ID.'],
    ['   Gudang asal: PMB atau Wakaf (tempat barang itu biasanya disimpan).'],
    ['3. Status: Dipakai atau Nonaktif. Barang yang masih punya stok tidak bisa dinonaktifkan.'],
    ['4. Kolom Baik/Rusak berisi jumlah yang ADA DI GUDANG (barang yang sedang dipinjam tidak dihitung).'],
    ['   Kosongkan bila tidak ingin mengubah jumlah. Jumlah masuk sebagai audit dan baru berlaku setelah disetujui admin.'],
    ['5. Jangan mengubah kolom ID dan judul kolom. Kolom No dan Sedang dipinjam hanya keterangan.'],
    ['6. Simpan, lalu buka aplikasi: Audit > Impor Excel.']]);
  p['!cols'] = [{ wch: 100 }];
  XLSX.utils.book_append_sheet(w, h, 'Barang'); XLSX.utils.book_append_sheet(w, p, 'Petunjuk');
  XLSX.writeFile(w, `Gudang PMB - daftar barang ${hariIni()}.xlsx`);
}
/* Membaca Excel menjadi rencana perubahan. Belum ada yang disimpan di sini. */
function rencanaImpor(rows) {
  const nor = v => String(v ?? '').toLowerCase().replace(/[^a-z]/g, ''), teks = v => String(v ?? '').trim();
  const iH = rows.slice(0, 15).findIndex(r => r.some(c => /^(namabarang|nama)$/.test(nor(c))));
  if (iH < 0) throw new Error('Kolom "Nama barang" tidak ditemukan. Pakai berkas dari tombol Ekspor Excel.');
  const peta = { id: /^id/, nama: /^(namabarang|nama)$/, kelompok: /^kelompok$/, satuan: /^satuan$/, letak: /^letak/, gudang: /^gudang(asal)?$/, status: /^status$/, 'PMB|baik': /^(baik|jumlah)pmb$/, 'PMB|rusak': /^rusakpmb$/, 'Wakaf|baik': /^(baik|jumlah)wakaf$/, 'Wakaf|rusak': /^rusakwakaf$/ }, k = {};
  rows[iH].forEach((c, i) => { for (const [n, re] of Object.entries(peta)) if (k[n] === undefined && re.test(nor(c))) k[n] = i; });
  const B = daftarBarang(), byId = Object.fromEntries(B.map(b => [b.id, b])), byNama = Object.fromEntries(B.map(b => [b.nama.toLowerCase(), b]));
  const ubah = [], baru = [], hit = { PMB: {}, Wakaf: {} }, galatnya = [], lihat = new Set(), nonaktif = new Set();
  rows.slice(iH + 1).forEach((r, j) => {
    const brs = iH + j + 2, nama = teks(r[k.nama]).replace(/\s+/g, ' '); if (!nama) return;
    if (nama.length > 80) return galatnya.push(`Baris ${brs}: nama terlalu panjang.`);
    if (lihat.has(nama.toLowerCase())) return galatnya.push(`Baris ${brs}: ${nama} tertulis dua kali.`); lihat.add(nama.toLowerCase());
    const lama = (k.id !== undefined && byId[teks(r[k.id])]) || byNama[nama.toLowerCase()];
    const ambil = (n, asal) => k[n] === undefined || (n !== 'letak' && !teks(r[k[n]])) ? asal : teks(r[k[n]]).slice(0, n === 'letak' ? 100 : 40);
    const st = k.status === undefined || !teks(r[k.status]) ? (lama ? lama.aktif : true) : !/non|tidak|hapus/i.test(teks(r[k.status]));
    const p = { id: lama && lama.id, nama, kelompok: ambil('kelompok', lama ? lama.kelompok : 'Lain-lain'), satuan: ambil('satuan', lama ? lama.satuan : 'buah'), letak: ambil('letak', lama ? lama.letak || '' : ''), gudang: k.gudang === undefined || !teks(r[k.gudang]) ? (lama ? lama.gudang || 'PMB' : 'PMB') : /wakaf/i.test(teks(r[k.gudang])) ? 'Wakaf' : 'PMB', aktif: st ? 'ya' : 'tidak' };
    if (!st) nonaktif.add(nama.toLowerCase());
    if (!lama) baru.push(p);
    else { const beda = [['nama', 'nama'], ['kelompok', 'kelompok'], ['satuan', 'satuan'], ['letak', 'letak'], ['gudang', 'gudang']].filter(([a]) => (lama[a] || '') !== p[a]).map(([a]) => `${a}: ${lama[a] || '-'} → ${p[a] || '-'}`); if (lama.aktif !== st) beda.push(st ? 'dipakai lagi' : 'dinonaktifkan'); if (beda.length) ubah.push({ p, lama, beda }); }
    for (const g of GUD) for (const x of ['baik', 'rusak']) {
      const c = k[g + '|' + x], v = c === undefined ? '' : teks(r[c]); if (v === '') continue;
      if (!/^\d{1,5}$/.test(v)) { galatnya.push(`Baris ${brs}: ${x} ${g} untuk ${nama} harus angka bulat.`); continue; }
      (hit[g][nama.toLowerCase()] || (hit[g][nama.toLowerCase()] = {}))[x] = +v;
    }
  });
  if (galatnya.length) throw new Error(galatnya.slice(0, 6).join(' ') + (galatnya.length > 6 ? ` dan ${galatnya.length - 6} lagi.` : ''));
  const audit = GUD.map(g => {
    if (!Object.keys(hit[g]).length) return null;
    const aktif = [...B.filter(b => b.aktif || ubah.some(u => u.lama.id === b.id && u.p.aktif === 'ya')).map(b => { const u = ubah.find(x => x.lama.id === b.id); return { nama: u ? u.p.nama : b.nama, s: b.stok[g], ada: diGudang({ ...b, gudang: u ? u.p.gudang : b.gudang }, g) }; }).filter(x => x.ada), ...baru.filter(p => p.aktif === 'ya' && p.gudang === g).map(p => ({ nama: p.nama, s: { baik: 0, rusak: 0 } }))].filter(x => !nonaktif.has(x.nama.toLowerCase()));
    const isi = aktif.map(x => { const h = hit[g][x.nama.toLowerCase()] || {}; return { nama: x.nama, sb: x.s.baik, sr: x.s.rusak, baik: h.baik ?? x.s.baik, rusak: h.rusak ?? x.s.rusak }; });
    return { g, isi, beda: isi.filter(x => x.baik !== x.sb || x.rusak !== x.sr) };
  }).filter(a => a && a.beda.length);
  return { baru, ubah, audit };
}
let IMPOR = null;
function imporBarang() {
  const f = document.createElement('input'); f.type = 'file'; f.accept = '.xlsx,.xls,.csv';
  f.onchange = () => bacaImpor(f.files[0]);
  f.click();
}
async function bacaImpor(file) {
    if (!file) return;
    try {
      if (file.size > 5e6) throw new Error('Berkas terlalu besar (maksimal 5 MB).');
      await muatXlsx(); const wb = XLSX.read(await file.arrayBuffer()), sh = wb.Sheets.Barang || wb.Sheets[wb.SheetNames[0]];
      const R = rencanaImpor(XLSX.utils.sheet_to_json(sh, { header: 1, defval: '', raw: false })); IMPOR = R;
      const tunggu = KINI === 'audit' ? DATA.audit[1].filter(o => o.status === 'Menunggu').map(o => o.gudang) : [];
      const daftar = (judulnya, L) => L.length ? `<h3 style="margin:14px 0 6px">${judulnya}</h3><div class="list">${L.slice(0, 40).join('')}${L.length > 40 ? `<small>dan ${L.length - 40} lagi</small>` : ''}</div>` : '';
      if (!R.baru.length && !R.ubah.length && !R.audit.length) { IMPOR = null; return toast('Tidak ada perubahan dibanding data sekarang.'); }
      dialog(`<h2>Periksa sebelum diterapkan</h2><p class="s">${E(file.name)}</p>
        ${daftar(`Barang baru (${R.baru.length})`, R.baru.map(p => `<div class="line"><span>${E(p.nama)}<br><small>${E(p.kelompok)}, ${E(p.satuan)}</small></span></div>`))}
        ${daftar(`Barang diubah (${R.ubah.length})`, R.ubah.map(u => `<div class="line"><span>${E(u.lama.nama)}<br><small>${E(u.beda.join('; '))}</small></span></div>`))}
        ${R.audit.map(a => daftar(`Jumlah Gudang ${a.g}: ${a.beda.length} barang berubah`, a.beda.map(x => `<div class="line"><span>${E(x.nama)}</span><span>baik ${x.sb} → <b>${x.baik}</b>, rusak ${x.sr} → <b>${x.rusak}</b></span></div>`)) + (tunggu.includes(a.g) ? `<div class="box r">Audit Gudang ${E(a.g)} sebelumnya masih menunggu. Putuskan dulu, lalu impor lagi.</div>` : '')).join('')}
        ${R.audit.length ? '<div class="box" style="margin-top:12px">Jumlah barang masuk sebagai <b>audit</b> dan baru mengubah stok setelah Anda setujui di halaman Audit.</div>' : ''}
        <div class="bye"><button class="btn alt" data-klik="tutup">Batal</button><button class="btn" data-klik="terapkanImpor" ${R.audit.some(a => tunggu.includes(a.g)) ? 'disabled' : ''}>Terapkan</button></div>`);
    } catch (x) { galat(x); }
}
async function terapkanImpor(btn) {
  const R = IMPOR; if (!R || btn.disabled) return; btn.disabled = true; btn.textContent = 'Menyimpan…'; let n = 0; const total = R.baru.length + R.ubah.length + R.audit.length;
  try {
    for (const p of [...R.ubah.map(u => u.p), ...R.baru]) { await panggil('barang.simpan', p, { tulis: 1, op: nomorOp('impor:' + (p.id || p.nama), p) }); n++; }
    const B = (await panggil('barang.list', {})).data, id = Object.fromEntries(B.map(b => [b.nama.toLowerCase(), b.id]));
    for (const a of R.audit) {
      const p = { gudang: a.g, isi: a.isi.map(x => ({ barang_id: id[x.nama.toLowerCase()], baik: x.baik, rusak: x.rusak })) };
      if (p.isi.some(x => !x.barang_id)) throw new Error('Daftar barang berubah. Muat ulang lalu impor lagi.');
      await panggil('opname.simpan', p, { tulis: 1, op: nomorOp('imporAudit:' + a.g, p) }); n++;
    }
    IMPOR = null; tutup(); toast(R.audit.length ? 'Impor selesai. Periksa dan setujui audit di bawah.' : 'Impor selesai.'); buka(KINI);
  } catch (x) { btn.disabled = false; btn.textContent = 'Coba lagi'; galat(new Error(x.message + (n ? ` (${n} dari ${total} langkah sudah tersimpan; menekan Coba lagi tidak membuat data dobel.)` : ''))); }
}
/* Lembar rincian satu peminjam (A27): barang, gambar panggung & scaffolding, jumlahnya. Dibagikan sebagai PDF lewat "Simpan sebagai PDF". */
function cetakPinjam(l) {
  const w = open('', '_blank'); if (!w) throw new Error('Jendela cetak diblokir. Izinkan pop-up untuk situs ini, lalu coba lagi.');
  const th = x => x ? tgl(x) + ' ' + x.slice(0, 4) : '-', pm = l.jenis === 'pmb', rows = new Map();
  for (const r of l.rencana || []) rows.set(r.barang, { satuan: r.satuan, rencana: r.jumlah, bawa: 0 });
  for (const x of l.isi || []) { const o = rows.get(x.barang) || { satuan: x.satuan, rencana: null, bawa: 0 }; o.bawa += x.jumlah; rows.set(x.barang, o); }
  const brs = [...rows].map(([n, o], i) => `<tr><td class="c">${i + 1}</td><td>${E(n)}</td><td class="c">${E(o.satuan || '')}</td><td class="c">${o.rencana ?? '-'}</td><td class="c">${o.bawa || '-'}</td><td class="c">${o.rencana === null ? '-' : Math.max(0, o.rencana - o.bawa) || '-'}</td></tr>`).join('');
  const k = l.gambar ? HitungAlat.bersih(l.gambar) : null, sc = k ? k.sc.titik.filter(t => t.w > 0) : [], pg = k ? k.pg.st : [], perlu = k ? HitungAlat.butuh(k) : {};
  const sw = c => `<span class="sw" style="background:${HitungAlat.WARNA[c]}"></span>`;
  const kunci = [['Y', 'Bulat 1 (pinggir)'], ['B', 'Bulat 2 (sambungan baris)'], ['P', 'Setengah (60 cm)'], ['O', 'Kotak 1 (ujung)'], ['R', 'Kotak 2 (sambungan plong)'], ['M', 'Kotak 2, Kaki 1 (60 cm)'], ['G', 'Hijau (tengah plong)'], ['J', 'Jari-jari'], ['K', 'Kaki 1 m / 1,5 m']];
  const gbr = !k || (!sc.length && !pg.length) ? '' : `<h2>Gambar kebutuhan</h2>
    ${pg.length ? `<div class="blok"><h3>Panggung</h3><div class="svg">${HitungAlat.cetakPanggung(k, 690)}</div><p class="kecil">${pg.map((s, i) => `Panggung ${i + 1}: ${E(HitungAlat.JENIS[s.t])}, ${String(s.c).replace('.', ',')} x ${s.r} plong (${(s.c * 2.44).toFixed(2).replace('.', ',')} x ${(s.r * 2.44).toFixed(2).replace('.', ',')} m)`).join('<br>')}</p><p class="kunci">${kunci.map(([c, t]) => sw(c) + t).join(' &nbsp; ')}</p></div>` : ''}
    ${sc.length ? `<div class="blok"><h3>Scaffolding</h3><div class="sc">${sc.map((t, i) => { const n = HitungAlat.butuhTitik(t); return `<figure>${HitungAlat.cetakScaffolding(t, 330, 200)}<figcaption>Titik ${i + 1}: ${t.w} set ke samping x ${t.h} tingkat<br>${n.mf} main frame, ${n.cr} cross X; ${String(t.w * 1.8).replace('.', ',')} x 1,2 x ${String(t.h * 1.9).replace('.', ',')} m</figcaption></figure>`; }).join('')}</div></div>` : ''}
    <div class="blok"><h3>Jumlah barang menurut gambar</h3><table class="pk"><thead><tr><th>Barang</th><th style="width:22mm">Jumlah</th></tr></thead><tbody>${HitungAlat.ITEM.filter(b => perlu[b[0]]).map(b => `<tr><td>${sw(b[2])}${E(b[1])}</td><td class="c"><b>${perlu[b[0]]}</b></td></tr>`).join('')}</tbody></table></div>`;
  w.document.write(`<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Peminjaman ${E(pm ? l.acara : l.nama)} No ${l.nomor}</title><style>
    @page{size:215mm 330mm;margin:12mm 14mm;@bottom-right{content:"Halaman " counter(page) " dari " counter(pages);font:9pt 'Palatino Linotype','Book Antiqua',Palatino,serif}}
    *{box-sizing:border-box}body{margin:0;font:10.5pt/1.4 'Palatino Linotype','Book Antiqua',Palatino,serif;color:#000;-webkit-print-color-adjust:exact;print-color-adjust:exact}
    .bantu{position:sticky;top:0;background:#fff8d6;border-bottom:1px solid #c9b45a;padding:10px 14px;font:14px system-ui,sans-serif;display:flex;gap:12px;align-items:center;flex-wrap:wrap;z-index:2}.bantu button{font:inherit;font-weight:700;padding:8px 16px;border-radius:8px;border:0;background:#1f7a55;color:#fff}
    .hal{width:187mm;margin:0 auto;padding:6mm 0}h1{font-size:15pt;text-align:center;margin:0}.sub{text-align:center;margin:2px 0 8px;padding-bottom:6px;border-bottom:2px solid #000}
    h2{font-size:12.5pt;margin:12px 0 6px;border-bottom:1px solid #000;padding-bottom:2px}h3{font-size:11pt;margin:8px 0 4px}
    .id{display:grid;grid-template-columns:34mm 1fr 30mm 1fr;gap:2px 8px}.id b{font-weight:normal;color:#333}
    table{width:100%;border-collapse:collapse}th,td{border:1px solid #000;padding:2px 6px}th{background:#e6e6e6}.c{text-align:center}tr{break-inside:avoid}
    .blok{break-inside:avoid;margin-bottom:8px}.svg svg{max-width:100%;height:auto;display:block;margin:4px auto}.kecil{font-size:9.5pt;margin:4px 0}.kunci{font-size:9pt;margin:4px 0}
    .sw{display:inline-block;width:16px;height:5px;border-radius:2px;margin-right:4px;vertical-align:middle}.sc{display:grid;grid-template-columns:1fr 1fr;gap:6px}figure{margin:0;border:1px solid #bbb;padding:4px;break-inside:avoid}figure svg{width:100%;height:auto}figcaption{font-size:9.5pt}
    .pk td:first-child{text-align:left}.surat{margin:0;padding-left:18px}
    .ttd{display:grid;grid-template-columns:1fr 1fr;text-align:center;margin-top:10mm;break-inside:avoid}.ttd span{display:block;margin-top:16mm}.cetak{font-size:9pt;color:#333;margin-top:6px}
    @media print{.bantu{display:none}.hal{width:auto;padding:0}}
  </style></head><body><div class="bantu"><span>Kertas <b>F4</b>, tegak. Untuk dibagikan ke staf, pilih <b>Simpan sebagai PDF</b>.</span><button onclick="print()">Cetak / Simpan PDF</button></div><section class="hal">
    <h1>RINCIAN PEMINJAMAN BARANG</h1><p class="sub">Bagian Pembangunan, Pondok Modern Darussalam Gontor Kampus 3</p>
    <div class="id"><b>Nomor</b><span>${l.nomor}</span><b>Status</b><span>${E(l.status === 'Rencana' ? 'Rencana (belum diambil)' : l.status)}</span>
      <b>${pm ? 'Peminjam' : 'Bagian/panitia'}</b><span>${E(l.nama)}</span><b>${pm ? 'Pekerjaan' : 'Acara'}</b><span>${E(l.acara)}</span>
      <b>Penanggung jawab</b><span>${E(l.pj)}</span><b>Nomor WA</b><span>${E(l.wa || '-')}</span>
      <b>Dipakai</b><span>${th(l.mulai)}</span><b>Harus kembali</b><span>${th(l.kembali)}</span></div>
    ${(l.surat_isi || []).length ? `<h2>Tertulis di surat</h2><ol class="surat">${l.surat_isi.map(x => `<li>${E(x)}</li>`).join('')}</ol>` : ''}
    <h2>Daftar barang</h2>${brs ? `<table><thead><tr><th style="width:9mm">No</th><th>Nama barang</th><th style="width:16mm">Satuan</th><th style="width:19mm">Rencana</th><th style="width:19mm">Dibawa</th><th style="width:21mm">Belum diambil</th></tr></thead><tbody>${brs}</tbody></table>` : '<p>Barang belum dipilih.</p>'}
    ${gbr}
    <div class="ttd"><div>Petugas gudang<span>(..............................)</span></div><div>Penanggung jawab peminjam<span>(${E(l.pj || '..............................')})</span></div></div>
    <p class="cetak">Dicetak ${E(SAYA ? SAYA.nama : '')}, ${th(hariIni())}.</p></section></body></html>`);
  w.document.close(); w.focus(); setTimeout(() => { try { w.print(); } catch (e) { } }, 600);
}
function cetakLembar(gs) {
  const B = daftarBarang().filter(b => b.aktif), kel = [...new Set(B.map(b => b.kelompok))], w = open('', '_blank');
  if (!w) throw new Error('Jendela cetak diblokir. Izinkan pop-up untuk situs ini, lalu coba lagi.');
  let no = 0;
  const halaman = g => `<section class="hal"><h1>LEMBAR AUDIT BARANG GUDANG ${E(g.toUpperCase())}</h1><p class="sub">Bagian Pembangunan, Pondok Modern Darussalam Gontor Kampus 3</p>
    <div class="id"><div>Hari, tanggal<span></span></div><div>Jam mulai - selesai<span></span></div><div>Dihitung oleh<span></span></div><div>Saksi<span></span></div></div>
    <table><colgroup><col style="width:9mm"><col><col style="width:17mm"><col style="width:16mm"><col style="width:16mm"><col style="width:16mm"><col style="width:42mm"></colgroup>
    <thead><tr><th>No</th><th>Nama barang</th><th>Satuan</th><th>Baik</th><th>Rusak</th><th>Jumlah</th><th>Keterangan</th></tr></thead><tbody>
    ${(no = 0, kel.filter(k => B.some(b => b.kelompok === k && diGudang(b, g))).map(k => `<tr class="kel"><td colspan="7">${E(k)}</td></tr>` + B.filter(b => b.kelompok === k && diGudang(b, g)).map(b => `<tr><td class="c">${++no}</td><td>${E(b.nama)}</td><td class="c">${E(b.satuan)}</td><td></td><td></td><td></td><td></td></tr>`).join('')).join(''))}
    <tr class="kel"><td colspan="7">Barang lain yang ditemukan (belum ada di daftar)</td></tr>${'<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>'.repeat(3)}</tbody></table>
    <p class="pet">Petunjuk: hitung hanya barang yang ada di gudang; barang yang sedang dipinjam tidak dihitung. Jumlah = Baik + Rusak. Tulis 0 bila tidak ada, jangan dikosongkan. Barang rusak dijelaskan di kolom Keterangan.</p>
    <div class="ttd"><div>Penghitung<span>(..............................)</span></div><div>Saksi<span>(..............................)</span></div><div>Mengetahui,<br>Kepala Bagian Pembangunan<span>(..............................)</span></div></div></section>`;
  w.document.write(`<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Lembar Audit Gudang ${E(gs.join(' dan '))} ${hariIni()}</title><style>
    @page{size:215mm 330mm;margin:10mm 13mm 12mm;@bottom-right{content:"Halaman " counter(page) " dari " counter(pages);font:9pt 'Palatino Linotype','Book Antiqua',Palatino,serif}}
    *{box-sizing:border-box}body{margin:0;font-family:'Palatino Linotype','Book Antiqua',Palatino,serif;font-size:11pt;color:#000;-webkit-print-color-adjust:exact;print-color-adjust:exact}
    .bantu{position:sticky;top:0;background:#fff8d6;border-bottom:1px solid #c9b45a;padding:10px 14px;font:14px system-ui,sans-serif;display:flex;gap:12px;align-items:center;flex-wrap:wrap}.bantu button{font:inherit;font-weight:700;padding:8px 16px;border-radius:8px;border:0;background:#1f7a55;color:#fff}
    .hal{width:189mm;margin:0 auto;padding:6mm 0;break-after:page}.hal:last-child{break-after:auto}
    h1{font-size:15pt;text-align:center;margin:0;letter-spacing:.5px}.sub{text-align:center;margin:2px 0 9px;padding-bottom:7px;border-bottom:2px solid #000}
    .id{display:grid;grid-template-columns:1fr 1fr;gap:5px 24px;margin-bottom:9px}.id div{display:flex;gap:6px;align-items:flex-end}.id span{flex:1;border-bottom:1px dotted #000;height:15px}
    table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:1px solid #000;padding:1px 5px;height:6.2mm;vertical-align:middle;overflow:hidden}th{background:#e6e6e6;height:7mm}thead{display:table-header-group}tr{break-inside:avoid}.c{text-align:center}
    .kel td{background:#f1f1f1;font-weight:bold;height:5mm;font-size:10pt}.pet{font-size:9pt;margin:5px 0 0}
    .ttd{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;margin-top:3mm;break-inside:avoid;gap:10px;font-size:10.5pt}.ttd div{display:flex;flex-direction:column;justify-content:space-between}.ttd span{display:block;margin-top:10mm}
    @media print{.bantu{display:none}.hal{width:auto;padding:0}}
  </style></head><body><div class="bantu"><span>Kertas <b>F4 / Folio (215 x 330 mm)</b>, tegak. Untuk PDF pilih <b>Simpan sebagai PDF</b>.</span><button onclick="print()">Cetak / Simpan PDF</button></div>${gs.map(halaman).join('')}</body></html>`);
  w.document.close(); w.focus(); setTimeout(() => { try { w.print(); } catch (e) { } }, 500);
}
let KST = null;
/* Pilihan model AI baca surat. Daftar dari Apps Script (hanya yang kuncinya ada); sebelum datang, pakai daftar bawaan. */
const MODEL_AWAL = [['gemini-3.5-flash', 'Gemini 3.5 Flash', 'Gemini', true], ['gemini-3.5-flash-lite', 'Gemini 3.5 Flash Lite (cepat)', 'Gemini', true], ['gemini-3.8-flash', 'Gemini 3.8 Flash (terbaru)', 'Gemini', true], ['ciora-vision-free', 'Ciora Vision', 'Ciora', true], ['ciora-ai-free', 'Ciora AI (teks saja)', 'Ciora', false]].map(([id, nama, grup, foto]) => ({ id, nama, grup, foto, gratis: true }));
let AIM = null, AIM_minta = false;
function modelAi() { let v = 'auto'; try { v = localStorage.getItem('gpmb-ai-surat') || 'auto'; } catch (e) { } return v === 'auto' || (AIM || MODEL_AWAL).some(m => m.id === v) ? v : 'auto'; }
function opsiModel() {
  if (!AIM && !AIM_minta) { AIM_minta = true; setTimeout(async () => { try { AIM = (await panggilGas('ai.model', {})).data || []; } catch (e) { AIM_minta = false; return; } const el = $('#ai-model'); if (el) el.innerHTML = opsiModel(); }); }
  const L = AIM || MODEL_AWAL, v = modelAi(), op = m => `<option value="${E(m.id)}"${m.id === v ? ' selected' : ''}>${E(m.nama)} · ${m.gratis ? 'gratis' : '💲 berbayar'} · ${m.foto ? 'baca foto' : 'tidak baca foto'}</option>`;
  return `<option value="auto"${v === 'auto' ? ' selected' : ''}>Otomatis (bawaan)</option>` + [...new Set(L.map(m => m.grup))].map(g => `<optgroup label="${E(g)}">${L.filter(m => m.grup === g).map(op).join('')}</optgroup>`).join('');
}
async function cekKunci() { try { KST = (await panggilGas('kunci.status', {})).data; } catch (x) { KST = { galat: x.message }; } const e = $('#k-status'); if (e && KINI === 'atur') e.innerHTML = isiKunci(); }
const isiKunci = () => !KST ? '<small>Memeriksa…</small>' : KST.galat ? `<small>Tidak bisa memeriksa: ${E(KST.galat)}</small>` : baris([['Token Fonnte (WA)', KST.fonnte ? 'Sudah diisi' : 'Belum diisi'], ['Kunci Gemini (baca surat)', KST.gemini ? 'Sudah diisi' : 'Belum diisi'], ['Kunci Ciora (baca surat, cadangan)', KST.ciora ? 'Sudah diisi' : 'Belum diisi'], ['Cadangan terakhir', KST.cadangan ? waktu(KST.cadangan) : 'Belum ada']]);

const KLIK = {
  tutup: () => tutup(), masuk: () => formMasuk(), keluar: () => keluar(),
  sandi() {
    form('Ganti password', [['p1', 'Password baru (minimal 8)', '', 'sandi'], ['p2', 'Ulangi password', '', 'sandi']], async v => {
      if (v.p1.length < 8 || v.p1 !== v.p2) throw new Error('Password minimal 8 karakter dan harus sama.');
      const r = await sb.auth.updateUser({ password: v.p1 }); if (r.error) throw new Error('Gagal mengganti password: ' + r.error.message);
      return { message: 'Password diganti.' };
    });
  },
  saringBeranda(d) { SARING = SARING === d.v ? '' : d.v; gambar(); },
  kunci(d) {
    if (d.p) return form('Kembalikan kunci Gudang ' + d.g + '?', [], (v, op) => panggil('kunci.catat', { gudang: d.g, pemegang: '' }, { tulis: 1, op }), 'Ya, sudah di kantor');
    form('Ambil kunci Gudang ' + d.g, [['pemegang', 'Siapa yang membawa?', SAYA.nama, DATA.beranda[0].staf.map(s => [s.nama, s.nama])]], (v, op) => panggil('kunci.catat', { gudang: d.g, ...v }, { tulis: 1, op }), 'Catat');
  },
  foto: d => lihatFoto(d.j),
  ambilFoto(d) { pilihFoto(d.dir, () => { if (d.dir === 'surat' || (d.dir === 'keluar' && !$('#dialog').open)) { if (d.dir === 'surat') D.ai = null; gambar(); } else { const t = $('#dialog').scrollTop; if (d.dir === 'keluar') gambarDetail(); else gambarTerima(); $('#dialog').scrollTop = t; } }); },
  /* catat peminjaman */
  jenis(d) { if (D.jenis === d.v) return; D = drafBaru(d.v); if (d.v === 'pmb') { D.mulai = hariIni(); D.kembali = tambah(hariIni(), 1); } hapusFoto('surat'); hapusFoto('keluar'); gambar(); },
  plong() {
    const K = brgSemua().filter(b => KAKI.test(b.nama)), saat = D;
    form('Hitung per plong', [['jenis', 'Jenis', '', [['', 'Scaffolding'], ...K.map(b => [b.id, 'Panggung, ' + b.nama.toLowerCase()])]], ['n', 'Berapa plong', '', 'angka']], async v => {
      const n = Number(v.n); if (!(n > 0 && n <= 1000)) throw new Error('Isi 1 sampai 1000 plong.');
      if (D === saat) { tambahPlong(v.jenis ? 'panggung' : 'scaffolding', n, K.find(b => b.id === v.jenis)); if (KINI === 'pinjam') gambar(); }
      return { message: 'Masuk keranjang. Periksa yang masih kurang.' };
    }, 'Hitung');
  },
  cetakPinjam() { try { cetakPinjam(RINCI); } catch (x) { toast(x.message, true); } },
  hitungGambar() {
    const B = brgSemua(), saat = D, stok = hgStok(B);
    const dlg = document.createElement('dialog'); dlg.className = 'hgd';
    dlg.innerHTML = `<div class="row" style="margin-bottom:12px"><h2 class="x">Hitung dengan gambar</h2><button class="btn alt sm" data-tutup>Tutup</button></div><div id="hg-alat"></div><div class="hgkaki"><span data-hgsingkat></span><button class="btn" data-hg="terapkan">${saat.mode === 'ambil' ? 'Masukkan yang tersedia' : 'Masukkan ke keranjang'}</button></div>`;
    document.body.appendChild(dlg); dlg.addEventListener('close', () => dlg.remove()); dlg.querySelector('[data-tutup]').onclick = () => dlg.close();
    let alat = null;
    alat = HitungAlat.pasang(dlg.querySelector('#hg-alat'), { keadaan: saat.gambar !== undefined ? saat.gambar : saat.gambarAwal, stok, ubah: k => { saat.gambar = k; singkat(); } });
    function singkat() { if (!alat) return; const t = alat.butuh(), n = Object.values(t).reduce((a, b) => a + b, 0); dlg.querySelector('[data-hgsingkat]').textContent = n ? n + ' barang menurut gambar' : 'Belum ada yang dihitung'; }
    singkat();
    dlg.querySelector('[data-hg="terapkan"]').onclick = () => {
      if (D !== saat) return dlg.close();
      const kurang = hgIsi(D, alat.butuh(), B);
      dlg.close(); gambar();
      kurang.length ? toast('Masuk keranjang. Perhatikan: ' + kurang.join(', ') + '.', true) : toast('Masuk keranjang sesuai gambar. Periksa lagi jumlahnya.');
    };
    dlg.showModal();
  },
  hitungKosong() { if (!confirm('Kosongkan gambar hitungan?')) return; HGM = null; try { localStorage.removeItem('gpmb-hitung-menu'); } catch (e) { } gambar(); },
  hitungPinjam() {
    const B = brgSemua(); if (!HGM || !Object.keys(HitungAlat.butuh(HGM)).length) return toast('Gambar dulu scaffolding atau panggungnya.', true);
    D = drafBaru(); D.gambar = HGM; const kurang = hgIsi(D, HitungAlat.butuh(HGM), B); hapusFoto('surat'); hapusFoto('keluar'); buka('pinjam');
    toast('Barang dari hitungan sudah di keranjang. Isi data peminjamnya.' + (kurang.length ? ' Perhatikan: ' + kurang.join(', ') + '.' : ''), !!kurang.length);
  },
  hapusPlong() { D.perlu = {}; gambar(); toast('Hitungan dihapus. Isi keranjang tetap.'); },
  langkah(d) {
    const v = +d.v, balik = (t, k) => { if (D.step) { D.step = 0; gambar(); } toast(t, true); const e = k && $('#f-' + k); if (e) e.focus(); };
    if (D.mode === 'ambil') { if (v === 2 && !isiCart().length) return toast('Pilih barang dulu.', true); D.step = Math.max(1, v); return gambar(true); }
    if (v > 0) {
      const pm = D.jenis === 'pmb', k = (pm ? ['pj', 'acara', 'mulai', 'kembali'] : ['nama', 'acara', 'pj', 'wa', 'mulai', 'kembali']).find(x => !String(D[x]).trim());
      if (!pm && !FOTO.surat && D.mode !== 'ubah') return balik('Foto surat dulu.');
      if (k) return balik('Lengkapi data peminjam dulu.', k);
      const w = D.wa.replace(/\D/g, '').replace(/^(0|62)?/, '62'); if (D.wa.trim() && !/^628\d{7,12}$/.test(w)) return balik('Nomor WA tidak valid. Contoh: 081234567890.', 'wa');
      if (D.kembali < D.mulai || (D.kembali < hariIni() && D.kembali !== D.kembaliLama)) return balik('Tanggal kembali terlalu awal.', 'kembali');
      if (D.mode === 'ubah' && v === 1 && D.st === 'Disetujui') return balik('Barang peminjaman ini sudah dipesankan, tidak bisa diubah di sini.');
      if (!pm && D.mode !== 'ubah' && D.mulai <= hariIni() && !D.alasan.trim()) return balik('Tulis alasan pengajuan mendadak.', 'alasan');
    }
    D.step = v; if (v < 2) hapusFoto('keluar'); gambar(true);
  },
  cart(d, el) { const lama = D.cart[d.k] || 0, n = lama + Number(d.d), f = n > lama ? terbang(el) : () => { }; if (!aturCart(d.k, n)) return; if (!D.cart[d.k]) delete D.cart[d.k]; gambar(); if ((D.cart[d.k] || 0) > lama) f(); },
  async ai(d, btn) {
    const f = FOTO.surat, saat = D; if (!f || btn.disabled) return; btn.disabled = true; $('#surat').classList.add('scan');
    try {
      const b64 = await new Promise((r, x) => { const R = new FileReader(); R.onload = () => r(R.result.split(',')[1]); R.onerror = x; R.readAsDataURL(f.blob); });
      toast('AI sedang membaca surat. Bisa sampai 1-2 menit, jangan tutup halaman.');
      const r = await panggilGas('ai.surat', { gambar: b64, model: modelAi() }, 300000);
      if (D !== saat || FOTO.surat !== f) return;
      const o = r.data || {}; pakaiAi(o); if (KINI === 'pinjam') gambar(); toast('Surat terbaca oleh ' + String(o._otak || 'AI').slice(0, 200) + '. Mohon diperiksa.');
    } catch (x) { if (x.code === 'AUTH') return galat(x); toast('AI gagal membaca: ' + x.message + ' Silakan isi sendiri.', true); if ($('#surat')) $('#surat').classList.remove('scan'); btn.disabled = false; }
  },
  async simpanPinjam(d, btn) {
    const pm = D.jenis === 'pmb', saat = D, rc = d.v === 'rencana', isi = isiCart();
    const jml = {}; isi.forEach(x => { jml[x.barang_id] = (jml[x.barang_id] || 0) + x.jumlah; });
    if (saat.mode === 'ubah') {
      const r = await simpan(btn, 'pinjam.ubah', async () => ({ id: saat.id, ...(saat.gambar !== undefined ? { gambar: saat.gambar } : {}), nama: saat.nama, pj: saat.pj, wa: saat.wa, acara: saat.acara, mulai: saat.mulai, kembali: saat.kembali, ...(pm ? {} : { surat_isi: suratBaris() }), ...(saat.st === 'Disetujui' ? {} : { rencana: Object.entries(jml).map(([barang_id, jumlah]) => ({ barang_id, jumlah })) }) }));
      if (!r) return; D = null; buka('peminjam'); return toast(r.message);
    }
    if (!rc && !isi.length) return toast('Pilih barang dulu.', true);
    const r = saat.mode === 'ambil' ? await simpan(btn, 'pinjam.ambil', async () => ({ id: saat.id, isi, ...(saat.gambar !== undefined ? { gambar: saat.gambar } : {}), foto: FOTO.keluar ? await unggah('keluar') : '' }))
      : await simpan(btn, 'pinjam.simpan', async () => ({ jenis: saat.jenis, nama: saat.nama, pj: saat.pj, wa: saat.wa, acara: saat.acara, mulai: saat.mulai, kembali: saat.kembali, alasan: saat.mulai <= hariIni() ? saat.alasan : '', bantuan: pm ? '' : saat.bantuan, surat_isi: pm ? [] : suratBaris(), gambar: saat.gambar || null, ...(rc ? { rencana: 'ya', isi: Object.entries(jml).map(([barang_id, jumlah]) => ({ barang_id, jumlah })) } : { isi, serah: 'ya', foto: FOTO.keluar ? await unggah('keluar') : '' }), ...(pm ? {} : { surat: await unggah('surat') }) }));
    if (!r) return; D = null; hapusFoto('surat'); hapusFoto('keluar'); SARP = ''; buka('peminjam'); if (rc) toast(r.message); else sukses(r.data, r.message);
  },
  ikutRek() { const k = isiAwal(brgSemua()); gambar(); k.length ? toast('Diisi sebisanya. Stok tidak cukup: ' + k.join(', ') + '. Pilih pengganti bila ada.', true) : toast('Keranjang diisi sesuai rekomendasi. Ubah jumlahnya bila perlu.'); },
  kosongCart() { D.cart = {}; D.perlu = {}; gambar(); },
  baru() { D = drafBaru(); hapusFoto('surat'); hapusFoto('keluar'); buka('pinjam'); },
  ubahPinjam() {
    const l = RINCI; tutup(); hapusFoto('keluar');   // keranjang diisi di halaman pinjam, setelah daftar barang dimuat
    D = { ...drafBaru(l.jenis), mode: 'ubah', st: l.status, id: l.id, nama: l.nama, acara: l.acara, pj: l.pj, wa: l.wa || '', mulai: l.mulai, kembali: l.kembali, kembaliLama: l.kembali, suratTeks: (l.surat_isi || []).join('\n'), awalUbah: l.rencana || [], gambarAwal: l.gambar || null };
    buka('pinjam');
  },
  batalAmbil() { D = null; hapusFoto('keluar'); buka('peminjam'); },
  saringP(d) { SARP = SARP === d.v ? '' : d.v; gambar(); },
  ambilBarang() {
    const l = RINCI; tutup(); hapusFoto('keluar');
    D = { ...drafBaru(l.jenis), mode: 'ambil', id: l.id, step: 1, nama: l.nama, acara: l.acara, pj: l.pj, wa: l.wa, mulai: l.mulai, kembali: l.kembali, rek: l.rencana || [], suratTeks: (l.surat_isi || []).join('\n'), gambarAwal: l.gambar || null };
    buka('pinjam');
  },
  /* rincian */
  async detail(d) { try { hapusFoto('keluar'); hapusFoto('kembali'); RINCI = { id: d.id }; await segarDetail(); gambarDetail(); } catch (x) { galat(x); } },
  async detailLagi() { RET = null; gambarDetail(); },
  batal() { const l = RINCI; form('Batalkan peminjaman ' + l.nama + '?', [['alasan', 'Alasan', '']], (v, op) => panggil('pinjam.batal', { id: l.id, ...v }, { tulis: 1, op }), 'Ya, batalkan'); },
  tanggal() { const l = RINCI; form('Ubah tanggal kembali', [['kembali', 'Harus kembali', l.kembali, 'tanggal'], ['alasan', 'Alasan', '']], (v, op) => panggil('pinjam.tanggal', { id: l.id, ...v }, { tulis: 1, op })); },
  async ingat(d, btn) { const r = await simpan(btn, 'wa.ingat', async () => ({ id: RINCI.id })); if (r) { tutup(); toast(r.message); } },
  async serah(d, btn) { const l = RINCI, r = await simpan(btn, 'pinjam.serah', async () => ({ id: l.id, foto: FOTO.keluar ? await unggah('keluar') : '' })); if (!r) return; hapusFoto('keluar'); sukses(r.data, r.message); buka(KINI); },
  terima() { RET = { c: Object.fromEntries(RINCI.isi.map(x => [x.id, [0, 0, 0]])), ket: '' }; gambarTerima(); },
  ret(d) { const [id, z] = d.k.split('|'); aturRet(d.k, RET.c[id][z] + Number(d.d)); const i = $(`#dialog input[data-k="${d.k}"]`); if (i) i.value = RET.c[id][z]; },
  semuaBaik(d) { const x = RINCI.isi.find(y => y.id === d.k); RET.c[d.k] = [diluar(x), 0, 0]; const t = $('#dialog').scrollTop; gambarTerima(); $('#dialog').scrollTop = t; },
  async simpanKembali(d, btn) {
    const q = Object.entries(RET.c);
    if (!q.some(x => x[1].some(Boolean))) return toast('Isi jumlah yang kembali.', true);
    if (q.some(x => x[1][1] + x[1][2]) && !RET.ket.trim()) { $('#ket').focus(); return toast('Tulis keterangan rusak atau hilang.', true); }
    if (!FOTO.kembali) return toast('Ambil foto barang dulu.', true);
    const l = RINCI, isi = q.filter(x => x[1].some(Boolean)).map(([id, [baik, rusak, hilang]]) => ({ id, baik, rusak, hilang })), ket = RET.ket;
    const r = await simpan(btn, 'pinjam.kembali', async () => ({ id: l.id, isi, ket, foto: await unggah('kembali') }));
    if (!r) return; hapusFoto('kembali'); RET = null; if (r.data.status === 'Keluar') { tutup(); toast(r.message); } else sukses(r.data, r.message); buka(KINI);
  },
  kembaliBatal(d) { form('Batalkan catatan pengembalian?', [['alasan', 'Alasan (barang dianggap masih di luar)', '']], (v, op) => panggil('kembali.batal', { id: d.id, ...v }, { tulis: 1, op }), 'Ya, batalkan'); },
  beres() {
    const l = RINCI, z = l.isi.flatMap(x => [['rusak', x.rusak - x.beres_rusak], ['hilang', x.hilang - x.beres_hilang]].filter(y => y[1]).map(y => [x, ...y]));
    form('Bereskan tanggungan ' + l.nama, [['cara', 'Penyelesaian', 'ganti', [['ganti', 'Sudah diganti, diperbaiki, atau ditemukan'], ['hapus', 'Diikhlaskan']]], ...z.map(([x, j, n]) => [x.id + '|' + j, `${x.barang} ${j} (${n}), jumlah yang beres`, n, 'angka']), ['ket', 'Keterangan', '']], (v, op) => panggil('tanggungan.beres', { id: l.id, cara: v.cara, ket: v.ket, isi: [...new Set(z.map(y => y[0].id))].map(id => ({ id, rusak: v[id + '|rusak'] || 0, hilang: v[id + '|hilang'] || 0 })) }, { tulis: 1, op }));
  },
  /* barang */
  async barang(d) {
    const b = DATA.barang[0].find(x => x.id === d.id); let R; try { R = (await panggil('barang.riwayat', { id: b.id })).data; } catch (x) { return galat(x); }
    const a = (j, t) => `<button class="btn sm alt" data-klik="stok" data-id="${E(b.id)}" data-j="${j}">${t}</button>`, sudah = new Set();
    dialog(`<div class="row">${pic(b.kelompok)}<div class="x"><h2>${E(b.nama)}</h2><small>${E(b.kelompok)}${b.letak ? ', ' + E(b.letak) : ''}</small></div></div><div class="scroll" style="margin-top:10px"><table><thead><tr><th>Gudang</th><th>Baik</th><th>Dipesan</th><th>Rusak</th></tr></thead><tbody>${GUD.map(g => `<tr><td>${g}</td><td>${b.stok[g].baik}</td><td>${b.stok[g].baik - b.stok[g].bebas}</td><td>${b.stok[g].rusak}</td></tr>`).join('')}</tbody></table></div>${baris([['Sedang keluar', b.keluar && String(b.keluar)], ['Tanggungan hilang', b.hilang && String(b.hilang)]])}
      ${b.aktif ? `<div class="row" style="margin-top:14px">${a('Masuk', 'Barang masuk')}${a('Pindah', 'Pindah gudang')}${a('Rusak', 'Tandai rusak')}${a('Diperbaiki', 'Sudah diperbaiki')}${admin() ? a('Afkir', 'Hapus yang rusak') : ''}</div>` : ''}<div class="row" style="margin-top:8px">${b.foto ? `<button class="btn sm alt" data-klik="foto" data-j="${E(b.foto)}">${ic('cam')} Lihat foto</button>` : ''}${admin() ? `<button class="btn sm alt" data-klik="fotoBarang" data-id="${E(b.id)}">${ic('cam')} ${b.foto ? 'Ganti' : 'Tambah'} foto</button><button class="btn sm alt" data-klik="barangForm" data-id="${E(b.id)}">Ubah data</button>` : ''}</div>
      <h3 style="margin-top:18px">Riwayat</h3>${R.map(m => { const t = admin() && m.bisa && !sudah.has(m.trx); sudah.add(m.trx); return `<div class="line"><span>${E(m.sebab)}, Gudang ${E(m.gudang)}<br><small>${waktu(m.waktu)}, ${E(m.oleh)}${m.ket ? '. ' + E(m.ket) : ''}</small></span><span class="row"><b>${m.jumlah > 0 ? '+' : ''}${m.jumlah} ${E(m.kondisi)}</b>${t ? `<button class="btn sm alt" data-klik="balik" data-t="${E(m.trx)}">Batalkan</button>` : ''}</span></div>`; }).join('') || '<p class="s">Belum ada.</p>'}<div class="bye"><button class="btn" data-klik="tutup">Tutup</button></div>`);
  },
  stok(d) {
    const b = DATA.barang[0].find(x => x.id === d.id), L = { Masuk: ['Barang masuk', 'Ke gudang'], Pindah: ['Pindah gudang', 'Dari gudang'], Rusak: ['Tandai rusak', 'Gudang'], Diperbaiki: ['Sudah diperbaiki', 'Gudang'], Afkir: ['Hapus barang rusak', 'Gudang'] }[d.j];
    form(L[0] + ': ' + b.nama, [['gudang', L[1], 'PMB', GUD.map(g => [g, 'Gudang ' + g])], ['jumlah', 'Jumlah (' + b.satuan + ')', '', 'angka'], ['ket', 'Keterangan' + (['Rusak', 'Afkir'].includes(d.j) ? '' : ' (boleh kosong)'), '', ['Rusak', 'Afkir'].includes(d.j) ? '' : 'opsi']], (v, op) => panggil('stok.catat', { ...v, barang_id: b.id, jenis: d.j }, { tulis: 1, op }));
  },
  balik(d) { form('Batalkan transaksi ini?', [['alasan', 'Alasan', '']], (v, op) => panggil('stok.balik', { trx: d.t, ...v }, { tulis: 1, op }), 'Ya, batalkan'); },
  barangForm(d) {
    const b = d.id ? daftarBarang().find(x => x.id === d.id) : { satuan: 'buah' };
    form(b.id ? 'Ubah barang' : 'Tambah jenis barang', [['nama', 'Nama barang', b.nama], ['kelompok', 'Kelompok', b.kelompok], ['satuan', 'Satuan', b.satuan], ['gudang', 'Gudang asal', b.gudang || 'PMB', [['PMB', 'Gudang PMB'], ['Wakaf', 'Gudang Wakaf']]], ['letak', 'Letak di gudang (boleh kosong)', b.letak, 'opsi'], ...(b.id ? [['aktif', 'Status', b.aktif ? 'ya' : 'tidak', [['ya', 'Dipakai'], ['tidak', 'Nonaktif']]]] : [])], (v, op) => panggil('barang.simpan', { ...v, id: b.id }, { tulis: 1, op }));
  },
  fotoBarang(d) {
    const b = DATA.barang[0].find(x => x.id === d.id);
    pilihFoto('barang', async () => { try { toast('Mengunggah foto…'); const p = { id: b.id, nama: b.nama, kelompok: b.kelompok, satuan: b.satuan, letak: b.letak, aktif: b.aktif ? 'ya' : 'tidak', foto: await unggah('barang') }; await panggil('barang.simpan', p, { tulis: 1, op: nomorOp('fotoBarang', p) }); hapusFoto('barang'); tutup(); toast('Foto disimpan.'); buka(KINI); } catch (x) { galat(x); } });
  },
  /* audit */
  audG(d) { AUD.g = d.v; simpanAud(); gambar(); },
  async simpanAudit(d, btn) {
    const g = AUD.g, B = brgSemua().filter(b => diGudang(b, g)), v = (x, b) => AUD.c[g + '|' + x + '|' + b.id] ?? '', s = B.find(b => !/^\d{1,5}$/.test(v('b', b)) || !/^\d{0,5}$/.test(v('r', b)));
    if (s) { const e = document.getElementById('h-' + g + '|' + (/^\d{1,5}$/.test(v('b', s)) ? 'r' : 'b') + '|' + s.id); e.focus(); return toast('Isi hitungan ' + s.nama + ' dengan angka.', true); }
    const r = await simpan(btn, 'opname.simpan', async () => ({ gudang: g, isi: B.map(b => ({ barang_id: b.id, baik: v('b', b), rusak: v('r', b) || 0 })) }));
    if (!r) return; Object.keys(AUD.c).filter(k => k.startsWith(g + '|')).forEach(k => delete AUD.c[k]); simpanAud(); toast(r.message); await buka('audit'); gambar(true);
  },
  putus(d) { const ya = d.v === 'ya', o = DATA.audit[1].find(x => x.id === d.id), wajib = !ya || o.beda.length; form(ya ? 'Setujui dan sesuaikan stok?' : 'Tolak hasil audit?', [['alasan', 'Alasan atau catatan' + (wajib ? '' : ' (boleh kosong)'), '', wajib ? '' : 'opsi']], (v, op) => panggil('opname.putus', { id: d.id, setuju: d.v, ...v }, { tulis: 1, op }), ya ? 'Setujui' : 'Tolak'); },
  /* lain-lain */
  async laporan(d, btn) { btn.disabled = true; try { const L = LAP, r = (await panggil('laporan', { jenis: L.jenis, dari: L.dari, sampai: L.sampai, q: L.q })).data; L.d = r; if (KINI === 'laporan') gambar(); } catch (x) { galat(x); btn.disabled = false; } },
  async excel(d, btn) {
    btn.disabled = true; const L = LAP;
    try {
      await muatXlsx();
      const w = XLSX.utils.book_new(), h = XLSX.utils.aoa_to_sheet([L.d.kolom, ...L.d.baris]); h['!cols'] = L.d.kolom.map((k, i) => ({ wch: Math.min(40, Math.max(k.length, ...L.d.baris.slice(0, 200).map(r => String(r[i] ?? '').length)) + 2) }));
      XLSX.utils.book_append_sheet(w, h, L.jenis); XLSX.writeFile(w, `Gudang PMB - ${L.jenis} ${hariIni()}.xlsx`);
    } catch (x) { galat(x); } btn.disabled = false;
  },
  akunForm(d) {
    const a = d.id && DATA.akun[0].find(x => x.id === d.id);
    form(a ? 'Ubah akun ' + a.username : 'Tambah akun', [...(a ? [] : [['username', 'Username (huruf kecil, tanpa spasi)', '']]), ['nama', 'Nama', a && a.nama], ['peran', 'Peran', a ? a.peran : 'staf', [['staf', 'Staf'], ['superadmin', 'Admin']]], ['status', 'Status', a ? a.status : 'Aktif', [['Aktif', 'Aktif'], ['Nonaktif', 'Nonaktif']]], ['password', a ? 'Password baru (kosong = tetap)' : 'Password (minimal 8)', '', a ? 'sandiopsi' : 'sandi']], v => panggilGas('akun.simpan', { ...v, username: a ? a.username : v.username, baru: !a }));
  },
  async ekspor(d, btn) { btn.disabled = true; try { await eksporBarang(); } catch (x) { galat(x); } btn.disabled = false; },
  impor: () => imporBarang(),
  terapkanImpor: (d, btn) => terapkanImpor(btn),
  lembar() { form('Lembar audit tulis tangan', [['g', 'Gudang', 'semua', [['semua', 'Gudang PMB dan Wakaf'], ...GUD.map(g => [g, 'Gudang ' + g])]]], v => { cetakLembar(v.g === 'semua' ? GUD : [v.g]); return Promise.resolve({ message: 'Lembar dibuka di jendela baru.' }); }, 'Buka lembar'); },
  kunciForm() { form('Token Fonnte dan kunci AI', [['fonnte', 'Token Fonnte (kosong = tidak diubah)', '', 'sandiopsi'], ['gemini', 'Kunci Gemini (kosong = tidak diubah)', '', 'sandiopsi'], ['ciora', 'Kunci Ciora (kosong = tidak diubah)', '', 'sandiopsi']], async v => { const r = await panggilGas('kunci.simpan', v); KST = r.data; AIM = null; AIM_minta = false; const e = $('#k-status'); if (e) e.innerHTML = isiKunci(); return r; }); },
  waUji() { form('Kirim WA uji', [['nomor', 'Nomor WA tujuan', '', 'tel']], v => panggilGas('wa.uji', v), 'Kirim'); },
  aturForm() { const a = DATA.atur[0]; form('Pengaturan WA', [['wa_aktif', 'Kirim WA', a.wa_aktif, [['ya', 'Aktif'], ['tidak', 'Dimatikan']]], ['wa_jam', 'Jam pengingat (0 sampai 20)', a.wa_jam, 'angka'], ['wa_penutup', 'Penutup pesan', a.wa_penutup, 'opsi']], (v, op) => panggil('atur.simpan', v, { tulis: 1, op })); },
  async waUlang(d, btn) { const r = await simpan(btn, 'wa.ulang', async () => ({ id: d.id })); if (r) { toast(r.message); buka(KINI); } }
};
try { const a = JSON.parse(localStorage.getItem('gpmb-audit')); if (a && a.c && GUD.includes(a.g)) AUD = a; } catch (e) { }
