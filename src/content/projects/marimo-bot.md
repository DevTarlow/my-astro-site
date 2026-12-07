---
title: Marimo Bot - Local-First Desktop Companion
pubDate: 2026-12-06
draft: false
featured: false
category: Development
github: https://github.com/DevTarlow/marimo-bot
tags:
  - agents
  - desktop-app
  - local-first
  - mcp
  - tool
description: >-
  A 100% local-first desktop companion tuned for MiniCPM5-15B-A2.5B with plain
  Markdown memory, daily notes, and minimal MCP tool support.
image: /images/marimo-logo.png
imageAlt: Marimo Bot moss ball logo
imageFit: contain
---

The first version of Marimo Bot was trying to be two apps at once: a multi-bot Electron workspace with specialist roles and handoffs, and a quiet desktop companion that remembers your day-to-day context. Keeping both in one codebase made the app heavier than it needed to be, especially when what I actually wanted on my desk was a fast local companion without cloud APIs or setup bloat.

So I split the two ideas apart and rebuilt Marimo Bot from scratch as a small, 100% local-first companion tuned for OpenBMB `MiniCPM5-15B-A2.5B` (and any local OpenAI-compatible server like `llama.cpp`, LM Studio, or Ollama). There are no cloud API keys, no telemetry, and no token-cost meters.

## The companion window

Right now, Marimo Bot runs as a local web app that you can install from Chrome, Edge, or Brave as a standalone PWA window and resize into a ~420px corner companion on your desktop.

Most chat apps assume a giant cloud model, dump dozens of tools into the prompt, and leave sampling at generic defaults. Marimo Bot is tuned specifically for `MiniCPM5-15B-A2.5B` running on a 12 GB GPU. One-click presets in Settings point it at `:8080` (`llama.cpp`), `:1234` (LM Studio), or `:11434` (Ollama), and a **Thinking** pill in the top bar switches between OpenBMB's recommended sampling parameters per request:

- Thinking OFF (default): `enable_thinking: false`, `temperature: 0.7`, `top_p: 0.80`, `top_k: 20`, `min_p: 0.0`, `presence_penalty: 1.5`
- Thinking ON: `enable_thinking: true`, `temperature: 1.0`, `top_p: 0.95`, `min_p: 0.0`

## Plain Markdown memory

Everything the companion knows stays on disk in `data/` as plain Markdown and JSON files you can read or edit in any text editor:

- `SOUL.md`: system persona and behavior rules
- `MEMORY.md`: pinned facts carried across sessions
- `REMINDERS.md`: a Markdown checklist
- `notes/YYYY-MM-DD.md`: daily notes, one file per day
- `settings.json` and `mcp.json`: model endpoint, sampling overrides, theme, and MCP setup

Chat history lives in browser `localStorage` (`marimo.chat.history.v1`), and **Wrap up & save note** above the composer summarizes the current thread into today's daily note. Deleting a note or memory file makes the bot forget that item; deleting `data/` resets the app back to starter defaults.

## Minimal MCP with per-tool control

Small local models start picking the wrong tool fast once you hand them too many schemas. Marimo Bot includes built-in tools for notes, pinned memory, and reminders (`jot_note` and friends), plus an MCP client supporting both `stdio` and Streamable HTTP (`tools/list` and `tools/call`).

In **Settings -> MCP Servers & Tool Filter**, each tool has its own checkbox so you can keep active tools under ~10 and keep tool calling reliable. New MCP servers default to `requireConfirm: true`, pausing in chat with an **Allow**, **Always allow**, or **Deny** confirmation card before a tool runs.

## The rebuild under the hood

The app is split into a static React 19 + Vite 8 frontend (`web/`) and an Express 5 + TypeScript server (`server/`) with SSE streaming and zero native C++ addons. The server honors `MARIMO_DATA_DIR` so the same codebase can be bundled as a Tauri v2 sidecar later.

## Where it is now

Marimo Bot is back in active development at `v0.1.0` and changing quickly in public. There are still rough edges: it does not have a test suite or signed desktop installers yet.

The source is public on [GitHub](https://github.com/DevTarlow/marimo-bot) under the MIT license. Most agent tools assume a cloud model and take half an afternoon to configure; I wanted a quiet companion I can keep in the corner of my screen, inspect in plain Markdown, and trust to ask before running external tools.
