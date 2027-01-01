"""Suara: narasi ElevenLabs per adegan, nada diberatkan & diratakan, lalu dicampur dengan musik dan efek."""
import base64, hashlib, io, json, re, subprocess, time, urllib.error, urllib.request
from pathlib import Path

import imageio_ffmpeg
import numpy as np
import soundfile as sf
from scipy.signal import butter, fftconvolve, sosfilt, sosfiltfilt

FF = imageio_ffmpeg.get_ffmpeg_exe()
SR = 44100
# Suara dipakai murni: tanpa geser nada, tanpa penyaring, tanpa perataan. Semua tokoh dipilih yang latarnya hening.
SUARA = {
    "narator_yono": "wtaAYw9Hw6Q1hObmf9qF",
    "narator_ara": "PdpmT2AR9MqntVMKRiRT",
    "narator_naya": "Mmxx4LIgXY55V0tU6nqZ",
    "narator_imel": "aMfahrPrIAeZCR24Twfe",
    "narator_koko": "18tT0BqUzgW3DYSBWtji",
    "narator_vik": "DxHSoSfqjcPfPbzWJ8Va",
    "anak": "aMfahrPrIAeZCR24Twfe",
    "gadis": "TrU3igk19A4aIUi2GAA2",
    "pemuda": "eESTQeTcGUli0jYysKtx",
    "pria": "ieGhODKew1vq7hk7W2fU",
    "ibu": "LcvlyuBGMjj1h4uAtQjo",
    "nenek": "bJDJ2culDF5curzpPboT",
    "kakek": "tX4zpyB6s34no1FgD0Mm",
    "monster": "LxiqOV1uxBCgYTeitAHf",
}
# Suara ini dibuat untuk Eleven v4; di v3 bunyinya seperti orang lain. Setelan suara tidak dikirim = setelan asli pemiliknya.
HANYA_V3 = {SUARA["narator_vik"]}
NARATOR = [k for k in SUARA if k.startswith("narator_")]
RASA = {"": "", "sedih": "[sad]", "takut": "[worried]", "tertawa": "[laughing]", "berbisik": "[whispering]", "senang": "[cheerful]"}


class SuaraGagal(Exception):
    """Pesannya aman dan sudah siap ditampilkan ke pengguna."""


def bersih(teks):
    return re.sub(r"\s+", " ", re.sub(r"[\[\]<>{}]", "", teks or "")).strip()


def _minta(teks, jenis, seed, kunci):
    vid = SUARA[jenis]
    badan = json.dumps(dict(text=teks, model_id="eleven_v3" if vid in HANYA_V3 else "eleven_v4", language_code="id", seed=seed)).encode()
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


def kunci_adegan(teks, jenis, rasa, ulang, tempo):
    return hashlib.sha1(json.dumps([bersih(teks), SUARA[jenis], rasa, ulang, round(tempo, 2), "v4-asli"]).encode()).hexdigest()[:20]


def _pcm(mp3, saring, sr=SR):
    r = subprocess.run([FF, "-v", "error", "-i", "-", "-af", saring, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], input=mp3, capture_output=True)
    if r.returncode:
        raise SuaraGagal("Suara dari ElevenLabs tidak bisa diolah.")
    return np.frombuffer(r.stdout, "<f4").astype(float)


