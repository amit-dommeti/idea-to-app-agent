import { setupPilot } from './pilot.js';
import { example } from './example.js';
import { capacity, deferrals, markdown, previewCut, schedule, shortlist, status } from './plan.js';

const byId = id => document.getElementById(id);
const pilot = setupPilot(byId);
const colors = ['#494bd6','#0c847c','#b34f27','#7854b2','#267197','#973e63'];
let plan, items, source, decision;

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
  renderDecision(overflow);
  pilot.reset(plan === example, items[0].selected && items[1].selected);
  byId('items').dispatchEvent(new Event('scopechange'));
}

function renderDecision(overflow) {
  const panel = byId('decision');
  const advice = byId('advice');
  panel.replaceChildren();
  advice.hidden = overflow || Boolean(decision);
  advice.textContent = 'Check a feature to include it. Unchecked features stay in the brief as deferred work.';
  if (decision) {
    const result = document.createElement('div');
    result.className = 'resolved';
    const copy = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = 'Deferred ' + decision.title + ' · Pilot on day 7';
    copy.append(title, decision.impact);
    const undo = document.createElement('button');
    undo.textContent = 'Undo';
    undo.onclick = () => {
      const {previous, focus} = decision;
      decision = null;
      setScope(previous, focus);
    };
    result.append(copy, undo);
    panel.append(result);
    return;
  }
  if (!overflow) return;
  const options = deferrals(items);
  const prompt = document.createElement('h3');
  prompt.textContent = options.length
    ? 'What would you defer to keep day 7?'
    : 'The first two features alone exceed five days. Narrow their scope or move the pilot.';
  panel.append(prompt);
  if (!options.length) return;
  const choices = document.createElement('div');
  choices.className = 'choices';
  options.forEach((option, focus) => {
    const cut = previewCut(items, option);
    const button = document.createElement('button');
    const title = document.createElement('strong');
    title.textContent = 'Defer ' + cut.title;
    const savings = document.createElement('span');
    savings.textContent = 'Save ' + cut.days + (cut.days === 1 ? ' day' : ' days');
    button.append(title, savings);
    if (cut.impact) {
      const body = document.createElement('span');
      body.textContent = cut.impact;
      button.append(body);
    }
    button.onclick = () => {
      decision = {...cut, focus};
      setScope(cut.next, 0);
    };
    choices.append(button);
  });
  panel.append(choices);
}

function setScope(next, focus) {
  items = next;
  byId('items').replaceChildren(...items.map(featureRow));
  refresh();
  if (focus !== undefined) byId('decision').querySelectorAll('button')[focus]?.focus();
}

function featureRow(item, index) {
  const row = document.createElement('div');
  row.className = 'feature';
  row.style.setProperty('--tone', colors[index]);
  const label = document.createElement('label');
  const box = document.createElement('input');
  box.type = 'checkbox';
  box.checked = item.selected;
  box.onchange = () => { item.selected = box.checked; decision = null; refresh(); };
  label.append(box, item.name);
  const estimate = document.createElement('select');
  estimate.setAttribute('aria-label', 'Build days for ' + item.name);
  for (const days of [1, 2, 3]) {
    estimate.add(new Option(days + (days === 1 ? ' day' : ' days'), days));
  }
  estimate.value = item.days;
  estimate.onchange = () => { item.days = Number(estimate.value); decision = null; refresh(); };
  row.append(label, estimate);
  return row;
}

function present(brief, label) {
  plan = brief;
  source = label;
  decision = null;
  byId('source').textContent = source;
  byId('summary').textContent = plan.productSummary;
  byId('target').textContent = plan.targetUser;
  byId('hypothesis').textContent = plan.whyNow;
  byId('pilot').textContent = plan.pilot;
  byId('stack').replaceChildren(...plan.techStack.map(listEntry));
  byId('headline').textContent = plan.landingPageHeadline;
  byId('cta').textContent = plan.callToAction;
  byId('error').hidden = true;
  setScope(shortlist(plan.mvpFeatures));
}

function sample() {
  byId('idea').value = example.idea;
  present(example, 'Sample brief');
}
byId('reset').onclick = sample;

byId('export').onclick = () => {
  const file = new Blob([markdown(plan, items, source, decision) + pilot.report()], {type:'text/markdown;charset=utf-8'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'release-brief.md';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};

export {byId, sample, present};
sample();
