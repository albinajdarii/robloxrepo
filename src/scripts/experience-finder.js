const form = document.querySelector('#experience-finder');
const result = document.querySelector('#finder-result');
const cards = document.querySelector('#finder-cards');
const summary = document.querySelector('#finder-summary');
const resetButton = document.querySelector('#finder-reset');

const styles = [
  { id: 'party', title: 'Short rounds and party play', phrase: 'Roblox quick round party experience', description: 'A useful direction when the group wants quick turns, easy stopping points and a chance to rotate the chooser.', groups: ['small', 'large'], times: ['short', 'medium'], moods: ['compete', 'relaxed'] },
  { id: 'co-op', title: 'Co-op puzzles and shared challenges', phrase: 'Roblox co-op puzzle experience', description: 'Look for a shared objective where players can contribute in different ways instead of racing to one finish.', groups: ['duo', 'small', 'large'], times: ['medium', 'long'], moods: ['team', 'challenge'] },
  { id: 'adventure', title: 'Exploration and story-led adventures', phrase: 'Roblox exploration adventure experience', description: 'A good search direction for a longer session with room to explore, notice details and set your own pace.', groups: ['solo', 'duo', 'small'], times: ['medium', 'long'], moods: ['explore', 'relaxed'] },
  { id: 'sandbox', title: 'Creative sandbox and building', phrase: 'Roblox creative sandbox building experience', description: 'Try this when making, collecting ideas or shaping a shared space sounds more appealing than chasing a score.', groups: ['solo', 'duo', 'small', 'large'], times: ['medium', 'long'], moods: ['creative', 'relaxed'] },
  { id: 'skill', title: 'Obstacle courses and skill runs', phrase: 'Roblox obstacle course skill run', description: 'A focused direction for short attempts, practice and a clear sense of getting better at a specific challenge.', groups: ['solo', 'duo', 'small'], times: ['short', 'medium'], moods: ['challenge', 'compete'] },
  { id: 'social', title: 'Social spaces and roleplay', phrase: 'Roblox social roleplay experience', description: 'Search this style when the conversation and shared improvisation matter as much as a win condition.', groups: ['duo', 'small', 'large'], times: ['medium', 'long'], moods: ['relaxed', 'creative', 'explore'] }
];

const labels = {
  group: { solo: 'playing solo', duo: 'a pair', small: 'a small group', large: 'a larger group' },
  time: { short: 'a short session', medium: 'about half an hour', long: 'a longer session' },
  mood: { explore: 'exploring', team: 'teamwork', compete: 'competition', creative: 'making things', relaxed: 'a relaxed pace', challenge: 'skill practice' }
};

function scoreStyle(style, answers) {
  let score = 0;
  if (style.groups.includes(answers.group)) score += 3;
  if (style.times.includes(answers.time)) score += 2;
  if (style.moods.includes(answers.mood)) score += 4;
  if (answers.time === 'short' && style.times.includes('short')) score += 1;
  return score;
}

function makeCard(style, index, answers) {
  const card = document.createElement('article');
  card.className = 'result-card';
  const number = document.createElement('span');
  number.className = 'result-rank';
  number.textContent = `MATCH ${String(index + 1).padStart(2, '0')}`;
  const title = document.createElement('h3');
  title.textContent = style.title;
  const description = document.createElement('p');
  description.textContent = style.description;
  const reasons = document.createElement('p');
  reasons.className = 'match-reasons';
  const matched = [];
  if (style.groups.includes(answers.group)) matched.push('group size');
  if (style.times.includes(answers.time)) matched.push('time available');
  if (style.moods.includes(answers.mood)) matched.push('mood');
  reasons.textContent = matched.length
    ? `Why it appeared: your ${matched.join(', ')} choice${matched.length === 1 ? '' : 's'} fit this style.`
    : 'This is a nearby option to explore if the first choices do not sound right.';
  const query = document.createElement('code');
  query.className = 'search-phrase';
  query.textContent = style.phrase;
  const copy = document.createElement('button');
  copy.className = 'button-small';
  copy.type = 'button';
  copy.textContent = 'Copy search phrase';
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(style.phrase);
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Select the phrase above';
    }
  });
  card.append(number, title, description, reasons, query, copy);
  return card;
}

if (form && result && cards && summary) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const answers = {
      group: String(data.get('group')),
      time: String(data.get('time')),
      mood: String(data.get('mood')),
      device: String(data.get('device'))
    };
    const picks = [...styles]
      .map((style) => ({ style, score: scoreStyle(style, answers) }))
      .sort((a, b) => b.score - a.score || a.style.title.localeCompare(b.style.title))
      .slice(0, 3)
      .map((item) => item.style);
    const deviceNotes = {
      mixed: 'For mixed devices, check the experience controls before the group joins.',
      phone: 'On a phone or tablet, check touch controls and screen readability.',
      computer: 'On a computer, check the listed keyboard and mouse controls.',
      controller: 'With a controller, check whether the experience supports the controls your group uses.'
    };
    summary.textContent = `A starting point for ${labels.group[answers.group]}, ${labels.time[answers.time]} and ${labels.mood[answers.mood]}. ${deviceNotes[answers.device]}`;
    cards.replaceChildren(...picks.map((style, index) => makeCard(style, index, answers)));
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  resetButton?.addEventListener('click', () => {
    form.reset();
    cards.replaceChildren();
    result.hidden = true;
    form.querySelector('select')?.focus();
  });
}
