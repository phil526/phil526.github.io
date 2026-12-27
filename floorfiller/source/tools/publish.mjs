// Copies the Vite build (in /tmp/ffdist) into floorfiller/, next to this source folder, the way the arcade serves it.
import { cpSync, rmSync, existsSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const src = '/tmp/ffdist';
for (const f of ['index.html', 'assets', 'plates', 'crowd', 'fsb.js']) { const p = join(root, f); if (existsSync(p)) rmSync(p, { recursive: true }); }
for (const f of readdirSync(src)) cpSync(join(src, f), join(root, f), { recursive: true });
console.log('published to', root);
