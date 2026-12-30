import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

test('public MAGNUS site is a valid English HTML document', () => {
  assert.match(html, /<!doctype html>/i);
  assert.match(html, /<html lang="en">/i);
  assert.match(html, /<main>/i);
  assert.match(html, /<footer>/i);
});

test('public site does not load unreviewed third-party scripts', () => {
  assert.doesNotMatch(html, /<script[^>]+src=/i);
  const scripts = [...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/gi)];
  for (const match of scripts) assert.doesNotThrow(() => new vm.Script(match[1]));
});

test('public site clearly distinguishes project vision from shipped capability', () => {
  assert.match(html, /active development/i);
  assert.match(html, /not a claim that every feature is currently available/i);
});
