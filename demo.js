import {byId} from './app.js';

const toggle = byId('submit');

byId('idea').readOnly = true;
byId('privacy').textContent = 'Edit the estimates below or try a scope change. This sample runs entirely in your browser.';

function update() {
  const deposit = Array.from(document.querySelectorAll('.feature')).find(row =>
    row.querySelector('label').textContent === 'Collect a deposit'
  )?.querySelector('input');
  toggle.textContent = deposit?.checked ? 'Defer deposits' : 'Try adding deposits';
  toggle.disabled = !deposit;
  return deposit;
}
byId('form').onsubmit = event => {
  event.preventDefault();
  update()?.click();
};
byId('items').addEventListener('change', update);
byId('reset').addEventListener('click', update);
update();
