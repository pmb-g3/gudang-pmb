/* Semua halaman & tombol. Dimuat SEBELUM app.js; isinya baru dijalankan setelah app.js siap. */
const IKON = { home: 'M3 11 12 4l9 7v9H3zM9 20v-6h6v6', plus: 'M12 5v14M5 12h14', box: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8', cek: 'M9 4h6v3H9zM9 5H5v16h14V5h-4M8 14l3 3 5-6', log: 'M12 7v5l3 2M4 12a8 8 0 1 0 3-6.2M4 4v4h4', key: 'M8 8a4 4 0 1 0 .01 0M11 11l9-7M16 7l3 4', cam: 'M4 8h4l2-3h4l2 3h4v11H4zM12 10a3 3 0 1 0 .01 0', ai: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z', cart: 'M3 4h3l2 11h10l2-8H7M9 20h.01M17 20h.01', lain: 'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z', lap: 'M5 20V10M12 20V4M19 20v-7', orang: 'M12 4a4 4 0 1 0 .01 0M4 21c1-5 4-7 8-7s7 2 8 7', atur: 'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4', kunci: 'M6 11h12v9H6zM9 11V7a3 3 0 0 1 6 0v4', pergi: 'M10 4H5v16h5M14 8l4 4-4 4M18 12H9' };
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${IKON[n]}"/></svg>`;
const GBR = { Rigging: 'M4 12h28M4 24h28M4 12l7 12 7-12 7 12 7-12M4 12v12M32 12v12', Panggung: 'M3 14l15-7 15 7-15 7zM3 14v5l15 7 15-7v-5M7 21v9M18 26v7M29 21v9', 'Kaki panggung': 'M14 4h8M18 4v22M11 32h14M18 26l-7 6M18 26l7 6', Scaffolding: 'M7 33V5h22v28M7 12h22M7 5l22 28M29 5 7 33', Tangga: 'M9 33 15 3M27 33 21 3M14 10h8M13 18h10M11 26h14', Lampu: 'M18 33V15M11 33h14M11 4h14l3 11H8zM18 19h.01' };
const pic = k => `<span class="pic"><svg viewBox="0 0 36 36" aria-hidden="true"><path d="${GBR[k] || 'M4 12l14-7 14 7v13l-14 7-14-7zM4 12l14 7 14-7M18 19v13'}"/></svg></span>`;
const GUD = ['PMB', 'Wakaf'];
const MENU = [{ id: 'beranda', l: 'Beranda', ikon: 'home' }, { id: 'pinjam', l: 'Pinjam', ikon: 'plus' }, { id: 'barang', l: 'Barang', ikon: 'box' }, { id: 'audit', l: 'Audit', ikon: 'cek' }, { id: 'lain', l: 'Lainnya', ikon: 'lain' }];
const judul = (t, p) => `<div class="hero mini"><h1>${t}</h1>${p ? `<p>${p}</p>` : ''}</div>`;
const num = (a, k, n) => `<span class="num"><button type="button" data-klik="${a}" data-k="${k}" data-d="-1" aria-label="Kurangi">−</button><input data-num="${a}" data-k="${k}" data-d="0" inputmode="numeric" value="${n}" aria-label="Jumlah"><button type="button" data-klik="${a}" data-k="${k}" data-d="1" aria-label="Tambah">+</button></span>`;
const seg = (aksi, list, kini) => `<div class="seg">${list.map(([v, l]) => `<button type="button" data-klik="${aksi}" data-v="${E(v)}" aria-pressed="${v === kini}">${E(l)}</button>`).join('')}</div>`;
const baris = L => L.filter(x => x[1]).map(([a, b]) => `<div class="line"><small>${E(a)}</small><b>${E(b)}</b></div>`).join('');

