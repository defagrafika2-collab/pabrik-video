"""Pabrik Video: panel di VPS. Menyimpan proyek, membuat suara, mengatur jadwal, dan membagi pekerjaan render ke komputer."""
import hashlib, hmac, io, json, os, queue, re, secrets, threading, time, zipfile
from datetime import datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

from fastapi import Depends, FastAPI, HTTPException, Request, Response
from fastapi.responses import FileResponse, JSONResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import ValidationError

import naskah as N
import suara as V

SINI = Path(__file__).parent
DATA = Path(os.environ.get("DATA", "/data"))
for d in ("proyek", "suara", "audio", "garis", "hasil", "sumber"):
    (DATA / d).mkdir(parents=True, exist_ok=True)
PEKERJA = Path(os.environ.get("PEKERJA", SINI.parent / "pekerja"))
ZONA = ZoneInfo("Asia/Jakarta")
kunci = threading.RLock()
app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)


def baca(p, bawaan):
    try:
        return json.loads(Path(p).read_text())
    except FileNotFoundError:
        return bawaan


def tulis(p, d, rahasia=False):
    p = Path(p)
    t = p.with_suffix(".tmp")
    t.touch(mode=0o600 if rahasia else 0o644)
    t.write_text(json.dumps(d, ensure_ascii=False))
    t.replace(p)


SETELAN = dict(jamMulai="01:00", jamSelesai="05:00", hari=[0, 1, 2, 3, 4, 5, 6], jadwalAktif=True, tempo=1.0, musikDb=24, efekSuara=True, narator="narator_yono")
setelan = lambda: {**SETELAN, **baca(DATA / "setelan.json", {})}
rahasia = lambda: baca(DATA / "rahasia.json", {})


def simpan_rahasia(**k):
    with kunci:
        r = {**rahasia(), **k}
        tulis(DATA / "rahasia.json", r, True)
        return r


if "pekerja" not in rahasia():
    simpan_rahasia(pekerja=secrets.token_urlsafe(32), sesi={})
pekerja_terakhir = baca(DATA / "pekerja.json", {})

# ---------------------------------------------------------------- masuk
salah = {"n": 0, "sampai": 0.0}
sandi_hash = lambda s, g: hashlib.scrypt(s.encode(), salt=bytes.fromhex(g), n=2 ** 14, r=8, p=1).hex()
sidik = lambda t: hashlib.sha256(t.encode()).hexdigest()


def masuk(req: Request):
    t = req.cookies.get("sesi", "")
    if not t or rahasia().get("sesi", {}).get(sidik(t), 0) < time.time():
        raise HTTPException(401, "Silakan masuk dulu.")
    if req.method not in ("GET", "HEAD") and req.headers.get("x-panel") != "1":
        raise HTTPException(403, "Permintaan ditolak.")


def dari_pekerja(req: Request):
    if not hmac.compare_digest(req.headers.get("x-kunci", "").encode(), rahasia()["pekerja"].encode()):
        raise HTTPException(401, "Kunci komputer tidak cocok.")


def beri_sesi(req, res):
    t = secrets.token_urlsafe(32)
    with kunci:
        s = {k: v for k, v in rahasia().get("sesi", {}).items() if v > time.time()}
        s[sidik(t)] = time.time() + 60 * 86400
        simpan_rahasia(sesi=s)
    aman = req.headers.get("x-forwarded-proto") == "https" or req.url.scheme == "https"
    res.set_cookie("sesi", t, max_age=60 * 86400, httponly=True, samesite="lax", secure=aman)


@app.get("/api/keadaan")
def keadaan(req: Request):
    try:
        masuk(req)
        ok = True
    except HTTPException:
        ok = False
    return dict(terpasang="sandi" in rahasia(), masuk=ok)


