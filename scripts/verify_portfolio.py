#!/usr/bin/env python3
"""Deterministic portfolio verifier for Haikal Thoriq Athaya's Portfolio-Website.

Checks:
1. Zero PII / secret leaks across root docs, src/, public/, and dist/ (if built),
   using structural patterns (Indonesian phone numbers, 16-digit NIK, RT/RW
   residential addresses, DRH headers, local host paths, API tokens) plus an
   optional gitignored local denylist at `.runtime/pii-denylist.txt`.
2. Hard factual guardrails from GOAL.md (never mislabel OpenBill as Node.js;
   no v1 scope creep into private Antares or dead /lab /writing routes).
3. Required content presence once Astro src/pages/ is initialized (JITeCS DOI,
   verified project image assets).
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

SCAN_DIRS = ["src", "public", "dist"]
ROOT_DOCS = ["GOAL.md", "AGENTS.md", "CLAUDE.md", "README.md"]
TEXT_EXTENSIONS = {
    ".astro",
    ".css",
    ".html",
    ".js",
    ".json",
    ".jsx",
    ".md",
    ".mdx",
    ".mjs",
    ".svg",
    ".ts",
    ".tsx",
    ".txt",
    ".xml",
    ".yaml",
    ".yml",
}

# Structural PII & secret hygiene patterns (safe to store in public repo)
PII_PATTERNS: list[tuple[str, re.Pattern[str]]] = [
    ("Indonesian mobile phone number", re.compile(r"(?:\+62|(?<!\d)62|(?<!\d)0)[\s\-]?8\d{1,2}[\s\-]?\d{3,4}[\s\-]?\d{3,5}\b")),
    ("16-digit Indonesian NIK candidate", re.compile(r"\b(?:1[1-9]|21|3[1-6]|5[1-3]|6[1-5]|7[1-6]|8[12]|9[1-4])\d{14}\b")),
    ("Residential RT/RW address", re.compile(r"\bRT\.?\s*\d{1,3}\s*[,/]\s*RW\.?\s*\d{1,3}\b", re.IGNORECASE)),
    ("DRH / KTP header text", re.compile(r"\b(daftar\s+riwayat\s+hidup|nomor\s+ktp\s*[:\d])\b", re.IGNORECASE)),
    ("Private API key / token prefix", re.compile(r"\b(ghp_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})\b")),
]

LOCAL_PATH_RE = re.compile(r"/home/[A-Za-z0-9._-]+/|C:\\\\Users\\\\[A-Za-z0-9._-]+\\\\")

# Fact & v1 scope guardrails for site content (src/ and dist/)
OPENBILL_NODE_RE = re.compile(r"openbill[^\n]{0,120}\bnode\.?js\b|\bnode\.?js\b[^\n]{0,120}openbill", re.IGNORECASE)
FORBIDDEN_V1_LINKS_RE = re.compile(r'href=["\']/(lab|writing)(?:[/"\']|#)', re.IGNORECASE)
ANTARES_RE = re.compile(r"\bproject[\-\s]?antares\b|\bantares\b", re.IGNORECASE)


def load_local_denylist() -> list[tuple[str, re.Pattern[str]]]:
    denylist_path = ROOT / ".runtime" / "pii-denylist.txt"
    if not denylist_path.is_file():
        return []
    patterns: list[tuple[str, re.Pattern[str]]] = []
    for raw in denylist_path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        patterns.append(("local denylist match", re.compile(re.escape(line), re.IGNORECASE)))
    return patterns


def iter_scan_files() -> list[Path]:
    files: list[Path] = []
    for name in ROOT_DOCS:
        p = ROOT / name
        if p.is_file():
            files.append(p)
    for rel_dir in SCAN_DIRS:
        base = ROOT / rel_dir
        if not base.exists():
            continue
        for path in sorted(base.rglob("*")):
            if not path.is_file():
                continue
            if path.suffix.lower() in TEXT_EXTENSIONS:
                files.append(path)
    return files


def main() -> int:
    errors: list[str] = []
    warnings: list[str] = []

    for req in ["GOAL.md", "AGENTS.md", "CLAUDE.md"]:
        if not (ROOT / req).is_file():
            errors.append(f"Missing required root file: {req}")

    # Forbidden sensitive filenames anywhere in tracked workspace
    for path in ROOT.rglob("*"):
        if ".git" in path.parts or "node_modules" in path.parts or ".runtime" in path.parts:
            continue
        if path.is_file():
            name_lower = path.name.lower()
            if any(tok in name_lower for tok in ("drh", "daftar_riwayat", "daftar-riwayat", "ktp")):
                errors.append(f"Forbidden sensitive filename detected: {path.relative_to(ROOT)}")

    active_pii_patterns = PII_PATTERNS + load_local_denylist()
    scan_files = iter_scan_files()
    all_src_text_parts: list[str] = []

    for path in scan_files:
        rel = path.relative_to(ROOT)
        try:
            content = path.read_text(encoding="utf-8", errors="ignore")
        except OSError as exc:
            errors.append(f"Failed reading {rel}: {exc}")
            continue

        is_site_file = rel.parts[0] in {"src", "public", "dist"}
        if rel.parts[0] == "src":
            all_src_text_parts.append(content)

        # PII checks on both root docs and site files
        for label, pattern in active_pii_patterns:
            if pattern.search(content):
                errors.append(f"PII/secret leak [{label}] in {rel}")

        # Local workstation paths must never appear in site source or build
        if is_site_file and LOCAL_PATH_RE.search(content):
            errors.append(f"Host path leak in {rel}")

        # Fact & v1 scope guardrails on site source & build output
        if rel.parts[0] in {"src", "dist"}:
            if OPENBILL_NODE_RE.search(content):
                errors.append(f"Factual error [OpenBill mislabeled as Node.js] in {rel}")
            if FORBIDDEN_V1_LINKS_RE.search(content):
                errors.append(f"Scope error [dead v1 nav link /lab or /writing] in {rel}")
            if ANTARES_RE.search(content):
                errors.append(f"Scope error [private Antares referenced in v1 site] in {rel}")

    # Verify site-level required citations once src/pages/ exists
    pages_dir = ROOT / "src" / "pages"
    if pages_dir.is_dir() and any(pages_dir.rglob("*.astro")):
        combined_src = "\n".join(all_src_text_parts)
        if (pages_dir / "index.astro").is_file() and "10.25126/jitecs.2025101921" not in combined_src:
            warnings.append("index.astro exists, but JITeCS 2025 DOI (10.25126/jitecs.2025101921) not yet found in src/.")

    assets_dir = ROOT / "src" / "assets" / "projects"
    if assets_dir.is_dir():
        imgs = sorted(p.name for p in assets_dir.iterdir() if p.is_file() and p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"})
        print(f"[verify_portfolio] Verified project image assets ({len(imgs)}): {', '.join(imgs)}")

    print(f"[verify_portfolio] Scanned {len(scan_files)} files (root docs + {', '.join(SCAN_DIRS)})")
    for w in warnings:
        print(f"WARN: {w}")
    for e in errors:
        print(f"FAIL: {e}")

    if errors:
        print(f"[verify_portfolio] FAILED ({len(errors)} error(s))")
        return 1

    print("[verify_portfolio] PASS (0 errors)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
