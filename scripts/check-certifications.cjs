/** Exercise filtering and progressive badge previews without third-party dependencies. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const script = fs.readFileSync(path.join(__dirname, '../js/certifications.js'), 'utf8');

class Element {
  constructor(properties = {}) {
    Object.assign(this, { hidden: false, value: 'all', dataset: {}, events: new Map() }, properties);
  }
  addEventListener(type, callback) { this.events.set(type, callback); }
  emit(type, properties = {}) {
    const event = { button: 0, target: this, prevented: false, preventDefault() { this.prevented = true; }, ...properties };
    this.events.get(type)?.(event);
    return event;
  }
  removeAttribute(name) { delete this[name]; }
}

function setup({ modalSupported = true, filtersPresent = true } = {}) {
  const cards = [new Element({ dataset: { domain: 'network', documentType: 'badge' } }), new Element({ dataset: { domain: 'network', documentType: 'badge' } })];
  const domain = new Element();
  const type = new Element();
  const empty = new Element();
  const filters = new Element({ hidden: true });
  const title = new Element();
  const image = new Element();
  const close = new Element();
  const dialog = new Element({ open: false });
  const locked = new Set();
  if (modalSupported) dialog.showModal = () => { dialog.open = true; };
  dialog.close = () => { dialog.open = false; dialog.emit('close'); };
  dialog.getBoundingClientRect = () => ({ left: 20, right: 400, top: 20, bottom: 400 });
  dialog.querySelector = () => close;
  const link = new Element({ href: 'https://portfolio.test/assets/badge.webp', dataset: { title: 'A course badge' } });
  const selectors = new Map([
    ['#credential-domain', domain], ['#credential-type', type], ['#credential-empty', empty],
    ['[data-credential-filters]', filters], ['#credential-dialog', dialog],
    ['#credential-dialog-title', title], ['#credential-full', image],
  ]);
  if (!filtersPresent) {
    ['#credential-domain', '#credential-type', '#credential-empty', '[data-credential-filters]'].forEach(selector => selectors.delete(selector));
  }
  const document = {
    querySelector: (selector) => selectors.get(selector),
    querySelectorAll: (selector) => selector === '.credential-card' ? cards : [link],
    body: { classList: { add: value => locked.add(value), remove: value => locked.delete(value) } },
  };
  vm.runInNewContext(script, { document });
  return { cards, domain, type, empty, filters, title, image, close, dialog, link, locked };
}

const page = setup();
assert.equal(page.filters.hidden, false);
assert.ok(page.cards.every(card => !card.hidden));
assert.equal(page.empty.hidden, true);
page.domain.value = 'development';
page.domain.emit('change');
assert.ok(page.cards.every(card => card.hidden));
assert.equal(page.empty.hidden, false);
page.domain.value = 'all';
page.type.value = 'attestation';
page.type.emit('change');
assert.ok(page.cards.every(card => card.hidden));
page.type.value = 'badge';
page.type.emit('change');
assert.ok(page.cards.every(card => !card.hidden));
assert.equal(page.empty.hidden, true);

assert.equal(page.link.emit('click', { ctrlKey: true }).prevented, false);
assert.equal(page.dialog.open, false);
assert.equal(page.link.emit('click').prevented, true);
assert.equal(page.dialog.open, true);
assert.equal(page.title.textContent, 'A course badge');
assert.equal(page.image.src, page.link.href);
assert.ok(page.locked.has('credential-modal-open'));
page.dialog.emit('click', { clientX: 100, clientY: 100 });
assert.equal(page.dialog.open, true, 'Clicking the dialog content must not close it');
page.dialog.emit('click', { clientX: 5, clientY: 5 });
assert.equal(page.dialog.open, false);
assert.equal(page.image.src, undefined);
assert.equal(page.locked.size, 0);
page.link.emit('click');
page.close.emit('click');
assert.equal(page.dialog.open, false);
assert.equal(page.locked.size, 0);
// The browser's Escape action emits the same native close event.
page.link.emit('click');
page.dialog.close();
assert.equal(page.image.src, undefined);
assert.equal(page.locked.size, 0);

// The homepage has previews without the dedicated gallery's filters.
const homepage = setup({ filtersPresent: false });
assert.equal(homepage.link.emit('click').prevented, true);
assert.equal(homepage.dialog.open, true);
homepage.close.emit('click');
assert.equal(homepage.locked.size, 0);

const fallback = setup({ modalSupported: false });
assert.equal(fallback.link.emit('click').prevented, false, 'Unsupported dialogs retain normal image navigation');
assert.equal(fallback.filters.hidden, false, 'Filtering does not depend on dialog support');
console.log('OK: credential filters, empty states, badge previews, close cleanup and normal-link fallback.');
