import {byId} from './app.js';

const toggle = byId('submit');
const privacy = byId('privacy');
const choices = () => byId('decision').querySelector('.choices button');
const deposit = () => Array.from(byId('items').querySelectorAll('.feature')).find(row =>
  row.querySelector('label').textContent === 'Collect a deposit'
)?.querySelector('input');

byId('idea').readOnly = true;

function update() {
  const field = deposit();
  toggle.textContent = choices() ? 'Compare cuts' : field?.checked ? 'Defer deposits' : 'Try adding deposits';
  toggle.disabled = !field;
  privacy.textContent = choices()
    ? 'The pilot has slipped. Pick a cut, then undo it to try the other plan.'
    : 'Edit the estimates below or try a scope change. This sample runs entirely in your browser.';
}
byId('form').onsubmit = event => {
  event.preventDefault();
  const choice = choices();
  if (choice) {
    choice.focus();
    byId('decision').scrollIntoView({block:'center'});
  } else {
    deposit()?.click();
  }
};
byId('items').addEventListener('scopechange', update);
if (new URLSearchParams(location.search).get('tour') === '1' && !deposit()?.checked) deposit()?.click();
update();
