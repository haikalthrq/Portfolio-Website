import { z } from 'astro/zod';
import { metricSchema, uniqueIds, type MetricRecord } from '../lib/schemas';

export interface ExternalLinkItem {
  label: string;
  href: string;
}

export interface FlagshipCaseStudy {
  number: string;
  slug: string;
  title: string;
  question: string;
  period: string;
  context: string;
  accessLabel: string;
  accessTone: 'verified' | 'caution';
  accessNote: string;
  disclaimer: string;
  summary: string;
  highlights: readonly string[];
  metrics: readonly MetricRecord[];
  links: readonly ExternalLinkItem[];
}

export interface RagThesisComparisonRow {
  method: string;
  answer: string;
  rougeL: string;
  outcome: string;
  tone: 'verified' | 'caution' | 'neutral';
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  detail: string;
}

export interface CredentialItem {
  title: string;
  detail: string;
  period: string;
}

export interface AwardItem {
  title: string;
  detail: string;
  year: string;
}

export interface ArchiveSystem {
  name: string;
  stackAndNotes: string;
  verifiedHighlight: string;
  accessLabel: string;
  accessTone: 'verified' | 'caution' | 'neutral';
  links: readonly ExternalLinkItem[];
}

function validateMetrics(
  metrics: readonly MetricRecord[],
  projectSlug: string,
): readonly MetricRecord[] {
  return z
    .array(metricSchema)
    .min(1)
    .superRefine((items, ctx) => uniqueIds(items, ctx, [], projectSlug))
    .parse(metrics);
}

export const HERO_COPY = {
  headline: 'I build AI and data systems that people can verify.',
  intro:
    'Informatics Engineering graduate from Universitas Brawijaya (Cum Laude, GPA 3.92). I build citation-grounded AI retrieval over official Indonesian statistics, geospatial portals, and reproducible evaluation tooling.',
} as const;

export const RINGKAS_STUDY: FlagshipCaseStudy = {
  number: '01',
  slug: 'ringkas',
  title: 'RINGKAS — Citation-First BPS RAG',
  question: 'When should an AI refuse to answer?',
  period: 'Apr 2026 – Present',
  context: 'Independent Applied AI Product · Launched late 2026',
  accessLabel: 'Public examples · Login required for free-form queries',
  accessTone: 'caution',
  accessNote:
    'Verified examples are publicly readable on ringkasdata.com; free-form queries require login.',
  disclaimer: 'Independent project using public BPS data — not an official BPS portal.',
  summary:
    'Specification-driven & verification-first engineering across 109 official BPS publications (ID/EN) plus the national BPS Web API. Coding agents accelerate drafting, while I own architecture, corpus contracts, acceptance criteria, diff review, live black-box QA, and release gates.',
  highlights: [
    'Daily double-reproduction black-box QA against primary BPS publications (187/189 issues closed across 255 merged PRs in the first 3 months).',
    'Closed defect #483 (multi-unit chart mixing): separated incompatible units (years, Rupiah, index points) instead of plotting on one Y-axis.',
    'Closed & live-verified defect #491 (metric semantic confusion): fixed in PR #495 (commit 08aa1b8) and live-verified on production build cb8f33727712 with a bidirectional scope-denominator guard separating total PDRB growth from per-capita PDRB.',
  ],
  metrics: validateMetrics(
    [
      {
        id: 'parser_cell_exact_match',
        label: 'Verified exact cell-value match',
        value: '98.5%',
        sampleSize: 339,
        sampleUnit: 'verified cells (334/339 exact, from 807-cell independent ground truth)',
        scope: '334/339 exact verified cells from 807-cell audit · 1.000 detection F1 · 266 s warm median/doc',
        method: 'Controlled PDF parser audit',
        sourceUrl: 'https://github.com/haikalthrq/ringkas-showcase/blob/main/docs/evaluation.md',
        limitation: 'PDF table-extraction fidelity only — not end-to-end chatbot answer accuracy.',
      },
      {
        id: 'atomic_facts_exact_answers',
        label: 'Atomic-facts exact table answers',
        value: '22/22',
        sampleSize: 43,
        sampleUnit: 'controlled benchmark cases (28 table [22 exact + 6 ambiguous abstentions], 15 narrative)',
        scope: '22 exact table + 6 ambiguous abstentions + 15 narrative = 43 cases · 0 false positives · 0.857 Cell Table Hit@5 (vs 0.750 hybrid)',
        method: 'Controlled tabular & retrieval benchmark',
        sourceUrl: 'https://github.com/haikalthrq/ringkas-showcase/blob/main/docs/evaluation.md',
        limitation: 'Controlled 43-case suite with generation disabled; not an open-domain accuracy claim.',
      },
      {
        id: 'embeddinggemma_qdrant_latency',
        label: 'EmbeddingGemma-2 p95 latency',
        value: '1,296 ms',
        sampleSize: null,
        benchmarkCondition: {
          kind: 'latency_gate',
          workload: 'Qdrant dense query p95 at concurrency 4 (CPU; 0.606 dense-only Recall@10)',
          threshold: '<= 3,000 ms CPU gate (BGE-M3 rejected at 3,752 ms)',
        },
        sampleUnit: 'p95 query latency at concurrency 4 on CPU',
        scope: 'Qdrant CPU gate @ concurrency 4 · 0.606 dense-only Recall@10 · BGE-M3 rejected at 3,752 ms',
        method: 'Gated Qdrant dense embedding latency benchmark',
        sourceUrl: 'https://github.com/haikalthrq/ringkas-showcase/blob/main/docs/evaluation.md',
        limitation: 'Dense-only CPU gate; excludes reranker and end-to-end LLM generation latency.',
      },
    ],
    'ringkas',
  ),
  links: [
    { label: 'Live examples (ringkasdata.com)', href: 'https://ringkasdata.com' },
    { label: 'Public showcase (GitHub)', href: 'https://github.com/haikalthrq/ringkas-showcase' },
  ],
};

