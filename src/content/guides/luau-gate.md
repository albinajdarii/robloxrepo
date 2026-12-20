---
title: "Roblox Luau Tutorial – A Three-Switch Gate"
description: "Use a Luau table to track three switches, ignore duplicate presses and reset a gate. Predict the output, then check the worked example."
publishedAt: "2026-12-20"
image: "/images/lesson.png"
category: "Development"
readingTime: "2 min read"
sources: [{"label": "Roblox Creator Hub — Coding fundamentals", "url": "https://create.roblox.com/docs/tutorials/fundamentals/coding-1/coding-fundamentals"}]
---

A gate opens when three different switches have been activated. Counting every press creates a subtle problem. Someone who presses the first switch three times can open the gate alone. Keep track of which switches are active instead.

<img alt="A Luau prediction exercise from the Studio Learning Lab" src="/images/lesson.png" width="832" height="499" decoding="async" />

## Start with the rule

In a blank Studio project, put this exercise in a Script in ServerScriptService. During a test, read the Output window. The example models a decision without moving physical parts or accepting any remote input.

```lua
local active = { red = false, blue = false, gold = false }

local function press(color)
    if active[color] == nil then
        return "unknown"
    end
    active[color] = true
    if active.red and active.blue and active.gold then
        return "open"
    end
    return "closed"
end

print(press("red"))
print(press("red"))
print(press("green"))
print(press("blue"))
print(press("gold"))
```

## Predict the five lines

The expected sequence is **closed, closed, unknown, closed, open**. The second red press writes the same value as the first. Green has no entry, so the function returns before creating a new key. The first blue press leaves gold false.

The distinction between false and nil matters here. False is a valid switch waiting for activation. Nil represents a missing key. Replacing the first condition with `if not active[color]` would reject every valid switch on the first press.

## Add a reset

Append these lines below the first exercise.

```lua
for name in pairs(active) do
    active[name] = false
end
print(press("gold"))
```

Expect **closed**. If you reset only gold, pressing it again would immediately open the gate because the other two entries would still be true.

This model has one shared gate. A course with a separate puzzle per team needs a separate state table for each team. Before adding rewards, decide whether repeated calls after the gate opens should do anything. Use the [Studio Learning Lab](/tools/studio-lab/) for shorter prediction exercises.
