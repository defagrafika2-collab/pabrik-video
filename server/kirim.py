"""Mengunggah video ke beberapa platform lewat Upload-Post (upload-post.com)."""
import os

import httpx

ALAMAT = os.environ.get("ALAMAT_UPLOADPOST", "https://api.upload-post.com/api")
PLATFORM = {"youtube": "YouTube", "tiktok": "TikTok", "instagram": "Instagram", "facebook": "Facebook", "threads": "Threads", "x": "X"}


class KirimGagal(Exception):
    """tetap=True: layanan jelas menolak, jadi percuma diulang otomatis."""

    def __init__(self, pesan, tetap=True):
        super().__init__(pesan)
        self.tetap = tetap


def _pesan(d):
    d = d if isinstance(d, dict) else {}
    return str(next((d[k] for k in ("message", "detail", "error") if d.get(k)), ""))[:200]


def _minta(cara, jalur, kunci, batas=25, **o):
    kepala = {"Authorization": f"Apikey {kunci}", **o.pop("headers", {})}
    try:
        r = httpx.request(cara, ALAMAT + jalur, headers=kepala, timeout=httpx.Timeout(batas, connect=15), **o)
    except httpx.HTTPError:
        raise KirimGagal("Upload-Post tidak bisa dihubungi.", False)
    try:
        d = r.json()
    except ValueError:
        d = {}
    if r.status_code >= 500 or r.status_code == 408:
        raise KirimGagal(f"Upload-Post sedang bermasalah (kode {r.status_code}).", False)
    if r.status_code == 401:
        raise KirimGagal("API key Upload-Post ditolak. Periksa kuncinya di Setelan.")
    if r.status_code == 429:
        raise KirimGagal("Jatah unggah Upload-Post habis. " + _pesan(d))
    if r.status_code >= 400 or not isinstance(d, dict) or d.get("success") is False and not d.get("results"):
        raise KirimGagal("Upload-Post menolak: " + (_pesan(d) or f"kode {r.status_code}"))
    return d


def _nama_akun(v):
    if isinstance(v, dict):
        return str(next((v[k] for k in ("display_name", "username", "handle", "name") if v.get(k)), "Tersambung"))[:60]
    return v[:60] if isinstance(v, str) else "Tersambung"


def akun(kunci):
    """Profil di Upload-Post, akun yang tersambung di tiap profil, dan sisa jatah bulan ini."""
    profil = []
    for p in _minta("GET", "/uploadposts/users", kunci).get("profiles") or []:
        sosial = p.get("social_accounts") or {}
        profil.append(dict(nama=str(p.get("username", "")), akun={k: _nama_akun(sosial[k]) for k in PLATFORM if sosial.get(k)}))
    jatah = None
    try:
        u = _minta("GET", "/uploadposts/me", kunci).get("api_usage") or {}
        if u.get("limit") is not None:
            jatah = dict(sisa=u.get("remaining"), batas=u["limit"])
    except KirimGagal:
        pass  # hanya keterangan tambahan
    return dict(profil=profil, jatah=jatah)


def halaman_facebook(kunci, profil):
    d = _minta("GET", "/uploadposts/facebook/pages", kunci, params={"profile": profil})
    return [dict(id=str(x.get("id") or x.get("page_id")), nama=str(x.get("name") or x.get("page_name") or "Halaman")) for x in d.get("pages") or d.get("data") or [] if x.get("id") or x.get("page_id")]


def _potong(t, n):
    return t if len(t) <= n else t[:n - 1].rstrip() + "…"