export const PODES_STUDY: FlagshipCaseStudy = {
  number: '02',
  slug: 'podes-batu',
  title: 'PODES Batu 2024 — Village Statistics & Map Portal',
  question: 'Why zero is not missing data',
  period: 'Data: 2024 · Internship: Jul–Sep 2025 · Continuation: 2026',
  context: 'BPS Kota Batu Internship (28 Jul – 29 Sep 2025) & 2026 Portfolio Continuation',
  accessLabel: 'Personal portfolio demo · Public BPS 2024 data',
  accessTone: 'caution',
  accessNote:
    'Initial dashboard built during my BPS Kota Batu internship (Jul–Sep 2025) over 2024 PODES & IKG data; expanded independently in 2026 as a portfolio demonstration.',
  disclaimer:
    'podesbatu.haikalathaya.cv is a personal portfolio demonstration — not an official BPS Kota Batu portal.',
  summary:
    'Cleaned raw village-level CSV exports into structured JSON and built an interactive React, Material UI, Recharts, and Leaflet/GeoJSON explorer during my Jul–Sep 2025 BPS Kota Batu internship. Expanded independently in 2026 to 36 indicators across 5 categories, 24 villages/urban wards, and 3 districts.',
  highlights: [
    'Internship baseline (28 Jul – 29 Sep 2025): built the 24-village PODES 2024 React analytics frontend, CSV-to-JSON cleaning, charts/maps, and Express.js REST API contract alignment (QAmatAS/Backend-PODES#1, QAmatAS/Frontend-PODES#1).',
    'Independent continuation (2026): expanded to 36 indicators across 5 categories including IKG, consolidated into shared/podesCatalog.json & shared/podesEngine.js, and fixed production Esri GIS map tiles (Helmet Referrer-Policy).',
    'Preserved statistical semantics: Kelurahan Temas has 0 hospitals (valid observation), whereas 5 urban kelurahan have N/A IKG scores (structurally unavailable) and are excluded from rural averages.',
  ],
  metrics: validateMetrics(
    [
      {
        id: 'podes_village_coverage',
        label: 'Villages & urban wards',
        value: '24',
        sampleSize: 24,
        sampleUnit: 'villages and urban wards across 3 districts in Kota Batu',
        scope: 'Across 3 districts in Kota Batu (data coverage, not user count).',
        method: '2024 PODES & IKG administrative dataset inventory',
        sourceUrl: 'https://github.com/haikalthrq/Website-PODES-Batu-2024',
        limitation: 'Data coverage count only, not active user traffic.',
      },
      {
        id: 'podes_indicator_coverage',
        label: 'Categories & indicators',
        value: '5 / 36',
        sampleSize: 36,
        sampleUnit: 'indicators organized across 5 thematic categories',
        scope: 'Filterable charts, choropleth map, comparisons & UTF-8 BOM CSV export.',
        method: 'Shared podesCatalog.json schema & podesEngine.js audit',
        sourceUrl: 'https://github.com/haikalthrq/Website-PODES-Batu-2024',
        limitation: 'Reflects 2024 BPS Kota Batu snapshot; not live-synced.',
      },
      {
        id: 'podes_null_semantics',
        label: 'Null-semantic discipline',
        value: '0 vs N/A',
        sampleSize: null,
        benchmarkCondition: {
          kind: 'protocol_gate',
          workload: 'Denominator and mean aggregation over [4, 8, N/A] and urban kelurahan IKG',
          threshold: 'Exclude N/A (mean = 6, n=2); retain valid 0 counts',
        },
        sampleUnit: 'aggregation invariant separating valid zero from structural N/A',
        scope: 'Mean of [4, 8, N/A] is 6 (n=2) — never 4 (n=3).',
        method: 'Deterministic aggregation check in podesEngine.js',
        sourceUrl: 'https://github.com/haikalthrq/Website-PODES-Batu-2024',
        limitation: 'Applies where urban kelurahan lack rural IKG scores.',
      },
    ],
    'podes-batu',
  ),
  links: [
    { label: 'Live demo (podesbatu.haikalathaya.cv)', href: 'https://podesbatu.haikalathaya.cv' },
    { label: 'Source code (GitHub)', href: 'https://github.com/haikalthrq/Website-PODES-Batu-2024' },
  ],
};

