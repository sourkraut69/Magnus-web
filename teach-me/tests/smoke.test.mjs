import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const sw = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
const deploy = await readFile(new URL('../../.github/workflows/deploy.yml', import.meta.url), 'utf8');

function functionSource(name, nextName) {
  const start = html.indexOf('function ' + name + '(');
  const end = html.indexOf('\nfunction ' + nextName + '(', start);
  assert.ok(start >= 0 && end > start, 'function source found: ' + name);
  return html.slice(start, end);
}

test('learner application JavaScript parses', () => {
  const match = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(match, 'inline application script exists');
  assert.doesNotThrow(() => new vm.Script(match[1]));
});

test('practice threshold is not represented as demonstrated mastery', () => {
  assert.match(html, /practiceThresholdMet/);
  assert.doesNotMatch(html, /old\.demonstrated\s*=|p\?\.demonstrated/);
  assert.match(html, /not proof of mastery/i);
  assert.match(html, /not yet assessed/i);
  assert.match(html, /explanation not assessed/i);
});

test('backup validation rejects malformed and unexpected imported values', () => {
  const helpers = [
    functionSource('fresh', 'validBackup'),
    functionSource('validBackup', 'normalizeBackup'),
    functionSource('normalizeBackup', 'load'),
    functionSource('escapeHTML', 'show')
  ].join('\n') + '\n({validBackup, normalizeBackup, escapeHTML})';
  const { validBackup, normalizeBackup, escapeHTML } = vm.runInNewContext(helpers);
  const good = {
    version: 1, learner: 'Ada', goal: 'fractions', diagnostic: null,
    updatedAt: '2026-12-29T12:00:00.000Z',
    lessons: { equiv: { attempts: 1, best: 4, lastScore: 4, demonstrated: true } }
  };
  assert.equal(validBackup(good), true);
  assert.equal(validBackup({ ...good, goal: '<img src=x onerror=1>' }), false);
  assert.equal(validBackup({ ...good, lessons: { injected: { attempts: 1, best: 5 } } }), false);
  assert.equal(validBackup({ ...good, lessons: { equiv: { attempts: -1, best: 5 } } }), false);
  assert.equal(validBackup({ ...good, lessons: { equiv: { attempts: 1, best: 5, explanation: 'x'.repeat(301) } } }), false);
  const normalized = normalizeBackup(good);
  assert.equal(normalized.lessons.equiv.practiceThresholdMet, true);
  assert.equal('demonstrated' in normalized.lessons.equiv, false);
  assert.equal(escapeHTML('<img src=x>'), '&lt;img src=x&gt;');
});

test('lesson bank has five structurally valid questions in each starter lesson', () => {
  const source = html.slice(html.indexOf('const lessons=['), html.indexOf('\nconst diagnostic'));
  const lessons = vm.runInNewContext(source + '\nlessons;');
  assert.equal(lessons.length, 3);
  for (const lesson of lessons) {
    assert.equal(lesson.questions.length, 5);
    for (const question of lesson.questions) {
      assert.equal(question.length, 4);
      assert.ok(Number.isInteger(question[2]));
      assert.ok(question[2] >= 0 && question[2] < question[1].length);
    }
  }
});

test('service worker only caches the app shell and preserves other app caches', () => {
  assert.match(sw, /assetPaths\.includes\(url\.pathname\)/);
  assert.match(sw, /key\.startsWith\('magnus-teachme-'\)/);
  assert.doesNotMatch(sw, /caches\.put\(e\.request/);
});

test('public Pages deployment is restricted to main with job-scoped permissions', () => {
  assert.ok(deploy.includes("if: github.ref == 'refs/heads/main'"));
  assert.ok(deploy.includes("permissions:\n      contents: read\n      pages: write\n      id-token: write"));
});
