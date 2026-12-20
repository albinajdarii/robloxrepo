const checkboxes = [...document.querySelectorAll('[data-check-id]')];
const progressTitle = document.querySelector('#check-progress-title');
const progressCaption = document.querySelector('#check-progress-caption');
const progressFill = document.querySelector('#check-progress-fill');
const progressBar = document.querySelector('.progress-track[role="progressbar"]');

if (checkboxes.length && progressTitle && progressFill && progressBar) {
  const storageKey = 'creatorquest-lab:launch-checklist:v1';

  function readSaved() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
      return saved && typeof saved === 'object' ? saved : {};
    } catch {
      return {};
    }
  }

  let persist = true;
  function update() {
    const done = checkboxes.filter((checkbox) => checkbox.checked).length;
    const total = checkboxes.length;
    const percent = total ? Math.round((done / total) * 100) : 0;
    const critical = checkboxes.filter((c) => !c.checked && c.dataset.priority === 'Critical');
    document.querySelector('#critical').textContent =
      critical.length + ' critical checks open · ' + percent + '% of all checks complete';
    checkboxes.forEach((c) => (c.closest('label').hidden = pending.checked && !critical.includes(c)));
    for (const group of document.querySelectorAll('.check-group'))
      group.hidden = !group.querySelector('label:not([hidden])');
    progressTitle.textContent = done + ' of ' + total + ' complete';
    progressCaption.textContent = !persist
      ? 'Storage is unavailable. Export your report before leaving.'
      : percent === 100
        ? 'Review complete. Keep the list with your release notes.'
        : 'Your progress is saved in this browser.';
    progressFill.style.width = percent + '%';
    progressBar.setAttribute('aria-valuenow', String(percent));
  }

  const pending = document.querySelector('#pending');
  pending.onchange = update;
  const saved = readSaved();
  for (const checkbox of checkboxes) checkbox.checked = Boolean(saved[checkbox.dataset.checkId]);
  update();

  for (const checkbox of checkboxes) {
    checkbox.addEventListener('change', () => {
      const state = {};
      for (const item of checkboxes) state[item.dataset.checkId] = item.checked;
      try {
        localStorage.setItem(storageKey, JSON.stringify(state));
      } catch {
        persist = false;
      }
      update();
    });
  }

  document.querySelector('#reset-checklist')?.addEventListener('click', () => {
    try {
      localStorage.removeItem(storageKey);
    } catch {
      persist = false;
    }
    for (const checkbox of checkboxes) checkbox.checked = false;
    update();
  });

  document.querySelector('#export-checklist')?.addEventListener('click', () => {
    const lines = [
      '# CreatorLab — launch checklist',
      '',
      new Date().toISOString(),
      progressTitle.textContent,
      document.querySelector('#critical').textContent,
      '',
    ];
    for (const group of document.querySelectorAll('.check-group')) {
      lines.push('## ' + group.querySelector('h3').textContent);
      for (const item of group.querySelectorAll('[data-check-id]')) {
        const mark = item.checked ? 'x' : ' ';
        lines.push(
          '- [' +
            mark +
            '] ' +
            item.dataset.priority +
            ' · ' +
            item.closest('label').querySelector('span').textContent.trim(),
        );
      }
      lines.push('');
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'creatorlab-launch-checklist.md';
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });
}
