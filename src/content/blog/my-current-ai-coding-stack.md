---
title: My Current AI Coding Stack (and Trying to Keep It Under $100/Month)
pubDate: 2026-11-30
description: >-
  An update on my current AI coding stack, splitting work between DeepSeek
  Harness and Antigravity, and trying to keep monthly costs under $100.
tags: [workflow, models]
featuredimage: /images/developer-desk-setup-on-walnut.jpg
featuredimageAlt: A walnut desk with a laptop showing code, a mechanical keyboard, a mug of black coffee, a brass clock, and a notebook
draft: false
---

It has been a while since [my last post about my AI stack](/blog/how-my-stack-shifted-again/), so here is where things sit right now.

Most of my day-to-day coding still happens in DeepSeek Harness. The big change lately is that I picked up the Google AI Pro plan during the Black Friday sale for $99.99 for the year (a great deal), and it has been really nice doing work inside Antigravity with Hydrogen and Neon.

For most tasks in Antigravity, I alternate between medium and high reasoning on Hydrogen. If I have something bigger to figure out, like planning a new feature, I switch over to Neon on high. Both models are also really good at writing, so I had them comb back through a lot of my existing content and freshen it up. They also helped me put the final touches, polish, and flow tuning on [Moss Photo Studio](/projects/moss-photo-studio/). That last pass got it ready for launch and made me a lot more confident [pushing it live](/blog/moss-photo-studio-is-live/).

## The quota snag

The catch is that I ran out of my Antigravity quota about 3 days before reset, which was a bummer.

Part of that was on me. When I first started, I made some mistakes not switching models down when I should have. I also tried out orchestrator mode with Neon (high) as the orchestrator and Hydrogen (high) as the executor, and something felt off. Normally, plan mode stops and lets me click approve, or type in edits and approve again. That never really happened here. It skipped right past plan mode and I could not tell which model was actually doing the work, which made me think there was an internal issue with it not switching models properly.

Maybe it was something I did on my end, so I left a comment on a tweet for the Google team to see and sent in a report through the harness.

Even with that hiccup, the overall experience has been great. The Google team really cooked since the last time I tried Antigravity and their models for coding. I feel confident in the direction they are going, and they have definitely turned me into a fanboy.

## What I am running right now

Right now, I split the work between DeepSeek Harness and Antigravity depending on what the task actually needs:

- **Light features and bug fixes:** DeepSeek API direct running Flash 4.1 1017 (low/high) in DeepSeek Harness.
- **High-polish UI, architecture, planning, and writing:** Neon (high) or Hydrogen (high) in Antigravity. I also like using Hydrogen on medium/high reasoning for light work that benefits from better intelligence. It is fast, efficient, and hardly touches my budget.
- **Bulk scaffolding and background work:** DeepSeek API using Flash 4.1 1017 (low/high), or the OpenRouter Pearl Research preset for DeepSeek V4.1 Flash 1017 in DeepSeek Harness.

For anything that reaches public eyes, I try to stick to models scoring 30 or above in Intelligence on [Artificial Analysis](https://artificialanalysis.ai/).

Cost-wise, this setup runs me about $90-$100 a month right now. The Google AI Pro plan is already paid for upfront at $99.99/year, so I do not have to think about a monthly bill there. On top of that, I am averaging around $80/month on the DeepSeek API and about $10-$20/month on OpenRouter. I am always looking for ways to bring that number down, optimize it, or get more out of what I am already paying.

## The Ultra plan temptation (and why I skip cheaper providers)

After feeling the polish and intelligence in Antigravity, it is really tempting to jump to the $99.99/month Ultra plan and move most of my coding over there, using Hydrogen (their flash-model equivalent) as my main workhorse. It scores higher in intelligence and goes a long way on usage.

The problem is that it pushes me over the $80/month I am currently spending with DeepSeek.

I have tried other plans before, from OpenCode to a few others, to save money. I just do not like dealing with downtimes, slow inference, or running anything less than the Q8 model from DeepSeek. A lot of the cheaper providers are running Q4, and you can feel it.

## A $50-$60/month stack I am considering

I have also been looking at a different provider split that keeps monthly costs around $50-$60 while still giving me daily use of frontier models:

- $20 Google AI Pro Plan
- $20 Claude Pro Plan
- $10-$20 OpenRouter

With that setup, the work would break down like this (making sure to actually switch models and low/med/high reasoning levels for each task):

- **Light features and bug fixes:** Hydrogen in Antigravity (or Sonnet 5.5 in Claude Code).
- **High-polish UI and architecture:** Neon in Antigravity (or Opus 5.5 in Claude Code once Antigravity runs out).
- **Bulk scaffolding and background work:** OpenRouter Pearl Research and Sail Research presets for DeepSeek V4.1 Flash 1017 in DeepSeek Harness.

I am still on the fence about trying this one myself. I am not really a fan of Anthropic, even though their models are good. Sometimes you just have to keep pushing forward while still staying true to your values, so it is a hard choice for me. For now, I am sticking with DeepSeek Harness and Antigravity while I figure out the next move.
