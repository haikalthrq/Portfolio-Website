# GOAL.md — Portfolio Website Haikal Thoriq Athaya (`haikalathaya.cv`)

> **Status:** Authoritative Specification & Execution Contract (v1.1 — CV-Synced)  
> **Tanggal:** 27 Desember 2026  
> **Repositori:** `https://github.com/haikalthrq/Portfolio-Website`  
> **Domain Target:** `https://haikalathaya.cv`  
> **Bahasa Website:** Full English  
> **Basis Penyusunan:** Sintesis terverifikasi dari Riset 1 (arsitektur eksekusi, tech stack, schema metrik, QA) + Riset 2 (ketelitian teknis, studi kasus berbasis pertanyaan nyata, karakter visual, kurasi referensi) + sinkronisasi 3 CV terbaru Haikal (`Data Analyst`, `AI / ML Engineer`, `AI Evaluation & QA`) + audit fakta langsung terhadap repositori GitHub per 26 Desember 2026.

---

## 1. North Star & Tujuan Utama

### Benang Merah
> **"When a system shows a number, how do you know you can trust it?"**

Website portofolio ini bukan sekadar galeri template atau daftar teknologi. Tujuannya adalah membuktikan — dalam 10 detik pertama bagi pembaca cepat, dan sedalam mungkin bagi reviewer teknis — bahwa Haikal membangun **sistem AI, data, dan backend yang dapat diverifikasi**: bersumber pada bukti primer, sadar batas data, dan diuji secara ketat.

### Target Audiens (Semua Jalur)
| Pembaca | Pertanyaan Utama | Jalur di Website |
|---|---|---|
| **HR / Recruiter** | Apa spesialisasi, latar pendidikan, dan pengalaman kerjanya? | Hero → Selected Work → Experience & Education → Public CV (`/about#cv`) |
| **Hiring Manager / Tech Lead** | Kontribusi pribadinya apa, dan keputusan engineering apa yang diambil? | Case Studies (`My Role` → `Engineering Decisions` → `Verification`) |
| **AI / ML Engineer & AI QA** | Bagaimana kualitas retrieval, parsing, embedding gating, dan QA dievaluasi? | RINGKAS → Benchmarks & Defects (`#483`, `#491`) → RAG-Thesis (`Q001`) |
| **Backend / Systems Engineer** | Bagaimana sistem menangani log berulang, auth, privasi, dan error? | OpenBill → Data Flow & Tests → Selected Systems Archive |
| **Instansi / Data / Akademik** | Apa relevansinya dengan data publik, statistik resmi, dan riset ilmiah? | PODES Batu (BPS) → RINGKAS → RAG-Thesis & Jurnal JITeCS 2025 |

### Prinsip Ruang Lingkup v1 (Anti-Bloat)
- **Wajib ada di v1:** Beranda yang tajam, 4 studi kasus berbukti nyata (3 flagship + 1 riset skripsi), publikasi jurnal JITeCS 2025, arsip ringkas sistem lainnya, halaman About + tampilan CV publik siap-cetak (`/about#cv`), dan jalur kontak bersih tanpa PII sensitif.
- **DILARANG di v1:**
  - Menu kosong atau halaman *"Coming Soon"* (jangan tampilkan `/writing` atau `/lab` sebelum materinya siap).
  - Proyek privat **Antares** (3D/Luau) — drop total dari v1 sampai ada aset publik yang relevan dan siap ditayangkan.
  - Skill bar persentase, deretan badge logo teknologi tanpa konteks, klaim dampak tanpa bukti ukur, animasi intro sinematik, WebGL otomatis, atau scroll hijacking.
  - Dark mode toggle di v1 — prioritaskan light mode hingga sempurna; dark mode hanya boleh ditambahkan jika seluruh screenshot, diagram, dan peta sudah lulus audit kontras di kedua tema.

---

## 2. Identitas & Positioning