/* ---- kartu peminjaman (umum & staf) ---- */
const chip = l => { if (l.status === 'Disetujui') return '<span class="chip y">Siap diambil</span>'; if (l.status === 'Tanggungan') return '<span class="chip r">Ada tanggungan</span>'; if (l.status !== 'Keluar') return `<span class="chip">${E(l.status)}</span>`; const b = beda(l.kembali); return b < 0 ? `<span class="chip r">Terlambat ${-b} hari</span>` : b === 0 ? '<span class="chip y">Kembali hari ini</span>' : `<span class="chip">${b} hari lagi</span>`; };
const diluar = x => x.jumlah - x.baik - x.rusak - x.hilang;
const isiKartu = l => `<div class="things">${l.isi.map(x => { const n = l.status === 'Keluar' ? diluar(x) : l.status === 'Tanggungan' ? x.rusak + x.hilang - x.beres_rusak - x.beres_hilang : x.jumlah; return n ? `<span>${E(x.barang)} <b>${n}</b></span>` : ''; }).join('')}</div>`;
function kartu(l, i) {
  const t = l.isi.reduce((a, x) => a + x.jumlah, 0), k = t - l.sisa, b = `<div class="row"><h3 class="x">${E(l.jenis === 'pmb' ? l.acara : l.nama)}</h3>${chip(l)}</div>${l.jenis === 'pmb' ? '' : `<div class="s">${E(l.acara)}</div>`}${isiKartu(l)}<div class="s">${l.pj ? `Dibawa <b>${E(l.pj)}</b>, ` : ''}${l.status === 'Tanggungan' ? 'rusak atau hilang belum diganti' : 'kembali ' + tgl(l.kembali)}</div>${l.status === 'Keluar' && k ? `<div class="prog"><i style="width:${k / t * 100}%"></i></div><small>${k} dari ${t} sudah kembali</small>` : ''}`;
  return l.id ? `<button class="card in" style="--i:${i}" data-klik="detail" data-id="${E(l.id)}">${b}</button>` : `<div class="card in" style="--i:${i}">${b}</div>`;
}
let SARING = '';
function papan(P, tengah) {
  const o = P.filter(l => l.status === 'Keluar'), a = o.filter(l => l.jenis === 'pmb'), b = o.filter(l => l.jenis !== 'pmb'), sum = z => z.reduce((q, l) => q + l.sisa, 0), A = sum(a), B = sum(b), nl = o.filter(l => beda(l.kembali) < 0).length, nh = o.filter(l => beda(l.kembali) === 0).length, pilih = z => SARING === 'telat' ? z.filter(l => beda(l.kembali) < 0) : SARING === 'hari' ? z.filter(l => beda(l.kembali) === 0) : z;
  const kol = (j, k, z) => `<section class="glass pan"><div class="row"><div class="x"><h2>${j}</h2><small>${k}</small></div></div><div class="list">${pilih(z).map(kartu).join('') || '<p class="s">Tidak ada.</p>'}</div></section>`;
  const st = (v, n, l, c, i) => `<button class="stat glass in ${c}" style="--i:${i}" data-klik="saringBeranda" data-v="${v}" aria-pressed="${!!v && SARING === v}"><b data-n="${n}">${n}</b><span class="s">${l}</span></button>`;
  return `<div class="hero"><h1>Barang yang sedang keluar</h1><p>${nl ? `${nl} peminjaman sudah lewat tanggal kembali.` : o.length ? 'Semua peminjaman masih dalam waktunya.' : 'Semua barang ada di gudang.'}</p></div>
    <div class="stats"><div class="stat glass big in"><span class="s">Di luar gudang</span><b data-n="${A + B}">${A + B}</b><div class="bar"><i style="flex:${A}"></i><i style="flex:${B}"></i></div><span class="s">Pembangunan ${A}, panitia ${B} unit</span></div>${st('', o.length, 'Peminjaman aktif', '', 1)}${st('telat', nl, 'Terlambat', nl ? 'late' : '', 2)}${st('hari', nh, 'Kembali hari ini', '', 3)}</div>${tengah || ''}
    <div class="two">${kol('Dipakai Pembangunan', 'Pekerjaan Bagian Pembangunan sendiri', a)}${kol('Dipinjam panitia dan bagian', 'Dengan surat izin', b)}</div>`;
}

/* ---- draf peminjaman & hitungan audit ---- */
const drafBaru = jenis => ({ jenis: jenis || 'panitia', step: 0, nama: '', acara: '', pj: '', wa: '', mulai: tambah(hariIni(), 1), kembali: tambah(hariIni(), 2), alasan: '', bantuan: '', g: 'PMB', cart: {}, perlu: {}, ai: null });
let D = null, AUD = { g: 'PMB', c: {} }, RET = null, LAP = null;
function resetDraf() { D = null; AUD = { g: 'PMB', c: {} }; RET = null; LAP = null; SARING = ''; try { localStorage.removeItem('gpmb-audit'); } catch (e) { } }
const simpanAud = () => { try { localStorage.setItem('gpmb-audit', JSON.stringify(AUD)); } catch (e) { } };
const brgSemua = () => ((DATA[KINI] || [])[0] || []).filter(b => b.aktif);
const totalCart = () => Object.values(D.cart).reduce((a, b) => a + b, 0);
const kunciCart = k => { const i = k.lastIndexOf('|'); return [k.slice(0, i), k.slice(i + 1)]; };
const isiCart = () => Object.entries(D.cart).filter(x => x[1] > 0).map(([k, jumlah]) => { const [barang_id, gudang] = kunciCart(k); return { barang_id, gudang, jumlah }; });

