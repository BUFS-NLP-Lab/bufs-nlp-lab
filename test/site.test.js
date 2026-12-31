import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { collections, parseCollection } from '../js/data.js';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const data = Object.fromEntries(collections.map(key =>
  [key, parseCollection(key, JSON.parse(read('data/' + key + '.json')))]
));
const { publications, projects, members, alumni, news, gallery } = data;

test('Publication IDs, profile references and news destinations are valid', () => {
  const ids = new Set(publications.map(p => p.id));
  const targets = new Set([
    'home', 'professor', 'members', 'alumni', 'gallery', 'contact', 'publications', 'projects',
    ...publications.flatMap(p => ['publications/' + p.id, 'publications/' + p.year]),
    ...projects.map(p => 'projects/' + p.id)
  ]);
  for (const member of [...members, ...alumni]) {
    for (const id of member.papers) assert.ok(ids.has(id), 'Unknown paper ' + id);
  }
  for (const story of news) {
    if (story.target) assert.ok(targets.has(story.target), 'Unknown news target ' + story.target);
  }
  for (const [, target] of read('js/main.js').matchAll(/go\('((?:publications|projects)\/[a-z0-9-]+)'\s*,/g)) {
    assert.ok(targets.has(target), 'Unknown research link ' + target);
  }
});

test('All local photographs, typefaces and site files exist', () => {
  const files = ['.nojekyll', 'index.html', 'js/data.js', 'js/main.js', 'css/style.css',
    'images/bufs-mark.png', 'images/campus.webp',
    ...[...members, ...alumni].map(m => m.photo).filter(Boolean), ...gallery.map(p => p.src)];
  for (const [, path] of read('css/style.css').matchAll(/url\("\.\.\/([^"]+)"\)/g)) files.push(path);
  for (const path of files) assert.ok(existsSync(new URL(path, root)), 'Missing ' + path);
});

test('New papers are sorted by year and work with a single title and author list', () => {
  const article = { id: 'demo', year: 2025, type: 'conference', venue: 'HCLT',
    title: 'Example', authors: ['Example Author'] };
  const rows = parseCollection('publications', [article, { ...article, id: 'next', year: 2026 }]);
  assert.deepEqual(rows.map(p => p.year), [2026, 2025]);
  assert.deepEqual(rows[1].name, ['Example', 'Example']);
  assert.deepEqual(rows[1].names[0], rows[1].names[1]);
  assert.throws(() => parseCollection('publications', [article, article]), /Duplicate ID/);
  assert.throws(() => parseCollection('publications', [{ ...article, url: 'data:,example' }]));
});

test('New profiles and gallery entries work without changing templates', () => {
  const person = { name_en: 'Sample', name_ko: '예시', position: 'Student', photo: 'member.png' };
  for (const key of ['members', 'alumni']) {
    const [profile] = parseCollection(key, [person]);
    assert.deepEqual(profile.name, ['Sample', '예시']);
    assert.deepEqual(profile.papers, []);
    assert.equal(profile.photo, './images/members/member.png');
  }
  const [photo] = parseCollection('gallery', [{ file: 'lab.jpg', caption: 'Lab day' }]);
  assert.equal(photo.src, './images/gallery/lab.jpg');
  assert.throws(() => parseCollection('gallery', [{ file: '../lab.jpg', caption: 'Lab day' }]));
});

test('An invalid row leaves valid rows available in the browser', () => {
  const issues = [];
  const rows = parseCollection('members', [{}, { name: '<Test>', position: 'Student' }], e => issues.push(e));
  assert.equal(issues.length, 1);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].name[0], '&lt;Test&gt;');
});

test('Profile interests support translated, shared and omitted topics', () => {
  const person = { name: 'Sample', position: 'Student' };
  for (const key of ['members', 'alumni']) {
    const [bilingual, shared, empty, single] = parseCollection(key, [
      { ...person, interests_en: ['Vision & language', 'Dialogue'], interests_ko: ['시각과 언어', '대화'] },
      { ...person, interests: ['NLP', '<AI>'] },
      person,
      { ...person, interests_ko: ['대화'] }
    ]);
    assert.deepEqual(bilingual.interests, [['Vision &amp; language', '시각과 언어'], ['Dialogue', '대화']]);
    assert.deepEqual(shared.interests, [['NLP', 'NLP'], ['&lt;AI&gt;', '&lt;AI&gt;']]);
    assert.deepEqual(empty.interests, []);
    assert.deepEqual(single.interests, [['대화', '대화']]);
    assert.throws(() => parseCollection(key, [{ ...person, interests: [' '] }]), /non-empty/);
    assert.throws(() => parseCollection(key, [
      { ...person, interests_en: ['NLP'], interests_ko: ['대화', '번역'] }
    ]), /Match each/);
  }
});

test('Every content file has a valid copyable example in the editing guide', () => {
  const guide = read('README.md');
  for (const key of collections) {
    const section = guide.split(`<a id="${key}"></a>`)[1]?.split('<a id=')[0];
    const sample = section?.match(/\x60{3}json\n([\s\S]+?)\n\x60{3}/);
    assert.ok(sample, 'Missing example for ' + key);
    assert.equal(parseCollection(key, [JSON.parse(sample[1])]).length, 1);
  }
});
