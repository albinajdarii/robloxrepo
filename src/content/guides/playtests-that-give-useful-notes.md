---
title: "Run a playtest that gives you useful notes"
description: "A simple session format for finding confusion, friction and missed cues without asking testers to design the game for you."
publishedAt: 2026-11-28
category: Community
readingTime: "6 min read"
featured: false
sources: []
---

“Was it fun?” is an easy question to ask and a hard one to build from. A tester may say yes because they like you, or no because one confusing moment colored the whole session.

A useful playtest gives you something more specific: where the player expected to go, what they tried, and what the game communicated back. You do not need a research lab. You need a small task, a quiet observer, and notes that separate what happened from what you think it means.

## Pick one question for the session

Choose a single thing you want to learn. Examples:

- Can a first-time player identify the next objective without an explanation?
- Does the player notice the checkpoint before attempting the harder section?
- Can someone tell which button activates the tool?
- Does the opening give enough information to start moving?

One question keeps the session focused. If you ask a tester to review the whole game, you may get a long list of preferences and miss the issue you were trying to understand.

## Give a task, then stop coaching

Describe a goal in ordinary language: “Start a new run and reach the first checkpoint.” Avoid giving away the route or naming the button you want them to find.

As they play, let the game do the explaining. If they get stuck, note the moment before you help. After a reasonable pause, ask what they expected to happen. Do not immediately tell them the right answer; that hides the gap you are trying to see.

If the test requires a special setup or a particular build, write that down so the next tester starts under the same conditions.

## Record observations before interpretations

A useful note has two parts:

- **Observed:** “The player opened the inventory, closed it, and walked back to the starting platform.”
- **Possible explanation:** “The exit from the inventory may be unclear, or the player may not have seen the objective.”

Keep the explanation tentative until you have more evidence. “The player is bad at obbies” is not an observation, and it does not give you a design change to try.

Record the stage, the approximate time, the player's action, and what happened next. Avoid collecting names, account details, or private conversations just to write a playtest note.

## Watch for four useful signals

### Hesitation

The player stops moving, rotates the camera, or opens menus without a clear next step. The moment may need a better cue, a more visible goal, or less competing decoration.

### Repeated failure

The same attempt fails several times. Check whether the obstacle is teaching the intended skill, whether the landing is readable, and whether the retry cost feels proportionate.

### Accidental success

The player reaches an area by skipping the intended route or triggering an interaction from an unexpected place. Decide whether that is a harmless shortcut or a server-side rule that needs attention.

### Surprise

The player reacts strongly to a reward, transition, sound, or change in the world. Ask what they thought caused it. Surprise can be welcome, but players should still understand the result.

## Ask questions after the attempt

Use questions that invite a concrete answer:

- “What did you think would happen when you pressed that?”
- “Where did you expect the next checkpoint to be?”
- “What was the first thing you noticed in this room?”
- “Was there a moment when you stopped knowing what to do?”

Avoid leading questions like “Did you notice the big green arrow?” They tell the tester what you wanted them to notice.

## Sort notes into decisions

After the session, group notes into:

- **Fix now:** a blocker that prevents the intended task.
- **Investigate:** a confusing moment that may have more than one cause.
- **Keep watching:** a preference or one-off event that does not yet justify a change.

Pick one change, then replay the same task. If several changes go in at once, it becomes harder to tell which one helped.

### A lightweight session sheet

Before inviting testers, write the build name, the question, the task, and any setup steps. Leave space for observed actions and follow-up questions. The [launch checklist](/tools/launch-checklist/) can track the review and publishing tasks; playtest notes themselves should stay in a place you control.

Small, repeatable sessions are easier to learn from than a long conversation after the game is over. Keep the notes concrete, make one change at a time, and let the next run tell you whether the change did what you hoped.
