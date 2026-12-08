const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const source = fs.readFileSync('web/app.js', 'utf8');
const css = fs.readFileSync('web/style.css', 'utf8');
const elements = {};
const context = vm.createContext({
  document: {
    head: { appendChild: element => element },
    createElement: () => ({}),
  },
  $: id => elements[id] ||= {
    value: '',
    style: { setProperty(name, value) { this[name] = value; } },
    textContent: '',
  },
  buildPages() {},
});

vm.runInContext(
  source.slice(source.indexOf('const TRIM_SIZES='), source.indexOf('const kinds=')) +
  source.slice(source.indexOf('function selectedTrim('), source.indexOf('function rng(')) +
  ';globalThis.api={TRIM_SIZES,selectedTrim,trimMetrics,applyTrimSize}', context);

const { TRIM_SIZES, selectedTrim, trimMetrics, applyTrimSize } = context.api;
assert.equal(TRIM_SIZES.length, 17);
for (const size of TRIM_SIZES) {
  elements['trim-size'] ||= { value: '' };
  elements['trim-size'].value = size.key;
  applyTrimSize();
  const metrics = trimMetrics();
  assert.equal(selectedTrim().key, size.key);
  assert.equal(elements.preview.style['--preview-width'], `${size.w}in`);
  assert.equal(metrics['--trim-width'], `${size.w}in`);
  assert.equal(metrics['--trim-height'], `${size.h}in`);
  assert.equal(elements['trim-print-style'].textContent,
    `@media print{@page{size:${size.w}in ${size.h}in;margin:0}}`);
  for (const n of [6, 7, 8, 9]) {
    for (const kind of ['single', 'pair', 'sol', 'sol4']) {
      assert.ok(parseFloat(metrics[`--print-${kind}-${n}`]) > 0);
    }
  }
  console.log(`${size.key}: ${size.w} × ${size.h} in`);
}
assert.ok(css.includes('#preview{width:min(100%,var(--preview-width,680px))}'));
assert.ok(css.includes('.sheet{aspect-ratio:var(--trim-w)/var(--trim-h)}'));
assert.ok(css.includes('width:var(--trim-width)!important;height:var(--trim-height)!important'));
assert.ok(source.includes('@page{size:${trim.w}in ${trim.h}in;margin:0}'));
assert.ok(source.includes('width:${trim.w}in!important;height:${trim.h}in!important'));
console.log('All 17 trim sizes passed.');
