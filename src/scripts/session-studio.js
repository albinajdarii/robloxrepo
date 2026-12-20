import { games } from '../data/games.js';
const form = document.querySelector('#session-form');
const result = document.querySelector('#session-result');
const schedule = document.querySelector('#session-schedule');
const title = document.querySelector('#session-title');
const textArea = document.querySelector('#session-text');
const status = document.querySelector('#session-status');

const groupNames = { solo: 'one player', small: '2–4 players', large: '5–8 players' };
const goalNotes = {
  team: 'Pick an activity where each player can contribute to one shared objective.',
  relaxed: 'Choose an easy pace and leave room to stop early if the group is ready.',
  competitive: 'Prefer short rounds so the same player does not control the whole session.',
  explore: 'Pick a place with room to wander; agree on a meeting point or stopping time.',
};
const choiceNotes = {
  rotate: 'The person who did not choose last time gets first pick for this block.',
  vote: 'Take a quick vote from two or three options and move on with the result.',
  host: 'The host makes this choice, then gives the next block to another player.',
};

function buildPlan(minutes, group, goal, rotation) {
  const opening = Math.max(3, Math.round(minutes * 0.1));
  const breakTime = Math.max(3, Math.round(minutes * 0.1));
  const closing = Math.max(3, Math.round(minutes * 0.1));
  const playTime = Math.max(2, minutes - opening - breakTime - closing);
  const firstBlock = Math.ceil(playTime / 2);
  const secondBlock = playTime - firstBlock;
  const groupNote =
    group === 'solo'
      ? 'Choose one clear goal and leave a minute to note what you want to try next.'
      : group === 'large'
        ? 'Use a quick vote and avoid asking one person to coordinate everyone alone.'
        : 'Take turns choosing; anyone can suggest a switch after the sample round.';

  return [
    { minutes: opening, label: 'Arrive and choose', detail: `${choiceNotes[rotation]} ${groupNote}` },
    { minutes: firstBlock, label: 'Play block one', detail: goalNotes[goal] },
    {
      minutes: breakTime,
      label: 'Pause and reset',
      detail:
        'Take a short break, check whether the group wants to stay or switch, and let someone else speak first.',
    },
    {
      minutes: secondBlock,
      label: 'Play block two',
      detail:
        'Keep the current style or switch to a different one. Nobody has to stay if the fit is not working.',
    },
    {
      minutes: closing,
      label: 'Finish together',
      detail: 'Share one thing that worked, then agree whether to play again another time.',
    },
  ];
}

function formatPlan(minutes, group, blocks) {
  const lines = [`CreatorLab — ${minutes}-minute play session (${groupNames[group]})`, ''];
  let clock = 0;
  for (const block of blocks) {
    const end = clock + block.minutes;
    lines.push(`${String(clock).padStart(2, '0')}–${String(end).padStart(2, '0')} min | ${block.label}`);
    lines.push(block.detail);
    lines.push('');
    clock = end;
  }
  lines.push(
    'Flexible plan: switch early if the group wants to. No experience title is endorsed by this planner.',
  );
  return lines.join('\n');
}

if (form && result && schedule && title && textArea) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const minutes = Number(data.get('duration'));
    const group = String(data.get('group'));
    const goal = String(data.get('goal'));
    const rotation = String(data.get('rotation'));
    const blocks = buildPlan(minutes, group, goal, rotation);

    startPlan(blocks, group);
    title.textContent = `${minutes} minutes for ${groupNames[group]}`;
    schedule.replaceChildren(
      ...blocks.map((block, index) => {
        const item = document.createElement('li');
        item.className = 'schedule-item';
        const number = document.createElement('span');
        number.className = 'schedule-number';
        number.textContent = String(index + 1).padStart(2, '0');
        const body = document.createElement('div');
        const heading = document.createElement('h3');
        heading.textContent = `${block.label} · ${block.minutes} min`;
        const copy = document.createElement('p');
        copy.textContent = block.detail;
        body.append(heading, copy);
        item.append(number, body);
        return item;
      }),
    );
    textArea.value = formatPlan(minutes, group, blocks);
    status.textContent = 'Run sheet ready. It stays on this page unless you copy or download it.';
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.querySelector('#copy-session')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(textArea.value);
      status.textContent = 'Copied to clipboard.';
    } catch {
      textArea.classList.remove('sr-only');
      textArea.focus();
      textArea.select();
      status.textContent = 'Select and copy the run sheet above.';
    }
  });

  document.querySelector('#download-session')?.addEventListener('click', () => {
    const file = new Blob([textArea.value], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'roblox-session-run-sheet.txt';
    link.click();
    URL.revokeObjectURL(url);
    status.textContent = 'Run sheet downloaded to your device.';
  });

  document.querySelector('#session-reset')?.addEventListener('click', () => {
    pauseClock();
    form.reset();
    result.hidden = true;
    schedule.replaceChildren();
    textArea.value = '';
    status.textContent = '';
    form.querySelector('select')?.focus();
  });
}
const get = (id) => document.getElementById(id);
let plan = [],
  index = 0,
  left = 0,
  deadline = 0,
  votes = [0, 0];
const selectors = [get('vote-a'), get('vote-b')];
selectors.forEach((el, i) => {
  for (const game of games) el.add(new Option(game.name, game.id));
  el.selectedIndex = i;
  el.onchange = clearVotes;
});
function renderVotes() {
  const [a, b] = selectors.map((el) => el.selectedOptions[0].textContent);
  const same = a === b;
  get('pick-a').disabled = get('pick-b').disabled = same;
  get('count').textContent = same
    ? 'Choose two different games.'
    : `${votes[0]} – ${votes[1]} · ${votes[0] === votes[1] ? 'Tie' : (votes[0] > votes[1] ? a : b) + ' leads'}`;
}
function clearVotes() {
  votes = [0, 0];
  renderVotes();
}
get('pick-a').onclick = () => {
  votes[0]++;
  renderVotes();
};
get('pick-b').onclick = () => {
  votes[1]++;
  renderVotes();
};
get('clear-vote').onclick = clearVotes;
function pauseClock() {
  if (deadline) left = Math.max(0, deadline - Date.now());
  deadline = 0;
  get('toggle-time').textContent = 'Start';
}
function resetClock() {
  pauseClock();
  index = 0;
  left = plan[0].minutes * 60000;
  tick();
}
function startPlan(blocks, group) {
  plan = blocks;
  get('poll').hidden = group === 'solo';
  clearVotes();
  resetClock();
}
function tick() {
  if (!plan.length) return;
  const now = Date.now();
  while (deadline && now >= deadline) {
    if (++index >= plan.length) {
      deadline = left = 0;
      break;
    }
    deadline += plan[index].minutes * 60000;
  }
  const seconds = Math.ceil((deadline ? deadline - now : left) / 1000);
  get('clock').textContent =
    String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
  get('current-block').textContent = plan[index]?.label || 'Session complete';
  get('toggle-time').disabled = get('skip-time').disabled = index >= plan.length;
}
get('toggle-time').onclick = () => {
  if (deadline) {
    tick();
    pauseClock();
    get('toggle-time').textContent = 'Resume';
  } else {
    deadline = Date.now() + left;
    get('toggle-time').textContent = 'Pause';
  }
  tick();
};
get('skip-time').onclick = () => {
  left = (plan[++index]?.minutes || 0) * 60000;
  if (deadline) deadline = left ? Date.now() + left : 0;
  tick();
};
get('rewind').onclick = resetClock;
setInterval(() => {
  if (deadline) tick();
}, 250);
