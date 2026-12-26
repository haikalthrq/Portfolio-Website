# Portfolio-Website — Agent Contract

Dokumen ini adalah kontrak mengikat untuk seluruh agen (Orchestrator, Builder CLI, Reviewer CLI) di workspace `/home/Uniserver/projects/Portfolio-Website`.

## 1. Sumber Kebenaran Otoritatif
1. Instruksi eksplisit owner.
2. [GOAL.md](GOAL.md) — **immutable/protected** bagi Builder; jangan mengubah `GOAL.md` tanpa persetujuan eksplisit owner.

## 2. Stack & Arsitektur Terkunci
- **Framework:** Astro + TypeScript + Tailwind CSS + Astro Content Collections (Zod schema).
- **Fonts:** Self-hosted via `@fontsource` (`Source Serif 4`, `Source Sans 3`, `IBM Plex Mono` dengan `tabular-nums`).
- **Interaktivitas:** Static-first; React islands minimal (`client:visible` / `client:idle`) **hanya** untuk interaksi bermakna (`Inspect source` RINGKAS, copy email). Seluruh konten utama wajib terbaca 100% tanpa JavaScript.
- **Visual Direction:** Light-first editorial (`#FAFAF7` bg, `#FFFFFF` surface, `#18231F` ink, `#145846` forest-green accent). Tanpa dark mode toggle di v1, tanpa WebGL/3D, tanpa animasi intro, tanpa skill bar persentase.
- **Bahasa Situs:** Full English.

## 3. Aturan Fakta & Anti-Halusinasi (Wajib)
- **OpenBill:** WAJIB ditulis sebagai **Pure Python 3.10+ stdlib + SQLite + zero-build vanilla ES modules/SVG** (zero external dependencies, zero credential scraping). **DILARANG** menyebut Node.js untuk OpenBill.
- **RINGKAS (angka kanonik CV per keputusan owner):** `109` official BPS publications (ID/EN), parser audit `807-cell` ground truth (`1.000` detection F1, `98.5%` exact cell-value match `334/339`, `266 s` warm median), `43` benchmark cases (`28` table, `15` narrative) atomic-facts (`22/22` exact, `0` false positives, `6/6` ambiguous abstentions, `0.857` Cell Table Hit@5 vs `0.750` hybrid), gated Qdrant embedding `EmbeddingGemma-2` (`0.606` dense-only Recall@10, `1,296 ms` p95 @ concurrency 4, rejecting `BGE-M3` `3,752 ms > 3,000 ms` CPU gate).
  - **DILARANG** mengklaim `98.5%` sebagai akurasi jawaban chatbot end-to-end.
  - **`#483` & `#491`:** Keduanya adalah real closed defects (`#491` closed & live-verified di `RINGKAS-2.0` `PR #495`).
  - Pisahkan tegas benchmark RINGKAS dari `RAG-Thesis` (skripsi: 3 chunking strategies, Qwen3, ChromaDB, 30 QA pairs, 416 annotations, matched-26 sensitivity, `Q001` `4,09` vs `147,78`).
- **Publikasi Wajib Ada:** Co-author jurnal **JITeCS** Universitas Brawijaya 2025 (`DOI: 10.25126/jitecs.2025101921`, GARUDA `11132105`).
- **PODES Batu 2024:** Bedakan tahun data (`2024`) vs magang BPS Kota Batu (`Jul – Sep 2025`); nyatakan bahwa `podesbatu.haikalathaya.cv` adalah demo portofolio pribadi, bukan portal resmi BPS.
- **Ruang Lingkup v1:** DILARANG menambahkan proyek privat `Antares` atau menu kosong `/lab` / `/writing`.

## 4. Guardrail Privasi Keras (Zero PII)
DILARANG memasukkan data berikut di file mana pun (kode, konten, aset, metadata, komentar, maupun `dist/`):
- Nomor KTP / NIK (16 digit), alamat rumah lengkap (jalan/RT/RW), tanggal lahir lengkap, agama, suku, status perkawinan, riwayat kesehatan, data orang tua/saudara, tanda tangan, file DRH mentah.
- **Nomor telepon / WhatsApp pribadi** (semua format `+62 8xx` / `08xx`). Gunakan hanya lokasi umum `Bekasi, Indonesia`, email `haikalthrq@gmail.com`, GitHub, dan LinkedIn.

## 5. Batas Eksekusi TRIAD
- **Builder (`agy2` / Gemini Helium `high–xhigh` adaptif):** Single-writer untuk implementasi & verifikasi lokal (`npm run build`, `npx astro check`, `python3 scripts/verify_portfolio.py`). Dilarang menjalankan `git add/commit/push/checkout/reset`, `gh`, `sudo`, atau mengubah `GOAL.md`.
- **Reviewer (`gpt-6.3-astra`):** Ketat `read-only` & `ephemeral` (2-pass: Pass 1 visual netral + Pass 2 binary `diff-guard` + `verify_portfolio.py`).
- **Verifikasi wajib sebelum klaim selesai:** `python3 scripts/verify_portfolio.py` (ditambah `npx astro check && npm run build` setelah Astro terpasang).
