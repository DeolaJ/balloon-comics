// Source text lives in the solo sections and shared files. Only the lists are generated.
import assert from 'node:assert/strict';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const read = (path) => readFileSync(join(root, path), 'utf8');
const cast = JSON.parse(read('../src/components/Characters/cast.json'));
const [command, done, ...extra] = process.argv.slice(2);
assert(
  !command ||
    (command === '--check' && !done) ||
    (command === 'done' && /^\d{3}$/.test(done) && !extra.length),
  'Usage: node scripts/queue.mjs [--check | done NNN]'
);

const strips = [];
const archived = existsSync(join(root, 'archive')) ? readdirSync(join(root, 'archive')) : [];
const ids = new Set(archived.map((file) => file.slice(0, 3)));

function add(path, body, people) {
  assert.equal(body.match(/^#{1,2} \d{3}\. /gm)?.length, 1, 'Check heading in ' + path);
  const heading = body.match(/^#{1,2} (\d{3})\. (.+)\n\n\*\*(\d+) seconds\*\* · (.+)$/m);
  assert(heading && people.length, 'Missing script header or cast in ' + path);
  const [, id, title, seconds, names] = heading;
  assert(!ids.has(id), 'Duplicate or retired strip ' + id);
  ids.add(id);
  const shared = people.length > 1;
  const expected = people.map((p) => (shared ? '[' + p.name + '](../' + p.slug + '.md)' : p.name));
  assert.equal(names, expected.join(' + '), 'Check cast in ' + path);
  if (shared) {
    assert.equal(path, 'shared/' + id + '-' + people.map((p) => p.slug).join('-and-') + '.md');
  }
  let time = 0;
  let panel = 0;
  for (const [, n, start, end] of body.matchAll(/^(\d+)\. \*\*(\d+)–(\d+)s\*\* .+/gm)) {
    panel += 1;
    assert(+n === panel && +start === time && +end > time, 'Check timing in ' + title);
    time = +end;
  }
  assert(time >= 10 && time <= 15 && time === +seconds, 'Check duration in ' + title);
  const fragment = title
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replaceAll(' ', '-');
  const anchor = `#${id}-${fragment}`;
  strips.push({
    id,
    title,
    seconds,
    people,
    path,
    body,
    shared,
    url: shared ? path : path + anchor,
  });
}

for (const person of cast) {
  const path = person.slug + '.md';
  const sections = read(path).split(/(?=^## \d{3}\. )/m);
  for (const section of sections.slice(1)) add(path, section.trim(), [person]);
}
for (const file of readdirSync(join(root, 'shared')).filter((f) => f.endsWith('.md'))) {
  const body = read('shared/' + file).trim();
  const credits = body.split('\n')[2] ?? '';
  const people = [...credits.matchAll(/\]\(\.\.\/([a-z-]+)\.md\)/g)].map(([, slug]) =>
    cast.find((p) => p.slug === slug)
  );
  assert(
    people.length > 1 && people.every(Boolean) && new Set(people).size === people.length,
    file
  );
  add('shared/' + file, body, people);
}

const finished = strips.find((s) => s.id === done);
assert(!done || finished, 'No active strip numbered ' + done);
const active = strips.filter((s) => s !== finished).sort((a, b) => a.id.localeCompare(b.id));
const edits = new Map();
const link = (p) => `[${p.name}](${p.slug}.md)`;

function update(path, rows) {
  const original = read(path);
  const marker = /<!-- list -->[\s\S]*?<!-- \/list -->/;
  assert(marker.test(original), 'Missing index in ' + path);
  let text = original.replace(marker, () =>
    ['<!-- list -->', '', ...rows, '', '<!-- /list -->'].join('\n')
  );
  if (finished?.path === path) text = text.replace(finished.body, '').trimEnd() + '\n';
  if (text !== original) edits.set(path, text);
}

for (const person of cast) {
  const rows = active
    .filter((s) => s.people.includes(person))
    .map((s, i) => {
      const others = s.people.filter((p) => p !== person).map(link);
      const role = others.length ? 'with ' + others.join(', ') : 'solo';
      return `${i + 1}. **${s.id}** [${s.title}](${s.url}) · ${role} · ${s.seconds}s`;
    });
  update(person.slug + '.md', rows.length ? rows : ['No active strips.']);
}
update('README.md', [
  '| No. | Strip | Cast | Time |',
  '| --- | --- | --- | --- |',
  ...active.map(
    (s) => `| ${s.id} | [${s.title}](${s.url}) | ${s.people.map(link).join(', ')} | ${s.seconds}s |`
  ),
]);

if (command === '--check') {
  assert(!edits.size, 'Stale indexes. Run node scripts/queue.mjs');
} else {
  if (finished) {
    const { id, shared, path, body, people } = finished;
    mkdirSync(join(root, 'archive'), { recursive: true });
    const name = shared ? path.slice('shared/'.length) : id + '-' + path;
    const destination = join(root, 'archive', name);
    if (shared) {
      renameSync(join(root, path), destination);
    } else {
      const who = people[0].name;
      const copy = body.slice(1).replace('· ' + who, '· [' + who + '](../' + path + ')');
      writeFileSync(destination, copy + '\n', { flag: 'wx' });
    }
  }
  for (const [path, text] of edits) writeFileSync(join(root, path), text);
}
console.log(active.length + ' active strips across ' + cast.length + ' characters.');
