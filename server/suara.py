"""Suara: narasi ElevenLabs per adegan, nada diberatkan & diratakan, lalu dicampur dengan musik dan efek."""
import base64, hashlib, io, json, re, subprocess, time, urllib.error, urllib.request
from pathlib import Path

import imageio_ffmpeg
import numpy as np
import parselmouth as pm
import soundfile as sf
from parselmouth.praat import call
from scipy.signal import butter, fftconvolve, sosfilt

FF = imageio_ffmpeg.get_ffmpeg_exe()
SR = 44100
# id suara, geser nada (semiton), nada sasaran (Hz; None = nada aslinya), gaya bicara
SUARA = {
    "narator": ("aMfahrPrIAeZCR24Twfe", -2.8, 205, "[calm, warm storyteller]"),
    "anak": ("aMfahrPrIAeZCR24Twfe", -2.0, 222, "[calm]"),
    "kakek": ("GcHP6UfXX0zaHYu0b0ut", -1.3, 140, "[calm]"),
    "pria": ("Yd6s4XQggRRfViJo1St1", 1.5, None, "[calm]"),
    "monster": ("tX4zpyB6s34no1FgD0Mm", -2.0, None, "[deep, calm]"),
}
RASA = {"": "", "sedih": "[sad, quiet]", "takut": "[worried]", "tertawa": "[laughing]", "berbisik": "[whispering]", "senang": "[cheerful]"}
# Makin besar makin cepat. 1.0 = kecepatan video "Jangan Bergerak".
DASAR_TEMPO = 1.3


class SuaraGagal(Exception):
    """Pesannya aman dan sudah siap ditampilkan ke pengguna."""


def bersih(teks):
    return re.sub(r"\s+", " ", re.sub(r"[\[\]<>{}]", "", teks or "")).strip()


def _minta(teks, jenis, rasa, seed, kunci):
    vid, _, _, gaya = SUARA[jenis]
    badan = json.dumps(dict(text=f"{RASA.get(rasa) or gaya} {teks}", model_id="eleven_v3", language_code="id", seed=seed,
                            voice_settings=dict(stability=1.0, similarity_boost=0.8))).encode()
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{vid}/with-timestamps?output_format=mp3_44100_128"
    for k in range(3):
        try:
            req = urllib.request.Request(url, badan, {"Content-Type": "application/json", "xi-api-key": kunci})
            return json.loads(urllib.request.urlopen(req, timeout=90).read())
        except urllib.error.HTTPError as e:
            isi = e.read()[:400].decode("utf8", "replace")
            if e.code == 429 and k < 2:
                time.sleep(5)
                continue
            if e.code == 401 and "quota" not in isi:
                raise SuaraGagal("ElevenLabs menolak API key. Periksa kuncinya di Setelan.")
            if "quota" in isi:
                raise SuaraGagal("Kuota ElevenLabs habis.")
            raise SuaraGagal(f"ElevenLabs menolak permintaan (kode {e.code}).")
        except (urllib.error.URLError, TimeoutError):
            if k == 2:
                raise SuaraGagal("ElevenLabs tidak bisa dihubungi. Coba lagi sebentar lagi.")
            time.sleep(3)


def _ratakan(y, sasaran, kuat):
    """Persempit naik-turun nada di sekitar nada sasaran. kuat 0..1 = sisa naik-turunnya."""
    m = call(pm.Sound(y, SR), "To Manipulation", 0.01, 75, 600)
    p = call(m, "Extract pitch tier")
    n = call(p, "Get number of points")
    if n < 3:
        return y
    q = [(call(p, "Get time from index", i), call(p, "Get value at index", i)) for i in range(1, n + 1)]
    g = sasaran or float(np.median([f for _, f in q]))
    p2 = call("Create PitchTier", "x", 0, len(y) / SR)
    for t, f in q:
        call(p2, "Add point", t, g * (f / g) ** kuat)
    call([m, p2], "Replace pitch tier")
    o = call(m, "Get resynthesis (overlap-add)").values[0]
    return np.pad(o, (0, max(0, len(y) - len(o))))[: len(y)]


def kunci_adegan(teks, jenis, rasa, ulang, tempo):
    return hashlib.sha1(json.dumps([bersih(teks), jenis, rasa, ulang, round(tempo, 2), "v1"]).encode()).hexdigest()[:20]


