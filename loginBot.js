const { chromium, firefox } = require('playwright');

async function runLoginBot({ username, password, url, browser, detect }) {
  const executablePath = browser === 'chrome'
    ? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
    : browser === 'firefox'
      ? 'C:/Program Files/Mozilla Firefox/firefox.exe'
      : undefined;

  const browserType = browser === 'firefox' ? firefox : chromium;
  const b = await browserType.launch({
    headless: false,
    executablePath
  });
  const page = await b.newPage();
  await page.goto(url);
  
  // Delay 2 giây sau khi load trang
  await page.waitForTimeout(2000);

  let usernameSelector = 'input[type="email"], input[name*=user], input[name*=email], input[name*=account], input[id*=user], input[id*=email], input[id*=account]';
  let passwordSelector = 'input[type="password"]';
  let submitSelector = 'button[type="submit"], input[type="submit"], button[name*=login]';

  const userEl = await page.$(usernameSelector);
  const passEl = await page.$(passwordSelector);
  const submitEl = await page.$(submitSelector);

  if (userEl && passEl) {
    await userEl.fill(username);
    await passEl.fill(password);
    if (submitEl) await submitEl.click();
  } else {
    console.log("Unable to detect login form.");
  }
}

module.exports = { runLoginBot };