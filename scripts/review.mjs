import { chromium } from "playwright";
import fs from "node:fs";
const browser = await chromium.launch({ channel: "msedge", headless: true });
for (const prefix of ["1440-", "1280-", "768-", "390-", "demo-"]) {
  const files = fs
    .readdirSync(".qa")
    .filter((f) => f.startsWith(prefix) && f.endsWith(".png"));
  const p = await browser.newPage({ viewport: { width: 1800, height: 1400 } });
  await p.setContent(
    `<html><body style="margin:0;background:#dadacf;font:14px Arial;display:grid;grid-template-columns:repeat(5,1fr);gap:10px">${files.map((f) => `<div><b>${f}</b><img style="width:100%;height:620px;object-fit:contain;object-position:top;background:white" src="data:image/png;base64,${fs.readFileSync(".qa/" + f).toString("base64")}"/></div>`).join("")}</body></html>`,
  );
  await p.screenshot({ path: `.qa/sheet-${prefix}.png`, fullPage: true });
  await p.close();
}
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  recordVideo: { dir: ".qa/motion", size: { width: 1440, height: 900 } },
});
const page = await context.newPage();
await page.goto("http://127.0.0.1:3107");
await page.waitForTimeout(2500);
await page.screenshot({ path: ".qa/hero-desktop.png" });
await page.getByRole("button", { name: "Open navigation menu" }).click();
await page.screenshot({ path: ".qa/menu.png" });
await page.keyboard.press("Escape");
for (let i = 0; i < 7; i++) {
  await page.mouse.wheel(0, 720);
  await page.waitForTimeout(1000);
}
await context.close();
const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
await m.goto("http://127.0.0.1:3107");
await m.waitForTimeout(2300);
await m.screenshot({ path: ".qa/hero-mobile.png" });
await browser.close();
