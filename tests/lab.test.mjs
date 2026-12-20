import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rankGames, games } from '../src/data/games.js';
import { budget } from '../src/scripts/money.js';
import { safety, studio } from '../src/data/lessons.js';
test('Every input combination gives three distinct, group-appropriate games', () => {
  let count = 0,
    top = 0,
    dif = 0;
  const winners = new Set();
  for (const group of ['solo', 'duo', 'small', 'large'])
    for (const time of ['short', 'medium', 'long'])
      for (const mood of ['explore', 'team', 'compete', 'creative', 'relaxed', 'challenge']) {
        const picks = ['phone', 'controller', 'mixed', 'computer'].map((device) => {
          const choices = rankGames({ group, time, mood, device });
          assert.equal(new Set(choices.map((c) => c.id)).size, 3);
          assert.ok(choices.every((c) => c.groups.includes(group)));
          winners.add(choices[0].id);
          count++;
          return choices.map((c) => c.name);
        });
        if (picks[0][0] !== picks[1][0]) top++;
        if (picks[0].join('|') !== picks[1].join('|')) dif++;
      }
  console.log({ count, top, dif, neverFirst: games.filter((g) => !winners.has(g.id)).map((g) => g.name) });
  assert.deepEqual([count, top, dif], [288, 38, 65]);
});
test('Reserve and month are independent', () => {
  assert.deepEqual(budget(250, 100, [100, 75], 300, 50), {
    cart: 175,
    after: 75,
    month: 75,
    gap: 25,
    room: 150,
  });
  assert.equal(budget(250, 100, [150], 150, 0).gap, 0);
  assert.equal(budget(250, 100, [150], 150, 1).month, -1);
  assert.equal(budget(20, 25, [0], 0, 0).room, 0);
});
test('Lesson answers are distinct', () => {
  assert.deepEqual([safety.length, studio.length], [15, 6]);
  for (const lesson of [...safety, ...studio]) assert.equal(new Set(lesson).size, 5);
});
test('Five checkpoint patterns, one late miss on each stage', () => {
  const cases = [[], [2], [3], [2, 4], [1, 2, 3, 4]];
  const totals = cases.map((flags) => {
    let elapsed = 0;
    const cost = [1, 2, 2, 3, 1].map((minutes, i) => {
      elapsed += minutes;
      const retry = elapsed;
      if (flags.includes(i + 1)) elapsed = 0;
      return retry;
    });
    console.log({ flags, cost });
    return cost.reduce((sum, x) => sum + x, 0);
  });
  console.log(totals);
  assert.deepEqual(totals, [26, 17, 16, 12, 9]);
});
import { replayCost } from '../src/scripts/replay.js';
test('The obby calculator reproduces all five published checkpoint layouts', () => {
  for (const [flags, expected] of [
    [[], [1, 3, 5, 8, 9]],
    [[2], [1, 3, 2, 5, 6]],
    [[3], [1, 3, 5, 3, 4]],
    [
      [2, 4],
      [1, 3, 2, 5, 1],
    ],
    [
      [1, 2, 3, 4],
      [1, 2, 2, 3, 1],
    ],
  ]) {
    const route = [1, 2, 2, 3, 1].map((minutes, i) => ({ minutes, checkpoint: flags.includes(i + 1) }));
    assert.deepEqual(replayCost(route), expected);
  }
  assert.deepEqual(replayCost([]), []);
});
