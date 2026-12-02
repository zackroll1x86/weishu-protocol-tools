// 用 Playwright 录制「卫戍协议·规程 精确Ban分析」的自动演示。
// 用法：
//   npm i -D playwright
//   npx playwright install chromium
//   node record_demo.mjs
// 输出：output/demo.webm
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const toolName = '卫戍协议-规程-精确Ban分析.html';
const outDir = path.join(__dirname, 'output');
fs.mkdirSync(outDir, { recursive: true });

const fileUrl = 'file:///' + encodeURI(path.join(__dirname, toolName).replace(/\\/g, '/')) + '#demo';

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1280, height: 720 },
  recordVideo: { dir: outDir, size: { width: 1280, height: 720 } },
});
const page = await context.newPage();
await page.goto(fileUrl, { waitUntil: 'load' });

// 演示脚本在页面内自动运行，这里等它跑完（约 20s）
await page.waitForTimeout(24000);

const video = page.video();
await context.close();
await browser.close();

if (video) {
  const src = await video.path();
  const dst = path.join(outDir, 'demo.webm');
  try { fs.renameSync(src, dst); } catch { /* 已存在或跨盘，保留原路径 */ }
  console.log('录制完成：' + dst);
}
