"""Pabrik Video: panel di VPS. Menyimpan proyek, membuat suara, mengatur jadwal, dan membagi pekerjaan render ke komputer."""
import hashlib, hmac, io, json, os, queue, re, secrets, threading, time, zipfile
from datetime import datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

from fastapi import Depends, FastAPI, HTTPException, Request, Response
from fastapi.responses import FileResponse, JSONResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import ValidationError

import kirim as U
import naskah as N
import suara as V

SINI = Path(__file__).parent
DATA = Path(os.environ.get("DATA", "/data"))
for d in ("proyek", "suara", "audio", "garis", "hasil", "sumber", "bagi"):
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


SETELAN = dict(jamMulai="01:00", jamSelesai="05:00", hari=[0, 1, 2, 3, 4, 5, 6], jadwalAktif=True, tempo=1.0, musikDb=24, efekSuara=True, narator="narator_yono", jalurUnggah="metricool", profilUnggah="", halamanFacebook="")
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


def dari_claude(req: Request):
    """Tugas terjadwal Claude: hanya boleh membaca dan melaporkan unggahan."""
    k = rahasia().get("tugas")
    if not k or not hmac.compare_digest(req.headers.get("authorization", "").encode(), f"Bearer {k}".encode()):
        raise HTTPException(401, "Kunci Claude tidak cocok.")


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
    return {**dict(tempatBaru=[], bendaBaru=[], link="", sumber=None, kiriman=[]), **p}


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
    return [{k: p.get(k) for k in ("id", "nama", "judulYoutube", "status", "persen", "galat", "dibuat", "durasi", "selesai", "kiriman")} for p in semua()]


BARU = dict(judul1="", judul2="", judulYoutube="", deskripsi="", tokoh=[], tempatBaru=[], bendaBaru=[], adegan=[], ide="", link="", sumber=None, kiriman=[], status="draf", persen=0, galat="", sekarang=False)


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
        gambar = [k for k in b if k not in ("judulYoutube", "deskripsi")]  # dua ini tidak terlihat di video, jadi tidak perlu render ulang
        rata = lambda: [[{"ulang": 0, **a, "teks": V.bersih(a["teks"])[:200]} for a in p[k]] if k == "adegan" else p.get(k) for k in gambar]
        isi_lama = rata()
        p.update(b, nama=str(d.get("nama", p["nama"]))[:80], ide=str(d.get("ide", p["ide"]))[:12000], link=str(d.get("link", p["link"]))[:300])
        if p["status"] == "selesai" and isi_lama != rata():
            p["status"] = "draf"
        tulis(jalur(pid), p)
    return p


@app.delete("/api/proyek/{pid}", dependencies=[Depends(masuk)])
def hapus(pid: str):
    with kunci:
        if any(k["status"] == "mengirim" for k in ambil(pid)["kiriman"]):
            raise HTTPException(409, "Video ini sedang diunggah. Tunggu sampai selesai.")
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


@app.post("/api/proyek/{pid}/judul/perintah", dependencies=[Depends(masuk)])
def api_perintah_judul(pid: str):
    return dict(teks=N.perintah_judul(cerita(pid), True))


def cerita(pid):
    p = ambil(pid)
    if not any(a["teks"].strip() for a in p["adegan"]):
        raise HTTPException(400, "Buat dulu ceritanya.")
    return p


@app.post("/api/proyek/{pid}/judul", dependencies=[Depends(masuk)])
def api_judul(pid: str, d: dict):
    p, k = cerita(pid), rahasia().get("claude")
    if "teks" not in d and not k:
        raise HTTPException(400, "API key Claude belum dipasang di Setelan.")
    try:
        j = N.baca_judul(str(d["teks"])[:20000]) if "teks" in d else N.tulis_judul(p, k)
    except N.NaskahGagal as e:
        raise HTTPException(400, str(e))
    ubah(pid, **j)
    return j


