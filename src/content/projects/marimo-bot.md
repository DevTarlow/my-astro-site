---
title: My Marimo - Local-First Desktop Companion
pubDate: 2026-12-07
draft: false
featured: false
category: Development
github: https://github.com/DevTarlow/my-marimo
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

The first version of the app was trying to be two apps at once: a multi-bot Electron workspace with specialist roles and handoffs, and a quiet desktop companion that remembers your day-to-day context. Keeping both in one codebase made the app heavier than it needed to be, especially when what I actually wanted on my desk was a fast local companion without cloud APIs or setup bloat.

So I split the two ideas apart and rebuilt it from scratch as a small, 100% local-first companion, now called My Marimo. It is tuned for OpenBMB `MiniCPM5-2B` (and compatible with `MiniCPM5-15B-A2.5B`) on any local OpenAI-compatible server like `llama.cpp`, LM Studio, or Ollama. There are no cloud API keys, no telemetry, and no token-cost meters.

## The companion window

At `v0.4.0`, My Marimo opens inside a minimal Tauri v2 desktop shell (`420x720`) with close-to-tray, a due-reminder tray badge and tooltip, and a configurable global summon shortcut (`CommandOrControl+Shift+M` by default). It can also collapse into a floating always-on-top **Mini Marimo Jar** (`172x194` transparent frameless glass jar, draggable by its top rim) or pin always on top in full chat mode. You can also still run it in a browser or install it from Chrome, Edge, or Brave as a standalone PWA corner window.

Most chat apps assume a giant cloud model, dump dozens of tools into the prompt, and leave sampling at generic defaults. My Marimo is tuned specifically for `MiniCPM5-2B`, which runs comfortably on a 4 GB GPU or a CPU (and it still works with `MiniCPM5-15B-A2.5B`). One-click presets in Settings point it at `:8080` (`llama.cpp`), `:1234` (LM Studio), or `:11434` (Ollama), and a **Thinking** pill in the top bar switches between OpenBMB's recommended sampling parameters per request:

- Thinking OFF (default): `enable_thinking: false`, `temperature: 0.7`, `top_p: 0.80`, `top_k: 20`, `min_p: 0.0`, `presence_penalty: 1.5`
- Thinking ON: `enable_thinking: true`, `temperature: 1.0`, `top_p: 0.95`, `min_p: 0.0`

## Plain Markdown memory and due reminders

Everything the companion knows stays on disk in `data/` as plain Markdown and JSON files you can read or edit in any text editor, or open straight from the **Memory** dropdown in the top bar:

- `SOUL.md`: system persona and behavior rules
- `MEMORY.md`: pinned facts carried across sessions
- `VOICE.md`: learned communication preferences and how Marimo talks with you
- `REMINDERS.md`: a Markdown checklist where optional `@YYYY-MM-DD HH:MM` local timestamps trigger in-app banners, a chat reminder message, browser notifications, and a configurable Web Audio alert (with mute, sound, and volume controls in Settings) without waking the model
- `reminder-state.json`: tracks already-notified reminder occurrences and snoozes
- `notes/YYYY-MM-DD.md`: daily notes, one file per day
- `chats/*.json`: persistent conversation threads (migrated once from browser `localStorage`)
- `training/sft.jsonl` and `training/dpo.jsonl`: opt-in fine-tune dataset logs captured when **Settings -> Development -> Enable fine-tune dataset capture** is turned on
- `adapters/*.gguf`: optional local GGUF LoRA adapters for `MiniCPM5-2B`
- `settings.json`, `mcp.json`, and `desktop.json`: model endpoint, sampling overrides, theme, alert preferences, MCP setup, and the desktop summon shortcut

Conversation threads live in `data/chats/` with a `localStorage` cache and fallback in the browser. Use **New chat** or the Conversations history menu to switch threads, and **Reflect & save** above the composer to save a daily summary and propose or apply `MEMORY.md` and `VOICE.md` updates according to your **Growth & Learning** preference in Settings. Deleting a note, chat, or memory file makes the bot forget that item; deleting all of `data/` resets the app back to starter defaults.

## On-demand SKILL.md skills

Personal procedures live under `data/skills/*/SKILL.md` with YAML frontmatter (`name` and `description`), alongside starter templates in `skills.example/`. Only a one-line catalog stays in the system prompt; when a task matches one, `load_skill` reads the full instructions on demand so unused workflows never crowd a 15B context window.

## Minimal MCP with per-tool control

Small local models start picking the wrong tool fast once you hand them too many schemas. My Marimo keeps built-in tools focused on daily notes, memory, reminders, and skills (`jot_note`, `read_notes`, `search_notes`, `add_reminder`, `complete_reminder`, `remove_reminder`, `remove_memory`, `load_skill`), plus an MCP client supporting both `stdio` and Streamable HTTP (`tools/list` and `tools/call`).

In **Settings -> MCP Servers & Tool Filter**, each tool has its own checkbox so you can keep active tools under ~10 and keep tool calling reliable. New MCP servers default to `requireConfirm: true`, pausing in chat with an **Allow**, **Always allow**, or **Deny** confirmation card before a tool runs. There is no built-in web crawler; if you want opt-in page fetching, you can wire up a local fetch MCP server with confirmation required per request.

## Under the hood

The app pairs a static React 19 + Vite 8 frontend (`web/`) and an Express 5 + TypeScript backend (`server/` with SSE streaming and zero native C++ addons) inside the `src-tauri/` shell. On launch, the Tauri shell checks whether a healthy `my-marimo` server is already listening on `127.0.0.1:3456` (or `MARIMO_PORT`/`PORT`) and reuses it; otherwise it spawns `node` with `MARIMO_DATA_DIR` pointing at `data/`, waits for `/api/health`, injects the resolved API URL into the webview, and stops the child cleanly on **Quit**.

## Where it is now

My Marimo is in active development at `v0.4.0` and changing quickly in public, with unit tests covering `server/` and `web/` via `npm test` and a typecheck via `npm run typecheck`. There are still clear boundaries and rough edges: Node.js is still required on `PATH` for the managed desktop server, there are no signed or packaged public installers yet, attachments are capped at one plain-text file (100 KB max) per message, a chat turn stops after 8 tool rounds, and the context meter estimates tokens against the configured limit (`8192` by default, configurable from `2048` to `131072`) with automatic trimming of the oldest chat turns when history exceeds the remaining budget.

The source is public on [GitHub](https://github.com/DevTarlow/my-marimo) under the MIT license. Most agent tools assume a cloud model and take half an afternoon to configure; I wanted a quiet companion I can keep in the corner of my screen, inspect in plain Markdown, and trust to ask before running external tools.