def isian(platform, judul, deskripsi, profil, halaman=""):
    """Satu judul dan deskripsi, disesuaikan dengan kotak teks tiap platform."""
    lengkap = f"{judul}\n\n{deskripsi}".strip()
    d = {"user": profil, "platform[]": list(platform), "title": _potong(judul, 100), "description": _potong(deskripsi, 4900), "async_upload": "true"}
    if "youtube" in platform:
        d.update(youtube_title=_potong(judul, 100), youtube_description=_potong(deskripsi, 4900), privacyStatus="public", selfDeclaredMadeForKids="false", categoryId="24", defaultLanguage="id", defaultAudioLanguage="id")
    if "tiktok" in platform:
        d.update(tiktok_title=_potong(lengkap, 2200))
    if "instagram" in platform:
        d.update(instagram_description=_potong(lengkap, 2200), media_type="REELS", share_to_feed="true")
    if "facebook" in platform:
        d.update(facebook_title=_potong(judul, 255), facebook_description=_potong(lengkap, 5000), facebook_media_type="REELS", **({"facebook_page_id": halaman} if halaman else {}))
    if "threads" in platform:
        d.update(threads_title=_potong(lengkap, 500))
    if "x" in platform:
        d.update(x_title=_potong(judul, 270))
    return d


def unggah(kunci, berkas, tanda, **k):
    """Mulai unggahan. `tanda` membuat pengulangan yang sama tidak terbit dua kali."""
    with open(berkas, "rb") as f:
        d = _minta("POST", "/upload", kunci, batas=600, data=isian(**k), files={"video": ("video.mp4", f, "video/mp4")}, headers={"Idempotency-Key": tanda})
    return d.get("request_id"), hasil(d)


def hasil(d):
    """{platform: {ok, url, pesan}} dari jawaban unggah atau status, hanya yang sudah pasti."""
    r, keluar = d.get("results") or {}, {}
    daftar = [{"platform": k, **v} for k, v in r.items() if isinstance(v, dict)] if isinstance(r, dict) else [x for x in r if isinstance(x, dict)]
    for x in daftar:
        if x.get("platform") not in PLATFORM or x.get("status") in ("queued", "pending", "processing", "in_progress", "retryable"):
            continue
        ok = x["success"] is True if "success" in x else x.get("status") == "completed"
        url = next((x[k] for k in ("post_url", "url") if str(x.get(k) or "").startswith("https://")), "")
        keluar[x["platform"]] = dict(ok=ok, url=url, pesan="" if ok else str(x.get("error") or x.get("error_message") or x.get("message") or "Ditolak tanpa keterangan.")[:200])
    return keluar


def status(kunci, permintaan):
    """(sudah_tuntas, hasil). Tuntas berarti tiap platform sudah punya jawaban."""
    d = _minta("GET", "/uploadposts/status", kunci, params={"request_id": permintaan})
    return d.get("status") in ("completed", "failed", "error"), hasil(d)


# ---------------------------------------------------------------- Metricool, dikerjakan oleh tugas terjadwal Claude
METRICOOL = ("youtube", "tiktok", "instagram", "facebook", "threads")


def info_metricool(platform, judul, deskripsi, media, terbit):
    """Isian createScheduledPost, siap dikirim apa adanya. `terbit` = jam WIB tanpa zona."""
    d = dict(autoPublish=True, draft=False, descendants=[], firstCommentText="", hasNotReadNotes=False, media=[media], mediaAltText=[], shortener=False,
             providers=[{"network": x} for x in platform], publicationDate=dict(dateTime=terbit, timezone="Asia/Jakarta"),
             text=_potong(deskripsi.strip() or judul, 500 if "threads" in platform else 2200))
    data = dict(youtube=dict(title=_potong(judul, 100), type="short", privacy="public", tags=[], category="ENTERTAINMENT", madeForKids=False),
                tiktok=dict(title=_potong(judul, 90), privacyOption="PUBLIC_TO_EVERYONE", disableComment=False, disableDuet=False, disableStitch=False),
                instagram=dict(type="REEL", showReelOnFeed=True), facebook=dict(type="REEL", title=_potong(judul, 255)), threads={})
    return {**d, **{f"{x}Data": data[x] for x in platform}}