# ---------------------------------------------------------------- unggah ke platform
# kiriman: menunggu -> mengirim -> diproses -> selesai | gagal. Jadwalnya dipegang panel ini, bukan Upload-Post.
MENUNGGAK = ("menunggu", "mengirim", "diproses")


@app.get("/api/akun", dependencies=[Depends(masuk)])
def api_akun():
    k, s = rahasia().get("uploadpost"), setelan()
    if s["jalurUnggah"] == "metricool":
        m = baca(DATA / "metricool.json", {})
        return dict(jalur="metricool", terpasang="tugas" in rahasia(), platform=U.PLATFORM, akun={x: "" for x in m.get("platform", [])}, dicek=m.get("waktu"), ambil=JAM_CLAUDE, jatah=None, profil=[], halaman=[])
    if not k:
        return dict(jalur="uploadpost", terpasang=False, platform=U.PLATFORM, akun={}, profil=[], halaman=[])
    try:
        a = U.akun(k)
        nama = [p["nama"] for p in a["profil"]]
        pilih = s["profilUnggah"] if s["profilUnggah"] in nama else next((p["nama"] for p in a["profil"] if p["akun"]), nama[0] if nama else "")
        akun = next((p["akun"] for p in a["profil"] if p["nama"] == pilih), {})
        hal = U.halaman_facebook(k, pilih) if "facebook" in akun else []
    except U.KirimGagal as e:
        raise HTTPException(502, str(e))
    hal_pilih = s["halamanFacebook"] if s["halamanFacebook"] in [h["id"] for h in hal] else (hal[0]["id"] if hal else "")
    if (pilih, hal_pilih) != (s["profilUnggah"], s["halamanFacebook"]):
        with kunci:
            tulis(DATA / "setelan.json", {**setelan(), "profilUnggah": pilih, "halamanFacebook": hal_pilih})
    return dict(jalur="uploadpost", terpasang=True, platform=U.PLATFORM, profil=nama, pilih=pilih, akun=akun, halaman=hal, halamanPilih=hal_pilih, jatah=a["jatah"])


def ubah_kiriman(pid, kid, **k):
    with kunci:
        d = ambil(pid)["kiriman"]
        x = next((x for x in d if x["id"] == kid), None)
        if not x:
            raise HTTPException(404, "Jadwal unggah tidak ditemukan.")
        x.update(k)
        ubah(pid, kiriman=d)
        return x


def kiriman_baru(platform, waktu, jalur_):
    return dict(jalur=jalur_, id=secrets.token_hex(8), platform=platform, waktu=waktu, status="menunggu", coba=0, lagi=0, permintaan=None, hasil={}, galat="", dibuat=time.time())


@app.post("/api/proyek/{pid}/kirim", dependencies=[Depends(masuk)])
def api_kirim(pid: str, d: dict):
    diminta = d.get("platform")
    pf = [x for x in U.PLATFORM if isinstance(diminta, list) and x in diminta]
    if not pf:
        raise HTTPException(400, "Pilih paling sedikit satu platform.")
    jl = setelan()["jalurUnggah"]
    if jl == "metricool":
        if kurang := [U.PLATFORM[x] for x in pf if x not in baca(DATA / "metricool.json", {}).get("platform", [])]:
            raise HTTPException(400, f"{', '.join(kurang)} belum tersambung di Metricool.")
    elif not rahasia().get("uploadpost"):
        raise HTTPException(400, "API key Upload-Post belum dipasang di Setelan.")
    w = None
    if d.get("waktu"):
        try:
            w = datetime.strptime(str(d["waktu"])[:16], "%Y-%m-%dT%H:%M").replace(tzinfo=ZONA).timestamp()
        except ValueError:
            raise HTTPException(400, "Waktunya belum benar.")
        if not time.time() - 60 < w < time.time() + 366 * 86400:
            raise HTTPException(400, "Pilih waktu yang belum lewat.")
    with kunci:
        p = cerita(pid)
        if not p["judulYoutube"].strip():
            raise HTTPException(400, "Isi dulu judul unggahannya.")
        if sama := [U.PLATFORM[x] for x in pf if any(x in k["platform"] and k["status"] in MENUNGGAK for k in p["kiriman"])]:
            raise HTTPException(409, f"Sudah ada jadwal untuk {', '.join(sama)}. Batalkan dulu yang itu.")
        sudah = [U.PLATFORM[x] for x in pf if any(k["hasil"].get(x, {}).get("ok") for k in p["kiriman"])]
        if sudah and not d.get("lagi"):
            raise HTTPException(409, f"Video ini sudah terbit di {', '.join(sudah)}.")
        return ubah(pid, kiriman=p["kiriman"] + [kiriman_baru(pf, w, jl)])


