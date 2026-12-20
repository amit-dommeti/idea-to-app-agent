import { example } from './example.js';
import { capacity, deferrals, markdown, schedule, shortlist, status } from './plan.js';

const byId = id => document.getElementById(id);
const colors = ['#494bd6','#0c847c','#b34f27','#7854b2','#267197','#973e63'];
let plan, items, source;

function listEntry(text) {
  const entry = document.createElement('li');
  entry.textContent = text;
  return entry;
}

function refresh() {
  const week = schedule(items);
  const overflow = week.balance < 0;
  byId('status').classList.toggle('danger', overflow || !week.used);
  byId('status').textContent = status(week);
  byId('used').textContent = week.used + ' of ' + capacity + ' build days';
  byId('finish').textContent = 'Pilot on day ' + week.days.length;
  byId('strip').replaceChildren(...week.days.map(({name,index}, i) => {
    const cell = document.createElement('div');
    cell.className = 'day';
    cell.dataset.type = index;
    if (index >= 0) cell.style.setProperty('--tone', colors[index]);
    cell.textContent = i + 1;
    cell.title = name;
    return cell;
  }));
  byId('agenda').replaceChildren(...week.days.map(d => listEntry(d.name)));
  const advice = byId('advice');
  advice.classList.toggle('danger', overflow);
  if (overflow) {
    const options = deferrals(items).map(({names,days}) =>
      names.map(name => '“' + name + '”').join(' + ') +
      ' (' + days + (days === 1 ? ' day)' : ' days)'));
    advice.textContent = options.length
      ? 'To test on day 7, defer ' + options.join(' or ') + '.'
      : 'The first two features alone exceed five days. Narrow their scope or move the pilot.';
  } else {
    advice.textContent = 'Check a feature to include it. Unchecked features stay in the brief as deferred work.';
  }
}

function featureRow(item, index) {
  const row = document.createElement('div');
  row.className = 'feature';
  row.style.setProperty('--tone', colors[index]);
  const label = document.createElement('label');
  const box = document.createElement('input');
  box.type = 'checkbox';
  box.checked = item.selected;
  box.onchange = () => { item.selected = box.checked; refresh(); };
  label.append(box, item.name);
  const estimate = document.createElement('select');
  estimate.setAttribute('aria-label', 'Build days for ' + item.name);
  for (const days of [1, 2, 3]) {
    estimate.add(new Option(days + (days === 1 ? ' day' : ' days'), days));
  }
  estimate.value = item.days;
  estimate.onchange = () => { item.days = Number(estimate.value); refresh(); };
  row.append(label, estimate);
  return row;
}

function present(brief, label) {
  plan = brief;
  source = label;
  items = shortlist(plan.mvpFeatures);
  byId('source').textContent = source;
  byId('summary').textContent = plan.productSummary;
  byId('target').textContent = plan.targetUser;
  byId('hypothesis').textContent = plan.whyNow;
  byId('pilot').textContent = plan.pilot;
  byId('stack').replaceChildren(...plan.techStack.map(listEntry));
  byId('headline').textContent = plan.landingPageHeadline;
  byId('cta').textContent = plan.callToAction;
  byId('items').replaceChildren(...items.map(featureRow));
  byId('error').hidden = true;
  refresh();
}

function sample() {
  byId('idea').value = example.idea;
  present(example, 'Sample brief');
}
byId('reset').onclick = sample;

byId('export').onclick = () => {
  const file = new Blob([markdown(plan, items, source)], {type:'text/markdown;charset=utf-8'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'release-brief.md';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};

export {byId, sample, present};
sample();
