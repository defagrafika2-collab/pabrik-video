// Perender Pabrik Video: bertanya ke panel tiap 30 detik, merender kalau waktunya, lalu mengirim hasilnya.
const { chromium } = require('playwright-core'), fs = require('fs'), os = require('os'), path = require('path'), { spawn } = require('child_process');
const A = JSON.parse(fs.readFileSync(path.join(__dirname, 'setelan.json'), 'utf8')), FF = process.env.FFMPEG || require('ffmpeg-static');
const KERJA = path.join(__dirname, 'kerja'), FPS = 30, tidur = d => new Promise(r => setTimeout(r, d * 1000));
const catat = (...x) => { const b = `[${new Date().toLocaleString('id-ID')}] ${x.join(' ')}`; console.log(b); try { const f = path.join(__dirname, 'catatan.txt'); if (fs.existsSync(f) && fs.statSync(f).size > 1e6) fs.truncateSync(f); fs.appendFileSync(f, b + '\n') } catch {} };
class Batal extends Error {}
async function minta(jalur, o = {}) {
  const r = await fetch(A.alamat + jalur, { ...o, headers: { 'X-Kunci': A.kunci, ...(o.headers || {}) }, signal: AbortSignal.timeout(o.lama || 60000) });
  if (r.status == 410) throw new Batal();
  if (!r.ok) { const e = new Error(r.status == 401 ? 'Kunci tidak cocok. Unduh ulang aplikasi komputer dari panel.' : `panel menjawab ${r.status}`); e.status = r.status; throw e }
  return r;
}
// Chrome atau Edge yang sudah ada di komputer; tidak perlu mengunduh browser.
async function buka() {
  const dasar = { headless: true, args: ['--ignore-gpu-blocklist', '--enable-gpu', '--enable-unsafe-swiftshader', ...(process.platform == 'win32' ? ['--use-angle=d3d11'] : []), ...(process.env.ARGS_BROWSER || '').split(' ').filter(Boolean)] };
  const coba = process.env.BROWSER ? [{ executablePath: process.env.BROWSER }] : [{ channel: 'chrome' }, { channel: 'msedge' }, { channel: 'chromium' }];
  for (const c of coba) try { return await chromium.launch({ ...dasar, ...c }) } catch (e) { if (process.env.BROWSER) throw e }
  throw new Error('Google Chrome atau Microsoft Edge tidak ditemukan');
}
const jalankan = (a) => new Promise((ok, no) => { const p = spawn(FF, a, { stdio: ['ignore', 'ignore', 'pipe'] }); let s = ''; p.stderr.on('data', d => s += d); p.on('error', no); p.on('close', k => k ? no(new Error('ffmpeg: ' + s.slice(-200))) : ok()) });
// Komputer tidak tidur selama merender (Windows).
function jaga() {
  if (process.platform != 'win32') return () => {};
  const p = spawn('powershell', ['-NoProfile', '-Command', `$t=Add-Type -PassThru -Name J -Namespace P -MemberDefinition '[DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint f);'; while(Get-Process -Id ${process.pid} -ErrorAction SilentlyContinue){[void]$t::SetThreadExecutionState([uint32]1); Start-Sleep 30}`], { windowsHide: true, stdio: 'ignore' });
  p.on('error', () => {}); return () => p.kill();
}
async function bagian(br, bahan, tm, i, n, maju, berhenti) {
  const N = Math.ceil(tm.total * FPS), a = Math.floor(N * i / n), b = Math.floor(N * (i + 1) / n), f = path.join(KERJA, `bagian${i}.mp4`);
  const ctx = await br.newContext(), p = await ctx.newPage(); let galat = null; p.on('pageerror', e => galat ??= e);
  await p.setContent(`<style>@font-face{font-family:Inter;font-weight:900;src:url(data:font/woff2;base64,${bahan.huruf})}</style><div id="panggung"></div>`);
  await p.evaluate(() => document.fonts.load('900 90px Inter')); await p.addScriptTag({ content: bahan.mesin }); await p.evaluate(t => muat(t), tm);
  const ff = spawn(FF, ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', '' + FPS, '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', f], { stdio: ['pipe', 'ignore', 'pipe'] });
  let pesan = ''; ff.stderr.on('data', d => pesan += d); ff.stdin.on('error', () => {}); const tutup = new Promise((r, no) => { ff.on('close', r); ff.on('error', no) }); tutup.catch(() => {});
  try {
    for (let k = a; k < b; k++) {
      if (berhenti.ya) throw new Batal();
      const g = await p.evaluate(t => shot(t), k / FPS); if (galat) throw galat; if (ff.exitCode !== null) throw new Error('ffmpeg: ' + pesan.slice(-200));
      if (!ff.stdin.write(Buffer.from(g.slice(g.indexOf(',') + 1), 'base64'))) await Promise.race([new Promise(r => ff.stdin.once('drain', r)), tutup]);
      maju();
    }
    ff.stdin.end(); if (await tutup) throw new Error('ffmpeg: ' + pesan.slice(-200)); return f;
  } catch (e) { ff.kill(); throw e } finally { await ctx.close().catch(() => {}) }
}
async function kerjakan(t) {
  catat('Mulai:', t.nama); const q = `?sidik=${t.sidik}`, dasar = `/api/kerja/${t.id}`;
  fs.rmSync(KERJA, { recursive: true, force: true }); fs.mkdirSync(KERJA, { recursive: true });
  const tm = await (await minta(`${dasar}/garis${q}`)).json(); const suara = path.join(KERJA, 'suara.m4a'); fs.writeFileSync(suara, Buffer.from(await (await minta(`${dasar}/audio${q}`)).arrayBuffer()));
  const bahan = { mesin: await (await minta('/mesin.js')).text(), huruf: Buffer.from(await (await minta('/inter900.woff2')).arrayBuffer()).toString('base64') };
  const N = Math.ceil(tm.total * FPS), n = +(A.paralel || Math.max(1, Math.min(4, Math.floor(os.cpus().length / 2)))); let jadi = 0; const berhenti = { ya: false }, lepas = jaga(), mulai = Date.now();
  const lapor = setInterval(() => minta(`${dasar}/kabar${q}`, { method: 'POST', body: JSON.stringify({ persen: Math.floor(jadi / N * 96) }) }).catch(e => { if (e instanceof Batal) berhenti.ya = true }), 10000);
  const brs = [];
  try {
    for (let i = 0; i < n; i++) brs.push(await buka());
    const hs = await Promise.allSettled(brs.map((br, i) => bagian(br, bahan, tm, i, n, () => jadi++, berhenti).catch(e => { berhenti.ya = true; throw e })));
    const g = hs.filter(h => h.status == 'rejected').map(h => h.reason); if (g.length) throw g.find(e => !(e instanceof Batal)) || g[0];
    fs.writeFileSync(path.join(KERJA, 'daftar.txt'), hs.map((h, i) => `file 'bagian${i}.mp4'`).join('\n')); const keluar = path.join(KERJA, 'video.mp4');
    await jalankan(['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(KERJA, 'daftar.txt'), '-i', suara, '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', keluar]);
    const isi = fs.readFileSync(keluar);
    for (let k = 0; ; k++) try { await minta(`${dasar}/hasil${q}`, { method: 'PUT', body: isi, headers: { 'X-Ukuran': '' + isi.length, 'Content-Type': 'video/mp4' }, lama: 1800000 }); break } catch (e) { if (e instanceof Batal || k == 3) throw e; catat('Kirim ulang:', e.message); await tidur(15) }
    catat(`Selesai: ${t.nama} (${Math.round((Date.now() - mulai) / 60000)} menit, ${(isi.length / 1e6).toFixed(0)} MB)`);
  } catch (e) {
    if (e instanceof Batal) catat('Dibatalkan dari panel.'); else { catat('Gagal:', e.message); await minta(`${dasar}/kabar${q}`, { method: 'POST', body: JSON.stringify({ galat: e.message }) }).catch(() => {}) }
  } finally { clearInterval(lapor); lepas(); for (const b of brs) await b.close().catch(() => {}); fs.rmSync(KERJA, { recursive: true, force: true }) }
}
(async () => {
  // hanya satu perender per komputer
  const kunci = require('net').createServer(); await new Promise(r => { kunci.on('error', () => { console.log('Perender sudah berjalan.'); process.exit(0) }); kunci.listen(47831, '127.0.0.1', r) });
  catat('Terhubung ke', A.alamat); let diam = '';
  for (;;) {
    try { const d = await (await minta('/api/kerja?nama=' + encodeURIComponent(os.hostname()))).json(); if (diam) catat('Tersambung lagi.'); diam = ''; if (d.tugas) { await kerjakan(d.tugas); if (process.env.SEKALI) process.exit(0); continue } }
    catch (e) { if (!(e instanceof Batal) && diam != e.message) { diam = e.message; catat('Belum tersambung:', e.message) } }
    await tidur(+(process.env.JEDA || 30));
  }
})();
