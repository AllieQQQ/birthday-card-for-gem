import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';

const file = name => new URL(name, import.meta.url);
const read = name => readFileSync(file('src/' + name), 'utf8').replaceAll('\r\n', '\n');
function dataURL(name) {
  const type = name.endsWith('.jpg') ? 'jpeg' : 'png';
  const bytes = readFileSync(file('src/' + name));
  return 'data:image/' + type + ';base64,' + bytes.toString('base64');
}

// Keep the scene modules in the same lexical scope when building the offline page.
const room = [
  'common', 'textiles', 'architecture', 'flowers', 'herbs', 'garland',
  'kitchen', 'study', 'lounge', 'berry-dishes', 'berry-beds', 'feather',
  'perch', 'bed', 'portal', 'fixtures', 'finish'
];
const residents = [
  'duet-menu', 'pet-menu', 'duet-pose', 'duet-walk', 'stature', 'girl', 'bamboo', 'lift',
  'feline-clip', 'coat', 'cats', 'residents', 'gestures', 'paws', 'contacts', 'routes', 'life'
];
const actions = ['explore', 'interaction', 'duet', 'duet-tokens', 'bedtime', 'stargaze', 'pet-route', 'pet-play', 'pet-stars'];
const script = name => read(name + '.js').trimEnd();
const join = names => names.map(script).join('\n');
const parts = {
  cast: join(residents),
  house: 'function makeHouse(T,day,cake){\n' + join(room) + '\n}',
  'inside-card': script('inside-card')
    .replace('  /* cottage controls */', () => join(actions))
    .replace('/* resident update */', () => script('company'))
};
function include(name) {
  const module = parts[name] ?? (name.includes('.') ? read(name) : script(name));
  return module
    .replace('  /* wardrobe outfits */\n', () => read('clothing.js'))
    .replace(/@@(coat|dress)@@/g, (_, key) => dataURL(key + '.png'))
    .replace(/@@([a-z]+\.(?:png|jpg))@@/g, (_, path) => dataURL('art/' + path))
    .replace(/\/\* @include ([\w./-]+) \*\//g, (_, id) => include(id));
}
const html = include('card.html');
assert(!/@@|\/\* @include |\/\* (?:wardrobe outfits|resident update|cottage controls) \*\//.test(html));
for (const [, text] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Script(text);
const output = file('docs/index.html');
if (process.argv.includes('--check')) {
  assert(readFileSync(output, 'utf8') === html, 'Run node build.mjs to update the card.');
} else {
  mkdirSync(file('docs/'), { recursive: true });
  writeFileSync(output, html);
}
console.log('docs/index.html', Buffer.byteLength(html), 'bytes');