export const OPENBILL_STUDY: FlagshipCaseStudy = {
  number: '03',
  slug: 'openbill',
  title: 'OpenBill — Multi-Node AI Agent Usage Monitor',
  question:
    'How do you track AI coding agent usage across machines without double-counting or scraping secrets?',
  period: '2026',
  context: 'Open Source Tooling · Pure Python 3.10+ stdlib & SQLite',
  accessLabel: 'Open Source · Zero external dependencies',
  accessTone: 'verified',
  accessNote:
    'All displayed telemetry charts use a synthetic demonstration fixture. Cost figures represent estimated spend from public pricing tables, not official provider billing.',
  disclaimer:
    'Zero credential scraping (never reads auth.json, API keys, or browser cookies); prompt and chat text are excluded from stored SQLite records and remote telemetry. Local SQLite keeps project_path for local filtering; Mode A openbill/pusher.py strips project_path and pushes sanitized usage events & quotas, while Mode B exposes sanitized events with project_path blanked at /api/v1/collector/events and quotas separately at /api/v1/collector/quotas; dashboard aggregation runs inside the Hub (aggregator.py).',
  summary:
    'A lightweight telemetry daemon and dashboard built with pure Python 3.10+ stdlib, an incremental SQLite cache (~30 MB RAM, <100 ms start), and a zero-build vanilla ES modules + SVG UI—monitoring 5 AI coding agents across PC and VPS.',
  highlights: [
    'Monitors Claude Code, OpenAI Codex, Antigravity, OpenCode, and Oh-My-Pi across local PC and remote VPS nodes.',
    'Prevents double-counting via per-message-ID deduplication (Claude Code streaming JSONL chunks) and per-rollout cumulative delta tracking across sessions (OpenAI Codex — duplicate/non-increasing snapshots ignored inside a rollout; new rollout starts fresh at 0).',
    '3-layer privacy boundary: local SQLite keeps project_path for filtering (excluding prompts/chat text and never scraping credentials); Mode A pusher.py (gzip + enforced Bearer auth) strips project_path when pushing sanitized events & quotas, while Mode B headless collector serves sanitized events with project_path blanked at /api/v1/collector/events and quotas separately at /api/v1/collector/quotas; dashboard aggregation runs inside the Hub (aggregator.py), with collector access restricted to 127.0.0.1 + SSH tunnel or Tailscale.',
  ],
  metrics: validateMetrics(
    [
      {
        id: 'openbill_stdlib_runtime',
        label: 'Stdlib-only backend',
        value: 'Python 3.10+',
        sampleSize: null,
        benchmarkCondition: {
          kind: 'resource_budget',
          workload: 'Daemon and dashboard external dependency surface',
          threshold: 'Zero external dependencies + zero-build vanilla ES modules/SVG',
        },
        sampleUnit: 'external runtime dependencies (0 required)',
        scope: 'Zero external dependencies + zero-build vanilla ES modules & SVG UI.',
        method: 'Repository manifest & runtime inspection',
        sourceUrl: 'https://github.com/haikalthrq/OpenBill',
        limitation: 'Spend figures are estimated from public pricing, not official invoices.',
      },
      {
        id: 'openbill_sqlite_footprint',
        label: 'Incremental SQLite cache',
        value: '~30 MB',
        sampleSize: null,
        benchmarkCondition: {
          kind: 'resource_budget',
          workload: 'Incremental SQLite cache serving local telemetry views',
          threshold: '~30 MB typical RAM footprint and <100 ms startup time',
        },
        sampleUnit: 'typical RAM footprint with <100 ms startup',
        scope: 'Typical memory footprint with <100 ms startup time.',
        method: 'Local runtime measurement',
        sourceUrl: 'https://github.com/haikalthrq/OpenBill',
        limitation: 'Indicative local observation; scales with cached log size.',
      },
      {
        id: 'openbill_synthetic_codex_delta',
        label: 'Verified synthetic Codex total',
        value: '14,700',
        sampleSize: 4,
        sampleUnit: 'synthetic polling snapshots across two session rollouts (rollout-a idle duplicate + fresh rollout-b)',
        scope: 'Naive sum: 38,200 · Overcount avoided: 23,500 across rollout-a and fresh rollout-b.',
        method: 'Arithmetic verification over illustrative synthetic per-rollout cumulative fixture (mirrors OpenBill tests/test_parsers.py::test_codex_parser_deltas_and_rate_limits)',
        sourceUrl: 'https://github.com/haikalthrq/OpenBill',
        limitation: 'Synthetic demonstration fixture only — not live user telemetry.',
      },
    ],
    'openbill',
  ),
  links: [
    { label: 'Source code & tests (GitHub)', href: 'https://github.com/haikalthrq/OpenBill' },
  ],
};

