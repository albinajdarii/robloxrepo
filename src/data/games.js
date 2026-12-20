// All fit tags describe our suggested activity. They are not platform compatibility data.
const rows = [
  [
    12641272458,
    'Teamwork Puzzles 2',
    'Button puzzles',
    'duo small',
    'short medium',
    'team challenge',
    'phone mixed',
    'Players operate buttons so the group can progress together.',
    'Swap who leads after the first gate. Can both of you reach the exit without voice chat?',
    'one partner moving ahead before the other has crossed.',
  ],
  [
    14448662003,
    'Carry A Friend!',
    'Partner obby',
    'duo',
    'short medium',
    'team challenge',
    'computer',
    'Pair up and use throws, pickups and buttons to solve an obstacle.',
    'Try a single handoff in each direction. Give the receiver a chance to call the landing.',
    'a missing interaction prompt. The listing describes keyboard controls.',
  ],
  [
    192800,
    'Work at a Pizza Place',
    'Shared jobs',
    'solo duo small large',
    'short medium long',
    'team relaxed',
    'controller mixed',
    'A team handles food orders and can put earnings toward home furnishings.',
    'Follow one order from start to finish. Switch jobs and find the bottleneck.',
    'one role doing all the waiting.',
  ],
  [
    69184822,
    'Theme Park Tycoon 2',
    'Park design',
    'solo duo small',
    'medium long',
    'creative relaxed explore',
    'computer',
    'Plan a park on a plot and combine rides with scenery.',
    'Design one entrance with a clear route to a ride. Ask a friend to find it without directions.',
    'time spent arranging details before the route works.',
  ],
  [
    537413528,
    'Build A Boat For Treasure',
    'Build and launch',
    'solo duo small',
    'medium long',
    'creative team explore',
    'computer mixed',
    'Design a boat and see what happens on the water.',
    'Make a small hull first. Change one part for the second launch and compare where the run ends.',
    'a long design discussion eating up launch time.',
  ],
  [
    1962086868,
    'Tower of Hell',
    'Precision climbing',
    'solo duo small',
    'short medium long',
    'challenge compete',
    'controller computer',
    'A changing tower asks climbers to finish without checkpoints.',
    'Pick a landmark you can see from the start. Count controlled landings over three attempts.',
    'a long reset after a late miss.',
  ],
  [
    277751860,
    'Epic Minigames',
    'Variety rounds',
    'solo duo small large',
    'short medium',
    'compete explore',
    'mixed phone',
    'A collection of minigames changes the task between rounds.',
    'Sample two tasks and compare how quickly everyone understands each one.',
    'a player spending most of a round figuring out the rules.',
  ],
  [
    205224386,
    'Hide and Seek Extreme',
    'Search and hide',
    'solo duo small large',
    'short medium',
    'relaxed explore compete',
    'phone controller',
    'One seeker hunts the other players using a character ability.',
    'Pick a hiding place with two exits and explain why each might help.',
    'waiting time if a player is found early.',
  ],
  [
    164051105,
    'Super Bomb Survival',
    'Hazard avoidance',
    'solo duo small large',
    'short medium long',
    'challenge compete',
    'controller computer',
    'Explosions and shifting hazards demand quick changes of direction.',
    'Try to keep two escape routes visible. Count how often the camera hides one.',
    'visual clutter near the edge of the screen.',
  ],
  [
    189707,
    'Natural Disaster Survival',
    'Survival',
    'solo duo small large',
    'short medium',
    'explore challenge',
    'phone mixed',
    'The listing leaves most of the survival challenge a surprise. Treat this as a discovery pick.',
    'Each player picks a possible shelter before moving. Compare which clue changed your plan.',
    'a lack of instructions for a first-time player.',
  ],
];
export const games = rows.map(([id, name, style, groups, times, moods, inputs, loop, trial, cost]) => ({
  id: String(id),
  name,
  style,
  groups: groups.split(' '),
  times: times.split(' '),
  moods: moods.split(' '),
  inputs: inputs.split(' '),
  loop,
  trial,
  cost,
  url: 'https://www.roblox.com/games/' + id,
}));
export function rankGames({ group, time, mood, device }) {
  return games
    .filter((g) => g.groups.includes(group))
    .map((g) => {
      const reasons = [];
      let score = 0;
      if (g.moods.includes(mood)) {
        score += 5;
        reasons.push('mood');
      }
      if (g.times.includes(time)) {
        score += 3;
        reasons.push('time');
      }
      if (g.inputs.includes(device)) {
        score += 2;
        reasons.push('input preference');
      }
      return { ...g, score, reasons };
    })
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, 3);
}
