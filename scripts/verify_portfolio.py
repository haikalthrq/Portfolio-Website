#!/usr/bin/env python3
"""Deterministic portfolio verifier for Haikal Thoriq Athaya's Portfolio-Website.

Checks:
1. Zero PII / secret leaks across EVERY Git-tracked text file (unconditionally,
   including dotfiles, lockfiles, configs, scripts, workflows, src/, public/)
   plus built dist/ text artifacts, and full PNG text-chunk metadata inspection
   (tEXt, zTXt, uncompressed and zlib-compressed iTXt).
2. Zero local workstation host-path leaks in tracked files and dist/.
3. Hard factual guardrails from GOAL.md (never mislabel OpenBill as Node.js;
   no v1 scope creep into private Antares or dead /lab /writing routes).
4. Required content presence once Astro src/pages/ is initialized (JITeCS DOI,
   verified project image assets).
"""

from __future__ import annotations

import re
import struct
import subprocess
import sys
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

SCAN_DIRS = ["src", "public", "dist", "scripts", ".github"]
ROOT_DOCS = [
    "GOAL.md",
    "AGENTS.md",
    "CLAUDE.md",
    "README.md",
    "package.json",
    "astro.config.mjs",
    "tsconfig.json",
    ".gitignore",
]
DIST_TEXT_EXTENSIONS = {
    ".css",
    ".html",
    ".js",
    ".json",
    ".mjs",
    ".svg",
    ".txt",
    ".xml",
}

# --- BEGIN SELF-EXEMPT REGEX DEFINITIONS ---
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
# --- END SELF-EXEMPT REGEX DEFINITIONS ---

_EXEMPT_START = "# --- BEGIN " + "SELF-EXEMPT REGEX DEFINITIONS ---"
_EXEMPT_END = "# --- END " + "SELF-EXEMPT REGEX DEFINITIONS ---"
_EXEMPT_BLOCK_RE = re.compile(
    rf"^{re.escape(_EXEMPT_START)}\n.*?^{re.escape(_EXEMPT_END)}$",
    flags=re.MULTILINE | re.DOTALL,
)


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


def strip_self_regex_block(content: str) -> str:
    """Strip ONLY the anchored standalone regex-definition block inside verify_portfolio.py."""
    return _EXEMPT_BLOCK_RE.sub("", content, count=1)


def is_binary_file(path: Path) -> bool:
    """Return True if a file contains NUL bytes in its first 8 KiB (binary asset)."""
    try:
        with path.open("rb") as fh:
            sample = fh.read(8192)
    except OSError:
        return True
    return b"\x00" in sample


def is_png_file(path: Path) -> bool:
    """Detect PNG files by magic header rather than filename extension."""
    try:
        with path.open("rb") as fh:
            return fh.read(8) == b"\x89PNG\r\n\x1a\n"
    except OSError:
        return False


def extract_png_text_metadata(png_path: Path) -> str:
    """Extract tEXt, zTXt (Latin-1 per PNG spec), and iTXt (keyword, lang, translated keyword, text)."""
    data = png_path.read_bytes()
    if not data.startswith(b"\x89PNG\r\n\x1a\n"):
        return ""
    pos = 8
    chunks: list[str] = []
    while pos + 8 <= len(data):
        length = struct.unpack(">I", data[pos : pos + 4])[0]
        ctype = data[pos + 4 : pos + 8]
        payload = data[pos + 8 : pos + 8 + length]
        pos += 12 + length
        if ctype == b"tEXt":
            chunks.append(payload.decode("latin1", errors="ignore"))
        elif ctype == b"zTXt":
            nul = payload.find(b"\x00")
            if nul != -1 and nul + 2 <= len(payload):
                key = payload[:nul].decode("latin1", errors="ignore")
                try:
                    val = zlib.decompress(payload[nul + 2 :]).decode("latin1")
                except zlib.error:
                    val = ""
                chunks.append(f"{key}:{val}")
        elif ctype == b"iTXt":
            # Format: keyword\0 comp_flag(1) comp_method(1) lang_tag\0 translated_kw\0 text
            nul1 = payload.find(b"\x00")
            if nul1 == -1 or nul1 + 3 > len(payload):
                continue
            key = payload[:nul1].decode("latin1", errors="ignore")
            comp_flag = payload[nul1 + 1]
            rest = payload[nul1 + 3 :]
            nul2 = rest.find(b"\x00")
            if nul2 == -1:
                continue
            lang_tag = rest[:nul2].decode("latin1", errors="ignore")
            rest = rest[nul2 + 1 :]
            nul3 = rest.find(b"\x00")
            if nul3 == -1:
                continue
            translated_kw = rest[:nul3].decode("utf-8", errors="ignore")
            text_bytes = rest[nul3 + 1 :]
            if comp_flag == 1:
                try:
                    text_val = zlib.decompress(text_bytes).decode("utf-8", errors="ignore")
                except zlib.error:
                    text_val = ""
            else:
                text_val = text_bytes.decode("utf-8", errors="ignore")
            chunks.append(f"{key}:{lang_tag}:{translated_kw}:{text_val}")
    return "\n".join(chunks)


