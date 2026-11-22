export default async function run(page, ui) {
  await page.locator('select').first().selectOption('javascript');
  await page.waitForTimeout(400);
  await page.locator('button', { hasText: 'Template Greeting' }).first().click();
  await page.waitForTimeout(600);
  await page.evaluate(() => {
    const t = document.querySelector('textarea');
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
    setter.call(t, 'function greet(name) {\n  return `Hello, ${name}!`;\n}');
    t.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.waitForTimeout(200);
  const btnTexts = await page.evaluate(() => [...document.querySelectorAll('button')].map(b => b.innerText.trim()).filter(Boolean));
  await page.evaluate(() => { [...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Submit solution')?.click(); });
  await page.waitForTimeout(1000);
  await page.waitForTimeout(1500);
  const body = await page.evaluate(() => document.body.innerText);
  const m = body.match(/(\d+)\s*of\s*(\d+)\s*tests?(\s+passed)?/i) || body.match(/(\d+)\s*\/\s*(\d+)/);
  return { resultIdx: (() => { const i = body.indexOf('TC'); return i < 0 ? body.slice(0, 900) : body.slice(i, i + 700); })(), match: m ? m[0] : null };
}
// then submit