@app.post("/api/masuk")
async def api_masuk(req: Request, res: Response):
    d = await req.json()
    if time.time() < salah["sampai"]:
        raise HTTPException(429, "Terlalu banyak percobaan. Tunggu satu menit.")

    def gagal(pesan):
        salah["n"] += 1
        if salah["n"] >= 5:
            salah.update(n=0, sampai=time.time() + 60)
        raise HTTPException(403, pesan)
    r, s = rahasia(), str(d.get("sandi", ""))
    if "sandi" not in r:
        kode = os.environ.get("KODE_PASANG", "")
        if not kode or not hmac.compare_digest(str(d.get("kode", "")).strip().encode(), kode.encode()):
            gagal("Kode pemasangan salah.")
        if len(s) < 8:
            raise HTTPException(400, "Kata sandi minimal 8 huruf.")
        g = secrets.token_hex(16)
        simpan_rahasia(sandi=sandi_hash(s, g), garam=g)
    elif not hmac.compare_digest(sandi_hash(s, r["garam"]), r["sandi"]):
        gagal("Kata sandi salah.")
    salah["n"] = 0
    beri_sesi(req, res)
    return dict(ok=True)


@app.post("/api/keluar", dependencies=[Depends(masuk)])
def keluar(req: Request, res: Response):
    with kunci:
        s = rahasia().get("sesi", {})
        s.pop(sidik(req.cookies["sesi"]), None)
        simpan_rahasia(sesi=s)
    res.delete_cookie("sesi")
    return dict(ok=True)


# ---------------------------------------------------------------- proyek
def jalur(pid):
    if not re.fullmatch(r"[a-z0-9]{10}", pid):
        raise HTTPException(404, "Video tidak ditemukan.")
    return DATA / "proyek" / f"{pid}.json"


def ambil(pid):
    p = baca(jalur(pid), None)
    if not p:
        raise HTTPException(404, "Video tidak ditemukan.")
    return {**dict(tempatBaru=[], bendaBaru=[], link="", sumber=None), **p}


def ubah(pid, **k):
    with kunci:
        p = ambil(pid)
        p.update(k)
        tulis(jalur(pid), p)
        return p


semua = lambda: sorted((baca(f, {}) for f in (DATA / "proyek").glob("*.json")), key=lambda p: -p.get("dibuat", 0))
SIBUK = ("suara", "antre", "render")


def kira(p):
    s = setelan()
    d = []
    for a in p["adegan"]:
        j = jenis(p, a)
        f = DATA / "suara" / f"{V.kunci_adegan(a['teks'], j, a.get('rasa', ''), a.get('ulang', 0), s['tempo'])}.json"
        x = baca(f, None)
        d.append((x["kata"], x["durasi"], f.with_suffix(".wav").name) if x else (*V.perkiraan(a["teks"], s["tempo"]), None))
    return d


def jenis(p, a, nar=None):
    nar = nar or setelan()["narator"]
    if a.get("suara", "narator") == "narator":
        return nar
    j = next((c.get("suara", "pria") for c in p["tokoh"] if c["id"] == a["suara"]), "")
    return j if j in V.SUARA else nar


def garis(p):
    d = kira(p)
    tm = V.susun(p, [(k, l) for k, l, _ in d])
    for s, x in zip(tm["segs"], d):
        s["wav"] = x[2]
    return tm


@app.get("/api/proyek", dependencies=[Depends(masuk)])
def daftar():
    return [{k: p.get(k) for k in ("id", "nama", "judulYoutube", "status", "persen", "galat", "dibuat", "durasi", "selesai")} for p in semua()]


BARU = dict(judul1="", judul2="", judulYoutube="", deskripsi="", tokoh=[], tempatBaru=[], bendaBaru=[], adegan=[], ide="", link="", sumber=None, status="draf", persen=0, galat="", sekarang=False)


@app.post("/api/proyek", dependencies=[Depends(masuk)])
async def buat(req: Request):
    d = await req.json()
    pid = "".join(secrets.choice("abcdefghijkmnpqrstuvwxyz23456789") for _ in range(10))
    p = {**BARU, "id": pid, "dibuat": time.time(), "nama": str(d.get("nama") or "Video baru")[:80], "ide": str(d.get("ide", ""))[:4000]}
    if d.get("salinDari"):
        a = ambil(d["salinDari"])
        p.update({k: a[k] for k in ("judul1", "judul2", "judulYoutube", "deskripsi", "tokoh", "tempatBaru", "bendaBaru", "adegan", "ide", "link", "sumber")}, nama=(a["nama"] + " (salinan)")[:80])
        if (g := DATA / "sumber" / f"{a['id']}.jpg").exists():
            (DATA / "sumber" / f"{pid}.jpg").write_bytes(g.read_bytes())
    tulis(jalur(pid), p)
    return p


