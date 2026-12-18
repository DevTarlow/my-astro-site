---
title: Moss Agent - Local-First Desktop Agent Suite
pubDate: 2026-12-17
draft: false
featured: false
category: Development
github: https://github.com/DevTarlow/moss-agent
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

When I split the original Marimo Bot into two apps, the quiet corner companion became [My Marimo](/projects/marimo-bot/). The multi-bot coding and project workspace needed its own home, because pointing local open-weight models at real project folders takes stronger guardrails than a regular chat window.

So I built Moss Agent as a native Tauri v2 desktop app (a Rust backend with a React 19, Vite 8, and TypeScript renderer). One window, one conversation at a time, explicit access only to the folders (**Spaces**) you pick, and no bundled model weights or background downloads. By default it points at a local OpenAI-compatible server like `llama.cpp` on `http://127.0.0.1:8080/v1`, with sampling profiles tuned for OpenBMB `MiniCPM5-15B-A2.5B` (`Q4_K_M`) at a 32K context window (`--min-p 0`, `--jinja`, Flash Attention, and 8-bit KV cache quantization). Unknown models keep their own defaults, and you can also wire up extra endpoints with `env:VAR` or OS-keychain API keys and per-endpoint concurrency limits.

## Scoped Spaces and pre-edit undo

Every thread stays tied to the Space (project folder) it started in, with a resizable right-hand folder tree and conversation rail you can drag or toggle open and closed.

Nine built-in tools are available by default: `read_file`, `list_dir`, `search_files`, `write_file`, `edit_file`, `move_file`, `delete_file`, `current_time`, and `update_memory`. File tools stay confined to the active Space and reject path traversal and outside symlinks (`search_files` follows a symlink only when it lands inside the Space and lists any links it skipped).

- `edit_file`, `delete_file`, and overwriting an existing file with `write_file` or `move_file` pause for confirmation with a diff or preview before touching disk.
- Every file change saves a pre-change checkpoint under the app data folder so you can click **Undo** on edits, overwrites, moves, or deletions right inside the transcript. If you edited the file by hand afterward, Undo warns you first.
- Large reads cap automatically based on the server context window and return the next line number. Whole-file `write_file` overwrites are blocked on files bigger than one read so `edit_file` handles targeted changes without truncating the file.

## Guardrails for smaller models

Smaller open-weight models can spin out fast when a harness lets them repeat bad calls or stop halfway through a turn, so Moss Agent tries to catch those early:

- Toggle read-only **Plan mode** in the composer when you want a bot to inspect before changing anything (delegated specialist bots stay read-only during a plan turn too). If a turn is already running, you can send a **Steer** follow-up mid-turn.
- If a model says it is about to check something and stops without calling a tool, the harness prompts it once more with tools and fails the turn if it repeats that.
- The harness refuses a third identical tool call and blocks a fourth call to a tool that already failed three times in the same turn, returning the refusal to the model so it can change course. When a turn spends its `Model steps` budget, it asks once without tools for what it already found instead of ending with an empty budget error.
- Long threads summarize inline before overflowing the context window. Fenced code blocks and full Markdown render in the message bubble, collapsible **Thought** blocks and one-line tool rows keep the feed readable, and `ask_user` shows inline decision cards when a bot needs input.

Moss Agent also reads `AGENTS.md` at a Space's root (up to 2,000 characters, pointing `read_file` to the rest) and loads `.agents/skills/<name>/SKILL.md` on demand without dropping config files into your project folders.

## Specialist bots and Team Rooms

Through the built-in `plugin-team` (enabled by default), you can create specialist bots like *Coder*, *Reviewer*, *Researcher*, and *Writer*. Each bot has its own role, instructions, accent color, permission preset (`Read-only`, `Ask before edits`, or `Auto-edit inside Space`), optional model endpoint or sampling mode, and private memory editable in the right-hand **Bot** tab.

Bots can hand scoped subtasks to each other with cycle- and depth-guarded `delegate_work` cards, leave teammate notes with `note_bot`, or work together inside **Team Rooms** (group chats with `@Bot` autocomplete, a Lead bot default, shared room memory, and bounded handoffs). Your Main Bot can also propose new bots and rooms behind approval cards.

## Opt-in plugins

Shell execution and external connectors stay off by default under **Settings -> Plugins** and can be toggled per bot:

- `plugin-shell` runs always-gated `run_command` inside the Space folder (with your user account's host access, so it is not sandboxed to the Space).
- `plugin-web` adds SSRF-guarded `web_fetch` (blocking loopback/private IPv4 and IPv6 ranges and re-vetting redirects) plus `web_search` with an optional custom JSON endpoint like SearXNG and bot-challenge detection so blocked searches do not retry in circles.
- `plugin-mcp` bridges `stdio` and Streamable HTTP MCP servers.
- `plugin-schedules` runs in-app interval and cron tasks while Moss Agent is open.
- `plugin-discord` connects over native WebSockets with gateway resume, OS-keychain token storage, and deny-by-default sender pairing.

Space-local `moss-plugin.json` manifests are discovered and tracked by path and SHA-256 digest. Standalone `.mjs` scripts are not executed by the Rust runtime and report as unsupported; `plugin-mcp` covers external tools.

## Where it is now

At `v0.2.0`, Moss Agent uses a native Tauri v2 Rust backend with a React 19 + Vite 8 + TypeScript renderer (`apps/desktop` plus shared `@moss/core` types), bundled variable fonts (`Wix Madefor Display`, `Instrument Sans`, `Source Code Pro`), and dark/light/system themes. On first launch it migrates settings, conversations, bots, and memory automatically from the earlier Electron config directory.

A few rough edges to know up front: release bundles are unsigned unless you configure your own signing keys, and testing so far is primarily on Linux/WebKitGTK (Vitest, Cargo unit tests, and `xvfb` scripted Tauri smoke checks run in CI). It also expects your own local model server rather than shipping weights.

The source is on [GitHub](https://github.com/DevTarlow/moss-agent) under the Apache-2.0 license, with a deeper breakdown on the [Moss Agent project page](https://mossaistudio.com/projects/moss-agent/) at Moss AI Studio.
