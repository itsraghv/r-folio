const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://www.rachelchen.tech/');
  await page.screenshot({ path: 'rachel.png', fullPage: true });
  await browser.close();
})();
