import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const sw = await readFile(new URL('../sw.js', import.meta.url), 'utf8');

test('learner application JavaScript parses', () => {
  const match = html.match(/<script>([\\s\\S]*?)<\\/script>/);
  assert.ok(match, 'inline application script exists');
  assert.doesNotThrow(() => new vm.Script(match[1]));
});

test('practice threshold is not represented as demonstrated mastery', () => {
  assert.match(html, /practiceThresholdMet/);
  assert.doesNotMatch(html, /old\\.demonstrated\\s*=|p\\?\\.demonstrated/);
  assert.match(html, /not proof of mastery/i);
  assert.match(html, /not yet assessed/i);
});

test('backup import validates and normalizes before replacing progress', () => {
  assert.match(html, /function validBackup\\(x\\)/);
  assert.match(html, /if\\(!validBackup\\(x\\)\\)throw Error\\(\\);state=normalizeBackup\\(x\\)/);
  assert.match(html, /No existing progress was changed/);
  assert.match(html, /escapeHTML\\(state\\.goal\\)/);
});

test('service worker only caches the app shell and preserves other app caches', () => {
  assert.match(sw, /assetPaths\\.includes\\(url\\.pathname\\)/);
  assert.match(sw, /key\\.startsWith\\('magnus-teachme-'\\)/);
  assert.doesNotMatch(sw, /caches\\.put\\(e\\.request/);
});
