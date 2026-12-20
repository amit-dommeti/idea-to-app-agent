// Synthetic attempts for the photography brief. No customer records or free text.
const times = [210, 245, 270, 299, 300, 345];
const duration = seconds => Math.floor(seconds / 60) + 'm ' +
  String(seconds % 60).padStart(2, '0') + 's';

export function sampleAttempts() {
  return [
    {seconds:210, corrected:false}, {seconds:245, corrected:false},
    {seconds:299, corrected:false}, {seconds:300, corrected:false},
    {seconds:270, corrected:true}
  ];
}

export function scorePilot(attempts) {
  if (attempts.length !== 5 || attempts.some(a =>
    !Number.isInteger(a.seconds) || a.seconds <= 0 || typeof a.corrected !== 'boolean')) {
    throw new RangeError('Expected five timed attempts with a correction flag.');
  }
  const outcomes = attempts.map(({seconds,corrected}) =>
    corrected ? 'Math fix' : seconds >= 300 ? 'Too slow' : 'Pass');
  const passed = outcomes.filter(outcome => outcome === 'Pass').length;
  return {outcomes, passed, verdict: passed >= 3 ? 'Continue' : 'Revise'};
}

export function pilotMarkdown(attempts) {
  if (!attempts) return '';
  const {outcomes, passed, verdict} = scorePilot(attempts);
  return [
    '', '## Mock pilot', '',
    'Fictional attempts for this scope. No participants were observed.', '',
    verdict + ' · ' + passed + ' of 5 passed. At least 3 must finish in under 5 minutes without a math fix.', '',
    ...attempts.map((a,i) => (i+1) + '. ' + duration(a.seconds) + ' · ' +
      (a.corrected ? 'Correction needed' : 'No correction') + ' · ' + outcomes[i]), ''
  ].join('\n');
}

export function setupPilot(byId) {
  const dialog = byId('mock-pilot');
  const open = byId('run-pilot');
  const summary = byId('pilot-summary');
  const rows = byId('attempts');
  let attempts;

  function score() {
    const {outcomes, passed, verdict} = scorePilot(attempts);
    outcomes.forEach((value,i) => {
      const badge = rows.children[i].querySelector('.outcome');
      badge.textContent = value;
      badge.classList.toggle('pass', value === 'Pass');
    });
    const result = verdict + ' · ' + passed + ' of 5 passed';
    byId('pilot-score').textContent = result;
    byId('pilot-score').classList.toggle('revise', passed < 3);
    summary.textContent = 'Mock pilot · ' + result;
    summary.hidden = false;
    open.textContent = 'Review mock pilot';
  }

  function attemptRow(attempt, i) {
    const row = document.createElement('div');
    row.className = 'attempt';
    const number = document.createElement('span');
    number.textContent = i + 1;
    const select = document.createElement('select');
    select.setAttribute('aria-label', 'Time for attempt ' + (i+1));
    for (const seconds of times) select.add(new Option(duration(seconds), seconds));
    select.value = attempt.seconds;
    select.onchange = () => { attempt.seconds = Number(select.value); score(); };
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.setAttribute('aria-label', 'Math fix needed for attempt ' + (i+1));
    check.checked = attempt.corrected;
    check.onchange = () => { attempt.corrected = check.checked; score(); };
    const badge = document.createElement('span');
    badge.className = 'outcome';
    row.append(number,select,check,badge);
    return row;
  }

  function restore() {
    attempts = sampleAttempts();
    rows.replaceChildren(...attempts.map(attemptRow));
    score();
  }

  open.onclick = () => {
    if (!attempts) restore();
    dialog.showModal();
  };
  byId('restore-attempts').onclick = restore;
  byId('close-pilot').onclick = () => dialog.close();

  return {
    // Never carry results across scope edits, reset or a newly generated plan.
    reset(available, ready) {
      attempts = null;
      open.hidden = !available;
      open.disabled = !ready;
      open.textContent = 'Run mock pilot';
      summary.hidden = !available || ready;
      summary.textContent = 'Select the rate card and quote calculator to try the mock pilot.';
    },
    report: () => pilotMarkdown(attempts)
  };
}