@app.get("/api/proyek/{pid}", dependencies=[Depends(masuk)])
def satu(pid: str):
    return ambil(pid)


@app.put("/api/proyek/{pid}", dependencies=[Depends(masuk)])
async def simpan(pid: str, req: Request):
    d = await req.json()
    with kunci:
        p = ambil(pid)
        if p["status"] in SIBUK:
            raise HTTPException(409, "Video ini sedang dikerjakan. Batalkan dulu kalau mau mengubahnya.")
        ulang = [int(a.get("ulang") or 0) for a in d.get("adegan", [])]
        jeda = [a.get("jeda") for a in d.get("adegan", [])]
        try:
            n = N.Naskah.model_validate({k: d.get(k, p.get(k)) for k in ("judul1", "judul2", "judulYoutube", "deskripsi", "tokoh", "tempatBaru", "bendaBaru", "adegan")})
        except ValidationError as e:
            raise HTTPException(400, f"Isian belum benar di {' > '.join(map(str, e.errors()[0]['loc']))}.")
        b = n.model_dump()
        for i, a in enumerate(b["adegan"]):
            a["teks"] = V.bersih(a["teks"])[:200]
            a["ulang"] = ulang[i]
            if jeda[i]:
                a["jeda"] = max(0.1, min(3, float(jeda[i])))
        b["adegan"], b["tokoh"], b["tempatBaru"], b["bendaBaru"] = b["adegan"][:60], b["tokoh"][:12], b["tempatBaru"][:8], b["bendaBaru"][:8]
        isi_lama = [p.get(k) for k in b]
        p.update(b, nama=str(d.get("nama", p["nama"]))[:80], ide=str(d.get("ide", p["ide"]))[:12000], link=str(d.get("link", p["link"]))[:300])
        if p["status"] == "selesai" and isi_lama != [p.get(k) for k in b]:
            p["status"] = "draf"
        tulis(jalur(pid), p)
    return p


@app.delete("/api/proyek/{pid}", dependencies=[Depends(masuk)])
def hapus(pid: str):
    with kunci:
        ambil(pid)
        jalur(pid).unlink()
    for f in (DATA / "hasil" / f"{pid}.mp4", DATA / "audio" / f"{pid}.m4a", DATA / "garis" / f"{pid}.json", DATA / "sumber" / f"{pid}.jpg"):
        f.unlink(missing_ok=True)
    return dict(ok=True)


@app.get("/api/proyek/{pid}/garis", dependencies=[Depends(masuk)])
def api_garis(pid: str):
    p = ambil(pid)
    if not p["adegan"]:
        raise HTTPException(400, "Belum ada adegan.")
    return garis(p)


@app.get("/api/suara/{nama}", dependencies=[Depends(masuk)])
def api_suara(nama: str):
    if not re.fullmatch(r"[0-9a-f]{20}\.wav", nama) or not (DATA / "suara" / nama).exists():
        raise HTTPException(404, "Suara tidak ditemukan.")
    return FileResponse(DATA / "suara" / nama, media_type="audio/wav", headers={"Cache-Control": "private, max-age=604800"})


# ---------------------------------------------------------------- naskah
def sumber(pid, p):
    """Video sumber proyek ini; dibaca ulang hanya kalau linknya berganti."""
    vid = N.id_video(p["link"])
    if not vid:
        if p["link"].strip():
            raise N.NaskahGagal("Link itu bukan link video YouTube. Salin lewat tombol Bagikan di YouTube.")
        return None
    if (p["sumber"] or {}).get("id") != vid:
        p = ubah(pid, sumber=N.baca_sumber(p["link"], DATA / "sumber" / f"{pid}.jpg", V.FF))
    return p["sumber"]


