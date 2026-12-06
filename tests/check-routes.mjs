import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = name => readFileSync(new URL(`../sspa-config/src/${name}`, import.meta.url), 'utf8');
const { imports } = JSON.parse(read('importMap.dev.json'));

for (const device of ['desktop', 'mobile']) {
  const prefix = device === 'desktop' ? 'sv' : 'sv-mobile';
  const routes = [...read(`microfrontend-layout-${device}.html`).matchAll(
    /<route (default|path="[^"]+")>\s*<application name="([^"]+)"><\/application>\s*<\/route>/g,
  )].map(([, route, app]) => [route, app]);
  assert.deepEqual(routes, [
    ['default', 'ng/app'],
    ['path="/markets"', `${prefix}/markets`],
    ['path="/profile"', `${prefix}/profile`],
  ], device);
  for (const [, app] of routes) assert.ok(imports[app], `Missing import for ${app}`);
}