def keras(y, sr=SR):
    """Kekerasan bagian yang bersuara (dB), dengan bobot pendengaran K sederhana."""
    z = sosfilt(butter(2, 100, "high", fs=sr, output="sos"), y)
    z = z + 0.58 * sosfilt(butter(1, 1700, "high", fs=sr, output="sos"), z)
    n = int(0.1 * sr)
    e = (z[: len(z) // n * n].reshape(-1, n) ** 2).mean(1) if len(z) >= n else np.array([(z ** 2).mean()])
    e = e[e > e.max() * 0.02]
    return 10 * np.log10(e.mean() + 1e-12)


def _potong(y, d, mulai, akhir, teks, laju, fw, fj):
    """Ambil satu kalimat (huruf ke-mulai..akhir) dari rekaman y, lalu simpan apa adanya."""
    st, en, ch = d["character_start_times_seconds"], d["character_end_times_seconds"], d["characters"]
    lalu = en[mulai - 1] if mulai else 0.0
    nanti = st[akhir] if akhir < len(st) else len(y) / SR * laju
    # batas di tengah jeda antarkalimat
    w0 = max(lalu, (lalu + st[mulai]) / 2 if mulai else 0.0) / laju
    w1 = (min(nanti, (en[akhir - 1] + nanti) / 2) if akhir < len(st) else nanti) / laju
    o = int(w0 * SR)
    y = y[o:int(w1 * SR)].copy()
    g = 0.02 * (np.abs(y).max() if len(y) else 0)
    a = np.where(np.abs(y) > g)[0]
    if not len(a) or np.abs(y).max() < 0.01:
        raise SuaraGagal("ElevenLabs mengirim suara kosong. Tekan Ulang suara.")
    i0, i1 = max(0, a[0] - 900), min(len(y), a[-1] + 3500)
    y = y[i0:i1]
    peta = lambda t: float(np.clip(t / laju * SR - o - i0, 0, len(y))) / SR
    y[:300] *= np.linspace(0, 1, 300)
    y[-1500:] *= np.linspace(1, 0, 1500)[-len(y[-1500:]):]
    dur = len(y) / SR
    asli, t, baru = teks.split(), [], True
    for i in range(mulai, akhir):
        if ch[i].isspace():
            baru = True
        elif baru:
            t.append(min(dur, peta(st[i])))
            baru = False
    if len(t) == len(asli):
        t.append(dur)
    else:  # pembagian rata menurut panjang kata
        p = np.cumsum([0] + [len(w) + 1 for w in asli])
        t = list(p / p[-1] * dur)
    kata = [[w, float(t[i]), float(t[i + 1])] for i, w in enumerate(asli)]
    sf.write(fw, y, SR, subtype="PCM_16" if np.abs(y).max() < 1 else "FLOAT")
    fj.write_text(json.dumps(dict(kata=kata, durasi=dur), ensure_ascii=False))


def buat_semua(baris, tempo, kunci, folder: Path, maju=lambda n: True):
    """baris: daftar (teks, jenis, rasa, ulang). Kembalikan (wav, kata, durasi) tiap baris.

    Kalimat yang belum ada dibacakan sekaligus per suara, jadi intonasinya mengalir seperti orang bercerita.
    Kalimat yang diubah belakangan dibuat sendiri, sehingga kredit tidak terpakai untuk yang lain.
    """
    baris = [(bersih(t), j, r, u) for t, j, r, u in baris]
    nama = [kunci_adegan(*b, tempo) for b in baris]
    ada = lambda i: (folder / f"{nama[i]}.wav").exists() and (folder / f"{nama[i]}.json").exists()
    grup, lihat = {}, set()
    for i, (t, j, r, u) in enumerate(baris):
        if ada(i) or nama[i] in lihat:
            continue
        lihat.add(nama[i])
        g = grup.setdefault((j, u), [[]])
        if g[-1] and sum(len(baris[k][0]) + 20 for k in g[-1]) + len(t) > 1400:
            g.append([])
        g[-1].append(i)
    for (j, u), bagian in grup.items():
        for b in bagian:
            if not maju(sum(ada(i) for i in range(len(baris)))):
                return None
            teks, letak = "", []
            for i in b:
                teks += ("\n\n" if teks else "") + (RASA.get(baris[i][2], "") + " " if RASA.get(baris[i][2]) else "")
                letak.append((len(teks), len(teks) + len(baris[i][0])))
                teks += baris[i][0]
            mentah = folder / (hashlib.sha1(json.dumps([teks, SUARA[j], u, "v4-asli"]).encode()).hexdigest()[:20] + ".mentah")
            if mentah.exists():
                d = json.loads(mentah.read_text())
            else:
                d = _minta(teks, j, 500 + u, kunci)
                mentah.write_text(json.dumps(d))
            al = d["alignment"]
            isi = "".join(al["characters"])
            if isi != teks:  # penanda rasa kadang tidak ikut dikembalikan: cari kalimatnya berurutan
                letak, dari = [], 0
                for i in b:
                    a = isi.find(baris[i][0], dari)
                    if a < 0:
                        raise SuaraGagal("Suara dari ElevenLabs tidak cocok dengan naskah. Coba lagi.")
                    dari = a + len(baris[i][0])
                    letak.append((a, dari))
            laju = tempo  # 1.0 = kecepatan asli, rekaman tidak disentuh
            y = _pcm(base64.b64decode(d["audio_base64"]), "anull" if abs(laju - 1) < 0.005 else f"rubberband=tempo={laju:.4f}:pitchq=quality")
            y *= 10 ** ((-20 - keras(y)) / 20)  # satu volume tetap untuk seluruh rekaman
            for i, (a, z) in zip(b, letak):
                _potong(y, al, a, z, baris[i][0], laju, folder / f"{nama[i]}.wav", folder / f"{nama[i]}.json")
    maju(len(baris))
    out = []
    for n in nama:
        d = json.loads((folder / f"{n}.json").read_text())
        out.append((folder / f"{n}.wav", d["kata"], d["durasi"]))
    return out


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
    return dict(total=t, judul=judul, tokoh=proyek["tokoh"], tempatBaru=proyek.get("tempatBaru") or [], bendaBaru=proyek.get("bendaBaru") or [], segs=segs)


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
            elif k == "membeku": beku(st + 0.1)
            elif k == "takut": boing(st + 0.15, 380, 0.5)
            elif k == "lompat": boing(st + 0.1, 300, 0.7)
            elif k == "jatuh": boing(st + 0.05, 260, 0.7); dum(st + 0.45, 0.7)
            elif k == "tunjuk": pop(st + 0.15, 420, 0.7)
        for k in a.get("efek", []):
            if k == "kilau": kilau(t0, 0.9)
            elif k == "hati": kilau(t0, 0.7)
            elif k == "guncang": dum(t0, 1.1)
            elif k == "kilat": add(t0, noise(0.5, 1500, 10000) * np.exp(-9 * tt(0.5)), 0.35); dum(t0, 0.8)
            elif k == "asap": whoosh(t0, 2.5); pop(t0, 300, 0.8)
            elif k == "abu": beku(t0)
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
    bicara = np.clip(env / 0.02, 0, 1)
    act = np.abs(v) > 0.02
    acuan = np.sqrt((v[act] ** 2).mean()) if act.any() else 0.1
    y = v.copy()
    if pakai_efek:
        # efek tidak pernah lebih keras daripada suara: paling tinggi 10 dB di bawahnya, 26 dB saat ada yang bicara
        fx = _efek(tm)
        e = np.sqrt(np.maximum(1e-12, sosfiltfilt(butter(1, 8, fs=SR, output="sos"), fx ** 2)))
        y += fx * np.minimum(0.5, acuan * 10 ** (-(10 + 16 * bicara) / 20) / (e + 1e-9))
    if musik and Path(musik).exists():
        r = subprocess.run([FF, "-v", "error", "-i", str(musik), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True)
        mu = np.frombuffer(r.stdout, "<f4").astype(float)
        if len(mu):
            mu = np.resize(mu, N).copy()
            mu *= acuan * 10 ** (-(musik_db - 4) / 20) / max(1e-9, np.sqrt((mu ** 2).mean()))
            mu[:2000] *= np.linspace(0, 1, 2000)
            y += mu * 10 ** (-4 * bicara / 20)
    ek = int(0.8 * SR)
    y[-ek:] *= np.linspace(1, 0, ek)
    buf = io.BytesIO()
    sf.write(buf, y, SR, format="WAV", subtype="FLOAT")
    # satu penguatan tetap untuk seluruh video, supaya volumenya tidak naik-turun sendiri
    r = subprocess.run([FF, "-hide_banner", "-i", "-", "-af", "ebur128", "-f", "null", "-"], input=buf.getvalue(), capture_output=True)
    lufs = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr.decode("utf8", "replace"))[-1])
    # dikeraskan hanya sejauh puncaknya tidak perlu ditekan; pembatas cuma pengaman
    puncak = 20 * np.log10(max(1e-9, np.abs(y).max()))
    naik = max(min(-14 - lufs, -1.5 - puncak), -15.5 - lufs)
    r = subprocess.run([FF, "-v", "error", "-y", "-i", "-", "-af", f"volume={naik:.2f}dB,alimiter=limit=0.89:attack=3:release=60:level=false",
                        "-ar", str(SR), "-c:a", "aac", "-b:a", "256k", str(keluar)], input=buf.getvalue(), capture_output=True)
    if r.returncode:
        raise SuaraGagal("Pencampuran suara gagal.")
