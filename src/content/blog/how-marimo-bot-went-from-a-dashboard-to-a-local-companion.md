---
title: How Marimo Bot Went From a Dashboard to a Local Companion
pubDate: 2026-12-07
draft: false
tags: [agents, local-first, models]
featuredimage: /images/marimo-logo.png
featuredimageAlt: Marimo Bot moss ball logo
imageFit: contain
description: >-
  How Marimo Bot moved from a simple dashboard to an agentic dashboard, then
  split into a harness and a companion before settling into a focused local
  build tuned for MiniCPM5-15B-A2.5B.
---

Marimo Bot did not start out as a small desktop companion. It went through several different phases before landing where it is today, and getting here meant spending a lot of development time and money on ideas that did not fit what I wanted by the end.

Looking back, those detours still helped me get closer to the goal. Each split stripped out something I did not need until the shape of the tool finally made sense.

## From a dashboard to an agentic dashboard

The earliest version started as [a local dashboard](/blog/how-my-dashboard-talks-to-my-agents/) wired to Hermes Agent, built to pull my tasks, notes, and product numbers into one tab with one-click dispatch.

Once I moved off Hermes Agent onto my own setup, that dashboard grew into [Lichen](/blog/building-my-own-agentic-dashboard-lichen/), an agentic dashboard with Marimo built right into the pages I opened every morning. Tasks, notes, drafts, gateways, and scheduled jobs all sat next to the chat tab so the agent shared the same workspace I did.

## Splitting into a harness and a companion

Eventually I split off from the dashboard layout to build an agent harness with a companion window attached to it. That became [the first version of Marimo Bot](/blog/marimo-bot-the-agent-i-want-to-use-every-day/): a multi-bot Electron workspace with specialist roles, handoffs, approval-gated learning, and a floating moss ball in the corner.

That stretch had some tough points. I put a lot of time and money into concepts that felt solid on paper, then realized at the end they were not what I wanted to use every day. Keeping a full multi-bot harness and a quick desktop companion inside one app made everything heavier than it needed to be.

Running smaller local models inside those setups was also frustrating. Models previously failed tool calls often enough that you had to spend way too much time working on the harness architecture just to keep them from tripping over basic actions.

## What changed with MiniCPM5-15B-A2.5B

Things shifted once OpenBMB's `MiniCPM5-15B-A2.5B` came out. I got early access to the model and started testing it across a few harnesses: Hermes Agent, Pi, and DeepSeek Harness.

It did really well in those, so I pointed the older version of Marimo Bot (the one that still had the harness inside it) at the model to see how it held up. It worked really well there too. From there I kept testing it across my other local setups, including TTS and local browser extensions like [XBuddy](/projects/x-buddy/), and I was very happy with the results.

Seeing a 15B model with 2.5B active parameters handle tool calls reliably made a big difference. It gave me a lot more confidence that I could build the local companion I wanted without relying on a giant cloud API.

## Pulling out the companion and parking the harness

Once I saw what `MiniCPM5-15B-A2.5B` could do, I started pulling the best parts of the companion out of the harness I had been building and restarted [Marimo Bot](/projects/marimo-bot/) as its own focused project.

Now I am tuning directly toward a local model instead of trying to pack every multi-agent workflow into one shell. The rebuilt Marimo Bot runs as a small Tauri v2 desktop companion with plain Markdown memory, daily notes, due reminders, on-demand `SKILL.md` skills, and minimal MCP tools you can toggle per tool so tool calling stays reliable on a 15B model.

Right now the harness itself is parked as an unnamed private repository, and I plan to come back and research that side more in the near future. For the moment, sticking with a smaller local companion tuned around a model I can run on my own machine feels like the right path.
