---
title: My Marimo - Local-First Desktop Companion
pubDate: 2026-12-07
draft: false
featured: false
category: Development
github: https://github.com/DevTarlow/my-marimo
caseStudy: https://mossaistudio.com/projects/marimo-bot/
tags:
  - agents
  - desktop-app
  - tauri
  - local-first
  - mcp
  - tool
description: >-
  A 100% local-first Tauri v2 desktop companion tuned for MiniCPM5-2B with
  plain Markdown memory, a Mini Jar mode, due-reminder tray alerts, portable
  SKILL.md skills, and minimal MCP tool support.
image: /images/marimo-logo.png
imageAlt: My Marimo moss ball logo
imageFit: contain
---

The first version of this app tried to be both a multi-bot Electron workspace and a quiet desktop companion, which made it heavier than it needed to be. I split the two apart: the workspace became [Moss Agent](/projects/moss-agent/), and the corner companion became My Marimo.

My Marimo is a local-first Tauri v2 desktop app (React 19, Vite 8, Express 5, TypeScript) tuned for OpenBMB `MiniCPM5-2B` on `llama.cpp`, LM Studio, or Ollama. It keeps memory, daily notes, reminders, and skills as plain Markdown files on disk, collapses into a floating **Mini Marimo Jar**, and gates external MCP tools behind confirmation cards.

At `v0.4.0`, the source is public on [GitHub](https://github.com/DevTarlow/my-marimo) under the MIT license. Node.js is still required on `PATH` and there are no signed public installers yet.

For the full memory layout, sampling settings, and MCP design notes, read the [My Marimo case study](https://mossaistudio.com/projects/marimo-bot/) on Moss AI Studio.
