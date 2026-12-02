/**
 * Renders dev/brand/icon.svg into logo.png (128x128, module root) and icon-512.png.
 *   node dev/brand/make_icons.js
 * Dev tool, not shipped.
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('C:/Users/rytis/AppData/Roaming/npm/node_modules/@playwright/mcp/node_modules/playwright');

function findChrome() {
  const root = path.join(process.env.LOCALAPPDATA, 'ms-playwright');
  return fs.readdirSync(root).filter((d) => d.startsWith('chromium')).sort().reverse()
    .flatMap((d) => [path.join(root, d, 'chrome-win', 'chrome.exe'), path.join(root, d, 'chrome-headless-shell-win64', 'chrome-headless-shell.exe')])
    .find((p) => fs.existsSync(p));
}

const brand = __dirname;
const svg = fs.readFileSync(path.join(brand, 'icon.svg'), 'utf8');
(async () => {
  const browser = await chromium.launch({ executablePath: findChrome() });
  const page = await browser.newPage();
  for (const [size, file] of [[128, path.join(brand, '..', '..', 'logo.png')], [512, path.join(brand, 'icon-512.png')]]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<html><body style="margin:0;background:transparent">${svg.replace('width="1024" height="1024"', `width="${size}" height="${size}"`)}</body></html>`);
    await page.screenshot({ path: file, omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
    console.log(path.basename(file), size);
  }
  await browser.close();
})();