def buat_adegan(teks, jenis, rasa, ulang, tempo, kunci, folder: Path):
    """Kembalikan (path wav, kata-kata, durasi). Hasil disimpan supaya kredit tidak terpakai dua kali."""
    teks = bersih(teks)
    jenis = jenis if jenis in SUARA else "narator"
    k = kunci_adegan(teks, jenis, rasa, ulang, tempo)
    fw, fj = folder / f"{k}.wav", folder / f"{k}.json"
    if fw.exists() and fj.exists():
        d = json.loads(fj.read_text())
        return fw, d["kata"], d["durasi"]
    mentah = folder / (hashlib.sha1(json.dumps([teks, jenis, rasa, ulang]).encode()).hexdigest()[:20] + ".mentah")
    if mentah.exists():
        d = json.loads(mentah.read_text())
    else:
        d = _minta(teks, jenis, rasa, 500 + ulang, kunci)
        mentah.write_text(json.dumps(d))
    _, st, sasaran, _ = SUARA[jenis]
    laju = DASAR_TEMPO * tempo
    r = subprocess.run([FF, "-v", "error", "-i", "-", "-af",
                        f"rubberband=pitch={2 ** (st / 12):.5f}:tempo={laju}:pitchq=quality:formant=shifted,highpass=f=85,"
                        "equalizer=f=170:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1:g=3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                       input=base64.b64decode(d["audio_base64"]), capture_output=True)
    if r.returncode:
        raise SuaraGagal("Suara dari ElevenLabs tidak bisa diolah.")
    y = np.frombuffer(r.stdout, "<f4").astype(float)
    a = np.where(np.abs(y) > 0.012)[0]
    if not len(a):
        raise SuaraGagal("ElevenLabs mengirim suara kosong. Tekan Ulang suara.")
    i0, i1 = max(0, a[0] - 400), min(len(y), a[-1] + 900)
    y = y[i0:i1]
    # potong jeda panjang di tengah kalimat
    H = 441
    senyap = np.sqrt(np.convolve(y ** 2, np.ones(H) / H, "same"))[::H] < 0.012
    simpan, z0 = np.ones(len(y), bool), None
    for q in range(len(senyap) + 1):
        if q < len(senyap) and senyap[q]:
            z0 = q if z0 is None else z0
        else:
            if z0 is not None and (q - z0) * H / SR > 0.3:
                simpan[int(z0 * H + 0.13 * SR): int(q * H - 0.13 * SR)] = False
            z0 = None
    cs = np.concatenate([[0], np.cumsum(simpan)])
    peta = lambda t: cs[int(np.clip(t * SR - i0, 0, len(y)))] / SR
    yy = y[simpan]
    for q in np.where(np.diff(simpan.astype(int)) == -1)[0]:
        c, w = cs[q + 1], np.linspace(1, 0, 220)
        if 220 < c < len(yy) - 220:
            yy[c - 220:c] *= w
            yy[c:c + 220] *= w[::-1]
    y = yy / np.sqrt((yy[np.abs(yy) > 0.02] ** 2).mean()) * 0.16
    y = np.tanh(_ratakan(y, sasaran, 0.55) * 0.8) / 0.8
    dur = len(y) / SR
    al = d["alignment"]
    ws, cur = [], None
    for ch, s_, e_ in zip(al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]):
        if ch.isspace():
            cur = None
        elif cur is None:
            cur = [ch, s_]
            ws.append(cur)
        else:
            cur[0] += ch
    asli = teks.split()
    ws = ws[-len(asli):]
    if len(ws) == len(asli):
        t = [min(dur, peta(w[1] / laju)) for w in ws] + [dur]
    else:  # pembagian rata menurut panjang kata
        p = np.cumsum([0] + [len(w) + 1 for w in asli])
        t = list(p / p[-1] * dur)
    kata = [[w, float(t[i]), float(t[i + 1])] for i, w in enumerate(asli)]
    sf.write(fw, y, SR)
    fj.write_text(json.dumps(dict(kata=kata, durasi=dur), ensure_ascii=False))
    return fw, kata, dur


def perkiraan(teks, tempo=1.0):
    """Waktu kasar sebelum suara dibuat, untuk pratinjau dan hitungan durasi."""
    w = bersih(teks).split() or ["…"]
    p, out, t = 0.062 / tempo, [], 0.0
    for x in w:
        d = (len(x) + 1.2) * p + (0.16 if x[-1] in ".,!?" else 0)
        out.append([x, t, t + d])
        t += d
    return out, t


JEDA = 0.3


def susun(proyek, durasi):
    """durasi: daftar (kata, lama) per adegan. Hasilnya garis waktu untuk mesin gambar."""
    t, segs = 0.12, []
    for i, (a, (kata, d)) in enumerate(zip(proyek["adegan"], durasi)):
        akhir = i == len(proyek["adegan"]) - 1
        jeda = 1.5 if akhir else float(a.get("jeda") or JEDA)
        segs.append(dict(voice=a.get("suara") or "narator", start=t, end=t + d, cut=t + d + jeda,
                         words=[[w, t + x, t + y] for w, x, y in kata], adegan=a))
        t += d + jeda
    judul = [x.strip().upper() for x in (proyek.get("judul1"), proyek.get("judul2")) if x and x.strip()]
    return dict(total=t, judul=judul, tokoh=proyek["tokoh"], segs=segs)


# ---------------------------------------------------------------- efek suara
def _efek(tm):
    N = int(tm["total"] * SR)
    fx = np.zeros(N + SR * 6)
    rg = np.random.default_rng(3)
    tt = lambda d: np.arange(int(d * SR)) / SR
    f = lambda n: 440 * 2 ** ((n - 69) / 12)

    def add(t, x, g=1.0):
        i = int(max(0, t) * SR)
        if i < N:
            x = x[: len(fx) - i]
            fx[i:i + len(x)] += x * g

    def noise(d, lo, hi):
        return sosfilt(butter(3, [lo, hi], "band", fs=SR, output="sos"), rg.standard_normal(int(d * SR)))

    def kilau(t, g=1):
        for q, n in enumerate((72, 76, 79, 84, 88)):
            k, w = tt(1.6), f(n)
            add(t + q * 0.06, (np.sin(2 * np.pi * w * k) + 0.35 * np.sin(2 * np.pi * w * 3.01 * k) * np.exp(-6 * k)) * np.exp(-2.6 * k) * np.minimum(1, k * 400), 0.13 * g)

    def whoosh(t, g=1):
        k = tt(0.4)
        add(t, noise(0.4, 400, 3500) * np.sin(np.pi * k / 0.4) ** 2, 0.13 * g)

    def pop(t, w=520, g=1):
        k = tt(0.12)
        add(t, np.sin(2 * np.pi * (w * k + 1500 * k * k)) * np.exp(-26 * k), 0.3 * g)

    def boing(t, w=190, g=1):
        k = tt(0.55)
        add(t, np.sin(2 * np.pi * (w * k + 150 * k * k) + 5 * np.sin(2 * np.pi * 13 * k) * np.exp(-5 * k)) * np.exp(-6 * k), 0.22 * g)

    def dum(t, g=1):
        k = tt(0.9)
        add(t, np.sin(2 * np.pi * (38 * k + 6 * (1 - np.exp(-20 * k)))) * np.exp(-4.5 * k), 0.9 * g)
        add(t, noise(0.5, 60, 700) * np.exp(-7 * tt(0.5)), 0.7 * g)

    def beku(t, g=1):
        k = tt(0.3)
        add(t, np.sin(2 * np.pi * (420 * k - 560 * k * k)) * np.exp(-9 * k), 0.22 * g)
        k = tt(0.5)
        add(t + 0.03, np.sin(2 * np.pi * 1900 * k) * np.exp(-13 * k), 0.07 * g)

    def tapak(a, b, j=0.2, g=1):
        while a < b:
            add(a, noise(0.07, 120, 1300) * np.exp(-45 * tt(0.07)), 0.35 * g)
            a += j

    def tawa(a, b):
        while a < b:
            for j in range(4):
                k, w = tt(0.1), rg.uniform(330, 560)
                add(a + j * 0.12, np.sin(2 * np.pi * w * k * (1 - 0.6 * k)) * np.hanning(len(k)), 0.05)
            a += rg.uniform(0.22, 0.4)

    def sorak(a, d):
        k = tt(d)
        e = np.minimum(1, k / 0.35) * np.minimum(1, (d - k) / 0.6)
        add(a, (noise(d, 350, 1500) + 0.6 * noise(d, 1500, 3800)) * e, 0.08)

    def angin(a, d, g=1):
        k = tt(d)
        add(a, noise(d, 250, 1100) * np.sin(np.pi * k / d), 0.25 * g)

    kilau(0.1, 0.7)
    st = 0.0
    norm = lambda x: re.sub(r"[^a-z0-9]", "", x.lower())
    for i, s in enumerate(tm["segs"]):
        a, cut = s["adegan"], s["cut"]
        if i:
            whoosh(st - 0.18)
        t0 = st + 0.25
        if a.get("kataEfek"):
            t0 = next((w[1] for w in s["words"] if norm(w[0]) == norm(a["kataEfek"])), t0)
        aksi = [q.get("aksi") for q in a.get("tokoh", [])]
        if any(q.get("ukuran") == "raksasa" for q in a.get("tokoh", [])):
            dum(st + 0.2, 0.8)
        for k in set(aksi):
            if k == "lari" or k == "lari_tempat": tapak(st, cut)
            elif k == "jalan": tapak(st, st + 1.5, 0.3, 0.8)
            elif k == "tertawa": tawa(st + 0.2, cut)
            elif k == "membeku": beku(st + 0.1)
            elif k == "takut": boing(st + 0.15, 380, 0.5)
            elif k == "lompat": boing(st + 0.1, 300, 0.7)
            elif k == "jatuh": boing(st + 0.05, 260, 0.7); dum(st + 0.45, 0.7)
            elif k == "sorak": sorak(st, cut - st)
            elif k == "terbang": angin(st, cut - st)
            elif k == "tunjuk": pop(st + 0.15, 420, 0.7)
        if a.get("aksiWarga") == "sorak" and a.get("warga"):
            sorak(st, cut - st)
        for k in a.get("efek", []):
            if k == "kilau": kilau(t0, 0.9)
            elif k == "hati": kilau(t0, 0.7)
            elif k == "guncang": dum(t0, 1.1)
            elif k == "kilat": add(t0, noise(0.5, 1500, 10000) * np.exp(-9 * tt(0.5)), 0.35); dum(t0, 0.8)
            elif k == "asap": whoosh(t0, 2.5); pop(t0, 300, 0.8)
            elif k == "abu": beku(t0)
            elif k in ("salju",): angin(st, cut - st, 0.6)
            elif k.startswith("angka"): pop(t0, 400 + 130 * int(k[-1]), 1)
            elif k in ("tanya", "seru"): pop(t0, 620, 1)
        st = cut
    ir = rg.standard_normal(int(1.5 * SR)) * np.exp(-3.5 * tt(1.5))
    ir /= np.sqrt((ir ** 2).sum())
    return (fx + 0.18 * fftconvolve(fx, ir)[: len(fx)])[:N]


def campur(tm, berkas_suara, musik, keluar: Path, musik_db=22.0, pakai_efek=True):
    """Musik berada musik_db desibel di bawah suara."""
    N = int(tm["total"] * SR)
    v = np.zeros(N)
    for s, fw in zip(tm["segs"], berkas_suara):
        y, _ = sf.read(fw)
        i = int(s["start"] * SR)
        y = y[: N - i]
        v[i:i + len(y)] += y
    env = sosfilt(butter(1, 4, fs=SR, output="sos"), np.abs(v))
    y = v.copy()
    if pakai_efek:
        y += _efek(tm) * 0.55 * (1 - 0.9 * np.clip(env * 22, 0, 1))
    if musik and Path(musik).exists():
        r = subprocess.run([FF, "-v", "error", "-i", str(musik), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True)
        mu = np.frombuffer(r.stdout, "<f4").astype(float)
        if len(mu):
            mu = np.resize(mu, N).copy()
            mu /= max(1e-9, np.sqrt((mu ** 2).mean()))
            redup = 1 - 0.55 * np.clip(env * 14, 0, 1)
            act = np.abs(v) > 0.03
            if act.any():
                mu *= np.sqrt((v[act] ** 2).mean()) / np.sqrt(((mu * redup)[act] ** 2).mean()) * 10 ** (-musik_db / 20)
            mu[:2000] *= np.linspace(0, 1, 2000)
            y += mu * redup
    ek = int(0.8 * SR)
    y[-ek:] *= np.linspace(1, 0, ek)
    buf = io.BytesIO()
    sf.write(buf, y / max(1e-9, np.abs(y).max()) * 0.95, SR, format="WAV")
    r = subprocess.run([FF, "-v", "error", "-y", "-i", "-", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), "-c:a", "aac", "-b:a", "192k", str(keluar)],
                       input=buf.getvalue(), capture_output=True)
    if r.returncode:
        raise SuaraGagal("Pencampuran suara gagal.")