def iter_scan_files() -> tuple[list[Path], list[Path]]:
    seen_text: set[Path] = set()
    seen_png: set[Path] = set()
    text_files: list[Path] = []
    png_files: list[Path] = []

    def add(p: Path, *, tracked: bool = False) -> None:
        if not p.is_file():
            return
        if ".git" in p.parts:
            return
        if tracked:
            # Unconditionally scan EVERY Git-tracked file regardless of path or extension.
            if is_png_file(p):
                if p not in seen_png:
                    seen_png.add(p)
                    png_files.append(p)
            elif not is_binary_file(p):
                if p not in seen_text:
                    seen_text.add(p)
                    text_files.append(p)
            return

        if "node_modules" in p.parts or ".runtime" in p.parts:
            return
        if is_png_file(p):
            if p not in seen_png:
                seen_png.add(p)
                png_files.append(p)
            return
        # Untracked / built artifacts in dist/ or scan dirs
        if p.suffix.lower() in DIST_TEXT_EXTENSIONS or not is_binary_file(p):
            if p not in seen_text:
                seen_text.add(p)
                text_files.append(p)

    # 1. Unconditionally include EVERY Git-tracked text and PNG file
    try:
        proc = subprocess.run(
            ["git", "-C", str(ROOT), "ls-files", "-z"],
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            check=False,
        )
        if proc.returncode == 0:
            for raw in proc.stdout.decode("utf-8", errors="ignore").split("\0"):
                if raw:
                    add(ROOT / raw, tracked=True)
    except OSError:
        pass

    # 2. Also include untracked / built files in root docs and scan dirs
    for name in ROOT_DOCS:
        add(ROOT / name, tracked=True)
    for rel_dir in SCAN_DIRS:
        base = ROOT / rel_dir
        if not base.exists():
            continue
        for path in sorted(base.rglob("*")):
            add(path, tracked=False)

    return sorted(text_files), sorted(png_files)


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
    text_files, png_files = iter_scan_files()
    all_src_text_parts: list[str] = []
    self_rel = Path(__file__).resolve().relative_to(ROOT)

    for path in text_files:
        rel = path.relative_to(ROOT)
        try:
            content = path.read_text(encoding="utf-8", errors="ignore")
        except OSError as exc:
            errors.append(f"Failed reading {rel}: {exc}")
            continue

        if rel.parts[0] == "src":
            all_src_text_parts.append(content)

        audit_text = strip_self_regex_block(content) if rel == self_rel else content

        for label, pattern in active_pii_patterns:
            if pattern.search(audit_text):
                errors.append(f"PII/secret leak [{label}] in {rel}")

        if LOCAL_PATH_RE.search(audit_text):
            errors.append(f"Host path leak in {rel}")

        # Fact & v1 scope guardrails on site source & build output
        if rel.parts[0] in {"src", "dist"}:
            if OPENBILL_NODE_RE.search(content):
                errors.append(f"Factual error [OpenBill mislabeled as Node.js] in {rel}")
            if FORBIDDEN_V1_LINKS_RE.search(content):
                errors.append(f"Scope error [dead v1 nav link /lab or /writing] in {rel}")
            if ANTARES_RE.search(content):
                errors.append(f"Scope error [private Antares referenced in v1 site] in {rel}")

    # Inspect PNG text-chunk metadata (tEXt, zTXt, uncompressed + compressed iTXt)
    for png_path in png_files:
        rel = png_path.relative_to(ROOT)
        meta_text = extract_png_text_metadata(png_path)
        if not meta_text:
            continue
        for label, pattern in active_pii_patterns:
            if pattern.search(meta_text):
                errors.append(f"PNG metadata PII/secret leak [{label}] in {rel}")
        if LOCAL_PATH_RE.search(meta_text):
            errors.append(f"PNG metadata host path leak in {rel}")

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

    print(f"[verify_portfolio] Scanned {len(text_files)} text files + {len(png_files)} PNG metadata headers")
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