export const RAG_THESIS = {
  number: '04',
  title: 'Analysis of Chunking Methods on RAG Performance for BPS Statistical Publications',
  shortTitle: 'RAG-Thesis',
  eyebrowPeriod: 'B.Sc. Thesis · UB',
  question: 'Can a RAG system score high on lexical overlap while returning the wrong number?',
  period: 'B.Sc. Thesis · Universitas Brawijaya (Yudisium Jul 2026)',
  setup:
    'Controlled evaluation comparing 3 chunking strategies (element_based, maxmin_semantic, recursive) over BPS statistical PDFs using Qwen3 embeddings, ChromaDB, 30 QA pairs, 416 chunk relevance annotations, and a matched-26 sensitivity analysis for missing-label rank stability.',
  separationNote:
    'Strictly separate from RINGKAS benchmarks: different corpus scope, embedding model (Qwen3 + ChromaDB), and evaluation protocol.',
  metrics: validateMetrics(
    [
      {
        id: 'rag_thesis_qa_pairs',
        label: 'QA evaluation pairs',
        value: '30',
        sampleSize: 30,
        sampleUnit: 'curated BPS statistical QA pairs',
        scope: '3 chunking strategies evaluated with Qwen3 embeddings and ChromaDB.',
        method: 'Controlled retrieval & generation evaluation',
        sourceUrl: 'https://github.com/haikalthrq/RAG-Thesis/tree/main/results/final/analysis10',
        limitation: 'Scoped to thesis BPS PDF subset; distinct from RINGKAS.',
      },
      {
        id: 'rag_thesis_annotations',
        label: 'Relevance annotations',
        value: '416',
        sampleSize: 416,
        sampleUnit: 'chunk relevance judgments',
        scope: 'Manual relevance labels grounding retrieval rank metrics.',
        method: 'Chunk relevance annotation protocol',
        sourceUrl: 'https://github.com/haikalthrq/RAG-Thesis/tree/main/results/final/analysis10',
        limitation: 'Includes missing-label cases audited via matched-26 sensitivity.',
      },
      {
        id: 'rag_thesis_matched_26',
        label: 'Matched-26 sensitivity',
        value: '26',
        sampleSize: 26,
        sampleUnit: 'matched QA pairs for missing-label rank stability',
        scope: 'Checks chunking rank order stability across complete-label subset.',
        method: 'Matched-subset sensitivity analysis',
        sourceUrl: 'https://github.com/haikalthrq/RAG-Thesis/blob/main/results/final/analysis10/matched_26_sensitivity_notes.md',
        limitation: 'Sensitivity subset only; not interchangeable with RINGKAS 43-case suite.',
      },
    ],
    'rag-thesis',
  ),
  q001Caption: 'Empirical Q001 comparison (ROUGE-L recall) — Gold target: 147.78',
  q001Rows: [
    {
      method: 'Gold Reference',
      answer: '147.78',
      rougeL: '—',
      outcome: 'Target value',
      tone: 'neutral',
    },
    {
      method: 'Recursive (k=1)',
      answer: '4.09',
      rougeL: '0.6667',
      outcome: 'Wrong number · High overlap',
      tone: 'caution',
    },
    {
      method: 'Element-Based (k=1)',
      answer: 'Abstained',
      rougeL: '0.6190',
      outcome: 'Refused unsupported value',
      tone: 'verified',
    },
    {
      method: 'Element-Based (k=2)',
      answer: 'Abstained',
      rougeL: '0.6667',
      outcome: 'Matched recall without guessing',
      tone: 'verified',
    },
  ] satisfies readonly RagThesisComparisonRow[],
  q001Takeaway:
    'Lexical overlap rewarded a fluent response containing the wrong figure (4.09 vs 147.78), directly motivating RINGKAS’s claim-level numeric verification and explicit refusal.',
  links: [
    { label: 'Repository (GitHub)', href: 'https://github.com/haikalthrq/RAG-Thesis' },
    {
      label: 'Evaluation results',
      href: 'https://github.com/haikalthrq/RAG-Thesis/tree/main/results/final/analysis10',
    },
    {
      label: 'Matched-26 sensitivity',
      href: 'https://github.com/haikalthrq/RAG-Thesis/blob/main/results/final/analysis10/matched_26_sensitivity_notes.md',
    },
  ] satisfies readonly ExternalLinkItem[],
} as const;

