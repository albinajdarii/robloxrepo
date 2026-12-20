---
title: "How to Test a Multiplayer Door in Roblox Studio"
description: "Use two Studio clients to check whether both players see a shared door open. Record when the players disagree and repeat the test."
publishedAt: "2026-12-20"
category: "Development"
readingTime: "3 min read"
sources: [{"label": "Roblox Creator Hub — Studio testing modes", "url": "https://create.roblox.com/docs/studio/testing-modes"}]
---

Imagine a door in a cooperative room. One player stands on a pad and another walks through. When the first player steps off, the door waits two seconds before closing. There is one awkward question. What happens if the first player returns to the pad during those two seconds?

## Write the expected sequence before testing

For this design, any occupied pad keeps the door open. The two-second delay starts only when the last player steps off. If someone returns during the delay, the earlier close must be canceled. That is a game design decision you can change before starting.

Open a private copy of your place. Use Studio’s Server & Clients test mode with two clients as described in the Creator Hub. Give the two windows different jobs. A operates the pad. B watches from the doorway. Keep the server view available to inspect the shared state.

| Action | What both clients should show |
| --- | --- |
| A steps on | Open door |
| B also steps on, then A leaves | Still open |
| B leaves | Open until the delay ends |
| A returns after one second | Open beyond the previous deadline |
| A leaves and nobody returns | Closed after a fresh delay |

## Separate appearance from passage

At each step, have B try to cross. Record what the door looks like and whether the character can pass. An open-looking door that blocks both players points to a different problem from a door that opens for A alone.

If the door closes while A is back on the pad, repeat with a longer delay in the private copy. That gives the observer time to see whether the earlier close action still runs after the new entry. A useful note includes the order of the actions, the expected state and the moment of disagreement.

## Retest a single change

After a revision, repeat the same sequence. Then switch the window roles. If the issue follows the first player to join, test initialization separately. If it follows whoever leaves the pad last, focus on the departure rule. Keep the remaining finding in the [launch checklist](/tools/launch-checklist/) and read [how to separate client requests and server decisions](/guides/keep-server-decisions-on-the-server/).
