/* Alat hitung kebutuhan scaffolding dan panggung (pemilik, 12 Des 2026).
   Dipakai di aplikasi (Pilih barang / Ambil barang) dan di contoh artifact.
   Scaffolding: 1 set = 2 main frame (shock sudah dilas) + 2 cross X; tiap cross X berbentuk X (dua batang), satu di depan satu di belakang.
     Ke samping berbagi main frame: (set + 1) x tingkat. Cross = 2 x set x tingkat. Panjang = 1,8 m per set, tinggi 1,9 m per tingkat, lebar 1,2 m.
   Panggung (denah DWG): 1 plong = 2,44 x 2,44 m, 10 jari-jari + 2 multipleks. Angka 1 = rangka pinggir, 2 = sambungan; Hijau di tengah plong;
     kaki 1 m / 1,5 m terpisah, di sudut plong. 40 cm maksimal 2 x 1 plong, 60 cm maksimal 4,5 x 2 plong (ada rangka setengah), 1 m dan 1,5 m bebas. */
const HitungAlat = (() => {
  const JENIS = { a40: 'Tinggi 40 cm', a60: 'Tinggi 60 cm', u1: 'Tinggi 1 m', u15: 'Tinggi 1,5 m' };
  const BATAS = { a40: { c: 2, r: 1 }, a60: { c: 4.5, r: 2 }, u1: { c: 30, r: 20 }, u15: { c: 30, r: 20 } };
  /* kunci, nama barang (daftar 11 Des 2026), warna, pola nama di database */
  const BRG = [
    ['Scaffolding'], ['mf', 'Scaffolding + Shock (Main Frame)', 'S', n => /main ?frame/.test(n)], ['cr', 'Cross X Scaffolding (Slempang)', 'C', n => /cross|sle?mpang/.test(n)],
    ['Panggung 40 cm'], ['b40', 'Panggung Rigging 40 (Bulat 1 dan 2)', 'Y', n => /40/.test(n) && /bulat/.test(n)], ['k40a', 'Panggung Rigging + Kaki 40 (Kotak 1)', 'O', n => /40/.test(n) && /kotak 1/.test(n)], ['k40b', 'Panggung Rigging + Kaki 40 (Kotak 2)', 'R', n => /40/.test(n) && /kotak 2/.test(n) && !/hijau/.test(n)],
    ['Panggung 60 cm'], ['b60a', 'Panggung Rigging 60 (Bulat 1)', 'Y', n => /60/.test(n) && /bulat 1/.test(n)], ['b60b', 'Panggung Rigging 60 (Bulat 2)', 'B', n => /60/.test(n) && /bulat 2/.test(n)], ['s60', 'Panggung Rigging 60 Setengah', 'P', n => /60/.test(n) && /setengah/.test(n)],
    ['k60a2', 'Panggung Rigging + Kaki 2 60 (Kotak 1)', 'O', n => /kaki 2/.test(n) && /60/.test(n) && /kotak 1/.test(n)], ['k60a1', 'Panggung Rigging + Kaki 1 60 (Kotak 1)', 'O', n => /kaki 1 /.test(n) && /60/.test(n) && /kotak 1/.test(n)],
    ['k60b2', 'Panggung Rigging + Kaki 2 60 (Kotak 2)', 'R', n => /kaki 2/.test(n) && /60/.test(n) && /kotak 2/.test(n)], ['k60b1', 'Panggung Rigging + Kaki 1 60 (Kotak 2)', 'M', n => /kaki 1 /.test(n) && /60/.test(n) && /kotak 2/.test(n)],
    ['Khusus 40 cm dan 60 cm'], ['hk', 'Panggung Rigging Hijau Khusus (Kotak 2)', 'G', n => /hijau khusus/.test(n)],
    ['Panggung umum 1 m dan 1,5 m'], ['ua', 'Panggung Rigging Umum Abu (Bulat 1)', 'Y', n => /umum abu/.test(n) && /bulat 1/.test(n)], ['ub', 'Panggung Rigging Umum Abu (Bulat 2)', 'B', n => /umum abu/.test(n) && /bulat 2/.test(n)],
    ['uk1', 'Panggung Rigging Umum Abu (Kotak 1)', 'O', n => /umum abu/.test(n) && /kotak 1/.test(n)], ['uk2', 'Panggung Rigging Umum Abu (Kotak 2)', 'R', n => /umum abu/.test(n) && /kotak 2/.test(n)], ['uh', 'Panggung Rigging Umum Hijau (Kotak 2)', 'G', n => /umum hijau/.test(n)],
    ['kk1', 'Kaki panggung 1 m', 'K', n => /^kaki panggung 1 ?m/.test(n)], ['kk15', 'Kaki panggung 1,5 m', 'K', n => /^kaki panggung 1[,.]5/.test(n)],
    ['Semua panggung'], ['jari', 'Jari Jari Panggung', 'J', n => /jari/.test(n)], ['multi', 'Multi Panggung 19 mm', 'W', n => /multi/.test(n)]
  ];
  const ITEM = BRG.filter(b => b.length > 1);
  const ang = n => String(Math.round(n * 100) / 100).replace('.', ',');
  const nomor = (v, a, b, d) => { v = Number(v); return Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d; };

  /* Keadaan dari luar (database / localStorage) dibersihkan: hanya angka dan jenis yang dikenal */
  function bersih(k) {
    k = k && typeof k === 'object' ? k : {};
    const sc = k.sc && Array.isArray(k.sc.titik) ? k.sc : { titik: [{ w: 0, h: 1 }] }, pg = k.pg && Array.isArray(k.pg.st) ? k.pg : { st: [] };
    const titik = sc.titik.slice(0, 30).map(t => ({ w: Math.round(nomor(t && t.w, 0, 20, 1)), h: Math.round(nomor(t && t.h, 1, 20, 1)) }));
    let n = 1; const st = pg.st.slice(0, 40).filter(s => s && JENIS[s.t]).map(s => { const B = BATAS[s.t], c = s.t === 'a60' ? Math.round(nomor(s.c, .5, B.c, 1) * 2) / 2 : Math.round(nomor(s.c, 1, B.c, 1)); return { id: n++, t: s.t, x: Math.round(nomor(s.x, 0, 60, 0) * 2) / 2, y: Math.round(nomor(s.y, .5, 60, .5) * 2) / 2, c, r: Math.round(nomor(s.r, 1, B.r, 1)) }; });
    return { tab: k.tab === 'pg' ? 'pg' : 'sc', sc: { titik: titik.length ? titik : [{ w: 0, h: 1 }], pilih: 0 }, pg: { t: JENIS[pg.t] ? pg.t : 'a60', st, sel: null, n } };
  }

  const butuhTitik = t => ({ mf: t.w ? (t.w + 1) * t.h : 0, cr: 2 * t.w * t.h });
  function hitungPanggung(s) {
    const full = Math.floor(s.c), half = s.c - full > 0 ? 1 : 0, cols = full + half, R = s.r, o = {};
    const tam = (k, n) => { if (n > 0) o[k] = (o[k] || 0) + n; };
    const luar = 2 * full, dalam = (R - 1) * full, ujung = 2 * R, sambung = (cols - 1) * R, hijau = full * R;
    if (s.t === 'a40') { tam('b40', luar + dalam); tam('k40a', ujung); tam('k40b', sambung); tam('hk', hijau); }
    else if (s.t === 'a60') { const r2 = Math.ceil(R / 2), r1 = Math.floor(R / 2); tam('b60a', luar); tam('b60b', dalam); tam('s60', (R + 1) * half); tam('k60a2', 2 * r2); tam('k60a1', 2 * r1); tam('k60b2', (cols - 1) * r2); tam('k60b1', (cols - 1) * r1); tam('hk', hijau); }
    else { tam('ua', luar); tam('ub', dalam); tam('uk1', ujung); tam('uk2', sambung); tam('uh', hijau); tam(s.t === 'u1' ? 'kk1' : 'kk15', (R + 1) * (cols + 1)); }
    tam('jari', 10 * full * R + 5 * half * R); tam('multi', 2 * full * R + half * R);
    return o;
  }
  function butuh(k, pakaiSc, pakaiPg) {
    const o = {}, tam = (a, n) => { if (n > 0) o[a] = (o[a] || 0) + n; };
    if (pakaiSc) k.sc.titik.forEach(t => { const n = butuhTitik(t); tam('mf', n.mf); tam('cr', n.cr); });
    if (pakaiPg) k.pg.st.forEach(s => { for (const [a, n] of Object.entries(hitungPanggung(s))) tam(a, n); });
    return o;
  }

  function garisSc(t) {
    const L = [], DX = 1.8, DY = 1.2, DZ = 1.9, w = Math.max(1, t.w);
    for (let k = 0; k < t.h; k++) {
      const z = k * DZ, atas = k === t.h - 1 ? .12 : 0;
      for (let i = 0; i <= (t.w ? w : 0); i++) {
        const x = i * DX, id = `f${i}-${k}`, a = (n, p, r) => L.push({ id: id + n, k: 'mf', a: p, b: r });
        a('a', [x, 0, z], [x, 0, z + DZ + atas]); a('b', [x, DY, z], [x, DY, z + DZ + atas]); a('c', [x, 0, z + 1.78], [x, DY, z + 1.78]); a('d', [x, 0, z + 1.6], [x, DY, z + 1.6]);
        a('e', [x, .22, z + .12], [x, .22, z + 1.6]); a('f', [x, DY - .22, z + .12], [x, DY - .22, z + 1.6]);
        for (const r of [.45, .9, 1.3]) { a('g' + r, [x, 0, z + r], [x, .22, z + r]); a('h' + r, [x, DY - .22, z + r], [x, DY, z + r]); }
      }
      for (let i = 0; i < t.w; i++) {
        const x = i * DX;
        for (const [y, s] of [[0, 'd'], [DY, 'b']]) { L.push({ id: `c${i}-${k}${s}1`, k: 'cr', a: [x, y, z + 1.45], b: [x + DX, y, z + .3] }); L.push({ id: `c${i}-${k}${s}2`, k: 'cr', a: [x, y, z + .3], b: [x + DX, y, z + 1.45] }); }
      }
    }
    return L;
  }
  function svgStage(s, S, w) {
    const full = Math.floor(s.c), half = s.c - full > 0 ? 1 : 0, cols = full + half, X = s.x * S, Y = s.y * S, W = s.c * S, H = s.r * S, g = 1.5, tb = Math.max(3, S / 12), xs = [0];
    if (half) xs.push(.5); for (let i = 0; i < full; i++) xs.push(xs[xs.length - 1] + 1);
    let h = el('rect', { x: X, y: Y, width: W, height: H, fill: w('W'), rx: 2 });
    for (let i = 0; i < s.r; i++) for (let c = 0; c < cols; c++) { const a = xs[c], b = xs[c + 1], sg = b - a === 1 ? [[a, a + .5], [a + .5, b]] : [[a, b]];
      for (const [p, r] of sg) for (const f of [.07, .29, .5, .71, .93]) h += el('line', { x1: X + p * S + 4, x2: X + r * S - 4, y1: Y + (i + f) * S, y2: Y + (i + f) * S, stroke: w('J'), 'stroke-width': 1 }); }
    for (let j = 0; j <= s.r; j++) for (let c = 0; c < cols; c++) { const a = xs[c], b = xs[c + 1], wn = b - a < 1 ? w('P') : (j === 0 || j === s.r || s.t === 'a40') ? w('Y') : w('B');
      h += el('line', { x1: X + a * S + g, x2: X + b * S - g, y1: Y + j * S, y2: Y + j * S, stroke: wn, 'stroke-width': tb, 'stroke-linecap': 'round' }); }
    for (let i = 0; i < s.r; i++) {
      xs.forEach((a, c) => { const wn = c === 0 || c === cols ? w('O') : (s.t === 'a60' && i % 2 === 1) ? w('M') : w('R'); h += el('line', { x1: X + a * S, x2: X + a * S, y1: Y + i * S + g, y2: Y + (i + 1) * S - g, stroke: wn, 'stroke-width': tb, 'stroke-linecap': 'round' }); });
      for (let c = 0; c < cols; c++) if (xs[c + 1] - xs[c] === 1) h += el('line', { x1: X + (xs[c] + .5) * S, x2: X + (xs[c] + .5) * S, y1: Y + i * S + g, y2: Y + (i + 1) * S - g, stroke: w('G'), 'stroke-width': tb * .8, 'stroke-linecap': 'round' });
    }
    if (s.t === 'u1' || s.t === 'u15') for (let j = 0; j <= s.r; j++) xs.forEach(a => { h += el('circle', { cx: X + a * S, cy: Y + j * S, r: Math.max(3, S / 10), fill: w('K') }); });
    h += el('text', { class: 'lbl', x: X, y: Y - (s.t === 'u1' || s.t === 'u15' ? Math.max(3, S / 10) + 6 : 7) }, `${JENIS[s.t].replace('Tinggi ', '')} · ${ang(s.c)} × ${s.r} plong`);
    return h;
  }
  const el = (n, a, t) => `<${n} ${Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ')}>${t || ''}</${n}>`;
  /* --- gambar diam untuk lembar cetak (warna tetap, tanpa variabel CSS) --- */
  const WARNA = { Y: '#e2a50f', B: '#2f5bea', O: '#c8641e', R: '#e0312b', M: '#c93bc9', G: '#13994f', P: '#7a3596', J: '#9aa39e', K: '#111', W: '#f3e6cc', S: '#3d5a52', C: '#0a7a55' };
  function cetakPanggung(k, lebarPx) {
    const st = k.pg.st; if (!st.length) return '';
    const x0 = Math.min(...st.map(s => s.x)), y0 = Math.min(...st.map(s => s.y)) - .45, x1 = Math.max(...st.map(s => s.x + s.c)), y1 = Math.max(...st.map(s => s.y + s.r));
    const S = Math.min(120, lebarPx / (x1 - x0 + .4)), w = (x1 - x0 + .4) * S, h = (y1 - y0 + .3) * S;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w.toFixed(0)}" height="${h.toFixed(0)}" viewBox="${((x0 - .2) * S).toFixed(1)} ${(y0 * S).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" style="font:600 11px Palatino Linotype,serif">${st.map(s => svgStage(s, S, v => WARNA[v])).join('')}</svg>`;
  }
  function cetakScaffolding(t, lebarPx, tinggiPx) {
    if (!t.w) return '';
    const L = garisSc(t), a = 32 * Math.PI / 180, b = 26 * Math.PI / 180, cy = Math.cos(a), sy = Math.sin(a), sp = Math.sin(b), cp = Math.cos(b);
    const pr = p => { const x = p[0], y = p[1], xr = x * cy - y * sy, yr = x * sy + y * cy; return [xr, -p[2] * cp + yr * sp, yr]; };
    const P = L.map(l => ({ l, a: pr(l.a), b: pr(l.b) })), xs = P.flatMap(p => [p.a[0], p.b[0]]), ys = P.flatMap(p => [p.a[1], p.b[1]]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), s = Math.min((lebarPx - 20) / (x1 - x0), (tinggiPx - 30) / (y1 - y0)), ox = 10 - x0 * s, oy = 10 - y0 * s;
        return `<svg xmlns="http://www.w3.org/2000/svg" width="${lebarPx}" height="${tinggiPx}" viewBox="0 0 ${lebarPx} ${tinggiPx}" style="font:600 11px Palatino Linotype,serif">${P.map(({ l, a, b }) => `<line x1="${(ox + a[0] * s).toFixed(1)}" y1="${(oy + a[1] * s).toFixed(1)}" x2="${(ox + b[0] * s).toFixed(1)}" y2="${(oy + b[1] * s).toFixed(1)}" stroke="${l.k === 'cr' ? WARNA.C : WARNA.S}" stroke-width="${l.k === 'cr' ? 1.4 : 1.2}" stroke-linecap="round"/>`).join('')}<text x="${lebarPx / 2}" y="${tinggiPx - 6}" text-anchor="middle" fill="#333">panjang ${ang(t.w * 1.8)} m</text></svg>`;
  }
  const CSS = `.hg{--Y:#e2a50f;--B:#2f5bea;--O:#c8641e;--R:#e0312b;--M:#c93bc9;--G:#13994f;--P:#7a3596;--S:var(--steel-ink,#4f6f66);--C:var(--go,#087a57);--J:#8a958f;--K:var(--ink,#111);--W:#d9b98066;--dot:color-mix(in srgb,var(--ink,#08382d) 25%,transparent)}
.hg *{box-sizing:border-box;min-width:0}.hg button{cursor:pointer;min-height:44px;border-radius:12px;padding:0 14px;background:var(--hgb,#fff);border:1px solid var(--line,#0b4a3926);font:inherit;font-weight:700;color:inherit}
.hg button.on,.hg button.go{background:var(--go,#087a57);color:var(--goin,#fff);border-color:transparent}.hg button:focus-visible,.hg input:focus-visible,.hg select:focus-visible{outline:3px solid var(--go,#087a57);outline-offset:2px}
.hg input,.hg select{min-height:44px;border-radius:12px;border:1px solid var(--line,#0b4a3926);background:var(--hgb,#fff);padding:0 10px;font:inherit;font-size:16px;color:inherit}
.hg h2{font-size:19px;margin:0}.hg .tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}.hg .grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:16px;align-items:start}
@media(max-width:900px){.hg .grid{grid-template-columns:minmax(0,1fr)}}.hg .pan{background:var(--hgb,#fff);border:1px solid var(--line,#0b4a3926);border-radius:18px;padding:14px}
.hg .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.hg .x{flex:1}.hg .mut{color:var(--mut,#3d6459);font-size:14px}
.hg .fig{position:relative;padding:0;overflow:hidden}.hg .iso{display:block;width:100%;height:min(56vh,480px);touch-action:pan-y pinch-zoom}@media(pointer:coarse){.hg .iso{height:min(40vh,360px)}}.hg .iso line{stroke-linecap:round}
.hg .iso .mf{stroke:var(--S)}.hg .iso .cr{stroke:var(--C)}.hg .iso .baru{stroke-dasharray:1;stroke-dashoffset:1;animation:hgg .7s ease-out forwards}.hg .iso text{fill:var(--mut,#3d6459);font-size:13px;font-weight:700}
@keyframes hgg{to{stroke-dashoffset:0}}.hg .cap{position:absolute;left:12px;top:10px;right:12px;display:flex;gap:6px;flex-wrap:wrap;pointer-events:none}
.hg .cap b{background:var(--hgb,#fff);border:1px solid var(--line,#0b4a3926);border-radius:999px;padding:3px 11px;font-size:13px}
.hg .titik{display:grid;gap:8px;margin-top:10px}.hg .tk,.hg .it{border:1px solid var(--line,#0b4a3926);border-radius:14px;padding:10px;display:grid;gap:8px;cursor:pointer}.hg .sel{border-color:var(--go,#087a57);box-shadow:0 0 0 2px var(--go,#087a57) inset}
.hg .tk h3{margin:0;font-size:16px}.hg .step{display:flex;align-items:center;gap:6px}.hg .step button{width:44px;padding:0;font-size:20px}.hg .step output{min-width:30px;text-align:center;font-weight:800;font-size:18px}.hg .step span{font-size:14px;color:var(--mut,#3d6459)}
.hg .chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.hg .chips button{min-height:40px;font-size:14px;padding:0 11px}
.hg .big{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}.hg .big div{border-radius:14px;padding:10px;background:color-mix(in srgb,var(--go,#087a57) 9%,transparent)}
.hg .big strong{display:block;font-size:36px;line-height:1;font-weight:800}.hg .bar{height:7px;border-radius:9px;background:var(--line,#0b4a3926);margin-top:6px;overflow:hidden}.hg .bar i{display:block;height:100%;background:var(--go,#087a57)}
.hg .kurang{color:var(--red,#b3261e)!important}.hg .bar.kurang i{background:var(--red,#b3261e)}
.hg .board{overflow-x:auto;border-radius:14px;background:var(--hgb,#fff);border:1px solid var(--line,#0b4a3926)}.hg .papan{display:block;touch-action:pan-y pinch-zoom;user-select:none}.hg .papan .st{touch-action:none}.hg .papan .st{cursor:move}.hg .papan .lbl{font-size:12px;font-weight:700;fill:var(--ink,#08382d)}.hg .papan .h{cursor:nwse-resize}
.hg .tool{display:flex;gap:8px;flex-wrap:wrap;align-items:end;margin-bottom:10px}.hg .tool label{display:grid;gap:3px;font-size:13px;color:var(--mut,#3d6459)}.hg .tool input{width:90px}
.hg .list{display:grid;gap:8px;margin:8px 0 14px}.hg table{width:100%;border-collapse:collapse;font-size:14px}.hg th,.hg td{padding:6px 5px;border-bottom:1px solid var(--line,#0b4a3926);text-align:right}.hg th:first-child,.hg td:first-child{text-align:left}
.hg td.n{display:flex;gap:8px;align-items:center}.hg .sw{width:18px;height:6px;border-radius:3px;flex:none}.hg tr.nol td{opacity:.5}.hg tr.grp td{font-weight:800;border-bottom:0;padding-top:12px;opacity:1}.hg .note{font-size:13px;color:var(--mut,#3d6459);margin-top:8px}
@media(prefers-reduced-motion:reduce){.hg .iso .baru{animation:none;stroke-dashoffset:0}}`;

  /* root: elemen wadah. o: { keadaan, stok(kunci) -> angka atau null bila barang belum ada, ubah(keadaan), aksi: html tombol tambahan } */
  function pasang(root, o) {
    if (!document.getElementById('hg-css')) { const st = document.createElement('style'); st.id = 'hg-css'; st.textContent = CSS; document.head.appendChild(st); }
    const K = bersih(o.keadaan), q = s => root.querySelector(s), kurangi = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let riwayat = [], seret = null, digambar = new Set(), yaw = 32, pit = 26, tYaw = 32, tPit = 26, vY = 0, vP = 0, jalan = false, S = 44, KOL = 16;
    root.classList.add('hg');
    root.innerHTML = `<div class="tabs" role="tablist"><button data-tab="sc" role="tab">Scaffolding</button><button data-tab="pg" role="tab">Panggung</button></div>
<div data-v="sc"><div class="grid"><div class="pan fig"><svg class="iso" role="img" aria-label="Gambar scaffolding"></svg><div class="cap"></div></div><div class="pan">
<div class="row"><h2 class="x">Titik pemasangan</h2><button data-a="titik+">+ Titik</button></div>
<p class="mut" style="margin-top:6px">1 set = 2 main frame + 2 cross X (masing-masing berbentuk X, di depan dan belakang). Ke samping berbagi main frame; tiap set menambah panjang 1,8 m.</p>
<div class="chips" data-preset>${[['1 set', 1, 1], ['2 set ke samping', 2, 1], ['3 set ke samping', 3, 1], ['2 set ke atas', 1, 2], ['2 x 2 set', 2, 2]].map(p => `<button data-w="${p[1]}" data-h="${p[2]}">${p[0]}</button>`).join('')}</div>
<div class="titik"></div><div class="big"></div></div></div></div>
<div data-v="pg"><div class="tool"><div class="chips" data-jenis style="margin:0">${Object.entries(JENIS).map(([k, v]) => `<button data-j="${k}">${v}</button>`).join('')}</div>
<label>Panjang (plong)<input data-f="c" type="number" min="0.5" step="1" value="2" inputmode="decimal"></label><label>Lebar (plong)<input data-f="r" type="number" min="1" step="1" value="1" inputmode="numeric"></label>
<button class="go" data-a="tambah">Tambah</button><button data-a="undo">Urungkan</button></div><p class="mut" data-batas style="margin:-4px 0 10px"></p>
<div class="grid"><div><div class="board"><svg class="papan" role="img" aria-label="Kanvas panggung"></svg></div><p class="note">Tarik di kanvas untuk menggambar panggung (1 kotak = 1 plong, 2,44 x 2,44 m). Ketuk untuk memilih, geser untuk memindah, tarik bulatan sudut untuk mengubah ukuran.</p></div>
<div class="pan"><h2>Panggung yang digambar</h2><div class="list"></div></div></div></div>
<div class="pan" style="margin-top:16px"><div class="row"><h2 class="x">Kebutuhan barang</h2>${o.aksi || ''}</div><p class="mut" data-ringkas style="margin-top:4px"></p>
<table><thead><tr><th>Barang</th><th>Perlu</th><th>Stok</th><th>Sisa</th></tr></thead><tbody></tbody></table><button data-a="semua" style="margin-top:10px;width:100%"></button>
<p class="note">Panggung 40 cm: stok Bulat 1 dan Bulat 2 dijumlah, karena di denah keempatnya tertulis Bulat 1.</p></div>`;
    const iso = q('.iso'), papan = q('.papan');
    const simpan = () => { if (o.ubah) o.ubah(JSON.parse(JSON.stringify({ tab: K.tab, sc: { titik: K.sc.titik }, pg: { t: K.pg.t, st: K.pg.st } }))); };
    const catat = () => { riwayat.push(JSON.stringify(K.pg)); if (riwayat.length > 60) riwayat.shift(); };
    const keTab = t => { K.tab = t; root.querySelectorAll('[data-tab]').forEach(b => { b.classList.toggle('on', b.dataset.tab === t); b.setAttribute('aria-selected', b.dataset.tab === t); }); q('[data-v="sc"]').hidden = t !== 'sc'; q('[data-v="pg"]').hidden = t !== 'pg'; if (t === 'pg') ukur(); else gambarIso(); simpan(); };

    /* --- scaffolding --- */
    function gambarIso() {
      if (q('[data-v="sc"]').hidden) return;
      const t = K.sc.titik[K.sc.pilih] || K.sc.titik[0], L = garisSc(t), cy = Math.cos(yaw * Math.PI / 180), sy = Math.sin(yaw * Math.PI / 180), sp = Math.sin(pit * Math.PI / 180), cp = Math.cos(pit * Math.PI / 180), cx = Math.max(1, t.w) * .9;
      const pr = p => { const x = p[0] - cx, y = p[1] - .6, xr = x * cy - y * sy, yr = x * sy + y * cy; return [xr, -p[2] * cp + yr * sp, yr]; };
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      const P = L.map(l => { const a = pr(l.a), b = pr(l.b); for (const v of [a, b]) { x0 = Math.min(x0, v[0]); x1 = Math.max(x1, v[0]); y0 = Math.min(y0, v[1]); y1 = Math.max(y1, v[1]); } return { l, a, b }; });
      const w = iso.clientWidth || 600, h = iso.clientHeight || 400, s = Math.min((w - 70) / (x1 - x0 || 1), (h - 100) / (y1 - y0 || 1), 120), ox = w / 2 - (x0 + x1) / 2 * s, oy = h / 2 + 20 - (y0 + y1) / 2 * s;
      iso.setAttribute('viewBox', `0 0 ${w} ${h}`);
      const baru = new Set();
      let html = P.map(({ l, a, b }) => { const d = (a[2] + b[2]) / 2, op = .45 + .55 * Math.max(0, Math.min(1, .5 + d / 4)), nw = !digambar.has(l.id); baru.add(l.id);
        return `<line class="${l.k}${nw ? ' baru' : ''}" pathLength="1" x1="${(ox + a[0] * s).toFixed(1)}" y1="${(oy + a[1] * s).toFixed(1)}" x2="${(ox + b[0] * s).toFixed(1)}" y2="${(oy + b[1] * s).toFixed(1)}" stroke-width="${l.k === 'cr' ? 2.2 : 2}" opacity="${op.toFixed(2)}"/>`; }).join('');
      if (t.w) { const a = pr([0, 0, 0]), b = pr([t.w * 1.8, 0, 0]), u = pr([0, 0, 1.9 * t.h]); html += `<text x="${ox + (a[0] + b[0]) / 2 * s}" y="${oy + (a[1] + b[1]) / 2 * s + 24}" text-anchor="middle">panjang ${ang(t.w * 1.8)} m</text><text x="${ox + a[0] * s - 10}" y="${oy + (a[1] + u[1]) / 2 * s}" text-anchor="end">${ang(t.h * 1.9)} m</text>`; }
      iso.innerHTML = html; digambar = baru;
      const n = butuhTitik(t);
      q('.cap').innerHTML = `<b>Titik ${K.sc.pilih + 1}: ${t.w} set x ${t.h} tingkat</b><b>${ang(t.w * 1.8)} x 1,2 x ${ang(t.h * 1.9)} m</b><b>${n.mf} main frame</b><b style="color:var(--C)">${n.cr} cross X</b>`;
    }
    const pegas = () => {
      if (kurangi) { yaw = tYaw; pit = tPit; gambarIso(); jalan = false; return; }
      vY = (vY + (tYaw - yaw) * .08) * .82; vP = (vP + (tPit - pit) * .08) * .82; yaw += vY; pit += vP; gambarIso();
      if (Math.abs(vY) + Math.abs(vP) + Math.abs(tYaw - yaw) + Math.abs(tPit - pit) > .02 && root.isConnected) requestAnimationFrame(pegas); else jalan = false;
    };
    const dorong = () => { if (!jalan) { jalan = true; requestAnimationFrame(pegas); } };
    iso.addEventListener('pointermove', e => { const r = iso.getBoundingClientRect(); tYaw = 32 + ((e.clientX - r.left) / r.width - .5) * 40; tPit = 26 + ((e.clientY - r.top) / r.height - .5) * 16; dorong(); });
    iso.addEventListener('pointerleave', () => { tYaw = 32; tPit = 26; dorong(); });
    function ubahSc() {
      q('.titik').innerHTML = K.sc.titik.map((t, i) => { const n = butuhTitik(t); return `<div class="tk${i === K.sc.pilih ? ' sel' : ''}" data-i="${i}"><div class="row"><h3 class="x">Titik ${i + 1}</h3><span class="mut">${n.mf} main frame, ${n.cr} cross, panjang ${ang(t.w * 1.8)} m</span>${K.sc.titik.length > 1 ? `<button data-s="hapus">Hapus</button>` : ''}</div>
        <div class="row"><div class="step"><span>Ke samping</span><button data-s="w" data-d="-1" aria-label="Kurangi set ke samping">−</button><output>${t.w}</output><button data-s="w" data-d="1" aria-label="Tambah set ke samping">+</button><span>set</span></div>
        <div class="step"><span>Ke atas</span><button data-s="h" data-d="-1" aria-label="Kurangi tingkat">−</button><output>${t.h}</output><button data-s="h" data-d="1" aria-label="Tambah tingkat">+</button><span>tingkat</span></div></div></div>`; }).join('');
      const tot = butuh(K, true, false), kotak = (l, k) => { const n = tot[k] || 0, s = o.stok(k); return `<div><span class="mut">${l}</span><strong class="${s !== null && n > s ? 'kurang' : ''}">${n}</strong><span class="mut ${s !== null && n > s ? 'kurang' : ''}">${s === null ? 'belum ada di daftar barang' : n > s ? `kurang ${n - s} dari stok ${s}` : `dari stok ${s}`}</span><div class="bar ${s !== null && n > s ? 'kurang' : ''}"><i style="width:${s ? Math.min(100, n / s * 100) : 0}%"></i></div></div>`; };
      q('.big').innerHTML = kotak('Main frame + shock', 'mf') + kotak('Cross X', 'cr');
      gambarIso(); tabel(); simpan();
    }
    q('[data-preset]').onclick = e => { const b = e.target.closest('button'); if (!b) return; Object.assign(K.sc.titik[K.sc.pilih], { w: +b.dataset.w, h: +b.dataset.h }); ubahSc(); };
    q('.titik').onclick = e => {
      const b = e.target.closest('button'), c = e.target.closest('.tk'); if (!c) return; const i = +c.dataset.i;
      if (b && b.dataset.s === 'hapus') { K.sc.titik.splice(i, 1); K.sc.pilih = Math.min(K.sc.pilih, K.sc.titik.length - 1); return ubahSc(); }
      if (b && b.dataset.s) { const t = K.sc.titik[i]; t[b.dataset.s] = Math.max(b.dataset.s === 'w' ? 0 : 1, Math.min(20, t[b.dataset.s] + +b.dataset.d)); }
      K.sc.pilih = i; ubahSc();
    };

    /* --- panggung --- */
    const ukur = () => { const w = q('.board').clientWidth || 600; KOL = Math.max(8, Math.min(18, Math.floor(w / 46))); S = Math.floor(w / KOL); gambarPapan(); };
    function stage(s, pra) {
      const X = s.x * S, Y = s.y * S, W = s.c * S, H = s.r * S, h = svgStage(s, S, v => `var(--${v})`);
      if (pra) return `<g opacity=".55">${h}</g>`;
      const sel = K.pg.sel === s.id;
      return `<g class="st" data-id="${s.id}">${h}${sel ? el('rect', { x: X - 5, y: Y - 5, width: W + 10, height: H + 10, fill: 'none', stroke: 'var(--go,#087a57)', 'stroke-width': 2, 'stroke-dasharray': '6 4', rx: 6 }) + el('circle', { class: 'h', 'data-h': s.id, cx: X + W + 5, cy: Y + H + 5, r: 11, fill: 'var(--go,#087a57)', stroke: '#fff', 'stroke-width': 3 }) : ''}</g>`;
    }
    function gambarPapan() {
      const bar = Math.max(6, Math.ceil(K.pg.st.reduce((a, s) => Math.max(a, s.y + s.r + 1.5), 0))), kol = Math.max(KOL, Math.ceil(K.pg.st.reduce((a, s) => Math.max(a, s.x + s.c + 1), 0))), w = kol * S, h = bar * S;
      papan.setAttribute('width', w); papan.setAttribute('height', h); papan.setAttribute('viewBox', `0 0 ${w} ${h}`);
      papan.innerHTML = `<defs><pattern id="hgdt" width="${S / 2}" height="${S / 2}" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.1" fill="var(--dot)"/></pattern><pattern id="hgdt2" width="${S}" height="${S}" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="var(--dot)"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#hgdt)"/><rect width="${w}" height="${h}" fill="url(#hgdt2)" pointer-events="none"/>`
        + K.pg.st.map(s => stage(s)).join('') + (seret && seret.m === 'draw' && seret.s ? stage(seret.s, true) : '');
    }
    const batas = (s, c, r) => { const B = BATAS[s.t], m = s.t === 'a60' ? .5 : 1; s.c = Math.max(m, Math.min(B.c, s.t === 'a60' ? Math.round(c * 2) / 2 : Math.round(c))); s.r = Math.max(1, Math.min(B.r, Math.round(r))); };
    function ubahPg() {
      root.querySelectorAll('[data-j]').forEach(b => b.classList.toggle('on', b.dataset.j === K.pg.t));
      q('[data-f="c"]').step = K.pg.t === 'a60' ? '0.5' : '1';
      const B = BATAS[K.pg.t]; q('[data-batas]').textContent = K.pg.t === 'a40' ? 'Panggung 40 cm paling besar 2 x 1 plong (sesuai rangka yang ada).' : K.pg.t === 'a60' ? 'Panggung 60 cm paling besar 4,5 x 2 plong (sesuai rangka yang ada); boleh setengah plong.' : `${JENIS[K.pg.t]}: ukuran bebas, selama rangka dan kaki cukup.`;
      gambarPapan();
      q('.list').innerHTML = K.pg.st.length ? K.pg.st.map((s, i) => `<div class="it${K.pg.sel === s.id ? ' sel' : ''}" data-id="${s.id}"><div class="row"><b class="x">Panggung ${i + 1}</b><button data-s="hapus">Hapus</button></div><select data-s="jenis" aria-label="Jenis panggung ${i + 1}">${Object.entries(JENIS).map(([k, v]) => `<option value="${k}"${k === s.t ? ' selected' : ''}>${v}</option>`).join('')}</select>
        <div class="row"><div class="step"><span>Panjang</span><button data-s="c" data-d="-1" aria-label="Kurangi panjang">−</button><output>${ang(s.c)}</output><button data-s="c" data-d="1" aria-label="Tambah panjang">+</button></div><div class="step"><span>Lebar</span><button data-s="r" data-d="-1" aria-label="Kurangi lebar">−</button><output>${s.r}</output><button data-s="r" data-d="1" aria-label="Tambah lebar">+</button></div><span class="mut">${ang(s.c * 2.44)} × ${ang(s.r * 2.44)} m</span></div></div>`).join('') : '<p class="mut">Belum ada panggung. Tarik di kanvas atau isi ukuran lalu Tambah.</p>';
      tabel(); simpan();
    }
    const titikP = e => { const p = papan.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const v = p.matrixTransform(papan.getScreenCTM().inverse()); return [v.x / S, v.y / S]; };
    papan.addEventListener('pointerdown', e => {
      const [x, y] = titikP(e), h = e.target.closest('[data-h]'), g = e.target.closest('.st'); papan.setPointerCapture(e.pointerId);
      if (h) { const s = K.pg.st.find(s => s.id === +h.dataset.h); catat(); seret = { m: 'size', s, x, y, c: s.c, r: s.r }; }
      else if (g) { const s = K.pg.st.find(s => s.id === +g.dataset.id); K.pg.sel = s.id; catat(); seret = { m: 'move', s, x, y, ox: s.x, oy: s.y, gerak: false }; ubahPg(); }
      else { K.pg.sel = null; seret = { m: 'draw', x0: Math.floor(x * 2) / 2, y0: Math.floor(y * 2) / 2 }; gambarPapan(); }
    });
    papan.addEventListener('pointermove', e => {
      if (!seret) return; const [x, y] = titikP(e);
      if (seret.m === 'draw') { const s = { t: K.pg.t, c: 1, r: 1 }; batas(s, Math.abs(x - seret.x0), Math.abs(y - seret.y0)); s.x = x < seret.x0 ? seret.x0 - s.c : seret.x0; s.y = y < seret.y0 ? seret.y0 - s.r : seret.y0; seret.s = s; gambarPapan(); }
      else if (seret.m === 'move') { const s = seret.s; s.x = Math.max(0, Math.round((seret.ox + x - seret.x) * 2) / 2); s.y = Math.max(.5, Math.round((seret.oy + y - seret.y) * 2) / 2); seret.gerak = true; gambarPapan(); }
      else { batas(seret.s, seret.c + x - seret.x, seret.r + y - seret.y); ubahPg(); }
    });
    const lepas = () => {
      if (!seret) return;
      if (seret.m === 'draw' && seret.s) { catat(); const s = { id: K.pg.n++, ...seret.s }; s.y = Math.max(.5, s.y); s.x = Math.max(0, s.x); K.pg.st.push(s); K.pg.sel = s.id; }
      if (seret.m === 'move' && !seret.gerak) riwayat.pop();
      seret = null; ubahPg();
    };
    papan.addEventListener('pointerup', lepas); papan.addEventListener('pointercancel', () => { if (seret && seret.m === 'draw') { seret = null; return gambarPapan(); } lepas(); });
    q('.list').onclick = e => {
      const it = e.target.closest('.it'); if (!it) return; const s = K.pg.st.find(s => s.id === +it.dataset.id), b = e.target.closest('button');
      if (b && b.dataset.s === 'hapus') { catat(); K.pg.st = K.pg.st.filter(x => x !== s); K.pg.sel = null; return ubahPg(); }
      if (b && b.dataset.s) { catat(); const d = +b.dataset.d, m = s.t === 'a60' ? .5 : 1; if (b.dataset.s === 'c') batas(s, s.c + d * m, s.r); else batas(s, s.c, s.r + d); }
      K.pg.sel = s.id; ubahPg();
    };
    q('.list').onchange = e => { if (e.target.dataset.s !== 'jenis') return; const s = K.pg.st.find(s => s.id === +e.target.closest('.it').dataset.id); catat(); s.t = e.target.value; batas(s, s.c, s.r); ubahPg(); };
    root.addEventListener('keydown', e => {
      if (q('[data-v="pg"]').hidden || /INPUT|SELECT/.test(e.target.tagName)) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); }
      if (e.key === 'Delete' && K.pg.sel) { catat(); K.pg.st = K.pg.st.filter(s => s.id !== K.pg.sel); K.pg.sel = null; ubahPg(); }
    });
    const undo = () => { const s = riwayat.pop(); if (s) { K.pg = JSON.parse(s); ubahPg(); } };
    root.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || !root.contains(b)) return;
      if (b.dataset.tab) keTab(b.dataset.tab);
      else if (b.dataset.j) { K.pg.t = b.dataset.j; ubahPg(); }
      else if (b.dataset.a === 'titik+') { K.sc.titik.push({ w: 1, h: 1 }); K.sc.pilih = K.sc.titik.length - 1; ubahSc(); }
      else if (b.dataset.a === 'semua') { K.semua = !K.semua; tabel(); }
      else if (b.dataset.a === 'undo') undo();
      else if (b.dataset.a === 'tambah') { catat(); const s = { id: K.pg.n++, t: K.pg.t, x: .5, y: K.pg.st.reduce((a, s) => Math.max(a, s.y + s.r + 1), .5) }; batas(s, Number(q('[data-f="c"]').value) || 1, Number(q('[data-f="r"]').value) || 1); K.pg.st.push(s); K.pg.sel = s.id; ubahPg(); }
    });

    /* --- tabel kebutuhan (scaffolding + panggung) --- */
    function tabel() {
      const tot = butuh(K, true, true), kur = ITEM.filter(b => { const s = o.stok(b[0]); return (tot[b[0]] || 0) > (s || 0); });
      q('[data-ringkas]').innerHTML = !Object.keys(tot).length ? 'Belum ada yang dihitung.' : kur.length ? `<span class="kurang">Stok tidak cukup untuk ${kur.length} barang.</span>` : 'Semua barang cukup.';
      const semua = K.semua || !Object.keys(tot).length, grp = []; let g0 = null; for (const b of BRG) { if (b.length === 1) { g0 = [b, []]; grp.push(g0); } else if (semua || tot[b[0]]) g0[1].push(b); }
      q('[data-a="semua"]').textContent = semua && Object.keys(tot).length ? 'Sembunyikan barang yang tidak perlu' : 'Tampilkan semua barang dan stoknya'; q('[data-a="semua"]').hidden = !Object.keys(tot).length;
      q('tbody').innerHTML = grp.filter(x => x[1].length).flatMap(([h, L]) => [h, ...L]).map(b => { if (b.length === 1) return `<tr class="grp"><td colspan="4">${b[0]}</td></tr>`; const n = tot[b[0]] || 0, s = o.stok(b[0]), k = n > (s || 0);
        return `<tr class="${n ? '' : 'nol'}"><td class="n"><span class="sw" style="background:var(--${b[2]})"></span>${b[1].replace('Panggung Rigging ', '')}</td><td class="${k ? 'kurang' : ''}"><b>${n}</b></td><td>${s === null ? 'belum ada' : s}</td><td class="${k ? 'kurang' : ''}">${s === null ? '' : k ? 'kurang ' + (n - s) : s - n}</td></tr>`; }).join('');
    }
    const roI = new ResizeObserver(() => gambarIso()); roI.observe(iso);
    const roP = new ResizeObserver(() => { if (!q('[data-v="pg"]').hidden) ukur(); }); roP.observe(q('.board'));
    ubahSc(); ubahPg(); keTab(K.tab);
    return { butuh: () => butuh(K, true, true), keadaan: () => JSON.parse(JSON.stringify({ tab: K.tab, sc: { titik: K.sc.titik }, pg: { t: K.pg.t, st: K.pg.st } })) };
  }
  return { pasang, bersih, butuh: k => butuh(bersih(k), true, true), cetakPanggung, cetakScaffolding, WARNA, BRG, ITEM, JENIS, hitungPanggung, butuhTitik };
})();