- **Nama:** Haikal Thoriq Athaya
- **Label Peran Utama:** `Applied AI, Data & Backend Engineer`
- **Lokasi Publik:** `Bekasi, Indonesia`
- **Konsistensi Lintas Kanal:** Judul peran, periode magang, pendidikan (`Aug 2022 – Jul 2026`), dan judul proyek harus selaras di Website, [GitHub](https://github.com/haikalthrq), [LinkedIn](https://www.linkedin.com/in/haikalthrq/), dan CV publik.
- **Framing AI-Assisted Workflow (Transparan & Profesional):**
  Merujuk `ringkas-showcase/docs/ai-workflow.md` dan CV Haikal, posisikan metode kerja sebagai **Specification-Driven & Verification-First Engineering**: coding agents digunakan untuk mempercepat drafting implementasi/refactor, sementara Haikal memegang penuh arsitektur, kontrak data, kebijakan korpus, acceptance criteria, diff review, debugging, live black-box QA, dan release gates — dilengkapi kontribusi hands-on langsung pada PODES Batu, RAG-Thesis, dan tooling lainnya.

---

## 3. Arsitektur Informasi & Peta Rute

### Rute v1 (Peluncuran)
| Rute | Fungsi | Prioritas |
|---|---|---|
| `/` | Beranda: Hero + bukti sitasi RINGKAS, 3 Flagship Case Studies, Research & Publication (RAG-Thesis + JITeCS 2025), Experience/Education/Recognition, Selected Systems Archive (tabel ringkas), Contact | Wajib |
| `/work/ringkas` | Studi Kasus 01: Citation-first RAG atas data statistik resmi BPS + benchmark parsing, atomic-facts & gated embedding | Wajib |
| `/work/podes-batu` | Studi Kasus 02: Portal statistik desa & peta geospasial PODES 2024 (Magang BPS Kota Batu) | Wajib |
| `/work/openbill` | Studi Kasus 03: Zero-dependency Python monitoring dashboard untuk AI coding agents | Wajib |
| `/work/rag-thesis` | Studi Kasus Riset 04: Evaluasi chunking terkontrol & jebakan overlap leksikal (`Q001`) | Wajib |
| `/about` | Biografi ringkas, riwayat pendidikan/magang/sertifikasi/penghargaan, ringkasan Humas/komunikasi, prinsip verifikasi, serta bagian **Public Resume (`#cv`)** siap-cetak tanpa nomor HP | Wajib |

### Navigasi Utama v1
- Kiri: `Haikal Thoriq Athaya` (tautan ke `/`)
- Kanan: `Work` · `Research` · `About` · `CV` (`/about#cv`) · `Contact`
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
- **Print-Friendly Public CV (`/about#cv`):** CSS `@media print` bersih agar halaman `/about#cv` dapat dicetak/disimpan sebagai PDF rapi oleh rekruter sampai file PDF khusus web tanpa nomor HP disiapkan.
- **Tanpa hover-only info:** Tidak boleh ada informasi penting yang hanya muncul saat hover (mobile & keyboard wajib mendapat akses setara).

---

## 5. Konten Terverifikasi & Spesifikasi Studi Kasus

### 5.1 Hero & Beranda (Bahasa Inggris)

**Naskah Hero:**
> **Haikal Thoriq Athaya**  
> Applied AI, Data & Backend Engineer · Bekasi, Indonesia
>
> **I build AI and data systems that people can verify.**
>
> Informatics Engineering graduate from Universitas Brawijaya (Cum Laude, GPA 3.92). I build citation-grounded retrieval systems over official Indonesian statistics, geospatial analytics portals, and zero-dependency backend tooling—focused on primary-source evidence, explicit refusal, and reproducible evaluation.
>
> `[View Selected Work]` · `[Public CV]` (`/about#cv`) · `[GitHub]` · `[LinkedIn]` · `[Email]`

**Foto Profil:** Tidak ditampilkan di v1 (fokus pada karya dan bukti terukur; keputusan ini bisa diubah nanti bila diinginkan).

**Struktur Bagian Beranda (Berurutan):**
1. **Hero + RINGKAS Live Citation Proof** (1 pertanyaan nyata, 1 angka jawaban, potongan tabel sumber dengan tombol `Inspect source`, dan caption konteks sumber).
2. **Selected Case Studies (01–03):**
   - `01` **RINGKAS** — *When should an AI refuse to answer?*
   - `02` **PODES Batu 2024** — *Why zero is not missing data*
   - `03` **OpenBill** — *Preventing double-counted AI token usage*
3. **Research & Publication:**
   - **RAG-Thesis (`04`)** — *Analysis of Chunking Methods on RAG Performance for BPS Statistical Publications* (*When lexical overlap hides wrong numbers — `Q001`*) → tautan ke `/work/rag-thesis` & repo.
   - **Peer-Reviewed Journal Paper (JITeCS 2025):** Co-author, *"Comparative Analysis of Machine Learning Algorithms for Optimal Decision-Making in Data-Driven Applications,"* *Journal of Information Technology and Computer Science (JITeCS)*, Universitas Brawijaya, 2025 · [DOI `10.25126/jitecs.2025101921`](https://doi.org/10.25126/jitecs.2025101921) · [GARUDA](https://garuda.kemdiktisaintek.go.id/author/view/11132105).
4. **Experience, Education & Recognition:**
   - **BPS Kota Batu** — Data Science Intern (`Jul 2025 – Sep 2025`, exact period `28 Jul – 29 Sep 2025`).
   - **Universitas Brawijaya** — B.Sc. (S.Kom.) in Informatics Engineering (`Aug 2022 – Jul 2026`, Yudisium `Jul 2026`) · GPA `3.92 / 4.00` (*Cum Laude / Dengan Pujian*).
   - **Coding Camp 2025 (DBS Foundation & Dicoding)** — Machine Learning Engineer Cohort (`Feb – Jul 2025`, selected among **2,500 of 63,000 applicants**) · Best Capstone Team **Top 20 of 398 Projects** (*CoReer*, Team `CC25-CF031`).
   - **Certifications & Languages:** DBS Coding Camp 2025 — ML Engineer (`Jul 2025`) · AWS Academy Data Engineering (`Jun 2025`) · Microsoft Office — Excellent Grade `94.44%` (`Oct 2026`) · English `TOEFL ITP 570` (`Oct 2026`: Listening `61/B2`, Reading `58/B2`, Structure `52/B1`, Professional Reading, Basic Speaking).
   - **Campus Awards & Communication:** 1st Favorite Winner PKM-VGK LP2PKM UB (`2023`), 1st Place PKM-VGK Dekan Cup FILKOM UB (`2022`); plus 1 paragraf ringkas Public Relations & technical coordination (HOLOGY 7.0 BEM FILKOM UB `May – Nov 2024` for hundreds of registered teams, IEEE FEST UB 2024, ESC HMDTIF FILKOM UB).
5. **Selected Systems & Archive (Tabel Ringkas 1 Baris per Proyek):**
   - **Pita** — Zero-dep Node.js + FFmpeg Whisper Large V3 Turbo transcription studio (200 MiB chunked uploads, ephemeral zero-disk retention; verified live & mock-tested fixes including VTT vs. SRT subtitle mismatch and stale transcript persistence) · `Login-protected` · [Live](https://pita.haikalathaya.cv) · [Public Showcase](https://github.com/haikalthrq/pita-showcase).
   - **Kanvas** — Zero-dep Node.js FLUX.2 multi-turn image studio & API gateway with Vision LLM AI Director and 3-account Cloudflare failover (verified QA & mock-based tests including ephemeral admin warning and login dark-theme state) · `Login-protected` · [Live](https://kanvas.haikalathaya.cv) · [Public Showcase](https://github.com/haikalthrq/kanvas-showcase).
   - **TRIAD-Orchestration** — Model-agnostic tri-agent orchestration framework (Orchestrator / Builder / Isolated Reviewer) with automated diff guards & CI · `Open Source` · [Code](https://github.com/haikalthrq/TRIAD-Orchestration).
   - **CoReer** — AI CV-to-job matching web app (TensorFlow, Flask, Node.js); Top 20/398 Capstone (team project — cantumkan atribusi tim yang jujur) · `Team Project` · [Code](https://github.com/haikalthrq/CoReer).
   - **Monke-Bot** — Privilege-separated Discord control bot for self-hosted Valheim servers using allowlisted `systemd` operations & CI tests · `Open Source` · [Code](https://github.com/haikalthrq/Monke-Bot).
6. **Contact Footer:** Email (`haikalthrq@gmail.com` + tombol copy), GitHub, LinkedIn, Public CV (`/about#cv`), lokasi (`Bekasi, Indonesia`). **Tanpa nomor HP.**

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
- **Disclaimer Wajib:** Proyek independen (`Apr 2026 – Present`, diluncurkan publik akhir `2026`) yang menggunakan sumber data publik BPS (**`109` publikasi resmi BPS** ID/EN + BPS Web API nasional) dengan sitasi tingkat halaman dan sel tabel; **bukan** portal resmi BPS. Sebutkan bahwa pertanyaan bebas pada live app memerlukan login, sedangkan contoh terverifikasi terbuka publik di `ringkasdata.com`.
- **Sumber Kerja:** [Live](https://ringkasdata.com) · [Showcase](https://github.com/haikalthrq/ringkas-showcase) · [Evaluation](https://github.com/haikalthrq/ringkas-showcase/blob/main/docs/evaluation.md) · [QA Log](https://github.com/haikalthrq/ringkas-showcase/blob/main/docs/qa-log.md) · [AI Workflow](https://github.com/haikalthrq/ringkas-showcase/blob/main/docs/ai-workflow.md) · Aset lokal: `src/assets/projects/ringkas-verified-citation.png`, `src/assets/projects/ringkas-landing.png`.
- **Catatan Sinkronisasi Repo (Keputusan Owner A1):** Website menggunakan angka **CV terbaru** di bawah ini sebagai kanon; repo `ringkas-showcase` (`docs/evaluation.md` & `docs/qa-log.md`) dijadwalkan untuk disinkronkan setelah peluncuran website agar konsisten.
- **Angka Benchmark Kanonik (Dari CV — Wajib Dilengkapi Lingkup & Batas Klaim):**
  1. **PDF Table-Extraction Audit (4 parser families incl. Docling, via Python/PyMuPDF):** Diuji terhadap **`807`-cell independent ground truth**. Pipeline terbaik meraih **`1.000` detection F1**, **`98.5%` verified exact cell-value match (`334/339` verified cells)**, dan **`266 s` warm median per document**. **Dilarang** mengklaim `98.5%` sebagai akurasi jawaban chatbot end-to-end.
  2. **Atomic-Facts Tabular & Retrieval Benchmark (`43` controlled cases: `28` table, `15` narrative; frozen `BGE-M3` control, reranking/generation disabled):** Jalur atomic-facts mencapai **`22/22` verified exact answers**, **`0` false positives**, **`6/6` ambiguous-table abstentions**, dan **`0.857` Cell Table Hit@5** (dibanding **`0.750`** hybrid baseline).
  3. **Gated Production Embedding Selection (Qdrant CPU gate):** Memilih **`EmbeddingGemma-2`** (**`0.606` dense-only `Recall@10`**, **`1,296 ms` query `p95` at concurrency `4`**), menolak frozen control **`BGE-M3`** setelah gagal melewati ambang CPU **`3,000 ms`** (`3,752 ms`).
- **Live Black-Box QA & Real Defects:**
  - Protokol QA harian berbasis *double reproduction* terhadap publikasi primer BPS — menangkap kesalahan skala unit `x1,000`, konflik definisi indikator, dan regresi follow-up (`187/189` issues closed across `255` merged PRs pada 3 bulan pertama; terus berlanjut hingga penutupan `#489`–`#493` lewat PR `#495`–`#497`).
  - **`#483` (Closed — Multi-Unit Chart Mixing):** Grafik sebelumnya mencampur tahun, nilai Rupiah, dan poin indeks pada satu sumbu-Y → diperbaiki dengan pemisahan seri berdasarkan satuan kompatibel dan penolakan plot campuran.
  - **`#491` (Closed & Live-Verified pada `RINGKAS-2.0` `PR #495` / `cb8f33727712` — Metric Semantic Confusion):** Pertanyaan pertumbuhan PDRB total sebelumnya berisiko dijawab dengan angka PDRB per kapita → diperbaiki dengan bidirectional scope-denominator guard + ekstraksi basis harga kanonik (ADHK vs ADHB) dan verifikasi live QA pada BPS DKI Jakarta (`var=288` vs `var=286`).
- **Pisahkan Tegas dari `RAG-Thesis`:** Jangan menggabungkan angka benchmark RINGKAS dengan angka skripsi (`RAG-Thesis`) karena dataset, model embedding, dan protokol evaluasi berbeda.

#### Case Study 02 — PODES Batu 2024 (`/work/podes-batu`)
- **Pertanyaan Pembuka:** *"Why zero is not missing data — and how it changes regional rankings."*
- **Disclaimer Wajib:** Dikembangkan saat magang **Data Science Intern** di **BPS Kota Batu (`Jul 2025 – Sep 2025`, 28 Jul – 29 Sep 2025)** menggunakan data publik **PODES & IKG 2024**. Bedakan jelas tahun data (`2024`) vs tahun pengerjaan (`2025`). Deployment `podesbatu.haikalathaya.cv` adalah **demo portofolio pribadi**, bukan portal publik resmi BPS Kota Batu.
- **Sumber Kerja:** [Live Demo](https://podesbatu.haikalathaya.cv) · [Repo](https://github.com/haikalthrq/Website-PODES-Batu-2024) · Aset lokal: `src/assets/projects/podes-home.png`, `src/assets/projects/podes-map.png`, `src/assets/projects/podes-analytics.png` · Bukti PR kolaborasi: `QAmatAS/Backend-PODES#1`, `QAmatAS/Frontend-PODES#1`.
- **Cakupan & Cerita Teknis:**
  - Cakupan: `24` desa/kelurahan, `3` kecamatan, `5` kategori utama, `36` indikator (angka cakupan data, bukan klaim jumlah pengguna).
  - Kontribusi pribadi: pembersihan CSV mentah tingkat desa menjadi JSON terstruktur, frontend React + Material UI + Recharts + Leaflet/GeoJSON (filter dinamis, ringkasan KPI, grafik peringkat/distribusi, tabel perbandingan antar-desa, peta choropleth, ekspor CSV UTF-8 BOM siap buka di Excel), katalog & engine bersama (`shared/podesCatalog.json` dan `shared/podesEngine.js`) untuk mencegah drift definisi, serta penyelarasan kontrak REST API Express.js, logika filter, skema respons, dan error handling bersama pengembang backend.
  - Inti integritas data: **Kelurahan Temas** memiliki `0` rumah sakit (observasi valid), sedangkan **5 kelurahan perkotaan** memiliki skor IKG `N/A` (secara struktural tidak tersedia). Tampilkan tabel perbandingan kecil + contoh ilustratif berlabel *(contoh: rata-rata `[4, 8, N/A]` adalah `6` dari `n=2`, bukan `4` dari `n=3`)* + alternatif tabel aksesibel di samping gambar peta.

#### Case Study 03 — OpenBill (`/work/openbill`)
- **Pertanyaan Pembuka:** *"How do you track AI coding agent usage across machines without double-counting or scraping secrets?"*
- **Stack Terverifikasi (Guardrail Keras):** **Pure Python 3.10+ stdlib** (zero external dependencies), **incremental SQLite cache** (`~/.openbill/openbill_cache.db`, ~30 MB RAM, <100 ms start), dan **zero-build vanilla ES modules + SVG UI**. **JANGAN pernah menulis Node.js untuk OpenBill.**
- **Sumber Kerja:** [Repo](https://github.com/haikalthrq/OpenBill) · Modul kunci: `openbill/parsers/{claude,codex,antigravity,opencode,ohmypi}.py`, `openbill/aggregator.py`, `openbill/storage.py`, `openbill/auth.py`, `openbill/pusher.py` · Test suites: `tests/test_parsers.py`, `tests/test_api.py`, `tests/test_push_and_auth.py`, `tests/test_quotas.py` · Fixture demonstrasi sintetis: `src/data/openbill-synthetic-fixture.json`.
- **Cerita Teknis Utama:**
  - Multi-node telemetry (**PC & VPS**) untuk 5 agen (Claude Code, OpenAI Codex, Antigravity, OpenCode, Oh-My-Pi).
  - Akurasi perhitungan: deduplikasi per message ID untuk log Claude Code vs perhitungan **delta kumulatif** pada log Codex (sertakan contoh sintetis berlabel: snapshot `10,000` → `13,500` menghasilkan delta `+3,500`, bukan `23,500`, serta penanganan session reset).
  - Batas keamanan & privasi: **zero credential scraping** (tidak membaca `auth.json`, API key, atau cookie; live quota probe memakai CLI resmi masing-masing agen dan bisa dimatikan), collector VPS hanya mengirim angka teragregasi (tanpa prompt/isi chat/path) via Bearer token + `127.0.0.1`/SSH/Tailscale.
  - Label wajib: bedakan tegas **estimated spend** dari tagihan resmi penyedia, dan gunakan hanya data demonstrasi/fixture sintetis untuk visual grafik.

#### Case Study 04 — RAG-Thesis (`/work/rag-thesis`)
- **Pertanyaan Pembuka:** *"Can a RAG system score high on lexical overlap while returning the wrong number?"*
- **Judul Resmi Skripsi:** *"Analysis of Chunking Methods on RAG Performance for BPS Statistical Publications"* (Universitas Brawijaya, Yudisium `Jul 2026`).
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
| Grafik & Peta | **SVG statis / gambar teroptimasi (`astro:assets`) + tabel pendamping** | Jangan memuat library peta berat di halaman utama |
| Ikon | **Lucide (tree-shaken SVG)** | Ringan, konsisten |
| Verifier Lokal | **`scripts/verify_portfolio.py`** | Cek deterministik zero-PII, guard fakta, & larangan dead routes |
| Hosting & CI | **Cloudflare Pages** (`haikalathaya.cv`) + **GitHub Actions** | Build check, `astro check`, `verify_portfolio.py`, Playwright QA |

### 6.2 Kontrak Metadata Proyek & Metrik (Zod / YAML)
Setiap studi kasus dan angka metrik wajib melewati validasi schema build agar **tidak ada angka yatim tanpa konteks**:

```yaml
slug: ringkas
title: "RINGKAS — Citation-First BPS RAG"
question: "When should an AI refuse to answer?"
period: "Apr 2026 – Present"
context: "Independent Applied AI Product"
access_level: "public_examples_login_for_free_query" # public | login_required | open_source
role:
  - "Product architecture, corpus scope & acceptance specifications"
  - "Controlled parsing/retrieval/embedding benchmarking, live black-box QA & release gates"
links:
  live: "https://ringkasdata.com"
  showcase: "https://github.com/haikalthrq/ringkas-showcase"
last_verified: "2026-12-26"
metrics:
  - id: "parser_cell_exact_match"
    label: "Verified exact cell-value match (top parser pipeline)"
    value: "98.5%"
    sample_size: 339
    sample_unit: "verified cells (from 807-cell independent ground truth; 334/339 exact)"
    scope: "4 PDF table-extraction families incl. Docling via Python/PyMuPDF (1.000 detection F1; 266 s warm median/doc)"
    method: "Controlled PDF parser audit"
    source_url: "https://github.com/haikalthrq/ringkas-showcase/blob/main/docs/evaluation.md"
    limitation: "Measures PDF table-extraction fidelity, not end-to-end chatbot answer accuracy. Public showcase doc sync pending."
```

---

## 7. Guardrail Privasi, Atribusi & Kejujuran

### 7.1 Daftar Blokir PII (Dari DRH & CV PDF — DILARANG Masuk Repo atau Build)
- Nomor KTP / NIK (16 digit), nomor dokumen identitas, hasil pindai identitas.
- **Nomor telepon / WhatsApp pribadi** (semua format `+62 8xx` / `08xx`).
- Alamat rumah lengkap (nama jalan, nomor rumah, RT/RW, kelurahan/kecamatan) — gunakan hanya `Bekasi, Indonesia`.
- Tanggal lahir lengkap, agama, suku, status perkawinan, riwayat kesehatan.
- Nama, tanggal lahir, dan pekerjaan orang tua maupun saudara kandung.
- Gambar tanda tangan atau file PDF DRH / CV mentah ber-nomor-HP.

### 7.2 Kebersihan Aset & Atribusi
- **Public CV Tanpa Nomor HP (`/about#cv`):** Halaman `/about#cv` menyajikan ringkasan CV web-public bersih siap-cetak (Email, LinkedIn, GitHub, `haikalathaya.cv` — tanpa nomor HP). Jika PDF terpisah ditambahkan nanti (`public/Haikal-Thoriq-Athaya-CV.pdf`), nomor HP dan metadata sensitif PDF wajib dibersihkan terlebih dahulu.
- **Screenshot Hygiene:** Seluruh screenshot OpenBill, RINGKAS, PODES, Pita, dan Kanvas wajib bebas dari hostname privat, token API, isi prompt pribadi, path user sensitif, dan tab browser pribadi.
- **Label Akses Jujur:** Produk yang butuh login (`Pita`, `Kanvas`, query bebas `RINGKAS`) wajib diberi label akses yang jelas dan tautan ke **Public Showcase** agar pengunjung tanpa akun tidak menemui jalan buntu.
- **Atribusi Tim:** Pada **CoReer** (Top 20/398) dan **PODES Batu** (kolaborasi backend), nyatakan kontribusi pribadi secara spesifik dan jangan mengklaim pekerjaan tim sebagai karya tunggal.

---

## 8. Tahapan Eksekusi & Pembagian Sesi TRIAD

- **Builder CLI:** `claude-sonnet-5-6[1m]` (adaptif `--effort medium` baseline, `--effort high` untuk fondasi arsitektur/beranda atau eskalasi blocker).
- **Independent Reviewer CLI:** `gpt-6.3-astra` (read-only, ephemeral, 2-pass: Pass 1 visual netral + Pass 2 binary `diff-guard` & verifier).

| Tahap / Sesi | Pelaksana & Effort | Fokus Pekerjaan | Syarat Pindah Tahap (Gate) |
|---|---|---|---|
| **Tahap 0 · Setup & Aset** | Orchestrator (`$0` Builder) | `.gitignore`, `AGENTS.md`, `CLAUDE.md`, `.runtime/triad-portfolio.profile.json`, `scripts/verify_portfolio.py`, kumpulkan aset publik `ringkas-showcase` & `Website-PODES-Batu-2024` + fixture sintetis OpenBill. | `triad doctor` menunjuk profil lokal, aset bersih, `verify_portfolio.py` PASS. |
| **Sesi TRIAD 1 · Fondasi Astro** | Builder `high` + Reviewer `binary` | Astro + TypeScript + Tailwind + `@fontsource` (`Source Serif 4`, `Source Sans 3`, `IBM Plex Mono`) + `tokens.css` + `BaseLayout` + Zod Content Collections schema. | `astro check` + `npm run build` + `verify_portfolio.py` + Reviewer CLEAN. |
| **Sesi TRIAD 2 · Beranda (`/`)** | Builder `high` + Reviewer `visual` + `binary` | Hero 7/5 + React island `Inspect source` (RINGKAS, klik/keyboard/no-JS fallback), Selected Work (`01–03`), Research & **JITeCS 2025**, Experience/Education, Selected Systems Archive, Contact Footer (copy email). | Playwright contact sheet (`360–1440px`) + Pass 1 Visual + Pass 2 Binary CLEAN. |
| **Sesi TRIAD 3A · AI & Riset** | Builder `medium` + Reviewer `visual` + `binary` | `/work/ringkas` (CV-canonical benchmarks + `#483`/`#491` + `ai-workflow`) & `/work/rag-thesis` (416 anotasi, matched-26, `Q001`). | Contact sheet + audit fakta & schema CLEAN. |
| **Sesi TRIAD 3B · Data & Backend** | Builder `medium` + Reviewer `visual` + `binary` | `/work/podes-batu` (`0` vs `N/A`, shared engine, tabel aksesibel pendamping peta) & `/work/openbill` (Pure Python stdlib + SQLite, delta/dedup, zero credential scraping, grafik SVG sintetis). | Contact sheet + audit fakta (`OpenBill` = Python) CLEAN. |
| **Sesi TRIAD 4 · `/about#cv` & QA** | Builder `medium` + Reviewer `visual` + `binary` | `/about` + print-ready `#cv` tanpa nomor HP, Playwright automated QA (`360–1440px`, no-JS, keyboard, reduced-motion), dan perbaikan polish (cap 1–2 putaran). | 100% Acceptance Gates (§9) lulus + laporan `--ledger`. |
| **Tahap 5 · Peluncuran** | Orchestrator + konfirmasi owner | Commit/push ke `haikalthrq/Portfolio-Website`, deploy Cloudflare Pages (`haikalathaya.cv`), smoke check live, lalu sinkronisasi lanjutan `ringkas-showcase` (di repo terpisah). | Live smoke check desktop & mobile PASS. |

---

## 9. Definition of Done (Acceptance Gates)

Website dianggap **SELESAI & SIAP RILIS** hanya jika seluruh kriteria berikut terbukti lulus:

### A. Teknis, Responsif & Aksesibilitas
- [ ] **Build & Types:** `astro check`, `npm run build`, dan `python3 scripts/verify_portfolio.py` lulus tanpa error.
- [ ] **Multi-Viewport:** Tampilan diverifikasi pada lebar `360px`, `390px`, `768px`, `1280px`, dan `1440px` — nol horizontal overflow halaman, nol teks/tombol terpotong, tabel lebar dapat digulir di dalam kontainernya.
- [ ] **Keyboard & Focus:** Seluruh tautan, navigasi, tombol `Inspect source`, dan copy-email dapat dioperasikan penuh via keyboard dengan focus ring terlihat jelas.
- [ ] **No-JS & Reduced Motion:** Menonaktifkan JavaScript tetap menampilkan identitas, `/about#cv`, ringkasan 4 studi kasus, angka metrik, dan seluruh tautan bukti; `prefers-reduced-motion: reduce` menonaktifkan transisi gerak.
- [ ] **Kontras & Semantik:** Teks memenuhi WCAG AA, setiap gambar punya `alt` bermakna dan dimensi eksplisit (`width`/`height` agar CLS minimal), tidak ada status yang hanya mengandalkan warna.
- [ ] **SEO & Sharing:** Setiap rute punya `<title>`, `<meta name="description">`, canonical URL, dan OpenGraph preview yang tepat.

### B. Fakta, Bukti & Privasi
- [ ] **Zero PII Leak:** `verify_portfolio.py` bersih di seluruh file tracked & `dist/` dari NIK, nomor HP/WA pribadi, alamat rumah RT/RW, nama keluarga, tanda tangan, dan data DRH sensitif.
- [ ] **Fakta Repo & CV Terverifikasi:** OpenBill ditulis sebagai **Pure Python 3.10+ stdlib + SQLite** (bukan Node.js); publikasi **JITeCS 2025** tampil lengkap dengan DOI & GARUDA; angka RINGKAS konsisten dengan CV kanonik (`109` publikasi, `807-cell` / `98.5%` parser, `22/22` atomic-facts, `EmbeddingGemma-2`) tanpa mengklaim akurasi parser sebagai akurasi chatbot; `#491` mencerminkan status Closed & Live-Verified; `RAG-Thesis` tidak dicampur dengan benchmark RINGKAS.
- [ ] **Tautan Eksternal Anonim:** Semua tautan live demo, showcase, DOI, dan repo diuji pada sesi browser anonim; produk ber-login memiliki label akses dan alternatif showcase publik.
- [ ] **Zero Dead Menus:** Tidak ada link kosong, proyek fiktif, atau menu `/lab` / `/writing` yang belum berisi materi.

### C. Uji Pemahaman Pembaca (6 Tugas Evaluasi)
1. **10 detik di beranda:** Pembaca dapat menyebut bidang kerja Haikal dan minimal 1 proyek utama.
2. **30 detik:** Pembaca menemukan CV publik (`/about#cv`) dan peran nyata Haikal di BPS Kota Batu.
3. **Uji `98.5%`:** Pembaca memahami angka itu adalah exact cell-value match parser (`334/339` pada `807-cell` ground truth), bukan akurasi jawaban chatbot.
4. **Uji PODES:** Pembaca dapat menjelaskan beda `0` rumah sakit vs `N/A` IKG.
5. **Uji OpenBill:** Pembaca tahu angka biaya adalah *estimated spend* (bukan tagihan resmi) dan sistem tidak mengambil kredensial.
6. **Uji Proyek Privat:** Pembaca tanpa login tetap bisa menilai Pita/Kanvas lewat showcase publik tanpa menemui jalan buntu.
