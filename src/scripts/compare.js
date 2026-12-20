import { games } from '../data/games.js';
const params = new URLSearchParams(location.search);
const sides = [...document.querySelectorAll('[data-side]')].map((section, i) => {
  const get = (sel) => section.querySelector(sel);
  const select = get('select'),
    input = get('input'),
    button = get('[data-time]');
  let start = null;
  const chosen = params.get(i ? 'b' : 'a');
  if (games.some((g) => g.id === chosen)) select.value = chosen;
  function stop() {
    if (start !== null) input.value = Math.max(0, Math.round((Date.now() - start) / 1000));
    start = null;
    button.textContent = 'Start timer';
    input.readOnly = false;
  }
  function clear() {
    stop();
    input.value = '';
    compare();
  }
  function render() {
    const game = games.find((g) => g.id === select.value);
    for (const key of ['style', 'trial', 'cost', 'loop']) get('[data-' + key + ']').textContent = game[key];
    get('[data-link]').href = game.url;
    get('[data-link]').textContent = game.name + ' ↗';
  }
  get('[data-clear]').onclick = clear;
  button.onclick = () => {
    if (start === null) {
      start = Date.now();
      input.value = 0;
      input.readOnly = true;
      button.textContent = 'Stop timer';
    } else stop();
    compare();
  };
  select.onchange = () => {
    render();
    clear();
  };
  input.oninput = compare;
  render();
  return {
    select,
    input,
    tick() {
      if (start !== null) input.value = Math.floor((Date.now() - start) / 1000);
    },
  };
});
function compare() {
  const [a, b] = sides.map((s) => s.select.value);
  const [x, y] = sides.map((s) => s.input.valueAsNumber);
  document.querySelector('#pair').href = '?a=' + a + '&b=' + b;
  document.querySelector('#difference').textContent =
    a === b
      ? 'Select two different games.'
      : sides.some((s) => s.input.readOnly)
        ? 'Stop both timers to compare.'
        : sides.some((s) => !s.input.checkValidity() || !Number.isFinite(s.input.valueAsNumber))
          ? 'Enter both times in whole seconds from 0 to 86,400.'
          : x === y
            ? 'The first action took the same time in both trials.'
            : games.find((g) => g.id === (x < y ? a : b)).name +
              ' reached the first action ' +
              Math.abs(x - y) +
              ' s sooner in this trial.';
}
if (sides[0].select.value === sides[1].select.value)
  sides[1].select.value = games.find((g) => g.id !== sides[0].select.value).id;
sides[1].select.dispatchEvent(new Event('change'));
setInterval(() => {
  if (sides.some((s) => s.input.readOnly)) sides.forEach((s) => s.tick());
}, 500);
