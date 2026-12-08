---
title: Lichen Journal - Local-First Desktop Journal
pubDate: 2026-12-08
draft: false
featured: false
category: Development
github: https://github.com/DevTarlow/lichen-journal
release:
  label: Download beta
  url: https://github.com/DevTarlow/lichen-journal/releases/tag/v0.1.0-beta.4
  artifact: Lichen-Journal-0.1.0-Linux-x86_64.AppImage
  sha256: fc3592e29e28a6b2d2b11c7a2cd3d2c79352b6f4c5e41f04bdb43a7425468f3a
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

I built [Lichen Journal](https://github.com/DevTarlow/lichen-journal) as an offline-first Electron and SQLite desktop app so every word stays on your own machine while a small local companion helps unpack entries and connect older pages. Around the same time, the **MiniCPM Spark Program S2 (On-Device Agent Challenge)** pushed me to tie multiple OpenBMB MiniCPM models together so handwritten notebook pages could live in the same vault too.

![Lichen Journal light writing editor with calendar, tags, and companion sidebar](/images/lichen-journal-light.png)

## How it works on your machine

While you write, **MiniCPM-V 4.7 1B** stays in the side rail without touching your entry text, offering open questions across four lenses (*Gentle*, *Curious*, *Direct*, or *In the body*) or building a **Review** summary with a 1-10 mood score, themes, a three-swatch palette, and **Past echoes** verified verbatim against your SQLite vault.

If you write in a paper notebook away from your desk, photo intake runs **MiniCPM-OCR 1.0**, **MiniCPM-OCR Jev**, and **MiniCPM-V 4.7** locally on temporary crops that are deleted when the modal closes, while everything else stays in a single SQLite file (`vault/lichen_journal.sqlite`) with a privacy page-turn cover, ZIP export, and session-level network blocking once the weights are downloaded.

## Honest limits and what's next

- `vault/lichen_journal.sqlite` is intentionally unencrypted at rest, so disk privacy relies on your OS account and full-disk encryption.
- The vault holds one entry per local calendar day, and the 1B companion is a reflective prompt helper (it is no substitute for therapy or medical advice).
- **MiniCPM-OCR Jev** is tuned mostly for clean printed or clearly separated lines. Skewed, ruled, or dense two-page handwritten spreads often collapse into one whole-page region, score low, and fall back to whole-page review, and sketch captioning expects drawings to sit horizontally separated from prose.
- `v0.1.0-beta.4` ships an unsigned Linux x64 AppImage on GitHub Releases; packaged Windows and macOS installers still need to be built from source (`npm run dist:win` / `npm run dist:mac`), which is the next obvious gap to close ahead of a stable release.

Lichen Journal is open source under `GPL-3.0-only` on [GitHub](https://github.com/DevTarlow/lichen-journal), with a [2-minute RTX 3060 demo on YouTube](https://www.youtube.com/watch?v=97S5Rl7sMcU) and a [background post](https://mossaistudio.com/blog/why-i-built-lichen-journal/) on why I wanted it. For the full pipeline breakdown, tool budget, and benchmark timings, read the [Lichen Journal case study](https://mossaistudio.com/projects/lichen-journal/) on Moss AI Studio.
