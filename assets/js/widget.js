(() => {
  'use strict';
  const rates = { '2D': 160, '3D': 200, IMAX: 260 };

  function calculate(raw, format, corn, drink) {
    const count = Number(raw);
    if (!/^[0-9]+$/.test(raw) || !Number.isSafeInteger(count)
        || count < 1 || count > 12) {
      return { field: 'people', error: 'Введіть ціле число від 1 до 12.' };
    }
    if (!Object.hasOwn(rates, format)) {
      return { field: 'format', error: 'Виберіть формат сеансу.' };
    }
    const tickets = count * rates[format];
    const snacks = count * ((corn ? 90 : 0) + (drink ? 50 : 0));
    const total = tickets + snacks;
    if (!Number.isSafeInteger(total) || total <= 0) {
      return { error: 'Перевірте дані розрахунку.' };
    }
    return { tickets, snacks, total, each: total / count };
  }

  const root = document.querySelector('#budget');
  if (!root) return;
  const nodes = ['people', 'format', 'corn', 'drink', 'clearBudget',
    'warning', 'tickets', 'snacks', 'each', 'total'].map(id => root.querySelector('#' + id));
  if (nodes.some(node => !node)) return;
  const [people, format, corn, drink, clear, warning, ...amounts] = nodes;
  const money = new Intl.NumberFormat('uk-UA');

  function update() {
    const result = calculate(people.value, format.value, corn.checked, drink.checked);
    const bad = result.field;
    for (const field of [people, format]) {
      field.setAttribute('aria-invalid', String(field.id === bad));
      field.classList.toggle('border-line', field.id !== bad);
      field.classList.toggle('border-red-400', field.id === bad);
    }
    warning.textContent = result.error || '';
    warning.classList.toggle('hidden', !result.error);
    for (const output of amounts) {
      output.textContent = result.error ? '—' : money.format(result[output.id]) + ' грн';
    }
  }

  people.addEventListener('input', update);
  for (const field of [format, corn, drink]) field.addEventListener('change', update);
  clear.addEventListener('click', () => {
    people.value = people.defaultValue;
    format.selectedIndex = 0;
    corn.checked = drink.checked = false;
    update();
    people.focus();
  });
  window.addEventListener('pageshow', update);
  update();
})();
