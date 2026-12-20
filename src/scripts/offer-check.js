const form = document.querySelector('#offer-check');
const result = document.querySelector('#offer-result');
const resultLabel = document.querySelector('#offer-result-label');
const resultTitle = document.querySelector('#offer-result-title');
const resultCopy = document.querySelector('#offer-result-copy');
const nextSteps = document.querySelector('#offer-next-steps');

function setSteps(lines) {
  nextSteps.replaceChildren(
    ...lines.map((line) => {
      const item = document.createElement('li');
      item.textContent = line;
      return item;
    }),
  );
}

if (form && result && resultLabel && resultTitle && resultCopy && nextSteps) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const selected = [...form.querySelectorAll('[data-risk]:checked')].map((input) => input.dataset.risk);
    const asksForCredentials = selected.includes('credentials');

    if (asksForCredentials) {
      resultLabel.textContent = 'Stop / account safety';
      resultTitle.textContent = 'Do not continue or share the requested details.';
      resultCopy.textContent =
        'A password, cookie, verification code or backup code can give someone access to the account. This is a serious warning sign.';
      setSteps([
        'Close the message or page; do not install anything or enter more information.',
        'If you already shared account details, use the official Roblox site or app to secure the account and review recovery options.',
        'Read Roblox Support’s account safety guidance and report the offer through Roblox if appropriate.',
      ]);
    } else if (selected.length > 0) {
      resultLabel.textContent = 'Caution / suspicious offer';
      resultTitle.textContent = 'Treat this offer as suspicious and stop before following it.';
      resultCopy.textContent =
        'One or more warning signs were selected. This result is a safety reminder, not a verification of the sender or page.';
      setSteps([
        'Close the link and open Roblox directly instead of using the offer message.',
        'Do not install files, complete “claim” steps or trade through an unofficial site.',
        'Check Roblox Support’s guidance on free Robux offers before doing anything else.',
      ]);
    } else {
      resultLabel.textContent = 'No listed flags / not verified';
      resultTitle.textContent = 'No warning boxes were selected, but that does not prove the offer is safe.';
      resultCopy.textContent =
        'This checker cannot authenticate a message, account, link or experience. When uncertain, leave the offer and open Roblox directly.';
      setSteps([
        'Never share passwords, browser cookies, two-step codes or backup codes.',
        'Use Roblox’s official app or type roblox.com yourself to check account information.',
        'If the offer promises a free Robux generator, Roblox Support says that offer is a scam.',
      ]);
    }

    const exposure = document.querySelector('#exposure').value;
    const action = {
      opened:
        'Close the page. Check whether you also entered anything, downloaded a file or approved a sign-in.',
      shared:
        'From a trusted device, change the password, end other sessions and follow official recovery guidance.',
      installed:
        'Use another trusted device to secure the account. Remove the suspect download or extension and run a security scan before signing in here again.',
    }[exposure];
    const tips = {
      reward: 'Check promotions directly in Roblox.',
      credentials: 'Keep codes and cookies private.',
      install: 'Decline the download.',
      pressure: 'Let the deadline pass.',
      offplatform: 'Avoid outside payments.',
    };
    if (action) {
      resultLabel.textContent = 'Next steps';
      resultTitle.textContent =
        exposure === 'opened'
          ? 'Check what happened after opening.'
          : 'Take steps to protect your account now.';
      resultCopy.textContent = action;
      setSteps([
        'Use the recovery checklist below for your situation.',
        'Report the original message if appropriate.',
      ]);
    }
    for (const key of selected) {
      const tip = document.createElement('li');
      tip.textContent = tips[key];
      nextSteps.append(tip);
    }
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  form.addEventListener('change', () => {
    result.hidden = true;
  });
  form.addEventListener('reset', () => {
    result.hidden = true;
    nextSteps.replaceChildren();
  });
}
