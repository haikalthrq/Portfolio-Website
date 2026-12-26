# GOAL.md — Portofolio Website Haikal Thoriq Athaya (`haikalathaya.cv`)

> **Status:** Authoritative Specification & Execution Contract (v1)  
> **Tanggal:** 27 Desember 2026  
> **Repositori:** `https://github.com/haikalthrq/Portfolio-Website`  
> **Domain Target:** `https://haikalathaya.cv`  
> **Bahasa Website:** Full English  
> **Basis Penyusunan:** Sintesis terverifikasi dari Riset 1 (arsitektur eksekusi, tech stack, schema metrik, QA) + Riset 2 (ketelitian teknis, studi kasus berbasis pertanyaan nyata, karakter visual, kurasi referensi) + audit fakta langsung terhadap repositori GitHub dan status live produksi per 26 Desember 2026.

---

## 1. North Star & Tujuan Utama

### Benang Merah
> **"When a system shows a number, how do you know you can trust it?"**

Website portofolio ini bukan sekadar galeri template atau daftar teknologi. Tujuannya adalah membuktikan — dalam 10 detik pertama bagi pembaca cepat, dan sedalam mungkin bagi reviewer teknis — bahwa Haikal membangun **sistem AI, data, dan backend yang dapat diverifikasi**: bersumber pada bukti primer, sadar batas data, dan diuji secara ketat.

### Target Audiens (Semua Jalur)
| Pembaca | Pertanyaan Utama | Jalur di Website |
|---|---|---|
| **HR / Recruiter** | Apa spesialisasi, latar pendidikan, dan pengalaman kerjanya? | Hero → Selected Work → Experience & Education → Public CV |
| **Hiring Manager / Tech Lead** | Kontribusi pribadinya apa, dan keputusan engineering apa yang diambil? | Case Studies (`My Role` → `Engineering Decisions` → `Verification`) |
| **AI / ML Engineer** | Bagaimana kualitas retrieval & jawaban dievaluasi, dan di mana sistem bisa gagal? | RINGKAS → Evaluation & Failure Cases (`#483`, `#491`) → RAG-Thesis (`Q001`) |
| **Backend / Systems Engineer** | Bagaimana sistem menangani log berulang, auth, privasi, dan error? | OpenBill → Data Flow & Tests → Selected Systems Archive |
| **Instansi / Data / Akademik** | Apa relevansinya dengan data publik, statistik resmi, dan riset ilmiah? | PODES Batu (BPS) → RINGKAS → RAG-Thesis & Jurnal JITeCS 2025 |

### Prinsip Ruang Lingkup v1 (Anti-Bloat)
- **Wajib ada di v1:** Beranda yang tajam, 4 studi kasus berbukti nyata (3 flagship + 1 riset skripsi), publikasi jurnal JITeCS 2025, arsip ringkas sistem lainnya, halaman About/Profil, dan jalur kontak + CV publik yang bersih.
- **DILARANG di v1:**
  - Menu kosong atau halaman *"Coming Soon"* (jangan tampilkan `/writing` atau `/lab` sebelum materinya siap).
  - Proyek privat **Antares** (3D/Luau) — drop total dari v1 sampai ada aset publik yang relevan dan siap ditayangkan.
  - Skill bar persentase, deretan badge logo teknologi tanpa konteks, klaim dampak tanpa bukti ukur, animasi intro sinematik, WebGL otomatis, atau scroll hijacking.
  - Dark mode toggle di v1 — prioritaskan light mode hingga sempurna; dark mode hanya boleh ditambahkan jika seluruh screenshot, diagram, dan peta sudah lulus audit kontras di kedua tema.

---

## 2. Identitas & Positioning

