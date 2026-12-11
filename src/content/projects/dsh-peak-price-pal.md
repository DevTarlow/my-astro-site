---
title: Peak Price Pal - A DeepSeek Harness Plugin
pubDate: 2026-11-19
draft: false
category: Launched
tags:
  - deepseek-harness
  - plugin
  - pricing
  - tool
description: >-
  A DeepSeek Harness plugin that puts a peak/off-peak indicator under the
  composer and shows your live DeepSeek wallet balance and today's spend on
  hover.
image: /images/dsh-peak-price-pal.webp
imageAlt: >-
  Peak Price Pal hover card above the DeepSeek Harness composer bar showing the
  off-peak rate, wallet balance, and today's tracked spend
github: https://github.com/DevTarlow/dsh-peak-price-pal
---

DeepSeek cuts its API rates in half outside Beijing peak hours (Monday through Friday, 09:00-12:00 and 14:00-18:00 Beijing time, excluding Chinese public holidays). Sitting in Pacific time, those windows flip right in the middle of my afternoon or late at night, so it is easy to kick off a heavy agent run right before peak pricing starts without realizing it.

I first built a GNOME Shell widget called [Price Track Buddy](https://github.com/DevTarlow/price-track-buddy) to keep the countdown and my balance on screen. Then I saw [Peak Valley](https://github.com/blueziii/dsh-peakvalley) put a rate indicator directly under the DeepSeek Harness composer and wanted that same placement inside the Harness for anyone not on GNOME, along with my live wallet balance and daily spend on hover.

## Indicator and hover card

Peak Price Pal sits at the far right under the composer, right past the context ring: an amber sun when peak rates apply, and a green moon during off-peak hours. If you switch a session to a third-party provider like OpenRouter, the icon disappears right away (even if the model name says DeepSeek) so it never shows misleading pricing.

Hovering or focusing the icon opens a card without clicking away from your draft, and it stays open while your pointer rests on it so you can read or copy numbers:

- Current rate state (`Off-peak rate` at half price or `Peak`) with a countdown and exact clock time for the next switch
- Your DeepSeek wallet balance split into topped-up and granted amounts, with a warning if the balance drops too low for new calls
- Tracked today and any top-up today, so you can see what a session is costing against your daily budget
- Beijing time, your local time, today's workday/weekend/holiday status in Beijing, and the active provider and model route

## How balance and holiday tracking work

When the icon is visible and balance display is turned on, the host side reads your wallet from `api.deepseek.com` once on mount and once a minute while the page stays open. On the official API route it uses `DEEPSEEK_API_KEY` or `DEEPSEEK_OFFICIAL_API_KEY` on the host side (`index.js`), and on the account route it reads your signed-in Harness wallet. The API key itself never reaches the browser.

Tracked today is calculated locally in the browser from consecutive balance drops within 15 minutes of each other on the same local calendar day. A gap longer than 15 minutes or a new calendar day sets a fresh baseline so usage while the tab was closed does not get counted against the current session, and the browser keeps an 8-day rolling ledger.

The peak schedule bundles the 2026 and 2027 Chinese public holidays from State Council notices (via [holiday-cn](https://github.com/NateScarlet/holiday-cn)) while treating every weekend as off-peak in full to match DeepSeek's billing rule. All window math runs locally with no network calls.

## Settings

Under **Settings > Plugins > Peak Price Pal**, you can switch between the sun/moon icon or a plain color-coded dot, pick a 24-hour or 12-hour clock, switch the card between All details and Minimal, or hide the balance completely to stop the once-a-minute API checks.

![The Peak Price Pal settings page under Settings > Plugins](/images/dsh-peak-price-pal-settings.png)

## Honest limits

- Tracked today only sees balance drops observed while the Harness tab stays open, per browser and per route. Granted-balance expiry or swapping keys can look like a drop, so treat it as an observed check rather than an invoice.
- The bundled holiday table covers 2026 and 2027. Once the clock enters a year without a bundled calendar, it falls back to weekday rules and says so in the hover card until updated.
- Subagent sessions and non-DeepSeek routes hide the icon, and custom DeepSeek-compatible gateways may not report a balance at `api.deepseek.com`.

## Install

Requires the DeepSeek Harness (browser or desktop app). The repository is MIT-licensed at `0.5.0` with zero runtime dependencies and no build step:

1. Open **Plugins** in the left sidebar and click **Install**.
2. Paste `https://github.com/DevTarlow/dsh-peak-price-pal`.
3. Install and refresh the page (restart the Harness if the balance row says unavailable right after an update).

[Get Peak Price Pal on GitHub](https://github.com/DevTarlow/dsh-peak-price-pal)

## More DeepSeek Harness plugins

- [Response Chime](/projects/dsh-response-chime/) - Plays a sound when an agent finishes answering, with four built-in chimes, custom WAV/MP3 uploads, and a background-only toggle.