@app.post("/api/proyek/{pid}/sumber", dependencies=[Depends(masuk)])
def api_sumber(pid: str):
    try:
        sb = sumber(pid, ambil(pid))
    except N.NaskahGagal as e:
        raise HTTPException(400, str(e))
    if not sb:
        raise HTTPException(400, "Tempel dulu link videonya.")
    return sb


@app.get("/api/proyek/{pid}/sumber.jpg", dependencies=[Depends(masuk)])
def api_gambar_sumber(pid: str, unduh: int = 0):
    ambil(pid)
    f = DATA / "sumber" / f"{pid}.jpg"
    if not f.exists():
        raise HTTPException(404, "Cuplikan tidak ada.")
    return FileResponse(f, media_type="image/jpeg", filename="cuplikan-video.jpg" if unduh else None)


@app.post("/api/proyek/{pid}/perintah", dependencies=[Depends(masuk)])
def api_perintah(pid: str):
    p = ambil(pid)
    try:
        return dict(teks=N.perintah_salin(p["ide"], sumber(pid, p)))
    except N.NaskahGagal as e:
        raise HTTPException(400, str(e))


def pasang_naskah(pid, n):
    p = ambil(pid)
    if p["status"] in SIBUK:
        raise HTTPException(409, "Video ini sedang dikerjakan.")
    nama = p["nama"] if p["nama"] != "Video baru" else f"{n['judul1']} {n['judul2']}".strip().title()
    return ubah(pid, **n, nama=nama, status="draf", galat="")


@app.post("/api/proyek/{pid}/tempel", dependencies=[Depends(masuk)])
async def api_tempel(pid: str, req: Request):
    try:
        return pasang_naskah(pid, N.baca_tempelan(str((await req.json()).get("teks", ""))[:200000]))
    except N.NaskahGagal as e:
        raise HTTPException(400, str(e))


@app.post("/api/proyek/{pid}/tulis", dependencies=[Depends(masuk)])
def api_tulis(pid: str):
    k = rahasia().get("claude")
    if not k:
        raise HTTPException(400, "API key Claude belum dipasang di Setelan.")
    p = ambil(pid)
    try:
        return pasang_naskah(pid, N.tulis(p["ide"], sumber(pid, p), DATA / "sumber" / f"{pid}.jpg", k))
    except N.NaskahGagal as e:
        raise HTTPException(502, str(e))


# ---------------------------------------------------------------- suara & antrean
tugas = queue.Queue()


def kerjakan(pid, lanjut):
    p = ambil(pid)
    if p["status"] != "suara":
        return
    k, s, n = rahasia().get("elevenlabs"), setelan(), len(p["adegan"])

    def maju(x):
        if ambil(pid)["status"] != "suara":
            return False
        ubah(pid, persen=round(x / n * 100))
        return True
    h = V.buat_semua([(a["teks"], jenis(p, a, s["narator"]), a.get("rasa", ""), a.get("ulang", 0)) for a in p["adegan"]], s["tempo"], k, DATA / "suara", maju)
    if h is None or ambil(pid)["status"] != "suara":
        return
    fs, d = [x[0] for x in h], [x[1:] for x in h]
    tm = V.susun(p, d)
    if not lanjut:
        ubah(pid, status="draf", persen=0, durasi=tm["total"])
        return
    V.campur(tm, fs, DATA / "musik", DATA / "audio" / f"{pid}.m4a", s["musikDb"], s["efekSuara"])
    tulis(DATA / "garis" / f"{pid}.json", tm)
    with kunci:
        if ambil(pid)["status"] == "suara":
            ubah(pid, status="antre", persen=0, durasi=tm["total"], antreSejak=time.time(), sekarang=lanjut == "sekarang", sidik=secrets.token_hex(6))