@app.delete("/api/proyek/{pid}/kirim/{kid}", dependencies=[Depends(masuk)])
def batal_kirim(pid: str, kid: str):
    with kunci:
        if ubah_kiriman(pid, kid)["status"] in ("mengirim", "diproses"):
            raise HTTPException(409, "Unggahan ini sudah berjalan.")
        return ubah(pid, kiriman=[k for k in ambil(pid)["kiriman"] if k["id"] != kid])


@app.post("/api/proyek/{pid}/kirim/{kid}/ulang", dependencies=[Depends(masuk)])
def ulang_kirim(pid: str, kid: str):
    with kunci:
        k = ubah_kiriman(pid, kid)
        if k["status"] != "gagal":
            raise HTTPException(409, "Unggahan ini tidak gagal.")
        if k.get("ragu"):  # mungkin sudah sampai: pakai tanda yang sama supaya tidak terbit dua kali
            ubah_kiriman(pid, kid, status="menunggu", waktu=None, coba=0, lagi=0, galat="")
            return ambil(pid)
        kurang = [x for x in k["platform"] if not k["hasil"].get(x, {}).get("ok")]
        baru = kiriman_baru(kurang, None, k.get("jalur", "uploadpost"))
        sisa = [{**x, "status": "selesai", "galat": "", "platform": [q for q in x["platform"] if q not in kurang]} if x["id"] == kid else x for x in ambil(pid)["kiriman"]]
        return ubah(pid, kiriman=[x for x in sisa if x["platform"]] + [baru])


JEDA_COBA = (60, 300, 900, 1800)
giliran = threading.Lock()


def tuntaskan(pid, k, h, pesan="Tidak ada kabar dari Upload-Post. Periksa akunnya sebelum mencoba lagi."):
    h = {x: h.get(x) or dict(ok=False, url="", pesan=pesan) for x in k["platform"]}
    ubah_kiriman(pid, k["id"], hasil=h, ragu=False, galat="", status="selesai" if all(x["ok"] for x in h.values()) else "gagal")


def kirim_satu(pid, k, kn):
    s = setelan()
    if k["status"] == "diproses":
        try:
            tuntas, h = U.status(kn, k["permintaan"])
        except U.KirimGagal:
            tuntas, h = False, {}
        if tuntas or all(x in h for x in k["platform"]) or time.time() - k["mulai"] > 6 * 3600:
            tuntaskan(pid, k, h)
        return
    with kunci:  # dibatalkan atau videonya diubah sesaat sebelum dikirim
        p = ambil(pid)
        if p["status"] != "selesai" or not any(x["id"] == k["id"] and x["status"] == k["status"] for x in p["kiriman"]):
            return
        k = ubah_kiriman(pid, k["id"], status="mengirim", coba=k["coba"] + 1, mulai=time.time())
    try:
        minta, h = U.unggah(kn, DATA / "hasil" / f"{pid}.mp4", k["id"], platform=k["platform"], judul=p["judulYoutube"], deskripsi=p["deskripsi"], profil=s["profilUnggah"], halaman=s["halamanFacebook"])
    except U.KirimGagal as e:
        if e.tetap:
            ubah_kiriman(pid, k["id"], status="gagal", galat=str(e), ragu=False)
        elif k["coba"] > len(JEDA_COBA):
            ubah_kiriman(pid, k["id"], status="gagal", galat=str(e), ragu=True)
        else:
            ubah_kiriman(pid, k["id"], status="menunggu", galat=f"{e} Dicoba lagi otomatis.", lagi=time.time() + JEDA_COBA[k["coba"] - 1])
        return
    if minta and not all(x in h for x in k["platform"]):
        ubah_kiriman(pid, k["id"], status="diproses", permintaan=minta, galat="")
    else:
        tuntaskan(pid, k, h)


