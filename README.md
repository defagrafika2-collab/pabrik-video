# Pabrik Video

Panel untuk membuat video cerita balok 3D vertikal.

- `server/`: panel (FastAPI). Menyimpan naskah, membuat suara lewat ElevenLabs, mencampur musik, mengatur jadwal render, dan mengunggah video ke beberapa platform lewat Upload-Post (`kirim.py`).
- `pekerja/`: perender untuk komputer Windows. Diunduh dari panel, lalu jalankan `PASANG.bat`.
- `mesin/`: sumber mesin gambar three.js. Setelah diubah: `cd mesin && npm install && python3 rakit.py`.

API key, kata sandi, dan musik tidak disimpan di repo. Semuanya diisi lewat panel dan tersimpan di volume `data`.
Variabel: `KODE_PASANG` (sekali pakai, untuk membuat kata sandi pertama), `MODEL_CLAUDE`, `SUMBER` (tarball kode).