def mandor():
    while True:
        pid, lanjut = tugas.get()
        try:
            kerjakan(pid, lanjut)
        except V.SuaraGagal as e:
            ubah(pid, status="draf", persen=0, galat=str(e))
        except HTTPException:
            pass
        except Exception as e:
            print("galat suara", pid, type(e).__name__, e, flush=True)
            try:
                ubah(pid, status="draf", persen=0, galat="Pembuatan suara gagal. Coba lagi.")
            except HTTPException:
                pass


for _p in semua():  # pekerjaan suara yang terputus saat server dimulai ulang
    if _p.get("status") == "suara":
        ubah(_p["id"], status="draf", persen=0, galat="Pembuatan suara terputus. Tekan lagi untuk melanjutkan.")
threading.Thread(target=mandor, daemon=True).start()


@app.post("/api/proyek/{pid}/mulai", dependencies=[Depends(masuk)])
async def mulai(pid: str, req: Request):
    cara = (await req.json()).get("cara")  # suara | jadwal | sekarang
    if cara not in ("suara", "jadwal", "sekarang"):
        raise HTTPException(400, "Pilihan tidak dikenal.")
    with kunci:
        p = ambil(pid)
        if p["status"] in SIBUK:
            raise HTTPException(409, "Video ini sudah dikerjakan.")
        if not p["adegan"] or any(not a["teks"] for a in p["adegan"]):
            raise HTTPException(400, "Setiap adegan harus punya kalimat.")
        if not rahasia().get("elevenlabs") and any(x[2] is None for x in kira(p)):
            raise HTTPException(400, "API key ElevenLabs belum dipasang di Setelan.")
        p = ubah(pid, status="suara", persen=0, galat="")
    tugas.put((pid, None if cara == "suara" else cara))
    return p


@app.post("/api/proyek/{pid}/batal", dependencies=[Depends(masuk)])
def batal(pid: str):
    with kunci:
        if ambil(pid)["status"] not in SIBUK:
            raise HTTPException(409, "Video ini tidak sedang dikerjakan.")
        return ubah(pid, status="draf", persen=0)


@app.post("/api/proyek/{pid}/dahulukan", dependencies=[Depends(masuk)])
def dahulukan(pid: str):
    with kunci:
        if ambil(pid)["status"] != "antre":
            raise HTTPException(409, "Video ini tidak sedang antre.")
        return ubah(pid, sekarang=True)


@app.get("/api/proyek/{pid}/video.mp4", dependencies=[Depends(masuk)])
def video(pid: str, unduh: int = 0):
    p, f = ambil(pid), DATA / "hasil" / f"{pid}.mp4"
    if not f.exists():
        raise HTTPException(404, "Video belum selesai.")
    nama = re.sub(r"[^a-z0-9]+", "-", p["nama"].lower()).strip("-") or "video"
    return FileResponse(f, media_type="video/mp4", filename=f"{nama}.mp4" if unduh else None)


# ---------------------------------------------------------------- jadwal
def menit(j):
    a, b = j.split(":")
    return int(a) * 60 + int(b)


def di_jadwal(s, w):
    """Apakah waktu w ada di dalam jam render? Jam boleh melewati tengah malam; hari = hari mulainya."""
    if not s["jadwalAktif"]:
        return False
    a, b, m, h = menit(s["jamMulai"]), menit(s["jamSelesai"]), w.hour * 60 + w.minute, w.weekday()
    if a == b:
        return h in s["hari"]
    if a < b:
        return a <= m < b and h in s["hari"]
    return (m >= a and h in s["hari"]) or (m < b and (h - 1) % 7 in s["hari"])