export const WORK_EXPERIENCE: readonly ExperienceItem[] = [
  {
    role: 'Data Science Intern',
    organization: 'Badan Pusat Statistik (BPS) Kota Batu',
    period: 'Jul 2025 – Sep 2025',
    detail:
      'Built the 24-village PODES 2024 React analytics dashboard frontend, CSV-to-JSON cleaning, charts/maps, and Express.js REST API contract alignment with the backend teammate (28 Jul – 29 Sep 2025). Later expanded independently in 2026 to 36 indicators across 5 categories with unified podesCatalog.json / podesEngine.js on podesbatu.haikalathaya.cv.',
  },
];

export const EDUCATION: readonly ExperienceItem[] = [
  {
    role: 'B.Sc. (S.Kom.) in Informatics Engineering',
    organization: 'Universitas Brawijaya',
    period: 'Aug 2022 – Jul 2026',
    detail: 'GPA 3.92 / 4.00 (Cum Laude / Dengan Pujian) · Yudisium Jul 2026.',
  },
  {
    role: 'Machine Learning Engineer Cohort',
    organization: 'DBS Coding Camp 2025 (DBS Foundation & Dicoding)',
    period: 'Feb – Jul 2025',
    detail: 'Selected among 2,500 of 63,000 applicants nationwide.',
  },
];

export const CERTIFICATIONS_AND_LANGUAGES: readonly CredentialItem[] = [
  {
    title: 'DBS Coding Camp 2025 — ML Engineer',
    detail: 'Completed intensive machine learning engineering track.',
    period: 'Jul 2025',
  },
  {
    title: 'AWS Academy Data Engineering',
    detail: 'Cloud data pipelines, storage, and analytics foundations.',
    period: 'Jun 2025',
  },
  {
    title: 'Microsoft Office Certification',
    detail: 'Excellent Grade (94.44%).',
    period: 'Oct 2026',
  },
  {
    title: 'Languages — Indonesian & English',
    detail:
      'Indonesian (Native) · English TOEFL ITP 570 (Listening 61/B2, Reading 58/B2, Structure 52/B1 · Professional Reading, Basic Speaking).',
    period: 'Oct 2026',
  },
];

