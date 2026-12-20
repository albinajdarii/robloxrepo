---
title: "Where to Put Roblox Obby Checkpoints – 5 Layouts"
description: "Compare retry time across five checkpoint layouts. Move a flag in the 3D planner to see which jump makes players repeat the most ground."
publishedAt: "2026-12-20"
image: "/images/route.png"
category: "Experiments"
readingTime: "3 min read"
sources: []
---

We gave a five-stage route one checkpoint. Should it go after stage two or after stage three? One minute separates those choices in our first model. A concentration of misses on the third jump reverses the result.

<img alt="The five-stage editor with gold flags after stages two and four" src="/images/route.png" width="892" height="358" decoding="async" />

## The rule we tested

Our [Obby Planner](/tools/obby-planner/) starts with stages lasting 1, 2, 2, 3 and 1 minutes. A checkpoint activates **after** a stage is complete. Imagine one miss just before the end of each stage. On retry the player starts at the last active flag, succeeds and moves on. We ignore loading time. Every minute counted below is extra time spent repeating a section.

| Flag after stage | Extra minutes per miss, in order | Total |
| --- | --- | ---: |
| None | 1, 3, 5, 8, 9 | 26 |
| 2 | 1, 3, 2, 5, 6 | 17 |
| 3 | 1, 3, 5, 3, 4 | 16 |
| 2 and 4 | 1, 3, 2, 5, 1 | 12 |
| 1, 2, 3 and 4 | 1, 2, 2, 3, 1 | 9 |

For example, a miss at the end of stage four costs five minutes with a flag after stage two. The player needs to repeat stages three and four. With a flag after stage three, the same miss costs three minutes. To estimate total session length, add the original nine minutes to the extra time.

## A different player changes the answer

Suppose the third stage causes three misses and each other stage still causes one. A flag after two now costs 17 + 2 × 2 = **21** extra minutes. A flag after three costs 16 + 2 × 5 = **26**. The first layout wins because it protects the approach to the hardest section.

<video width="892" height="622" controls muted playsinline preload="none" poster="/images/route.png" aria-label="Editing the example course to move a flag and change a platform height" src="/images/route-demo.mp4"></video>

*Editor demonstration, 10 seconds, silent.* Select stage two and toggle the flag off. Select stage three, add a flag and raise the platform. Rotate the view to inspect the new route. Use a fresh browser profile if you want to preserve an existing draft.

## Repeat it with a real course

Record the actual time to each miss and the last active checkpoint. For a miss halfway across a stage, include only the portion already played. Sum the intervals between checkpoint and miss. Track how many retries end in a voluntary exit separately. A person leaving the game early can make the average look deceptively good.

These calculations model five layouts. They do not measure real player behavior. The next test is to [observe a restart](/guides/playtests-that-give-useful-notes/) without telling the player where to go.
