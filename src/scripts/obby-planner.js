import { replayCost } from './replay.js';
import { routeEditor } from './route.js';
const list = document.querySelector('#level-list');
const rowTemplate = document.querySelector('#stage-template');

if (list && rowTemplate) {
  const storageKey = 'creatorquest-lab:obby-plan:v1';
  const status = document.querySelector('#planner-status');
  const initialStages = [...list.querySelectorAll('[data-level-row]')].map(readRow);
  let stages = loadStages() || initialStages.map((s) => ({ ...s }));

  const updateRoute = routeEditor(() => {
    render();
    save();
  });
  function offset(n) {
    return Number.isInteger(n) ? Math.max(-4, Math.min(4, n)) : 0;
  }
  function readRow(row) {
    return {
      purpose: row.querySelector('[data-field="purpose"]').value,
      pressure: row.querySelector('[data-field="pressure"]').value,
      minutes: Number(row.querySelector('[data-field="minutes"]').value) || 0,
      checkpoint: row.querySelector('[data-field="checkpoint"]').checked,
    };
  }

  function loadStages() {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || 'null');
      if (!Array.isArray(stored) || stored.length > 60) return null;
      return stored.map((item) => ({
        purpose: typeof item.purpose === 'string' ? item.purpose.slice(0, 80) : '',
        pressure: ['Gentle', 'Steady', 'Focused'].includes(item.pressure) ? item.pressure : 'Steady',
        minutes: Math.max(0, Math.min(99, Number(item.minutes) || 0)),
        checkpoint: Boolean(item.checkpoint),
        lane: offset(item.lane),
        lift: offset(item.lift),
      }));
    } catch {
      return null;
    }
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(stages));
      if (status) status.textContent = 'Saved in this browser';
    } catch {
      if (status) status.textContent = 'Storage is unavailable; export a copy to keep this draft';
    }
    updateSummary();
  }

  function updateSummary() {
    updateRoute(stages);
    const costs = replayCost(stages);
    const total = costs.reduce((sum, value) => sum + value, 0);
    const longest = Math.max(0, ...costs);
    const display = (n) => Number(n.toFixed(2));
    document.querySelector('#retry-time').textContent = costs.length
      ? display(total) +
        ' min extra in total. Longest replay is ' +
        display(longest) +
        ' min at stage ' +
        (costs.indexOf(longest) + 1) +
        '.'
      : 'Add a stage to calculate replay time.';
    document.querySelector('#retry-breakdown').textContent = costs.length
      ? 'Minutes per miss in stage order · ' + costs.map(display).join(' / ')
      : '';
    document.querySelector('#add-stage').disabled = stages.length >= 60;
    const checkpoints = stages.filter((stage) => stage.checkpoint).length;
    const minutes = stages.reduce((total, stage) => total + stage.minutes, 0);
    document.querySelector('#summary-stages').textContent = String(stages.length);
    document.querySelector('#summary-checkpoints').textContent = String(checkpoints);
    document.querySelector('#summary-time').textContent = minutes + ' min';
  }

  function render() {
    list.replaceChildren();
    stages.forEach((stage, index) => {
      const row = rowTemplate.content.firstElementChild.cloneNode(true);
      row.querySelector('[data-level-index]').textContent = String(index + 1).padStart(2, '0');
      row.querySelector('[data-field="purpose"]').value = stage.purpose;
      row.querySelector('[data-field="pressure"]').value = stage.pressure;
      row.querySelector('[data-field="minutes"]').value = String(stage.minutes);
      row.querySelector('[data-field="checkpoint"]').checked = stage.checkpoint;
      row.querySelector('[data-action="up"]').disabled = index === 0;
      row.querySelector('[data-action="down"]').disabled = index === stages.length - 1;
      row.querySelector('[data-action="up"]').setAttribute('aria-label', 'Move stage ' + (index + 1) + ' up');
      row
        .querySelector('[data-action="down"]')
        .setAttribute('aria-label', 'Move stage ' + (index + 1) + ' down');
      row.querySelector('[data-action="remove"]').setAttribute('aria-label', 'Remove stage ' + (index + 1));
      list.append(row);
    });
    updateSummary();
  }

  function download(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function csvCell(value) {
    if (typeof value === 'string' && /^\s*[=+@-]/.test(value)) value = "'" + value;
    return '"' + String(value).replaceAll('"', '""') + '"';
  }

  list.addEventListener('change', (event) => {
    const row = event.target.closest('[data-level-row]');
    if (!row) return;
    const index = [...list.children].indexOf(row);
    const field = event.target.dataset.field;
    if (index < 0 || !field) return;
    if (field === 'minutes')
      stages[index][field] = Math.max(0, Math.min(99, Number(event.target.value) || 0));
    else if (field === 'checkpoint') stages[index][field] = event.target.checked;
    else if (field === 'pressure')
      stages[index][field] = ['Gentle', 'Steady', 'Focused'].includes(event.target.value)
        ? event.target.value
        : 'Steady';
    else stages[index][field] = event.target.value.slice(0, 80);
    save();
  });

  list.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const row = button.closest('[data-level-row]');
    const index = [...list.children].indexOf(row);
    const action = button.dataset.action;
    if (action === 'remove' && index >= 0) stages.splice(index, 1);
    if (action === 'up' && index > 0) [stages[index - 1], stages[index]] = [stages[index], stages[index - 1]];
    if (action === 'down' && index >= 0 && index < stages.length - 1)
      [stages[index + 1], stages[index]] = [stages[index], stages[index + 1]];
    render();
    save();
  });

  document.querySelector('#add-stage')?.addEventListener('click', () => {
    stages.push({ purpose: 'New stage purpose', pressure: 'Steady', minutes: 1, checkpoint: false });
    render();
    save();
    list.lastElementChild?.querySelector('[data-field="purpose"]').focus();
  });

  document.querySelector('#reset-plan')?.addEventListener('click', () => {
    try {
      localStorage.removeItem(storageKey);
    } catch {}
    stages = initialStages.map((stage) => ({ ...stage }));
    render();
    if (status) status.textContent = 'Example draft restored';
  });

  document.querySelector('#export-json')?.addEventListener('click', () => {
    download(
      'creatorlab-obby-plan.json',
      JSON.stringify({ exportedAt: new Date().toISOString(), stages }, null, 2),
      'application/json',
    );
  });

  document.querySelector('#export-csv')?.addEventListener('click', () => {
    const rows = [['Stage', 'Purpose', 'Challenge', 'Estimated minutes', 'Checkpoint', 'Lane', 'Lift']];
    stages.forEach((stage, index) =>
      rows.push([
        index + 1,
        stage.purpose,
        stage.pressure,
        stage.minutes,
        stage.checkpoint ? 'Yes' : 'No',
        stage.lane,
        stage.lift,
      ]),
    );
    download(
      'creatorlab-obby-plan.csv',
      rows.map((row) => row.map(csvCell).join(',')).join('\r\n'),
      'text/csv;charset=utf-8',
    );
  });

  render();
}
