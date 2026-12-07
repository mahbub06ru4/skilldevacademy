// Builds the site and publishes it to <repo root>/korean/ (served by GitHub Pages at /korean/).
// Only that one folder is replaced; nothing else in the repo is touched.
import { execSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const here = import.meta.dirname;
const app = resolve(here, '..');
const target = resolve(app, '../../korean');
if (!target.endsWith('/korean') || target === app) throw new Error('Refusing to deploy: unexpected target ' + target);

execSync('npm run build', { cwd: app, stdio: 'inherit' });
const dist = resolve(app, 'dist');
if (!existsSync(resolve(dist, 'index.html'))) throw new Error('Build produced no index.html');
const html = readFileSync(resolve(dist, 'index.html'), 'utf8');
if (!html.includes('/korean/assets/')) throw new Error('Built index.html does not reference /korean/assets/ (wrong base?)');

rmSync(target, { recursive: true, force: true });
cpSync(dist, target, { recursive: true });
writeFileSync(resolve(target, '.nojekyll'), '');
console.log('Published to', target);