def berikutnya(s, w):
    if not s["jadwalAktif"] or not s["hari"]:
        return None
    if di_jadwal(s, w):
        return w
    for i in range(8):
        t = (w + timedelta(days=i)).replace(hour=menit(s["jamMulai"]) // 60, minute=menit(s["jamMulai"]) % 60, second=0, microsecond=0)
        if t > w and t.weekday() in s["hari"]:
            return t


@app.get("/api/setelan", dependencies=[Depends(masuk)])
def api_setelan():
    r, s, w = rahasia(), setelan(), datetime.now(ZONA)
    b = berikutnya(s, w)
    return dict(**s, elevenlabs=bool(r.get("elevenlabs")), claude=bool(r.get("claude")), musik=baca(DATA / "musik.json", {}).get("nama") if (DATA / "musik").exists() else None,
                sekarangJadwal=di_jadwal(s, w), berikutnya=b.isoformat() if b else None,
                komputer=dict(nama=pekerja_terakhir.get("nama"), terakhir=pekerja_terakhir.get("waktu"), menyala=time.time() - pekerja_terakhir.get("waktu", 0) < 90))


@app.put("/api/setelan", dependencies=[Depends(masuk)])
async def ubah_setelan(req: Request):
    d, s = await req.json(), setelan()
    for k in ("jamMulai", "jamSelesai"):
        if k in d:
            if not re.fullmatch(r"([01]\d|2[0-3]):[0-5]\d", str(d[k])):
                raise HTTPException(400, "Jam harus ditulis seperti 01:00.")
            s[k] = d[k]
    if "hari" in d:
        s["hari"] = sorted({int(x) for x in d["hari"] if 0 <= int(x) <= 6})
    for k in ("jadwalAktif", "efekSuara"):
        if k in d:
            s[k] = bool(d[k])
    if "tempo" in d:
        s["tempo"] = max(0.8, min(1.25, float(d["tempo"])))
    if d.get("narator") in V.NARATOR:
        s["narator"] = d["narator"]
    if "musikDb" in d:
        s["musikDb"] = max(10, min(40, float(d["musikDb"])))
    tulis(DATA / "setelan.json", s)
    for k in ("elevenlabs", "claude"):
        if isinstance(d.get(k), str):
            simpan_rahasia(**{k: d[k].strip()})
    return api_setelan()


@app.post("/api/musik", dependencies=[Depends(masuk)])
async def api_musik(req: Request, nama: str = "musik.mp3"):
    b = bytearray()
    async for x in req.stream():
        b += x
        if len(b) > 30_000_000:
            raise HTTPException(413, "Berkas musik paling besar 30 MB.")
    (DATA / "musik.baru").write_bytes(b)
    r = V.subprocess.run([V.FF, "-v", "error", "-t", "5", "-i", str(DATA / "musik.baru"), "-f", "null", "-"], capture_output=True)
    if not b or r.returncode:
        (DATA / "musik.baru").unlink()
        raise HTTPException(400, "Berkas itu bukan lagu yang bisa dibaca.")
    (DATA / "musik.baru").replace(DATA / "musik")
    tulis(DATA / "musik.json", dict(nama=nama[:120]))
    return dict(nama=nama[:120])


@app.delete("/api/musik", dependencies=[Depends(masuk)])
def hapus_musik():
    (DATA / "musik").unlink(missing_ok=True)
    return dict(ok=True)


@app.get("/api/katalog", dependencies=[Depends(masuk)])
def katalog():
    return dict(**N.KATALOG, tokohBawaan=json.loads((SINI / "statis" / "tokoh.json").read_text()))


@app.get("/api/pekerja.zip", dependencies=[Depends(masuk)])
def zip_pekerja(req: Request):
    alamat = f"{req.headers.get('x-forwarded-proto', req.url.scheme)}://{req.headers.get('host')}"
    b = io.BytesIO()
    with zipfile.ZipFile(b, "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(PEKERJA.iterdir()):
            if f.is_file() and f.name != "setelan.json":
                z.writestr(f"pabrik-video/{f.name}", f.read_bytes())
        z.writestr("pabrik-video/setelan.json", json.dumps(dict(alamat=alamat, kunci=rahasia()["pekerja"]), indent=1))
    return Response(b.getvalue(), media_type="application/zip", headers={"Content-Disposition": "attachment; filename=pabrik-video.zip"})


@app.post("/api/kunci-baru", dependencies=[Depends(masuk)])
def kunci_baru():
    simpan_rahasia(pekerja=secrets.token_urlsafe(32))
    return dict(ok=True)


# ---------------------------------------------------------------- komputer perender
SEWA = 300  # detik tanpa kabar sebelum pekerjaan dikembalikan ke antrean


@app.get("/api/kerja", dependencies=[Depends(dari_pekerja)])
def kerja(nama: str = "Komputer"):
    with kunci:
        pekerja_terakhir.update(nama=nama[:60], waktu=time.time())
        tulis(DATA / "pekerja.json", pekerja_terakhir)
        ps = [p for p in semua() if p.get("status") in ("antre", "render")]
        for p in ps:
            if p["status"] == "render" and time.time() - p.get("kabar", 0) > SEWA:
                p.update(ubah(p["id"], status="antre", persen=0))
        boleh = di_jadwal(setelan(), datetime.now(ZONA))
        siap = sorted((p for p in ps if p["status"] == "antre" and (p.get("sekarang") or boleh)), key=lambda p: (not p.get("sekarang"), p.get("antreSejak", 0)))
        if not siap:
            return dict(tugas=None)
        p = ubah(siap[0]["id"], status="render", persen=0, kabar=time.time(), sidik=secrets.token_hex(6))
        return dict(tugas=dict(id=p["id"], nama=p["nama"], sidik=p["sidik"], durasi=p["durasi"]))


def milik(pid, sidik_):
    p = ambil(pid)
    if p["status"] != "render" or p.get("sidik") != sidik_:
        raise HTTPException(410, "Pekerjaan ini sudah dibatalkan.")
    return p


@app.get("/api/kerja/{pid}/{jenis_}", dependencies=[Depends(dari_pekerja)])
def bahan(pid: str, jenis_: str, sidik: str):
    milik(pid, sidik)
    f = {"garis": DATA / "garis" / f"{pid}.json", "audio": DATA / "audio" / f"{pid}.m4a"}.get(jenis_)
    if not f or not f.exists():
        raise HTTPException(404, "Bahan tidak ditemukan.")
    return FileResponse(f)


@app.post("/api/kerja/{pid}/kabar", dependencies=[Depends(dari_pekerja)])
async def kabar(pid: str, sidik: str, req: Request):
    d = await req.json()
    with kunci:
        milik(pid, sidik)
        pekerja_terakhir.update(waktu=time.time())
        if d.get("galat"):
            ubah(pid, status="draf", persen=0, galat="Render gagal di komputer: " + str(d["galat"])[:200])
        else:
            ubah(pid, persen=max(0, min(99, int(d.get("persen", 0)))), kabar=time.time())
    return dict(ok=True)


@app.put("/api/kerja/{pid}/hasil", dependencies=[Depends(dari_pekerja)])
async def hasil(pid: str, sidik: str, req: Request):
    milik(pid, sidik)
    t, n = DATA / "hasil" / f"{pid}.{sidik}.tmp", 0
    try:
        with t.open("wb") as f:
            async for x in req.stream():
                n += len(x)
                if n > 500_000_000:
                    raise HTTPException(413, "Video terlalu besar.")
                f.write(x)
        if n != int(req.headers.get("x-ukuran", -1)):
            raise HTTPException(400, "Kiriman video terputus.")
        with kunci:
            milik(pid, sidik)
            t.replace(DATA / "hasil" / f"{pid}.mp4")
            ubah(pid, status="selesai", persen=100, selesai=time.time(), galat="")
    finally:
        t.unlink(missing_ok=True)
    return dict(ok=True)


@app.exception_handler(HTTPException)
async def _galat(_, e):
    return JSONResponse(dict(galat=e.detail), e.status_code)


@app.middleware("http")
async def kepala(req, lanjut):
    r = await lanjut(req)
    r.headers["X-Content-Type-Options"] = "nosniff"
    r.headers["X-Frame-Options"] = "DENY"
    r.headers["Referrer-Policy"] = "no-referrer"
    r.headers["Content-Security-Policy"] = "default-src 'self'; img-src 'self' data: blob: https://i.ytimg.com; media-src 'self' blob:; style-src 'self' 'unsafe-inline'; connect-src 'self' blob:"
    if not req.url.path.startswith("/api/"):
        r.headers["Cache-Control"] = "no-cache"
    return r


app.mount("/", StaticFiles(directory=SINI / "statis", html=True))
