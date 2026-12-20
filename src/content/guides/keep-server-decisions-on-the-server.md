---
title: "Roblox Studio Client and Server Roles Explained"
description: "Trace a player request from a local action to a shared decision. Learn which game rules the Roblox server should check."
updatedAt: 2026-12-20
publishedAt: 2026-11-28
category: Development
readingTime: "7 min read"
featured: true
sources:
  - label: "Roblox Creator Hub: Securing the client-server boundary"
    url: "https://create.roblox.com/docs/scripting/security/client-server-boundary"
  - label: "Roblox Creator Hub: Remote events and callbacks"
    url: "https://create.roblox.com/docs/scripting/events/remote"
---

When a player presses a button, the client can tell the server what it wants to do. That request is not proof that the action is allowed.

This distinction matters for anything that changes shared game state: currency, inventory, damage, progression, purchases, or another player's status. The server should make the final decision. Roblox's Creator Hub describes this boundary as a place developers need to secure; client-triggered remotes and interactions need server-side checks.

## Treat a remote as a request

Imagine a client fires a remote with a message like “buy this item.” The server should not simply subtract a price supplied by the client and grant whatever item name it received. A modified client can send values your normal interface never exposes.

Instead, the client sends the smallest request it needs to make. The server looks up the trusted price and item data, then checks whether the player can make that purchase.

A useful review question is: **If a player changes every argument sent by this client, what could the server be tricked into doing?**

## Validate the request at the point of use

For each server action, decide what must be true before it runs. Depending on the feature, that can include:

- The request names an item that exists in your server-owned catalog.
- The player has enough currency according to server-owned data.
- The player is in the right state to use the ability.
- The target is valid and belongs to the expected part of the game.
- The action has not already been completed.
- The request is not arriving more often than the feature allows.

The checks should match the action. A cosmetic selection and a damage request do not need the same validation, but neither should rely on a button being hidden or disabled on the client.

## Make the server the gatekeeper

For an attack, for example, the client can report that the player attempted to fire. The server can then check whether the character is alive, whether the weapon is equipped, whether its cooldown has passed, and whether the target is valid before applying damage.

The client may still handle immediate effects such as animation, camera response, or sound. Those effects make the game feel responsive. The authoritative result—whether damage happened and how much health remains—belongs to the server.

## Rate-limit actions that can be repeated

Validation answers “is this request allowed?” Rate limiting answers “how often may this request be processed?” A correct request can still cause trouble if a client can send it in a tight loop.

Set a server-side limit for actions such as ability use, item claims, or repeated interactions. Choose a limit that fits the feature; do not copy a number from a different game and assume it fits yours. A client-side cooldown can improve the interface, but Roblox's guidance says not to rely on client-side rate limits alone.

## Watch the less obvious interactions

RemoteEvents are not the only route into server code. Proximity prompts, ClickDetectors, and other client-triggered interactions also need checks. The Creator Hub notes that some client properties can be changed locally, so the server should verify the state and context it cares about.

For critical actions, check distance or player state on the server. If physics ownership affects the interaction, review the relevant networking behavior instead of assuming a client-reported position is trustworthy.

## A short review for each remote

Write down four things:

1. **Request:** What does the client ask the server to do?
2. **Trusted data:** Which values does the server look up itself?
3. **Conditions:** What must be true before the action is accepted?
4. **Abuse limit:** How frequently can the request run?

If the request allows a client to choose an arbitrary instance, amount, or target, narrow it. If the server forwards the request to every other player without checking it, make the server decide what is safe to broadcast.

## Test the rejection path too

During development, try invalid values and repeated requests in a private test setup. Confirm that the server rejects them without changing inventory, currency, health, or progression. Then try the normal interaction and confirm the expected result still works.

The goal is not to make every exploit impossible. It is to keep the server from trusting claims that it can verify for itself. For the exact API behavior and additional examples, start with Roblox's [client-server security documentation](https://create.roblox.com/docs/scripting/security/client-server-boundary) and [remote events guide](https://create.roblox.com/docs/scripting/events/remote).
