---
title: Lichen Journal - Local-First Desktop Journal
pubDate: 2026-12-08
draft: false
featured: false
category: Development
github: https://github.com/DevTarlow/lichen-journal
caseStudy: https://mossaistudio.com/projects/lichen-journal/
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

Most journal apps with AI features expect you to upload personal writing to someone else's server. Keeping everything in plain text or paper stays private, though months pile up fast and it is hard to step back and spot patterns.

I built [Lichen Journal](https://github.com/DevTarlow/lichen-journal) as an offline-first Electron and SQLite desktop app using local OpenBMB MiniCPM models for on-device reflection, verified past echoes from your own vault, and handwritten notebook photo OCR. Every word stays on your machine once the model weights are downloaded.

It is currently at `v0.1.0-beta.4` (an unsigned Linux x64 AppImage; Windows and macOS installers still need to be built from source) under `GPL-3.0-only`, with a [2-minute RTX 3060 demo on YouTube](https://www.youtube.com/watch?v=97S5Rl7sMcU).

For the full pipeline breakdown, tool budget, benchmark timings, and OCR limits, read the [Lichen Journal case study](https://mossaistudio.com/projects/lichen-journal/) and [background post](https://mossaistudio.com/blog/why-i-built-lichen-journal/) on Moss AI Studio.