const HAL = {
  umum: { baca: () => [['umum', {}]], html: d => papan(d.pinjam) },
  beranda: {
    baca: () => [['beranda', {}]],
    html(d) {
      const t = d.pinjam.filter(l => l.status === 'Disetujui' || l.status === 'Tanggungan');
      return papan(d.pinjam, `<div class="keys">${d.kunci.map(k => `<div class="glass key">${ic('key')}<div class="x"><b>Kunci Gudang ${E(k.gudang)}</b><br><small>${k.pemegang ? `Dibawa ${E(k.pemegang)} sejak ${waktu(k.sejak)}` : 'Tersimpan di kantor'}</small></div><button class="btn sm ${k.pemegang ? '' : 'alt'}" data-klik="kunci" data-g="${E(k.gudang)}" data-p="${k.pemegang ? 1 : ''}">${k.pemegang ? 'Kembalikan' : 'Ambil'}</button></div>`).join('')}</div>
        ${d.audit && admin() ? `<button class="box tbl" data-buka="audit">${d.audit} audit menunggu persetujuan Anda. Ketuk untuk memeriksa.</button>` : ''}${d.wa_gagal ? `<button class="box r tbl" ${admin() ? 'data-buka="atur"' : 'disabled'}>${d.wa_gagal} pesan WA gagal terkirim.</button>` : ''}
        ${t.length ? `<section class="glass pan" style="margin-bottom:16px"><div class="row"><h2>Perlu ditindak</h2></div><div class="two" style="gap:10px">${t.map(kartu).join('')}</div></section>` : ''}`);
    }
  },
  pinjam: {
    baca: () => [['barang.list', {}], ['beranda', {}]],
    sibuk: () => !!D && (D.step > 0 || ['nama', 'acara', 'pj', 'wa'].some(k => D[k]) || !!FOTO.surat),
    sesudah: () => peringatan(),
    html(B, H) {
      if (!D) D = drafBaru();
      const pm = D.jenis === 'pmb', aktif = B.filter(b => b.aktif), peta = Object.fromEntries(aktif.map(b => [b.id, b])), ent = Object.entries(D.cart).filter(x => x[1] > 0 && peta[kunciCart(x[0])[0]]);
      const fl = (k, l, t, c) => `<label class="f ${c || ''}">${l}<input id="f-${k}" data-f="${k}" type="${t || 'text'}" value="${E(D[k])}" maxlength="150"></label>`;
      const brs = kanan => ent.map(([k, n]) => { const [i, g] = kunciCart(k); return `<div class="line"><span>${E(peta[i].nama)}<br><small>Gudang ${E(g)}</small></span>${kanan(k, n)}</div>`; }).join('');
      let isi;
      if (D.step === 0) {
        const f = FOTO.surat, a = D.ai;
        isi = `<div style="margin-bottom:14px">${seg('jenis', [['panitia', 'Panitia, pakai surat'], ['pmb', 'Pembangunan']], D.jenis)}</div><div class="two">${pm ? '' : `<section class="glass pan"><div class="row"><h2 class="x">Surat permohonan</h2>${f ? `<button class="btn sm" data-klik="ai">${ic('ai')} Baca dengan AI</button>` : ''}</div>${f ? `<div class="surat" id="surat"><img src="${f.url}" alt="Foto surat"></div><button class="btn sm alt" data-klik="ambilFoto" data-dir="surat">${ic('cam')} Ganti foto</button>` : `<button class="kosongfoto" data-klik="ambilFoto" data-dir="surat">${ic('cam')}<b>Foto surat panitia</b><small>Ambil dengan kamera atau pilih dari galeri</small></button>`}
          ${a ? `<div class="box" style="margin-top:12px"><b>Mohon diperiksa sebelum disimpan.</b><br>${a.barang.map(x => `${E(x.teks)}: ${x.jumlah || '?'} ${x.plong ? `&rarr; dihitung per plong ${x.plong}${x.plong === 'panggung' ? ' <b>(pilih rangkanya di langkah 2)</b>' : ''}` : x.cocok ? `&rarr; ${E(x.cocok)}${x.yakin ? '' : ' <b>(kurang yakin)</b>'}${x.kurang ? ` <b>(${E(x.kurang)})</b>` : ''}` : '<b>(tidak ada di daftar, pilih sendiri)</b>'}`).join('<br>') || 'Daftar barang tidak terbaca.'}</div>` : ''}</section>`}
          <section class="glass pan"><div class="row"><h2>${pm ? 'Siapa dan untuk apa' : 'Data peminjam'}</h2></div><div class="form">${pm ? `<label class="f wide">Staf yang membawa<select id="f-pj" data-f="pj"><option value="">Pilih staf</option>${H.staf.map(s => `<option${D.pj === s.nama ? ' selected' : ''}>${E(s.nama)}</option>`).join('')}</select></label>${fl('acara', 'Pekerjaan', '', 'wide')}` : `${fl('nama', 'Bagian atau panitia', '', 'wide')}<div class="box r wide" id="w-utang" hidden></div>${fl('acara', 'Acara', '', 'wide')}${fl('pj', 'Penanggung jawab')}`}${fl('wa', pm ? 'Nomor WA (untuk pengingat, boleh kosong)' : 'Nomor WA', 'tel', pm ? 'wide' : '')}${fl('mulai', 'Dipakai mulai', 'date')}${fl('kembali', 'Harus kembali', 'date')}<div class="wide list" id="w-mepet" hidden><div class="box">SOP: pengajuan paling lambat sehari sebelumnya. Tulis alasan untuk melanjutkan.</div>${fl('alasan', 'Alasan mendadak')}</div></div><div class="bye"><button class="btn" data-klik="langkah" data-v="1">Lanjut pilih barang</button></div></section></div>`;
      } else if (D.step === 1) {
        isi = `<div class="shop"><section><div class="row" style="margin-bottom:12px">${seg('gudang', GUD.map(g => [g, 'Gudang ' + g]), D.g)}<input class="cari" type="search" placeholder="Cari barang" aria-label="Cari barang" data-cari style="flex:1 1 170px"><button class="btn sm alt" data-klik="plong">${ic('plus')} Hitung per plong</button></div>${kotakPerlu()}<div class="list">${aktif.map(b => { const k = b.id + '|' + D.g, n = D.cart[k] || 0, ada = b.stok[D.g].bebas; return `<div class="card item" data-q="${E(b.nama.toLowerCase())}">${pic(b.kelompok)}<div class="x"><h3>${E(b.nama)}</h3><small>${Math.max(0, ada)} ${E(b.satuan)} tersedia</small></div>${n ? num('cart', k, n) : `<button class="btn alt sm" data-klik="cart" data-k="${k}" data-d="1" ${ada > 0 ? '' : 'disabled'}>${ic('plus')} Tambah</button>`}</div>`; }).join('')}</div></section>
          <aside class="glass pan side" id="cart"><div class="row">${ic('cart')}<h2 class="x">Keranjang</h2><span class="chip pop"><span data-total>${totalCart()}</span> unit</span></div>${brs((k, n) => num('cart', k, n)) || '<p class="s">Belum ada barang. Ketuk Tambah di daftar.</p>'}<div class="bye"><button class="btn" data-klik="langkah" data-v="2" ${ent.length ? '' : 'disabled'}>Lanjut periksa</button></div></aside></div><div class="glass mobar"><b><span data-total>${totalCart()}</span> unit</b><button class="btn" data-klik="langkah" data-v="2" ${ent.length ? '' : 'disabled'}>Lanjut periksa</button></div>`;
      } else isi = `<div class="two"><section class="glass pan"><div class="row"><h2>Barang</h2></div>${kotakPerlu()}${brs((k, n) => `<b>${n}</b>`)}</section><section class="glass pan"><div class="row"><h2>${E(pm ? 'Bagian Pembangunan' : D.nama)}</h2></div>${baris([[pm ? 'Pekerjaan' : 'Acara', D.acara], ['Penanggung jawab', D.pj], ['Nomor WA', D.wa], ['Dipakai', tgl(D.mulai)], ['Harus kembali', tgl(D.kembali)], ['Alasan mendadak', D.mulai <= hariIni() && !pm ? D.alasan : '']])}${pm ? `<h3 style="margin:16px 0 8px">Foto barang saat keluar</h3>${kotakFoto('keluar', 'Foto barang')}` : `<label class="f" style="margin-top:12px">Bantuan yang diminta<select id="f-bantuan" data-f="bantuan">${['', 'Truk', 'Pemasangan', 'Truk dan pemasangan'].map(x => `<option value="${x}"${D.bantuan === x ? ' selected' : ''}>${x || 'Tidak ada'}</option>`).join('')}</select></label>`}<div class="bye"><button class="btn" data-klik="simpanPinjam">${pm ? 'Serahkan barang' : 'Setujui peminjaman'}</button></div></section></div>`;
      return judul('Catat barang keluar', 'Tiga langkah, lalu peminjam tampil di halaman utama.') + `<div class="steps">${[pm ? 'Pekerjaan' : 'Surat', 'Pilih barang', 'Periksa'].map((x, i) => `<button data-klik="langkah" data-v="${i}" ${D.step === i ? 'aria-current="step"' : ''}>${x}</button>`).join('')}</div>` + isi;
    }
  },
  barang: {
    baca: () => [['barang.list', {}]],
    html: B => judul('Barang di gudang', 'Ketuk barang untuk melihat rincian atau mencatat perubahan.') + `<section class="glass pan"><div class="row"><input class="cari" type="search" placeholder="Cari barang" aria-label="Cari barang" data-cari style="flex:1 1 180px">${admin() ? `<button class="btn sm" data-klik="barangForm">${ic('plus')} Jenis barang</button>` : ''}</div><div class="scroll"><table><thead><tr><th>Barang</th><th>PMB</th><th>Wakaf</th><th>Rusak</th><th>Keluar</th></tr></thead><tbody>${B.map(b => `<tr data-q="${E(b.nama.toLowerCase())}"${b.aktif ? '' : ' class="redup"'}><td><button class="tautan" data-klik="barang" data-id="${E(b.id)}">${E(b.nama)}</button>${b.aktif ? '' : ' <small>nonaktif</small>'}</td><td>${b.stok.PMB.baik}</td><td>${b.stok.Wakaf.baik}</td><td>${b.stok.PMB.rusak + b.stok.Wakaf.rusak || '-'}</td><td>${b.keluar ? `<span class="chip y">${b.keluar}</span>` : '-'}</td></tr>`).join('')}</tbody></table></div></section>`
  },
  audit: {
    baca: () => [['barang.list', {}], ['opname.list', {}]],
    sibuk: () => Object.keys(AUD.c).length > 0,
    html(B, O) {
      const tunggu = O.filter(o => o.status === 'Menunggu'), g = AUD.g, ada = tunggu.find(o => o.gudang === g), aktif = B.filter(b => b.aktif), isi = aktif.filter(b => AUD.c[g + '|b|' + b.id]).length;
      const tabel = z => z.length ? `<div class="scroll"><table><thead><tr><th>Barang</th><th>Sistem</th><th>Hitung</th><th>Selisih</th></tr></thead><tbody>${z.flatMap(x => [['baik', x.sb, x.hb], ['rusak', x.sr, x.hr]].filter(y => y[1] !== y[2]).map(y => `<tr><td>${E(x.barang)} <small>${y[0]}</small></td><td>${y[1]}</td><td>${y[2]}</td><td><span class="chip ${y[2] < y[1] ? 'r' : ''}">${y[2] > y[1] ? '+' : ''}${y[2] - y[1]}</span></td></tr>`)).join('')}</tbody></table></div>` : '<p class="s">Semua barang cocok.</p>';
      return judul('Audit gudang', 'Hitung barang yang ada di gudang. Angka sistem sengaja disembunyikan.')
        + tunggu.map(o => `<section class="glass pan" style="margin-bottom:16px"><div class="row"><div class="x"><h2>Gudang ${E(o.gudang)}: ${o.beda.length ? o.beda.length + ' barang tidak cocok' : 'semua cocok'}</h2><small>Dihitung ${E(o.oleh)}, ${waktu(o.waktu)}</small></div></div>${tabel(o.beda)}${admin() ? `<div class="bye"><button class="btn alt" data-klik="putus" data-id="${E(o.id)}" data-v="tidak">Tolak, hitung ulang</button><button class="btn" data-klik="putus" data-id="${E(o.id)}" data-v="ya">Setujui</button></div>` : '<div class="box" style="margin-top:12px">Menunggu persetujuan admin.</div>'}</section>`).join('')
        + `<section class="glass pan" style="margin-bottom:16px"><div class="row">${seg('audG', GUD.map(x => [x, 'Gudang ' + x]), g)}</div>${ada ? `<p class="s">Audit Gudang ${E(g)} sedang menunggu admin.</p>` : `<div class="prog"><i id="ap" style="width:${isi / aktif.length * 100}%"></i></div><div class="g3" style="border:0"><small>Barang</small><small class="t">Baik</small><small class="t">Rusak</small></div>${aktif.map(b => `<div class="g3"><b>${E(b.nama)}</b>${['b', 'r'].map(x => { const k = g + '|' + x + '|' + b.id; return `<input class="hit" id="h-${k}" inputmode="numeric" data-h="${k}" value="${E(AUD.c[k] ?? '')}" placeholder="${x === 'r' ? '0' : ''}" aria-label="${E(b.nama)} ${x === 'b' ? 'baik' : 'rusak'}">`; }).join('')}</div>`).join('')}<div class="bye"><button class="btn" data-klik="simpanAudit">Kirim hasil hitungan</button></div>`}</section>`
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
  atur: { induk: 'lain', baca: () => [['atur', {}]], html: a => judul('Pengaturan WA') + `<section class="glass pan" style="margin-bottom:16px"><div class="row"><h2 class="x">Pengingat otomatis</h2><button class="btn sm alt" data-klik="aturForm">Ubah</button></div>${baris([['Kirim WA', a.wa_aktif === 'ya' ? 'Aktif' : 'Dimatikan'], ['Jam pengingat', String(a.wa_jam).padStart(2, '0') + '.00 WIB'], ['Penutup pesan', a.wa_penutup]])}<p class="s" style="margin-top:10px">Kunci Fonnte disimpan di Apps Script, tidak di aplikasi ini.</p></section><section class="glass pan"><div class="row"><h2>Antrean dan pesan gagal</h2></div><div class="list">${a.gagal.map(w => `<div class="card"><div class="row"><div class="x"><b>${E(w.nama)}</b><br><small>${waktu(w.waktu)}, ${E(w.tujuan)}. ${E(w.galat)}</small></div><span class="chip ${w.status === 'Gagal' ? 'r' : 'y'}">${E(w.status)}</span>${w.status === 'Gagal' ? `<button class="btn sm alt" data-klik="waUlang" data-id="${E(w.id)}">Kirim ulang</button>` : ''}</div></div>`).join('') || '<p class="s">Tidak ada. Semua pesan sudah terkirim.</p>'}</div></section>` }
};

/* ---- peminjaman ---- */
function peringatan() {
  if (KINI !== 'pinjam' || !D || D.step) return;
  const u = $('#w-utang'), m = $('#w-mepet'), H = DATA.pinjam[1], nm = D.nama.trim().toLowerCase();
  if (m) m.hidden = D.jenis === 'pmb' || !D.mulai || D.mulai > hariIni();
  if (u) { const l = nm && H.pinjam.filter(x => x.jenis !== 'pmb' && x.nama.trim().toLowerCase() === nm && (x.utang > 0 || (x.status === 'Keluar' && beda(x.kembali) < 0))); u.hidden = !(l && l.length); if (!u.hidden) u.textContent = D.nama.trim() + ' masih punya barang terlambat atau tanggungan. Pertimbangkan dulu sebelum meminjamkan lagi.'; }
}
function aturCart(k, n, dari) {
  const [id, g] = kunciCart(k), b = brgSemua().find(x => x.id === id); if (!b) return false;
  const maks = Math.max(0, b.stok[g].bebas);
  if (n > maks) { toast(`Hanya ${maks} yang tersedia`, true); n = maks; if (dari) dari.value = n; }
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
  }
}
const isiPerlu = () => Object.entries(D.perlu).map(([l, p]) => { const ada = Object.entries(D.cart).reduce((a, [k, n]) => a + (p.id.includes(kunciCart(k)[0]) ? n : 0), 0); return `<div class="line"><span>${E(l)}</span><span>perlu ${p.n}, dipilih ${ada} ${ada < p.n ? `<b>(kurang ${p.n - ada})</b>` : ada > p.n ? `<b>(lebih ${ada - p.n})</b>` : '(pas)'}</span></div>`; }).join('');
const kotakPerlu = () => Object.keys(D.perlu).length ? `<div class="box" style="margin-bottom:12px"><div class="row"><b class="x">Hitungan plong</b>${D.step === 1 ? '<button class="btn sm alt" data-klik="hapusPlong">Hapus hitungan</button>' : ''}</div><div data-perlu>${isiPerlu()}</div></div>` : '';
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
  D.ai = { barang: (Array.isArray(a.barang) ? a.barang : []).slice(0, 60).map(x => {
    const b = B.find(y => y.nama.toLowerCase() === t(x.cocok).toLowerCase()), n = Math.max(0, Math.min(100000, Math.floor(Number(x.jumlah) || 0))), o = { teks: t(x.teks), jumlah: n, cocok: b ? b.nama : '', yakin: x.yakin === true };
    if (x.plong === true || /plong/i.test(o.teks)) {
      const s = `${b ? b.nama + ' ' + b.kelompok : ''} ${o.teks}`; o.plong = /sca?f|steger|stager/i.test(s) ? 'scaffolding' : /panggung|stage/i.test(s) ? 'panggung' : '';
      if (o.plong) { if (n) tambahPlong(o.plong, n, b && KAKI.test(b.nama) ? b : null); return o; }
      o.yakin = false;
    }
    if (b && n) { const g = b.stok.PMB.bebas >= n || b.stok.PMB.bebas >= b.stok.Wakaf.bebas ? 'PMB' : 'Wakaf', k = b.id + '|' + g, maks = Math.max(0, b.stok[g].bebas), lama = D.cart[k] || 0, j = Math.min(maks, lama + n); if (j) D.cart[k] = j; if (lama + n > maks) o.kurang = `hanya ${maks} tersedia di Gudang ${g}`; }
    return o;
  }) };
}

