import { cp, mkdir, rm, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');
const manifest = JSON.parse(await readFile(path.join(root, 'pages/manifest.json'), 'utf8'));
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(path.join(root, 'public'), dist, { recursive: true });
await cp(path.join(root, 'index.html'), path.join(dist, 'index.html'));
// Keep the original files for query-based routes and emit static canonical routes.
await cp(path.join(root, 'pages'), path.join(dist, 'pages'), { recursive: true });
for (const [route, file] of Object.entries(manifest)) {
  if (route.includes('?')) continue;
  const destination = path.join(dist, route, 'index.html');
  await mkdir(path.dirname(destination), { recursive: true });
  await cp(path.join(root, 'pages', file), destination);
}
console.log('Production build created in dist/');
