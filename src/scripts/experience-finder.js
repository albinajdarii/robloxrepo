import { rankGames } from '../data/games.js';
const form = document.querySelector('#experience-finder');
const result = document.querySelector('#finder-result');
const cards = document.querySelector('#finder-cards');
const summary = document.querySelector('#finder-summary');
const resetButton = document.querySelector('#finder-reset');

const labels = {
  group: { solo: 'playing solo', duo: 'a pair', small: 'a small group', large: 'a larger group' },
  time: { short: 'a short session', medium: 'about half an hour', long: 'a longer session' },
  mood: {
    explore: 'exploring',
    team: 'teamwork',
    compete: 'competition',
    creative: 'making things',
    relaxed: 'a relaxed pace',
    challenge: 'skill practice',
  },
};

function makeCard(style, index) {
  const card = document.createElement('article');
  card.className = 'result-card';
  const number = document.createElement('span');
  number.className = 'result-rank';
  number.textContent = `MATCH ${String(index + 1).padStart(2, '0')}`;
  const title = document.createElement('h3');
  title.textContent = style.name;
  const description = document.createElement('p');
  description.textContent = style.trial;
  const reasons = document.createElement('p');
  reasons.className = 'match-reasons';
  reasons.textContent = ['Group size', ...style.reasons].join(' · ');
  const link = document.createElement('a');
  link.href = style.url;
  link.textContent = 'Roblox listing ↗';
  const phrase = 'Roblox ' + style.style;
  const query = document.createElement('code');
  query.className = 'search-phrase';
  query.textContent = phrase;
  const copy = document.createElement('button');
  copy.className = 'button-small';
  copy.type = 'button';
  copy.textContent = 'Copy search phrase';
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(phrase);
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Select the phrase above';
    }
  });
  card.append(number, title, description, reasons, link, query, copy);
  return card;
}

if (form && result && cards && summary) {
  for (const button of document.querySelectorAll('[data-sample]')) {
    const sample = JSON.parse(button.dataset.sample);
    button.hidden = false;
    button.addEventListener('click', () => {
      for (const field of form.querySelectorAll('select')) field.value = sample[field.name];
      form.requestSubmit();
      result.setAttribute('tabindex', '-1');
      result.focus({ preventScroll: true });
    });
  }
  form.addEventListener('change', () => {
    result.hidden = true;
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const answers = {
      group: String(data.get('group')),
      time: String(data.get('time')),
      mood: String(data.get('mood')),
      device: String(data.get('device')),
    };
    const picks = rankGames(answers);
    document.querySelector('#compare-picks').href =
      '/tools/game-comparison/?a=' + picks[0].id + '&b=' + picks[1].id;
    const deviceNotes = {
      mixed: 'For mixed devices, check the experience controls before the group joins.',
      phone: 'On a phone or tablet, check touch controls and screen readability.',
      computer: 'On a computer, check the listed keyboard and mouse controls.',
      controller: 'With a controller, check whether the experience supports the controls your group uses.',
    };
    summary.textContent = `A starting point for ${labels.group[answers.group]}, ${labels.time[answers.time]} and ${labels.mood[answers.mood]}. ${deviceNotes[answers.device]}`;
    cards.replaceChildren(...picks.map((style, index) => makeCard(style, index, answers)));
    result.hidden = false;
    result.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    });
  });

  resetButton?.addEventListener('click', () => {
    cards.replaceChildren();
    result.hidden = true;
    form.querySelector('select')?.focus();
  });
}