# --- jalur Metricool: Claude mengambil kiriman yang siap sekali sehari, memasukkannya ke Metricool, lalu melapor
JAM_CLAUDE = "05:38"  # WIB, sama dengan jadwal tugas di Claude


def cari_kiriman(kid):
    for p in semua():
        for k in p.get("kiriman") or []:
            if k["id"] == kid and k.get("jalur") == "metricool":
                return p["id"], k
    raise HTTPException(404, "Kiriman tidak ditemukan.")


def jam_terbit(k):
    """Jadwal yang sudah lewat digeser ke jam yang sama hari berikutnya, bukan terbit di jam sembarang."""
    t, paling = k["waktu"], time.time() + 600
    if not t:
        return paling + 300
    while t < paling:
        t += 86400
    return t


@app.get("/api/claude/siap", dependencies=[Depends(dari_claude)])
def claude_siap():
    return dict(siap=[dict(id=k["id"], judul=p["judulYoutube"], platform=k["platform"], terbit=datetime.fromtimestamp(jam_terbit(k), ZONA).isoformat(timespec="minutes"))
                      for p in semua() if p.get("status") == "selesai" for k in p.get("kiriman") or [] if k.get("jalur") == "metricool" and k["status"] == "menunggu"])


@app.post("/api/claude/akun", dependencies=[Depends(dari_claude)])
def claude_akun(d: dict):
    ada = {re.sub("data$", "", str(x).lower()) for x in d.get("jaringan") or []}
    pf = [x for x in U.METRICOOL if x in ada]
    tulis(DATA / "metricool.json", dict(platform=pf, waktu=time.time()))
    return dict(platform=pf)


@app.post("/api/claude/{kid}/ambil", dependencies=[Depends(dari_claude)])
def claude_ambil(kid: str, req: Request):
    with kunci:
        pid, k = cari_kiriman(kid)
        p, f = ambil(pid), DATA / "hasil" / f"{pid}.mp4"
        if k["status"] != "menunggu" or p["status"] != "selesai" or not f.exists():
            raise HTTPException(409, "Kiriman ini tidak lagi menunggu.")
        t = jam_terbit(k)
        nama = f"{int(t) + 2 * 86400}-{secrets.token_urlsafe(24)}.mp4"
        os.link(f, DATA / "bagi" / nama)  # tetap utuh walau videonya dirender ulang atau dihapus dari panel
        ubah_kiriman(pid, kid, status="mengirim", mulai=time.time(), terbit=t, galat="")
    alamat = f"{req.headers.get('x-forwarded-proto', req.url.scheme)}://{req.headers.get('host')}/media/{nama}"
    return dict(date=datetime.fromtimestamp(t, ZONA).isoformat(timespec="seconds"), info=U.info_metricool(k["platform"], p["judulYoutube"], p["deskripsi"], alamat, datetime.fromtimestamp(t, ZONA).strftime("%Y-%m-%dT%H:%M:%S")))


