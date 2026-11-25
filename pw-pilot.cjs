const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('http://localhost:55529/mathfunda/pilot.html', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(1000);
  const title = await page.title();
  const q = await page.evaluate(() => document.querySelector('#question')?.innerText?.slice(0,80));
  console.log('TITLE:', title);
  console.log('Q:', q);
  // fill answer and save
  await page.fill('#answer', 'test answer');
  await page.click('#save');
  await page.waitForTimeout(500);
  // reload to test persistence
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  const val = await page.evaluate(() => document.querySelector('#answer')?.value);
  console.log('After reload answer:', val);
  await browser.close();
  console.log('DONE');
})();