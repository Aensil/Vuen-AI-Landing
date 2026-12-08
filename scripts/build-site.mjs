import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const mirrorSource = resolve(root, 'mirror-mirror');
const visualSource = resolve(root, 'visual-data-agent');
// Keep Visual Data Agent code in its own folder, hidden from the published site.
const PUBLISH_VISUAL_DATA_AGENT = false;

await rm(resolve(root, 'dist'), { recursive: true, force: true });

const tscResult = spawnSync(
  resolve(root, 'node_modules/.bin/tsc'),
  ['-p', resolve(visualSource, 'tsconfig.json'), '--noEmit'],
  { stdio: 'inherit' },
);
if (tscResult.status !== 0) process.exit(tscResult.status || 1);

if (PUBLISH_VISUAL_DATA_AGENT) {
  const viteResult = spawnSync(
    resolve(root, 'node_modules/.bin/vite'),
    ['build', '--config', resolve(visualSource, 'vite.config.ts')],
    { cwd: visualSource, stdio: 'inherit' },
  );
  if (viteResult.status !== 0) process.exit(viteResult.status || 1);
}

// Publish Mirror Mirror at /.
await cp(mirrorSource, resolve(root, 'dist'), { recursive: true });
// Preserve the repository's existing GitHub Pages custom domain.
await cp(resolve(root, 'CNAME'), resolve(root, 'dist/CNAME'));

if (PUBLISH_VISUAL_DATA_AGENT) {
  // Keep each product's assets and styles in its own document and URL space.
  const visualRoot = resolve(root, 'dist/visual-data-agent');
  const html = await readFile(resolve(visualRoot, 'index.html'), 'utf8');
  const app = await readFile(resolve(visualSource, 'src/App.tsx'), 'utf8');
  const routes = [...app.matchAll(/<Route\s+path="([^"]+)"/g)]
    .map((match) => match[1]).filter((path) => path !== '*' && path !== '/');
  // Real HTML files make direct navigation and refresh work on static hosting.
  for (const route of routes) {
    const directory = resolve(visualRoot, '.' + route);
    await mkdir(directory, { recursive: true });
    await writeFile(resolve(directory, 'index.html'), html);
  }
  await writeFile(resolve(visualRoot, '404.html'), html);
  for (const file of ['CNAME', 'robots.txt', 'sitemap.xml']) {
    await rm(resolve(visualRoot, file), { force: true });
  }
  console.log(`Combined site built: Mirror Mirror at /; Visual Data Agent at /visual-data-agent/ (${routes.length} deep links).`);
} else {
  await rm(resolve(root, 'dist/product-switcher.css'), { force: true });
  const builtIndex = await readFile(resolve(root, 'dist/index.html'), 'utf8');
  assert.match(builtIndex, /<title[^>]*>Mirror Mirror/, 'dist/index.html must be the Mirror Mirror landing page');
  assert(!builtIndex.includes('product-switcher'), 'dist/index.html must not contain the product switcher');
  assert(!existsSync(resolve(root, 'dist/visual-data-agent')), 'dist/visual-data-agent must not exist when hidden');
  assert(existsSync(resolve(root, 'dist/CNAME')), 'dist/CNAME must be present for GitHub Pages');
  console.log('Site built: Mirror Mirror at / (Visual Data Agent hidden in visual-data-agent/).');
}
