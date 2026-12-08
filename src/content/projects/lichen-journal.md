---
title: Lichen Journal - Local-First Desktop Journal
pubDate: 2026-12-08
draft: false
featured: false
category: Development
github: https://github.com/DevTarlow/lichen-journal
tags:
  - local-first
  - local-ai
  - electron
  - desktop-app
  - sqlite
  - ocr
  - tool
description: >-
  A private, air-gapped Electron and SQLite daily journal built with OpenBMB
  MiniCPM models for on-device reflection, verified past echoes, and
  handwritten photo OCR.
image: /images/lichen-journal.png
imageAlt: Lichen Journal dark view showing a completed page summary, mood score, themes, and Past echoes
---

Most journal apps with AI features expect you to upload personal writing to someone else's server. Keeping everything in plain text files or a paper notebook keeps it private, though months pile up fast and it is hard to step back and see patterns in how you were feeling.

I built [Lichen Journal](https://github.com/DevTarlow/lichen-journal) as an offline-first Electron and SQLite desktop app so every word stays on your own machine while a small local companion helps unpack entries and connect older pages. Around the same time, the **MiniCPM Spark Program S2 (On-Device Agent Challenge)** gave me a reason to tie multiple OpenBMB MiniCPM models together for handwritten notebook pages too.

![Lichen Journal light writing editor with calendar, tags, and companion sidebar](/images/lichen-journal-light.png)

## Analyzing entries locally

**MiniCPM-V 4.7 1B** sits in the right-hand companion rail and never writes into or overwrites your journal body. While you write, you can ask for one open question through four lenses (*Gentle*, *Curious*, *Direct*, or *In the body*), or bring forward yesterday's unanswered question. Any reply you write saves underneath the entry.

When you click **Finish page** and open **Review**, the companion reads today's entry once and builds a single summary screen: a 1-10 mood scale, feeling and topic themes, a three-swatch palette that tints the page, and **Past echoes**.

Clicking **Find past echoes** lets the 1B model run up to two read-only SQLite and FTS5 tool calls (`search_entries_fts`, `get_recent_mood_arc`, `get_entries_by_tag`, `get_entry_sentences`) inside a 4096-token budget, draft a connecting question, and pass every link through a deterministic gate (`verifyThreads`). That check confirms the date exists and differs from today, resolves the sentence index, and swaps the model's quote for the exact sentence stored in SQLite so it cannot invent memories from older entries. On an RTX 3060, **Find past echoes** finishes in about 3 to 4 seconds on GPU (around 7.3 seconds on CPU).

## Photo intake for paper pages

If you write in a notebook while out and about, you can import a PNG, JPEG, or WebP photo of the page straight into an entry. Lichen Journal converts the upload into a `0600` temp file (the photo itself is never saved to your vault), runs **MiniCPM-OCR 1.0** (`llama-mtmd-cli`) for a whole-page read, detects horizontal ink bands in JavaScript, and scores each cropped passage with **MiniCPM-OCR Jev** on loopback `127.0.0.1` via `llama-server`.

When a passage scores under `0.85`, a bounded repair loop kicks in:

- Runs local contrast normalization and retries OCR 1.0, keeping the new read if Jev scores it higher.
- Escalates stubborn regions, or tall inked non-prose bands that look like sketches, to **MiniCPM-V 4.7** vision.
- Places any line still under `0.85` next to its temporary crop strip so you only have to fix uncertain spots by hand.

A collapsible **Show check details** section holds the per-passage Jev scores, retries, and backend used, and every temp crop is deleted before the modal closes. On real handwritten `.webp` journal photos (`500x750` to `1024x768`), the full run takes 9 to 15 seconds on Vulkan GPU (about 71 to 123 seconds on CPU).

## Storage, air-gap, and local setup

Entries, tags, mood scores, palettes, and verified echoes live in a single SQLite file (`vault/lichen_journal.sqlite` with WAL and FTS5 prefix search) alongside a React 19 + Vite frontend, `node-llama-cpp`, and `llama.cpp`. The editor includes a privacy page-turn cover that hides the page when you switch apps or move the cursor outside the window (plus a lock button to keep it open), a distraction-free focus mode (`Esc` to return), full ZIP export as Markdown with YAML frontmatter plus `metadata.json`, and a two-step typed `DELETE` purge.

You can start writing on first launch with zero model downloads. Turning on **Smart features** fetches the pinned OpenBMB GGUF weights once from Hugging Face (~2.1 GB for the three required models, plus up to ~2.9 GB for the optional Jev and vision assets) with byte-size and SHA-256 verification, or lets you import files you already have on disk. After setup, packaged builds block outbound HTTP(S), WebSocket, and DNS requests at the Electron session layer (`host-resolver-rules=MAP * ~NOTFOUND`, `webRequest.onBeforeRequest`, strict CSP).

Windows and Linux default to CPU and let you opt into GPU acceleration in Settings after a child-process probe (Vulkan for OCR/Jev and `node-llama-cpp` GPU for the companion; Apple Silicon uses Metal automatically), falling back to CPU if anything fails.

## Honest limits

- `vault/lichen_journal.sqlite` is intentionally unencrypted at rest, so disk privacy relies on your OS account and full-disk encryption.
- The vault holds one entry per local calendar day, and the 1B companion is a reflective prompt helper (it is no substitute for therapy or medical advice).
- **MiniCPM-OCR Jev** is tuned mostly for clean printed or clearly separated lines. Skewed, ruled, or dense two-page handwritten spreads often collapse into one whole-page region, score low, and fall back to whole-page review. Sketch captioning also expects drawings to sit horizontally separated from prose.
- `v0.1.0-beta.3` ships an unsigned Linux x64 AppImage on GitHub Releases; Windows and macOS installers still need to be built from source (`npm run dist:win` / `npm run dist:mac`).

Lichen Journal is open source under `GPL-3.0-only` on [GitHub](https://github.com/DevTarlow/lichen-journal), with a [2-minute RTX 3060 demo on YouTube](https://www.youtube.com/watch?v=97S5Rl7sMcU). I also wrote up the [case study](https://mossaistudio.com/projects/lichen-journal/) and the [background post](https://mossaistudio.com/blog/why-i-built-lichen-journal/) over on Moss AI Studio.
