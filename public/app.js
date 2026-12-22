import { preCheck } from './dti.js';

const form = document.querySelector('#loan-form');
const result = document.querySelector('#result');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const outcome = preCheck({
    income: Number(data.get('income')),
    frequency: data.get('frequency'),
    monthlyDebt: data.get('debt') === '' ? NaN : Number(data.get('debt')),
  });
  document.querySelector('#dti').textContent = outcome.ok ? `${outcome.dti.toFixed(1)}%` : '';
  document.querySelector('#decision').textContent = outcome.ok ? outcome.decision : outcome.message;
  result.dataset.state = !outcome.ok ? 'error' : outcome.decision.startsWith('Continue') ? 'continue' : 'refer';
  result.hidden = false;
});

fetch('build.txt').then((r) => (r.ok ? r.text() : '')).then((t) => {
  if (t.trim()) document.querySelector('#build').textContent = `Build: ${t.trim()}`;
}).catch(() => {});