export const AWARDS: readonly AwardItem[] = [
  {
    title: 'Best Capstone Team — Top 20 of 398 Projects',
    detail: 'CoReer (Team CC25-CF031), DBS Coding Camp 2025.',
    year: '2025',
  },
  {
    title: '1st Favorite Winner — PKM-VGK',
    detail: 'LP2PKM Universitas Brawijaya.',
    year: '2023',
  },
  {
    title: '1st Place — PKM-VGK',
    detail: 'Dekan Cup FILKOM Universitas Brawijaya.',
    year: '2022',
  },
];

export const COMMUNICATION_SUMMARY =
  'Alongside engineering, I handled Public Relations and technical coordination for HOLOGY 7.0 BEM FILKOM UB (May – Nov 2024, supporting hundreds of registered teams), IEEE FEST UB (2024), and ESC HMDTIF FILKOM UB—translating schedules, rules, and technical guidance cleanly across participants and organizing divisions.';

export const ARCHIVE_SYSTEMS: readonly ArchiveSystem[] = [
  {
    name: 'Pita',
    stackAndNotes:
      'Zero-dep Node.js + FFmpeg Whisper Large V3 Turbo transcription studio with 200 MiB chunked uploads and ephemeral zero-disk retention.',
    verifiedHighlight:
      'Verified live & mock-tested fixes: VTT vs. SRT subtitle mismatch, stale transcript persistence on audio swap.',
    accessLabel: 'Login-protected',
    accessTone: 'caution',
    links: [
      { label: 'Live', href: 'https://pita.haikalathaya.cv' },
      { label: 'Public Showcase', href: 'https://github.com/haikalthrq/pita-showcase' },
    ],
  },
  {
    name: 'Kanvas',
    stackAndNotes:
      'Zero-dep Node.js FLUX.2 multi-turn image studio & API gateway with Vision LLM AI Director and 3-account Cloudflare failover.',
    verifiedHighlight:
      'Verified QA & mock-based tests: ephemeral admin warning, login dark-theme state.',
    accessLabel: 'Login-protected',
    accessTone: 'caution',
    links: [
      { label: 'Live', href: 'https://kanvas.haikalathaya.cv' },
      { label: 'Public Showcase', href: 'https://github.com/haikalthrq/kanvas-showcase' },
    ],
  },
  {
    name: 'TRIAD-Orchestration',
    stackAndNotes:
      'Model-agnostic tri-agent orchestration framework (Orchestrator / Builder / Isolated Reviewer) with automated diff guards & CI.',
    verifiedHighlight: 'Deterministic diff guards and structured multi-pass verification.',
    accessLabel: 'Open Source',
    accessTone: 'verified',
    links: [{ label: 'Code', href: 'https://github.com/haikalthrq/TRIAD-Orchestration' }],
  },
  {
    name: 'CoReer',
    stackAndNotes:
      'Team project (Team CC25-CF031, Top 20 of 398 — DBS Coding Camp 2025; fork of niqooll/CoReer).',
    verifiedHighlight:
      'Personal contribution (18 upstream commits, Jun 2025): deployment directory restructuring, Flask ML/API readiness (/ status route, Railway/port/non-debug config), and similarity-score output fix.',
    accessLabel: 'Team Project',
    accessTone: 'neutral',
    links: [{ label: 'Code', href: 'https://github.com/haikalthrq/CoReer' }],
  },
  {
    name: 'Monke-Bot',
    stackAndNotes:
      'Privilege-separated Discord control bot for self-hosted Valheim servers using allowlisted systemd operations.',
    verifiedHighlight: 'Restricted command surface with automated CI tests.',
    accessLabel: 'Open Source',
    accessTone: 'verified',
    links: [{ label: 'Code', href: 'https://github.com/haikalthrq/Monke-Bot' }],
  },
];
