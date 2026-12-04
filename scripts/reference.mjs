import { chromium } from "playwright";
import fs from "node:fs";
const browser = await chromium.launch({ headless: true, channel: "msedge" });
for (const [name, width, height] of [
  ["desktop", 1440, 900],
  ["mobile", 390, 844],
]) {
  const dir = `.reanimate/jaguar/${name}`;
  fs.mkdirSync(dir, { recursive: true });
  const context = await browser.newContext({
    viewport: { width, height },
    recordVideo: { dir, size: { width, height } },
    isMobile: name === "mobile",
    hasTouch: name === "mobile",
  });
  const page = await context.newPage();
  const log = [];
  try {
    await page.goto("https://www.jaguarracing.com/", {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await page.waitForTimeout(10000);
    await page.screenshot({ path: `${dir}/intro.png` });
    log.push({ time: 10, action: "intro", url: page.url() });
    const enter = page
      .getByRole("link", { name: "Enter website", exact: true })
      .first();
    if (await enter.count()) await enter.click();
    await page.waitForTimeout(7000);
    await page.screenshot({ path: `${dir}/home.png` });
    fs.writeFileSync(
      `${dir}/inspection.json`,
      JSON.stringify(
        await page.evaluate(() => ({
          url: location.href,
          title: document.title,
          text: document.body.innerText,
          animations: document
            .getAnimations()
            .map((a) => ({
              timing: a.effect?.getTiming(),
              keyframes: a.effect?.getKeyframes(),
            })),
          canvases: document.querySelectorAll("canvas").length,
        })),
        null,
        2,
      ),
    );
    for (let i = 0; i < 9; i++) {
      await page.mouse.move(width * 0.2, height * 0.4);
      await page.mouse.move(width * 0.8, height * 0.6, { steps: 15 });
      await page.mouse.wheel(0, height * 0.85);
      await page.waitForTimeout(4000);
      await page.screenshot({ path: `${dir}/scroll-${i}.png` });
      log.push({
        action: "scroll pause sweep",
        ...(await page.evaluate(() => ({
          y: scrollY,
          height: document.body.scrollHeight,
        }))),
      });
    }
    await page.mouse.wheel(0, -height * 2);
    await page.waitForTimeout(2000);
    await page.screenshot({ path: `${dir}/reverse.png` });
  } catch (e) {
    log.push({ error: String(e) });
  }
  fs.writeFileSync(`${dir}/log.json`, JSON.stringify(log, null, 2));
  await context.close();
}
await browser.close();
