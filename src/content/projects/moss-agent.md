---
title: Moss Agent - Local-First Desktop Agent Suite
pubDate: 2026-12-17
draft: false
featured: false
category: Development
github: https://github.com/DevTarlow/moss-agent
caseStudy: https://mossaistudio.com/projects/moss-agent/
tags:
  - agents
  - desktop-app
  - tauri
  - local-first
  - mcp
  - tool
description: >-
  A local-first Tauri v2 desktop agent suite for open-weight models with scoped
  project Spaces, diff previews, pre-edit undo checkpoints, read-only Plan mode,
  specialist bots, and opt-in plugins.
image: /images/moss-agent-logo.png
imageAlt: Moss Agent folder icon with three dots
imageFit: contain
---

When I split the original Marimo Bot into two apps, the quiet corner companion became [My Marimo](/projects/marimo-bot/). The multi-bot coding and project workspace needed its own home because pointing local open-weight models at real project folders takes stronger guardrails than a regular chat window.

Moss Agent is a native Tauri v2 desktop app (Rust backend with a React 19, Vite 8, and TypeScript renderer) built for local OpenAI-compatible servers like `llama.cpp`, with tuned defaults for OpenBMB `MiniCPM5-15B-A2.5B`. It gives bots access only to the project folders (**Spaces**) you pick, shows diff previews before touching disk, keeps pre-edit undo checkpoints, and supports specialist bots and opt-in plugins.

It is currently at `v0.2.0` under the Apache-2.0 license on [GitHub](https://github.com/DevTarlow/moss-agent). Bundles are still unsigned unless you add your own signing keys, and testing so far is mostly on Linux/WebKitGTK.

For the full breakdown of Spaces, guardrails, Team Rooms, and plugins, read the [Moss Agent case study](https://mossaistudio.com/projects/moss-agent/) on Moss AI Studio.