@app.post("/api/claude/{kid}/hasil", dependencies=[Depends(dari_claude)])
def claude_hasil(kid: str, d: dict):
    with kunci:
        pid, k = cari_kiriman(kid)
        if k["status"] != "mengirim" and not k.get("ragu"):
            raise HTTPException(409, "Kiriman ini tidak sedang dikirim.")
        ok, url = d.get("ok") is True, str(d.get("url") or "")
        h = dict(ok=ok, url=url[:500] if re.match(r"https://([a-z0-9-]+\.)*metricool\.com/", url) else "", pesan="" if ok else str(d.get("pesan") or "Ditolak tanpa keterangan.")[:200])
        return ubah_kiriman(pid, kid, hasil={x: h for x in k["platform"]}, status="selesai" if ok else "gagal", ragu=False, galat="")


@app.api_route("/media/{nama}", methods=["GET", "HEAD"])
def media(nama: str):
    """Link sementara untuk diambil Metricool; namanya rahasia dan memuat batas waktunya."""
    m, f = re.fullmatch(r"(\d{10})-[\w-]{32}\.mp4", nama), DATA / "bagi" / nama
    if not m or int(m[1]) < time.time() or not f.exists():
        raise HTTPException(404, "Tidak ditemukan.")
    return FileResponse(f, media_type="video/mp4", headers={"X-Robots-Tag": "noindex", "Cache-Control": "private"})


@app.post("/api/kunci-claude", dependencies=[Depends(masuk)])
def kunci_claude(d: dict):
    with kunci:
        if d.get("ganti") or "tugas" not in rahasia():
            simpan_rahasia(tugas=secrets.token_urlsafe(32))
        return dict(kunci=rahasia()["tugas"])


def rapikan_metricool():
    for f in (DATA / "bagi").iterdir():
        if int(f.name[:10]) < time.time():
            f.unlink(missing_ok=True)
    for p in semua():
        for k in p.get("kiriman") or []:
            if k.get("jalur") == "metricool" and k["status"] == "mengirim" and time.time() - k["mulai"] > 7200:
                ubah_kiriman(p["id"], k["id"], status="gagal", ragu=True, galat="Claude tidak memberi kabar. Periksa dulu di Metricool sebelum mencoba lagi.")


def putaran_kirim():
    with giliran:
        rapikan_metricool()
        kn = rahasia().get("uploadpost")
        for p in semua() if kn else []:
            for k in p.get("kiriman") or []:
                t = time.time()
                if k.get("jalur") == "metricool":
                    continue
                if k["status"] in ("mengirim", "diproses") or k["status"] == "menunggu" and p["status"] == "selesai" and (k["waktu"] or 0) <= t and k["lagi"] <= t:
                    try:
                        kirim_satu(p["id"], k, kn)
                    except HTTPException:
                        pass  # videonya dihapus
                    except Exception as e:
                        print("galat unggah", p["id"], type(e).__name__, e, flush=True)
                        try:
                            ubah_kiriman(p["id"], k["id"], status="gagal", ragu=True, galat="Unggahan gagal di panel. Coba lagi.")
                        except HTTPException:
                            pass


def pengirim():
    while True:
        time.sleep(10)
        try:
            putaran_kirim()
        except Exception as e:
            print("galat putaran unggah", type(e).__name__, e, flush=True)


threading.Thread(target=pengirim, daemon=True).start()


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
    return dict(**s, elevenlabs=bool(r.get("elevenlabs")), claude=bool(r.get("claude")), uploadpost=bool(r.get("uploadpost")), musik=baca(DATA / "musik.json", {}).get("nama") if (DATA / "musik").exists() else None,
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
    if d.get("jalurUnggah") in ("metricool", "uploadpost"):
        s["jalurUnggah"] = d["jalurUnggah"]
    for k in ("profilUnggah", "halamanFacebook"):
        if isinstance(d.get(k), str):
            s[k] = d[k][:120]
    tulis(DATA / "setelan.json", s)
    for k in ("elevenlabs", "claude", "uploadpost"):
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
