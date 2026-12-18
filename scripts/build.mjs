// Membangun folder dist/ siap deploy: HTML + Tailwind (terkompilasi) + Lucide lokal + PWA.
import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync, existsSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });

for (const f of ['index.html', 'manifest.webmanifest', 'sw.js']) cpSync(f, `dist/${f}`);
cpSync('icons', 'dist/icons', { recursive: true });

const lucide = 'node_modules/lucide/dist/umd/lucide.min.js';
if (!existsSync(lucide)) throw new Error('Jalankan "npm install" dulu.');
cpSync(lucide, 'dist/lucide.min.js');

execSync('npx tailwindcss -i ./src/input.css -o ./dist/tailwind.css --minify', { stdio: 'inherit' });
// Matikan Jekyll di GitHub Pages
import('node:fs').then(({ writeFileSync }) => writeFileSync('dist/.nojekyll', ''));
console.log('\nBuild selesai -> dist/');