- **Nama:** Haikal Thoriq Athaya
- **Label Peran Utama:** `Applied AI & Backend Engineer`
- **Lokasi Publik:** `Bekasi, Indonesia`
- **Konsistensi Lintas Kanal:** Judul peran, periode magang, pendidikan, dan judul proyek harus selaras di Website, [GitHub](https://github.com/haikalthrq), [LinkedIn](https://www.linkedin.com/in/haikalthrq/), dan CV publik.
- **Framing AI-Assisted Workflow (Transparan & Profesional):**
  Merujuk `ringkas-showcase/docs/ai-workflow.md`, posisikan metode kerja Haikal sebagai **Specification-Driven & Verification-First Engineering**: coding agents digunakan untuk mempercepat drafting implementasi/refactor, sementara Haikal memegang penuh arsitektur, kontrak data, kebijakan korpus, acceptance criteria, diff review, live black-box QA, dan release gates — dilengkapi kontribusi hands-on langsung pada PODES Batu, RAG-Thesis, dan tooling lainnya.

---

## 3. Arsitektur Informasi & Peta Rute

### Rute v1 (Peluncuran)
| Rute | Fungsi | Prioritas |
|---|---|---|
| `/` | Beranda: Hero + bukti sitasi RINGKAS, 3 Flagship Case Studies, Research & Publication (RAG-Thesis + JITeCS), Experience/Education/Recognition, Selected Systems Archive (tabel ringkas), Contact | Wajib |
| `/work/ringkas` | Studi Kasus 01: Citation-first RAG atas data statistik resmi BPS | Wajib |
| `/work/podes-batu` | Studi Kasus 02: Portal statistik desa & peta geospasial PODES 2024 (Magang BPS) | Wajib |
| `/work/openbill` | Studi Kasus 03: Zero-dependency Python monitoring dashboard untuk AI coding agents | Wajib |
| `/work/rag-thesis` | Studi Kasus Riset 04: Evaluasi chunking terkontrol & jebakan overlap leksikal (`Q001`) | Wajib |
| `/about` | Biografi ringkas, riwayat pendidikan/magang/sertifikasi/penghargaan, ringkasan komunikasi/Humas, prinsip verifikasi, tautan CV publik | Wajib |

### Navigasi Utama v1
- Kiri: `Haikal Thoriq Athaya` (tautan ke `/`)
- Kanan: `Work` · `Research` · `About` · `CV` · `Contact`
- Setiap halaman studi kasus memiliki tautan kembali ke daftar karya dan navigasi ke studi kasus berikutnya.

### Ditunda ke v2 (Di Luar Scope v1)
- `/writing` (hanya dibuka saat minimal 2 artikel selesai, misalnya *"Zero Is Not Missing"* dan *"When Table-Aware Retrieval Fails"*).
- Toggle dark mode (setelah audit kontras aset).
- Toggle bilingual ID/EN (jika dibutuhkan untuk lamaran khusus berbahasa Indonesia).

---

## 4. Sistem Visual, Tipografi & Interaksi

Menggabungkan **karakter editorial hangat dari Riset 2** dengan **presisi token & tata letak dari Riset 1**.

### 4.1 Palet Warna (Light-First Editorial)
| Token | Hex | Pemakaian |
|---|---|---|
| `--bg` | `#FAFAF7` | Latar halaman utama (warm paper) |
| `--surface` | `#FFFFFF` | Kartu cuplikan produk, tabel, blok kode |
| `--surface-subtle` | `#F2F4F1` | Header tabel, chip metrik, callout keterbatasan |
| `--ink` | `#18231F` | Teks utama & heading (deep forest charcoal) |
| `--ink-muted` | `#4F5D57` | Subjudul, tanggal, caption, teks sekunder |
| `--accent` | `#145846` | Tautan, penanda sitasi, tombol utama, focus ring (deep forest green) |
| `--accent-soft` | `#E6F1ED` | Sorotan sel tabel aktif & badge sumber terverifikasi |
| `--border` | `#DCE2DE` | Garis pemisah tipis (`1px`); perkuat ke `#B7C2BC` untuk border kontrol interaktif |
| `--status-verified` | `#0F6A4A` | Status terverifikasi (wajib disertai label teks, bukan warna saja) |
| `--status-caution` | `#9A4D1A` | Catatan batas klaim / status parsial / akses login |

### 4.2 Tipografi & Grid
- **Heading & Judul Studi Kasus:** `Source Serif 4` (editorial, berwibawa, tidak generik).
- **Body & UI:** `Source Sans 3` (`17px–18px` body, line-height `1.55–1.65`, lebar baca artikel `65–75ch`).
- **Angka, Metrik, Tanggal, Label Sitasi & Kode:** `IBM Plex Mono` atau `JetBrains Mono` dengan `font-variant-numeric: tabular-nums`.
- **Self-Hosting Font:** Gunakan paket `@fontsource/*` agar tidak ada ketergantungan CDN eksternal dan bebas layout shift.
- **Grid & Responsivitas:**
  - Desktop: `max-width: 1180px`, grid 12 kolom, gap `24px`.
  - Hero desktop: proporsi **7 kolom teks (kiri)** + **5 kolom cuplikan bukti RINGKAS (kanan)**.
  - Mobile (`360px–390px`): padding horizontal `16px–20px`, urutan hero: Nama → Peran → 1 kalimat nilai utama → Tombol CTA → Cuplikan bukti RINGKAS.

### 4.3 Aturan Interaksi
- **Satu interaksi khas yang bermakna (bukan dekorasi):**
  - Pada cuplikan **RINGKAS** (di Hero dan `/work/ringkas`), tombol **`Inspect source`** (dapat diakses klik & keyboard) menyorot baris/sel tabel sumber yang mendukung angka pada jawaban, menampilkan nomor halaman & dokumen primer.
  - **Graceful degradation:** Tanpa JavaScript, jawaban + potongan tabel + tautan sumber tetap terbaca utuh 100%.
- **Transisi:** `150ms–250ms ease-out` saja; patuhi `@media (prefers-reduced-motion: reduce)` sepenuhnya.
- **Salin Email:** Tombol copy email dengan umpan balik teks (`Copied`) + fallback tautan `mailto:haikalthrq@gmail.com`.
- **Tanpa hover-only info:** Tidak boleh ada informasi penting yang hanya muncul saat hover (mobile & keyboard wajib mendapat akses setara).

---

## 5. Konten Terverifikasi & Spesifikasi Studi Kasus

### 5.1 Hero & Beranda (Bahasa Inggris)

**Naskah Hero:**
> **Haikal Thoriq Athaya**  
> Applied AI & Backend Engineer · Bekasi, Indonesia
>
> **I build AI and data systems that people can verify.**
>
> Informatics Engineering graduate from Universitas Brawijaya (Cum Laude, GPA 3.92). I build citation-grounded retrieval systems over official Indonesian statistics, geospatial analytics portals, and zero-dependency backend tooling—focused on primary-source evidence, explicit refusal, and reproducible evaluation.
>
> `[View Selected Work]` · `[Download CV]` · `[GitHub]` · `[LinkedIn]` · `[Email]`

**Foto Profil:** Tidak ditampilkan di v1 (fokus pada karya dan bukti terukur; keputusan ini bisa diubah nanti bila diinginkan).

**Struktur Bagian Beranda (Berurutan):**
1. **Hero + RINGKAS Live Citation Proof** (1 pertanyaan nyata, 1 angka jawaban, potongan tabel sumber dengan tombol `Inspect source`, dan caption konteks sumber).
2. **Selected Case Studies (01–03):**
   - `01` **RINGKAS** — *When should an AI refuse to answer?*
   - `02` **PODES Batu 2024** — *Why zero is not missing data*
   - `03` **OpenBill** — *Preventing double-counted AI token usage*
3. **Research & Publication:**
   - **RAG-Thesis (`04`)** — *When lexical overlap hides wrong numbers (`Q001`)* → tautan ke `/work/rag-thesis` & repo.
   - **Peer-Reviewed Journal Paper (JITeCS 2025):** Co-author, *"Comparative Analysis of Machine Learning Algorithms for Optimal Decision-Making in Data-Driven Applications,"* *Journal of Information Technology and Computer Science (JITeCS)*, Universitas Brawijaya, 2025 · [DOI `10.25126/jitecs.2025101921`](https://doi.org/10.25126/jitecs.2025101921) · [GARUDA](https://garuda.kemdiktisaintek.go.id/author/view/11132105).
4. **Experience, Education & Recognition:**
   - **BPS Kota Batu** — Data Science & Data Analyst Intern (Jul 28 – Sep 29, 2025).
   - **Universitas Brawijaya** — B.Sc. (S.Kom.) in Informatics Engineering, 2026 · GPA `3.92 / 4.00` (*Cum Laude*).
   - **Coding Camp 2025 (DBS Foundation & Dicoding)** — Machine Learning Engineer Learning Path · Best Capstone Team **Top 20 of 398** (*CoReer*, Team `CC25-CF031`).
   - **Additional Credentials:** AWS Academy Data Engineering (2025), TOEFL ITP 570, 1st Favorite Winner PKM-VGK LP2PKM UB (2023), 1st Place PKM-VGK Dekan Cup FILKOM UB (2022).
   - **Communication & Leadership (ringkas 1 paragraf):** Public relations & technical coordination across HOLOGY 7.0 (hundreds of competition teams), IEEE FEST UB 2024, and ESC HMDTIF FILKOM UB.
5. **Selected Systems & Archive (Tabel Ringkas 1 Baris per Proyek):**
   - **Pita** — Zero-dep Node.js + FFmpeg Whisper Large V3 Turbo transcription studio (200 MiB chunked uploads, ephemeral zero-disk retention) · `Login-protected` · [Live](https://pita.haikalathaya.cv) · [Public Showcase](https://github.com/haikalthrq/pita-showcase).
   - **Kanvas** — Zero-dep Node.js FLUX.2 multi-turn image studio & API gateway with Vision LLM AI Director and 3-account Cloudflare failover · `Login-protected` · [Live](https://kanvas.haikalathaya.cv) · [Public Showcase](https://github.com/haikalthrq/kanvas-showcase).
   - **TRIAD-Orchestration** — Model-agnostic tri-agent orchestration framework (Orchestrator / Builder / Isolated Reviewer) with automated diff guards & CI · `Open Source` · [Code](https://github.com/haikalthrq/TRIAD-Orchestration).
   - **CoReer** — AI CV-to-job matching web app (TensorFlow, Flask, Node.js); Top 20/398 Capstone (team project — cantumkan kontribusi individu terverifikasi) · `Team Project` · [Code](https://github.com/haikalthrq/CoReer).
   - **Monke-Bot** — Privilege-separated Discord control bot for self-hosted Valheim servers using allowlisted `systemd` operations & CI tests · `Open Source` · [Code](https://github.com/haikalthrq/Monke-Bot).
6. **Contact Footer:** Email (`haikalthrq@gmail.com` + tombol copy), GitHub, LinkedIn, Public CV PDF, lokasi (`Bekasi, Indonesia`).

---

### 5.2 Template Wajib untuk Setiap Studi Kasus
Setiap halaman `/work/*` wajib mengikuti urutan konsisten:
1. **Overview & Question** (1 pertanyaan tajam + 1 visual utama ber-caption).
2. **Problem & Constraints** (mengapa ini sulit di dunia nyata).
3. **My Role & Ownership** (kontribusi individu yang terverifikasi; atribusi tim/agen coding secara jujur).
4. **Architecture & Engineering Decisions** (diagram ringkas + 2–3 trade-off utama).
5. **Evaluation, Defects & Limitations** (metrik lengkap dengan satuan/sampel/lingkup + minimal 1 kasus gagal/bug nyata dan cara verifikasinya).
6. **Resources & Verification Links** (demo publik/label login, showcase, kode, dokumen evaluasi).

---

### 5.3 Detail & Batas Fakta Per Studi Kasus

#### Case Study 01 — RINGKAS (`/work/ringkas`)
- **Pertanyaan Pembuka:** *"When should an AI refuse to answer?"*
- **Disclaimer Wajib:** Proyek independen yang menggunakan sumber data publik BPS (BPS Web API nasional + 99 publikasi PDF terverifikasi BPS Provinsi DKI Jakarta di bawah kebijakan korpus `v2`); **bukan** portal resmi BPS. Sebutkan bahwa pertanyaan bebas pada live app memerlukan login, sedangkan contoh terverifikasi terbuka publik di `ringkasdata.com`.
- **Sumber Kerja:** [Live](https://ringkasdata.com) · [Showcase](https://github.com/haikalthrq/ringkas-showcase) · [Evaluation](https://github.com/haikalthrq/ringkas-showcase/blob/main/docs/evaluation.md) · [QA Log](https://github.com/haikalthrq/ringkas-showcase/blob/main/docs/qa-log.md) · [AI Workflow](https://github.com/haikalthrq/ringkas-showcase/blob/main/docs/ai-workflow.md) · Aset: `assets/ringkas-verified-citation.png`, `assets/ringkas-landing.png`.
- **Dua Defect Nyata yang Ditonjolkan:**
  1. **`#483` (Closed — Multi-Unit Chart Mixing):** Grafik sebelumnya mencampur tahun, nilai Rupiah, dan poin indeks pada satu sumbu-Y. Solusi: pemisahan seri berdasarkan satuan kompatibel dan penolakan plot campuran.
  2. **`#491` (Closed & Live-Verified pada `RINGKAS-2.0` `PR #495` / `cb8f33727712` — Metric Semantic Confusion):** Pertanyaan pertumbuhan PDRB total sebelumnya berisiko dijawab dengan angka PDRB per kapita. Solusi: bidirectional scope-denominator guard + ekstraksi basis harga kanonik (ADHK vs ADHB) dan verifikasi live QA pada BPS DKI Jakarta (`var=288` vs `var=286`). *(Catatan Pra-Rilis: sinkronkan `ringkas-showcase/docs/qa-log.md` agar status `#489`–`#491` mencerminkan status Closed terkini.)*
- **Aturan Ketat Angka Benchmark (Anti Salah Tafsir):**
  - **`99.47%`:** WAJIB diberi caption bahwa ini adalah akurasi angka & posisi baris/kolom **parser** (`P1 Docling TableFormer ACCURATE`) pada **satu PDF BPS 40 halaman** (*Profil Pengangguran Provinsi DKI Jakarta 2021*, `753` referensi numerik; `95.22%` relasi penuh pada `n=251`). **Dilarang** menyebutnya sebagai akurasi jawaban chatbot RINGKAS.
  - **Chunking A–E (43 kasus: 35 terverifikasi, 8 ambigu; `BAAI/bge-m3` CPU):** Metode `A` (recursive) unggul pada `Recall@5` (`0.771`, `27/35`), `MRR` (`0.6095`), `nDCG@10` (`0.6861`). Metode `E` (hybrid + table-aware) unggul pada `Recall@1` (`0.514`) & table `MRR` (`0.7468`), **dengan pengungkapan jujur confound** kehilangan span naratif pada `N34`/`N35`.
  - **Benchmark III (`B2` vs `B3`, 180 pertanyaan held-out, 6 publikasi):** Jangan membuat grafik komposisi persentase dari 180 sebelum selisih `147 + 30 = 177` vs `180` direkonsiliasi dari manifest asli. Offline timing tetap diberi label `PARTIAL` (tanpa klaim pemenang kecepatan).
  - **Pisahkan Tegas dari `RAG-Thesis`:** Jangan menggabungkan angka benchmark RINGKAS dengan angka skripsi karena dataset, model embedding, dan konfigurasi berbeda.

#### Case Study 02 — PODES Batu 2024 (`/work/podes-batu`)
- **Pertanyaan Pembuka:** *"Why zero is not missing data — and how it changes regional rankings."*
- **Disclaimer Wajib:** Dikembangkan saat magang Data Science & Data Analyst di **BPS Kota Batu (28 Jul – 29 Sep 2025)** menggunakan data publik **PODES & IKG 2024**. Bedakan jelas tahun data (`2024`) vs tahun pengerjaan (`2025`). Deployment `podesbatu.haikalathaya.cv` adalah **demo portofolio pribadi**, bukan portal publik resmi BPS Kota Batu.
- **Sumber Kerja:** [Live Demo](https://podesbatu.haikalathaya.cv) · [Repo](https://github.com/haikalthrq/Website-PODES-Batu-2024) · Aset: `docs/assets/podes-home.png`, `docs/assets/podes-map.png`, `docs/assets/podes-analytics.png` · Bukti PR kolaborasi: `QAmatAS/Backend-PODES#1`, `QAmatAS/Frontend-PODES#1`.
- **Cakupan & Cerita Teknis:**
  - Cakupan: `24` desa/kelurahan, `3` kecamatan, `5` kategori utama, `36` indikator (angka cakupan data, bukan klaim jumlah pengguna).
  - Kontribusi pribadi: pembersihan CSV ke JSON terstruktur, frontend React + Material UI + Recharts + Leaflet/GeoJSON, katalog & engine bersama (`shared/podesCatalog.json` dan `shared/podesEngine.js`) untuk mencegah drift definisi antar UI, API Express.js, dan ekspor CSV UTF-8 BOM, serta penyelarasan kontrak API & error handling bersama pengembang backend.
  - Inti integritas data: **Kelurahan Temas** memiliki `0` rumah sakit (observasi valid), sedangkan **5 kelurahan perkotaan** memiliki skor IKG `N/A` (secara struktural tidak tersedia). Tampilkan tabel perbandingan kecil + contoh ilustratif berlabel *(contoh: rata-rata `[4, 8, N/A]` adalah `6` dari `n=2`, bukan `4` dari `n=3`)* + alternatif tabel aksesibel di samping gambar peta.

#### Case Study 03 — OpenBill (`/work/openbill`)
- **Pertanyaan Pembuka:** *"How do you track AI coding agent usage across machines without double-counting or scraping secrets?"*
- **Stack Terverifikasi (Koreksi Keras terhadap Riset 1):** **Pure Python 3.10+ stdlib** (zero external dependencies), **incremental SQLite cache** (`~/.openbill/openbill_cache.db`, ~30 MB RAM, <100 ms start), dan **zero-build vanilla ES modules + SVG UI**. **JANGAN pernah menulis Node.js untuk OpenBill.**
- **Sumber Kerja:** [Repo](https://github.com/haikalthrq/OpenBill) · Modul kunci: `openbill/parsers/{claude,codex,antigravity,opencode,ohmypi}.py`, `openbill/aggregator.py`, `openbill/storage.py`, `openbill/auth.py`, `openbill/pusher.py` · Test suites: `tests/test_parsers.py`, `tests/test_api.py`, `tests/test_push_and_auth.py`, `tests/test_quotas.py`.
- **Cerita Teknis Utama:**
  - Multi-node telemetry (**PC & VPS**) untuk 5 agen (Claude Code, OpenAI Codex, Antigravity, OpenCode, Oh-My-Pi).
  - Akurasi perhitungan: deduplikasi per message ID untuk log Claude Code vs perhitungan **delta kumulatif** pada log Codex (sertakan contoh sintetis berlabel: snapshot `10,000` → `13,500` menghasilkan delta `+3,500`, bukan `23,500`, serta penanganan session reset).
  - Batas keamanan & privasi: **zero credential scraping** (tidak membaca `auth.json`, API key, atau cookie; live quota probe memakai CLI resmi masing-masing agen dan bisa dimatikan), collector VPS hanya mengirim angka teragregasi (tanpa prompt/isi chat/path) via Bearer token + `127.0.0.1`/SSH/Tailscale.
  - Label wajib: bedakan tegas **estimated spend** dari tagihan resmi penyedia, dan gunakan hanya data demonstrasi/fixture sintetis untuk tangkapan layar.

#### Case Study 04 — RAG-Thesis (`/work/rag-thesis`)
- **Pertanyaan Pembuka:** *"Can a RAG system score high on lexical overlap while returning the wrong number?"*
- **Sumber Kerja:** [Repo](https://github.com/haikalthrq/RAG-Thesis) · [Evaluation Results](https://github.com/haikalthrq/RAG-Thesis/tree/main/results/final/analysis10) · [Top-1 Audit Notes](https://github.com/haikalthrq/RAG-Thesis/blob/main/results/final/analysis10/top1_10_audit_notes.md) · [Matched-26 Sensitivity](https://github.com/haikalthrq/RAG-Thesis/blob/main/results/final/analysis10/matched_26_sensitivity_notes.md).
- **Cerita Riset Terkontrol:**
  - Membandingkan 3 strategi chunking (`element_based`, `maxmin_semantic`, `recursive`) pada PDF statistik BPS menggunakan Qwen3 embeddings, ChromaDB, `30` pasangan QA, dan `416` anotasi relevansi chunk.
  - Analisis sensitivitas pada subset `26` pertanyaan yang valid di semua metode untuk mengevaluasi pengaruh label hilang terhadap perubahan peringkat.
  - **Bukti Empiris `Q001` (Jembatan langsung ke RINGKAS):** Jawaban emas adalah **`147,78`**. `Recursive (k=1)` menjawab salah (**`4,09`**) namun tetap meraih **`ROUGE-L recall = 0.6667`**, sementara `Element-Based (k=1)` abstain tanpa angka dan meraih **`0.6190`** (`0.6667` pada `k=2`). Temuan ini membuktikan metrik leksikal gagal menangkap halusinasi angka statistik, yang langsung memotivasi desain **claim-level numeric/source grounding & explicit refusal** di RINGKAS.

---

## 6. Spesifikasi Teknis & Kontrak Data

### 6.1 Tech Stack
| Komponen | Pilihan | Catatan |
|---|---|---|
| Framework | **Astro + TypeScript** | Static-first, HTML bersih, bekerja penuh tanpa JS |
| Konten | **Astro Content Collections (Markdown / MDX + Zod schema)** | Validasi metadata proyek & metrik saat build |
| Styling | **Tailwind CSS + CSS Custom Properties** | Token warna/tipografi terpusat di `src/styles/tokens.css` |
| Interaktivitas | **React Islands (minimal, `client:visible` / `client:idle`)** | Hanya untuk `Inspect source` RINGKAS & interaksi data yang perlu |
| Grafik & Peta | **SVG statis / gambar teroptimasi + tabel pendamping** | Jangan memuat library peta berat di halaman utama |
| Ikon | **Lucide (tree-shaken SVG)** | Ringan, konsisten |
| Hosting & CI | **Cloudflare Pages** (`haikalathaya.cv`) + **GitHub Actions** | Build check, typecheck (`astro check`), Playwright QA |

### 6.2 Kontrak Metadata Proyek & Metrik (Zod / YAML)
Setiap studi kasus dan angka metrik wajib melewati validasi schema build agar **tidak ada angka yatim tanpa konteks**:

```yaml
slug: ringkas
title: "RINGKAS — Citation-First BPS RAG"
question: "When should an AI refuse to answer?"
period: "2026"
context: "Independent Applied AI Product"
access_level: "public_examples_login_for_free_query" # public | login_required | open_source
role:
  - "Product architecture & corpus scope policy"
  - "Evaluation protocol, regression QA & release verification"
links:
  live: "https://ringkasdata.com"
  showcase: "https://github.com/haikalthrq/ringkas-showcase"
last_verified: "2026-12-26"
metrics:
  - id: "parsing_numeric_row_col_accuracy"
    label: "Numeric & row/column cell accuracy (Parser P1)"
    value: "99.47%"
    sample_size: 753
    sample_unit: "verified numeric references"
    scope: "Single 40-page BPS PDF (Profil Pengangguran DKI Jakarta 2021)"
    method: "Docling 2.141.0 TableFormer ACCURATE (4-core CPU)"
    source_url: "https://github.com/haikalthrq/ringkas-showcase/blob/main/docs/evaluation.md"
    limitation: "Single-document PDF parsing benchmark; does not measure end-to-end chatbot answer accuracy."
```

---

## 7. Guardrail Privasi, Atribusi & Kejujuran

### 7.1 Daftar Blokir PII (Dari DRH PDF — DILARANG Masuk Repo atau Build)
- Nomor KTP / NIK (`3275...`), nomor dokumen identitas, hasil pindai identitas.
- Alamat rumah lengkap (nama jalan, nomor rumah, RT/RW, kelurahan/kecamatan) — gunakan hanya `Bekasi, Indonesia`.
- Tanggal lahir lengkap, agama, suku, status perkawinan, riwayat kesehatan.
- Nama, tanggal lahir, dan pekerjaan orang tua maupun saudara kandung.
- Nomor telepon/WhatsApp pribadi (kecuali Haikal secara eksplisit memilih menampilkannya).
- Gambar tanda tangan atau file PDF DRH mentah.

### 7.2 Kebersihan Aset & Atribusi
- **CV Publik Terpisah:** Buat satu file PDF CV publik khusus lamaran (tanpa PII di atas, metadata PDF dibersihkan) di `public/Haikal-Thoriq-Athaya-CV.pdf` sebelum tombol `Download CV` diaktifkan.
- **Screenshot Hygiene:** Seluruh screenshot OpenBill, RINGKAS, PODES, Pita, dan Kanvas wajib bebas dari hostname privat, token API, isi prompt pribadi, path user sensitif, dan tab browser pribadi.
- **Label Akses Jujur:** Produk yang butuh login (`Pita`, `Kanvas`, query bebas `RINGKAS`) wajib diberi label akses yang jelas dan tautan ke **Public Showcase** agar pengunjung tanpa akun tidak menemui jalan buntu.
- **Atribusi Tim:** Pada **CoReer** (Top 20/398) dan **PODES Batu** (kolaborasi backend), nyatakan kontribusi pribadi secara spesifik dan jangan mengklaim pekerjaan tim sebagai karya tunggal.

---

## 8. Tahapan Eksekusi (Phased Roadmap)

| Tahap | Fokus Pekerjaan | Syarat Pindah Tahap (Gate) |
|---|---|---|
| **Tahap 0 · Sinkronisasi Bukti** | 1) Sinkronkan `ringkas-showcase/docs/qa-log.md` untuk status Closed `#489`–`#493` (opsional di repo showcase, wajib akurat di web). 2) Siapkan aset bersih: potongan sitasi RINGKAS, peta & analitik PODES, grafik sintetis OpenBill, serta PDF CV publik bersih. 3) Putuskan status selisih `147+30` vs `180` (rekonsiliasi atau jangan plot komposisi 180). | Semua bukti terverifikasi, aman privasi, dan berlisensi/sah ditampilkan. |
| **Tahap 1 · Fondasi Astro** | Inisialisasi Astro + TypeScript + Tailwind + `@fontsource` (`Source Serif 4`, `Source Sans 3`, `IBM Plex Mono`), buat `tokens.css`, layout dasar, header/footer, dan Zod Content Collections schema. | `npm run build` & `astro check` lulus 0 error. |
| **Tahap 2 · Halaman Statis Inti** | Bangun `/`, `/work/ringkas`, `/work/podes-batu`, `/work/openbill`, `/work/rag-thesis`, dan `/about` dalam mode static-first lengkap dengan tabel aksesibel, caption metrik, dan arsip sistem. | Seluruh jalur pembaca (HR, AI, Backend, Data/BPS, Akademik) terbaca utuh tanpa JS. |
| **Tahap 3 · Interaksi Bermakna** | Tambahkan React island `Inspect source` untuk sorotan sitasi RINGKAS (dukungan klik + keyboard + fallback no-JS) dan tombol salin email dengan status feedback. | Keyboard-only navigation & `prefers-reduced-motion` lulus tanpa cacat. |
| **Tahap 4 · QA Otomatis & Manusia** | Jalankan pemeriksaan Playwright multi-viewport, audit kontras, audit privasi grep, link checker anonim, Lighthouse, dan uji pemahaman 6 tugas pembaca. | 100% Acceptance Gates (§9) lulus. |
| **Tahap 5 · Peluncuran** | Deploy ke Cloudflare Pages pada `https://haikalathaya.cv`, verifikasi HTTPS, OG preview cards, dan tautkan balik dari GitHub profile, LinkedIn, serta CV publik. | Live smoke check PASS di desktop & mobile. |

---

## 9. Definition of Done (Acceptance Gates)

Website dianggap **SELESAI & SIAP RILIS** hanya jika seluruh kriteria berikut terbukti lulus:

### A. Teknis, Responsif & Aksesibilitas
- [ ] **Build & Types:** `astro check` dan `npm run build` lulus tanpa error/warning kritis.
- [ ] **Multi-Viewport:** Tampilan diverifikasi pada lebar `360px`, `390px`, `768px`, `1280px`, dan `1440px` — nol horizontal overflow halaman, nol teks/tombol terpotong, tabel lebar dapat digulir di dalam kontainernya.
- [ ] **Keyboard & Focus:** Seluruh tautan, navigasi, tombol `Inspect source`, dan copy-email dapat dioperasikan penuh via keyboard dengan focus ring terlihat jelas.
- [ ] **No-JS & Reduced Motion:** Menonaktifkan JavaScript tetap menampilkan identitas, CV, ringkasan 4 studi kasus, angka metrik, dan seluruh tautan bukti; `prefers-reduced-motion: reduce` menonaktifkan transisi gerak.
- [ ] **Kontras & Semantik:** Teks memenuhi WCAG AA, setiap gambar punya `alt` bermakna dan dimensi eksplisit (`width`/`height` agar CLS minimal), tidak ada status yang hanya mengandalkan warna.
- [ ] **SEO & Sharing:** Setiap rute punya `<title>`, `<meta name="description">`, canonical URL, dan OpenGraph preview yang tepat.

### B. Fakta, Bukti & Privasi
- [ ] **Zero PII Leak:** Hasil pencarian teks pada seluruh source & output `dist/` bersih dari NIK, alamat rumah RT/RW, nama keluarga, tanda tangan, dan data DRH sensitif.
- [ ] **Fakta Repo Terverifikasi:** OpenBill ditulis sebagai **Pure Python 3.10+ stdlib + SQLite** (bukan Node.js); publikasi **JITeCS 2025** tampil lengkap dengan DOI & GARUDA; `#491` mencerminkan status perbaikan aktual; `99.47%` tidak diklaim sebagai akurasi chatbot; `RAG-Thesis` tidak dicampur dengan benchmark RINGKAS.
- [ ] **Tautan Eksternal Anonim:** Semua tautan live demo, showcase, DOI, dan repo diuji pada sesi browser anonim (incognito); produk ber-login memiliki label akses dan alternatif showcase publik.
- [ ] **Zero Dead Menus:** Tidak ada link kosong, proyek fiktif, atau menu `/lab` / `/writing` yang belum berisi materi.

### C. Uji Pemahaman Pembaca (6 Tugas Evaluasi)
1. **10 detik di beranda:** Pembaca dapat menyebut bidang kerja Haikal dan minimal 1 proyek utama.
2. **30 detik:** Pembaca menemukan tombol CV publik dan peran nyata Haikal di BPS Kota Batu.
3. **Uji `99.47%`:** Pembaca memahami angka itu adalah akurasi parsing satu PDF 40 halaman, bukan akurasi jawaban chatbot.
4. **Uji PODES:** Pembaca dapat menjelaskan beda `0` rumah sakit vs `N/A` IKG.
5. **Uji OpenBill:** Pembaca tahu angka biaya adalah *estimated spend* (bukan tagihan resmi) dan sistem tidak mengambil kredensial.
6. **Uji Proyek Privat:** Pembaca tanpa login tetap bisa menilai Pita/Kanvas lewat showcase publik tanpa menemui jalan buntu.
