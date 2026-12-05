// 檢查 reveal.js 簡報：
//   1. 有沒有內容超出 1600×900 畫布（超出的部分會被裁掉、看不到）
//   2. 每頁截圖存到 output/<主題>/shots/<頁碼>.png（不進 git），用來逐頁看版面
// 用法：npx playwright install chromium（第一次）→ npm run check
//       只檢查部分簡報：npm run check -- <主題資料夾> ...
//       只重拍部分頁面：npm run check -- <主題資料夾> --slides 2,5,7-9
//       夜晚模式：加上 --dark，截圖存到 output/<主題>/shots/dark/
// 有頁面超出時列出頁碼、標題與超出的像素，並以結束碼 1 結束。
import { readdirSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'output');

const args = process.argv.slice(2);
const dark = args.includes('--dark');
if (dark) args.splice(args.indexOf('--dark'), 1);
const at = args.indexOf('--slides');
let pick = null; // 要檢查的頁碼（從 1 開始）；null 代表全部
if (at >= 0) {
  pick = new Set();
  for (const part of (args[at + 1] ?? '').split(',').filter(Boolean)) {
    const [a, b = a] = part.split('-').map(Number);
    for (let n = a; n <= b; n++) pick.add(n);
  }
  args.splice(at, 2);
}
const dirs = readdirSync(root).filter(
  (d) => existsSync(join(root, d, 'slides.html')) && (!args.length || args.includes(d)),
);

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1600, height: 900 },
  colorScheme: dark ? 'dark' : 'light',
});
let failed = 0;

for (const dir of dirs) {
  await page.goto(pathToFileURL(join(root, dir, 'slides.html')).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500); // KaTeX 在 load 事件後排版
  if (!(await page.evaluate(() => typeof window.Reveal?.getTotalSlides === 'function'))) {
    console.log(`${dir}: 舊版範本，略過`);
    continue;
  }
  await page.addStyleTag({
    content:
      '* { transition: none !important; animation: none !important } #hud, .edge-nav, #notes-panel, .reveal .progress { display: none !important }',
  });
  await page.evaluate(() => Reveal.configure({ transition: 'none' }));

  const shots = join(root, dir, 'shots', ...(dark ? ['dark'] : []));
  if (!pick) rmSync(shots, { recursive: true, force: true });
  mkdirSync(shots, { recursive: true });

  const total = await page.evaluate(() => Reveal.getTotalSlides());
  const problems = [];
  for (let n = 1; n <= total; n++) {
    if (pick && !pick.has(n)) continue;
    const { title, over } = await page.evaluate(async (k) => {
      Reveal.slide(k, 0, 999); // 跳到第 k 頁並顯示全部 fragment
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const s = Reveal.getSlides()[k];
      const box = s.getBoundingClientRect();
      const cs = getComputedStyle(s);
      const scale = box.width / s.offsetWidth || 1;
      const inner = {
        top: box.top + parseFloat(cs.paddingTop) * scale,
        bottom: box.bottom - parseFloat(cs.paddingBottom) * scale,
        left: box.left + parseFloat(cs.paddingLeft) * scale,
        right: box.right - parseFloat(cs.paddingRight) * scale,
      };
      let over = 0;
      for (const el of s.querySelectorAll('*')) {
        // SVG 內部元素會被 SVG 本身裁切（例如 KaTeX 根號的超寬 path），只量 SVG 外框
        if (el.closest('aside.notes') || el.ownerSVGElement) continue;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        over = Math.max(
          over,
          inner.top - r.top,
          r.bottom - inner.bottom,
          inner.left - r.left,
          r.right - inner.right,
        );
      }
      return {
        title: s.querySelector('h1, h2')?.textContent.trim() ?? '',
        over: Math.round(over / scale),
      };
    }, n - 1);
    const file = `${String(n).padStart(2, '0')}.png`;
    await page.screenshot({ path: join(shots, file) });
    if (over > 2) problems.push(`  第 ${n} 頁「${title}」超出 ${over}px（${file}）`);
  }

  const range = pick ? `第 ${[...pick].filter((n) => n <= total).join('、')} 頁` : `${total} 頁`;
  if (problems.length) {
    failed++;
    console.log(`${dir}: ${problems.length} 頁超出畫布`);
    problems.forEach((p) => console.log(p));
  } else console.log(`${dir}: ${range}都在畫布內`);
  console.log(`  截圖：output/${dir}/shots/${dark ? 'dark/' : ''}`);
}

await browser.close();
process.exit(failed ? 1 : 0);