/* ---- rincian peminjaman ---- */
let RINCI = null;
function gambarDetail() {
  const l = RINCI, f = (j, t) => j ? `<button class="btn sm alt" data-klik="foto" data-j="${E(j)}">${ic('cam')} ${t}</button>` : '', k = l.status === 'Keluar', s = l.status === 'Disetujui';
  dialog(`<div class="row"><h2 class="x">${E(l.nama)}</h2>${chip(l)}</div><p class="s">No. ${l.nomor}, ${E(l.acara)}</p>${isiKartu(l)}${baris([['Penanggung jawab', l.pj], ['Nomor WA', l.wa], ['Dipakai', tgl(l.mulai)], ['Harus kembali', tgl(l.kembali)], ['Disetujui', l.disetujui + ', ' + waktu(l.dibuat)], ['Diserahkan', l.diserahkan && l.diserahkan + ', ' + waktu(l.waktu_serah)], ['Alasan mendadak', l.alasan], ['Bantuan', l.bantuan], ['Keterangan', l.ket]])}
    <div class="row" style="margin-top:12px">${f(l.surat, 'Surat')}${f(l.foto, 'Foto keluar')}</div>
    ${l.kembalian.length ? `<h3 style="margin-top:16px">Pengembalian</h3>${l.kembalian.map(x => { const n = x.rinci.reduce((a, r) => [a[0] + r.baik, a[1] + r.rusak, a[2] + r.hilang], [0, 0, 0]); return `<div class="line"><span class="${x.batal ? 'coret' : ''}">${n[0]} baik, ${n[1]} rusak, ${n[2]} hilang<br><small>${waktu(x.waktu)}, ${E(x.oleh)}${x.ket ? '. ' + E(x.ket) : ''}${x.batal ? '. Dibatalkan: ' + E(x.batal) : ''}</small></span><span class="row">${f(x.foto, 'Foto')}${admin() && !x.batal ? `<button class="btn sm alt" data-klik="kembaliBatal" data-id="${E(x.id)}">Batalkan</button>` : ''}</span></div>`; }).join('')}` : ''}
    ${l.pesan.length ? `<details style="margin-top:14px"><summary>Pesan WA (${l.pesan.length})</summary>${l.pesan.map(w => `<div class="wa">${E(w.isi)}\n\n<small>${waktu(w.waktu)}: ${E(w.status)}${w.galat ? ', ' + E(w.galat) : ''}</small></div>`).join('')}</details>` : ''}
    ${s ? `<h3 style="margin:16px 0 8px">Foto barang saat diserahkan</h3>${kotakFoto('keluar', 'Foto barang')}` : ''}
    <div class="bye">${s ? '<button class="btn alt" data-klik="batal">Batalkan</button>' : ''}${s || k ? '<button class="btn alt" data-klik="tanggal">Ubah tanggal</button>' : ''}${k && l.wa ? '<button class="btn alt" data-klik="ingat">Ingatkan WA</button>' : ''}${l.utang && admin() ? '<button class="btn alt" data-klik="beres">Bereskan tanggungan</button>' : ''}<button class="btn alt" data-klik="tutup">Tutup</button>${s ? `<button class="btn" data-klik="serah" ${FOTO.keluar ? '' : 'disabled'}>Serahkan barang</button>` : ''}${k ? '<button class="btn" data-klik="terima">Terima kembali</button>' : ''}</div>`);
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
  const d = t.dataset, n = () => Math.floor(Number(t.value.replace(/\D/g, '')) || 0);
  if (d.f && D) { D[d.f] = t.value; if (d.f === 'pj' && D.jenis === 'pmb') { const s = DATA.pinjam[1].staf.find(x => x.nama === t.value); if (s && s.wa && !D.wa) { D.wa = s.wa; const w = $('#f-wa'); if (w) w.value = s.wa; } } peringatan(); }
  if (d.num === 'cart') aturCart(d.k, n(), t);
  if (d.num === 'ret') aturRet(d.k, n(), t);
  if (t.id === 'ket' && RET) RET.ket = t.value;
  if (d.h) { AUD.c[d.h] = t.value.trim(); if (!AUD.c[d.h]) delete AUD.c[d.h]; simpanAud(); const B = brgSemua(), p = $('#ap'); if (p) p.style.width = B.filter(b => AUD.c[AUD.g + '|b|' + b.id]).length / B.length * 100 + '%'; }
  if (d.l && LAP) { LAP[d.l] = t.value; if (d.l === 'jenis') { LAP.d = null; gambar(); } }
}
const segarDetail = async () => { RINCI = (await panggil('pinjam.detail', { id: RINCI.id })).data; };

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
  gudang(d) { D.g = d.v; gambar(); },
  plong() {
    const K = brgSemua().filter(b => KAKI.test(b.nama)), saat = D;
    form('Hitung per plong', [['jenis', 'Jenis', '', [['', 'Scaffolding'], ...K.map(b => [b.id, 'Panggung, ' + b.nama.toLowerCase()])]], ['n', 'Berapa plong', '', 'angka']], async v => {
      const n = Number(v.n); if (!(n > 0 && n <= 1000)) throw new Error('Isi 1 sampai 1000 plong.');
      if (D === saat) { tambahPlong(v.jenis ? 'panggung' : 'scaffolding', n, K.find(b => b.id === v.jenis)); if (KINI === 'pinjam') gambar(); }
      return { message: 'Masuk keranjang. Periksa yang masih kurang.' };
    }, 'Hitung');
  },
  hapusPlong() { D.perlu = {}; gambar(); toast('Hitungan dihapus. Isi keranjang tetap.'); },
  langkah(d) {
    const v = +d.v, balik = (t, k) => { if (D.step) { D.step = 0; gambar(); } toast(t, true); const e = k && $('#f-' + k); if (e) e.focus(); };
    if (v > 0) {
      const pm = D.jenis === 'pmb', k = (pm ? ['pj', 'acara', 'mulai', 'kembali'] : ['nama', 'acara', 'pj', 'wa', 'mulai', 'kembali']).find(x => !String(D[x]).trim());
      if (!pm && !FOTO.surat) return balik('Foto surat dulu.');
      if (k) return balik('Lengkapi data peminjam dulu.', k);
      const w = D.wa.replace(/\D/g, '').replace(/^(0|62)?/, '62'); if (D.wa.trim() && !/^628\d{7,12}$/.test(w)) return balik('Nomor WA tidak valid. Contoh: 081234567890.', 'wa');
      if (D.kembali < D.mulai || D.kembali < hariIni()) return balik('Tanggal kembali terlalu awal.', 'kembali');
      if (!pm && D.mulai <= hariIni() && !D.alasan.trim()) return balik('Tulis alasan pengajuan mendadak.', 'alasan');
      if (v === 2 && !isiCart().length) { toast('Pilih barang dulu.', true); if (D.step === 1) return; D.step = 1; return gambar(true); }
    }
    D.step = v; hapusFoto(D.jenis === 'pmb' && v < 2 ? 'keluar' : ''); gambar(true);
  },
  cart(d, el) { const lama = D.cart[d.k] || 0, n = lama + Number(d.d), f = n > lama ? terbang(el) : () => { }; if (!aturCart(d.k, n)) return; if (!D.cart[d.k]) delete D.cart[d.k]; gambar(); if ((D.cart[d.k] || 0) > lama) f(); },
  async ai(d, btn) {
    const f = FOTO.surat, saat = D; if (!f || btn.disabled) return; btn.disabled = true; $('#surat').classList.add('scan');
    try {
      const b64 = await new Promise((r, x) => { const R = new FileReader(); R.onload = () => r(R.result.split(',')[1]); R.onerror = x; R.readAsDataURL(f.blob); });
      const r = await panggilGas('ai.surat', { gambar: b64 });
      if (D !== saat || FOTO.surat !== f) return;
      pakaiAi(r.data || {}); if (KINI === 'pinjam') gambar(); toast('Surat terbaca. Mohon diperiksa.');
    } catch (x) { if (x.code === 'AUTH') return galat(x); toast('AI gagal membaca: ' + x.message + ' Silakan isi sendiri.', true); if ($('#surat')) $('#surat').classList.remove('scan'); btn.disabled = false; }
  },
  async simpanPinjam(d, btn) {
    const pm = D.jenis === 'pmb', saat = D; if (pm && !FOTO.keluar) return toast('Ambil foto barang dulu.', true);
    const r = await simpan(btn, 'pinjam.simpan', async () => ({ jenis: saat.jenis, nama: saat.nama, pj: saat.pj, wa: saat.wa, acara: saat.acara, mulai: saat.mulai, kembali: saat.kembali, alasan: saat.mulai <= hariIni() ? saat.alasan : '', bantuan: pm ? '' : saat.bantuan, isi: isiCart(), [pm ? 'foto' : 'surat']: await unggah(pm ? 'keluar' : 'surat') }));
    if (!r) return; D = null; hapusFoto('surat'); hapusFoto('keluar'); buka('beranda'); if (pm) sukses(r.data, r.message); else toast(r.message);
  },
  /* rincian */
  async detail(d) { try { hapusFoto('keluar'); hapusFoto('kembali'); RINCI = { id: d.id }; await segarDetail(); gambarDetail(); } catch (x) { galat(x); } },
  async detailLagi() { RET = null; gambarDetail(); },
  batal() { const l = RINCI; form('Batalkan peminjaman ' + l.nama + '?', [['alasan', 'Alasan', '']], (v, op) => panggil('pinjam.batal', { id: l.id, ...v }, { tulis: 1, op }), 'Ya, batalkan'); },
  tanggal() { const l = RINCI; form('Ubah tanggal kembali', [['kembali', 'Harus kembali', l.kembali, 'tanggal'], ['alasan', 'Alasan', '']], (v, op) => panggil('pinjam.tanggal', { id: l.id, ...v }, { tulis: 1, op })); },
  async ingat(d, btn) { const r = await simpan(btn, 'wa.ingat', async () => ({ id: RINCI.id })); if (r) { tutup(); toast(r.message); } },
  async serah(d, btn) { const l = RINCI, r = await simpan(btn, 'pinjam.serah', async () => ({ id: l.id, foto: await unggah('keluar') })); if (!r) return; hapusFoto('keluar'); sukses(r.data, r.message); buka(KINI); },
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
    const b = d.id ? DATA.barang[0].find(x => x.id === d.id) : { satuan: 'buah' };
    form(b.id ? 'Ubah barang' : 'Tambah jenis barang', [['nama', 'Nama barang', b.nama], ['kelompok', 'Kelompok', b.kelompok], ['satuan', 'Satuan', b.satuan], ['letak', 'Letak di gudang (boleh kosong)', b.letak, 'opsi'], ...(b.id ? [['aktif', 'Status', b.aktif ? 'ya' : 'tidak', [['ya', 'Dipakai'], ['tidak', 'Nonaktif']]]] : [])], (v, op) => panggil('barang.simpan', { ...v, id: b.id }, { tulis: 1, op }));
  },
  fotoBarang(d) {
    const b = DATA.barang[0].find(x => x.id === d.id);
    pilihFoto('barang', async () => { try { toast('Mengunggah foto…'); const p = { id: b.id, nama: b.nama, kelompok: b.kelompok, satuan: b.satuan, letak: b.letak, aktif: b.aktif ? 'ya' : 'tidak', foto: await unggah('barang') }; await panggil('barang.simpan', p, { tulis: 1, op: nomorOp('fotoBarang', p) }); hapusFoto('barang'); tutup(); toast('Foto disimpan.'); buka(KINI); } catch (x) { galat(x); } });
  },
  /* audit */
  audG(d) { AUD.g = d.v; simpanAud(); gambar(); },
  async simpanAudit(d, btn) {
    const B = brgSemua(), g = AUD.g, v = (x, b) => AUD.c[g + '|' + x + '|' + b.id] ?? '', s = B.find(b => !/^\d{1,5}$/.test(v('b', b)) || !/^\d{0,5}$/.test(v('r', b)));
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
      if (!window.XLSX) await new Promise((r, x) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js'; s.onload = r; s.onerror = () => x(new Error('Gagal memuat pembuat Excel. Periksa jaringan.')); document.head.append(s); });
      const w = XLSX.utils.book_new(), h = XLSX.utils.aoa_to_sheet([L.d.kolom, ...L.d.baris]); h['!cols'] = L.d.kolom.map((k, i) => ({ wch: Math.min(40, Math.max(k.length, ...L.d.baris.slice(0, 200).map(r => String(r[i] ?? '').length)) + 2) }));
      XLSX.utils.book_append_sheet(w, h, L.jenis); XLSX.writeFile(w, `Gudang PMB - ${L.jenis} ${hariIni()}.xlsx`);
    } catch (x) { galat(x); } btn.disabled = false;
  },
  akunForm(d) {
    const a = d.id && DATA.akun[0].find(x => x.id === d.id);
    form(a ? 'Ubah akun ' + a.username : 'Tambah akun', [...(a ? [] : [['username', 'Username (huruf kecil, tanpa spasi)', '']]), ['nama', 'Nama', a && a.nama], ['peran', 'Peran', a ? a.peran : 'staf', [['staf', 'Staf'], ['superadmin', 'Admin']]], ['status', 'Status', a ? a.status : 'Aktif', [['Aktif', 'Aktif'], ['Nonaktif', 'Nonaktif']]], ['password', a ? 'Password baru (kosong = tetap)' : 'Password (minimal 8)', '', a ? 'sandiopsi' : 'sandi']], v => panggilGas('akun.simpan', { ...v, username: a ? a.username : v.username, baru: !a }));
  },
  aturForm() { const a = DATA.atur[0]; form('Pengaturan WA', [['wa_aktif', 'Kirim WA', a.wa_aktif, [['ya', 'Aktif'], ['tidak', 'Dimatikan']]], ['wa_jam', 'Jam pengingat (0 sampai 20)', a.wa_jam, 'angka'], ['wa_penutup', 'Penutup pesan', a.wa_penutup, 'opsi']], (v, op) => panggil('atur.simpan', v, { tulis: 1, op })); },
  async waUlang(d, btn) { const r = await simpan(btn, 'wa.ulang', async () => ({ id: d.id })); if (r) { toast(r.message); buka(KINI); } }
};
try { const a = JSON.parse(localStorage.getItem('gpmb-audit')); if (a && a.c && GUD.includes(a.g)) AUD = a; } catch (e) { }
