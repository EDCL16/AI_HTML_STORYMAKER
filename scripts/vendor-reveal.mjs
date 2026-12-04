// 把 node_modules/reveal.js 需要的檔案複製到 output/vendor/reveal，連同 git 一起保存。
// 簡報用相對路徑 ../vendor/reveal/ 載入，離線打開或在 GitHub Pages 上都不依賴 CDN。
// 用法：升級 reveal.js（npm install -D reveal.js@<版本>）後執行 npm run vendor:reveal，再 commit。
import { cpSync, mkdirSync, rmSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(repo, 'node_modules', 'reveal.js');
const dest = join(repo, 'output', 'vendor', 'reveal');

rmSync(dest, { recursive: true, force: true });
mkdirSync(join(dest, 'plugin'), { recursive: true });
for (const f of ['reveal.js', 'reveal.css']) cpSync(join(src, 'dist', f), join(dest, f));
cpSync(join(src, 'dist', 'plugin', 'notes.js'), join(dest, 'plugin', 'notes.js'));
cpSync(join(src, 'LICENSE'), join(dest, 'LICENSE'));

const { version } = JSON.parse(readFileSync(join(src, 'package.json'), 'utf8'));
console.log(`reveal.js ${version} → output/vendor/reveal`);
