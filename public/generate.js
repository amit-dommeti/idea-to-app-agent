import {byId, sample, present} from './app.js';
import {validPlan} from './plan.js';
import {example} from './example.js';

byId('form').onsubmit = async event => {
  event.preventDefault();
  const idea = byId('idea').value.trim();
  const button = byId('submit');
  const original = Array.from(button.childNodes);
  const error = byId('error');
  error.hidden = true;
  button.disabled = byId('reset').disabled = byId('idea').readOnly = true;
  button.textContent = 'Drafting…';
  try {
    if (!idea) throw new Error('Add an idea first.');
    if (idea === example.idea) {
      sample();
      return;
    }
    const response = await fetch('/api/generate', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({idea}), signal:AbortSignal.timeout(60000)
    });
    if (!response.ok) {
      throw new Error(response.status === 503 || response.status === 404 || response.status === 405
        ? 'Generation is unavailable. You can still edit and export the sample.'
        : 'Unable to create a brief. Your previous plan is still here.');
    }
    const data = await response.json();
    const brief = {...data, mvpFeatures:data.mvpFeatures.map((name,i) => ({name,days:data.effortDays[i]}))};
    if (!validPlan(brief)) throw new Error('The brief was incomplete. Try again.');
    present(brief, 'AI draft');
  } catch (e) {
    error.textContent = e.name === 'TimeoutError' ? 'Request timed out. Your last plan is still here.'
      : e instanceof TypeError || e instanceof SyntaxError ? 'The generation server is unavailable. Your last plan is still here.' : e.message;
    error.hidden = false;
  } finally {
    button.disabled = byId('reset').disabled = byId('idea').readOnly = false;
    button.replaceChildren(...original);
  }
};
