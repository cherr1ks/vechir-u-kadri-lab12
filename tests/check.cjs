const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
assert.equal(html.match(/<h1\b/g)?.length, 1);
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
assert.equal(ids.length, new Set(ids).size);
for (const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert(ids.includes(id), id);
for (const [,url] of html.matchAll(/(?:src|href|poster)="([^"]+)"/g)) {
  if (!/^(#|https:|mailto:|tel:)/.test(url)) assert(fs.existsSync(url), url);
}
for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) assert(tag.includes('alt='), tag);

// Run the widget with a minimal DOM and dispatch the same events as the browser.
const fields = {};
for (const id of ids) fields[id] = {
  id, classList: {toggle() {}}, setAttribute() {},
  addEventListener(event, callback) { this[event] = callback; },
  focus() {}
};
global.document = {querySelector: () => ({querySelector: key => fields[key.slice(1)]})};
global.window = {addEventListener() {}};
fields.format.value = '3D';
fields.people.value = '3';
fields.corn.checked = fields.drink.checked = true;
require('../assets/js/widget.js');
const total = () => fields.total.textContent.replace(/\s/g, '');
assert.equal(total(), '1020грн');
for (const raw of ['', '-5', '0', '2.5', '13', '1e1', 'abc']) {
  fields.people.value = raw;
  fields.people.input();
  assert.equal(total(), '—');
  assert(fields.warning.textContent);
}
fields.people.value = '12';
fields.format.value = 'IMAX';
fields.format.change();
assert.equal(total(), '4800грн');
console.log('HTML, local assets and budget checks passed.');
