import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://127.0.0.1:3107/#market");
await page.reload();
await page.getByRole("button", { name: "Dairy", exact: true }).click();
assert.equal(await page.locator(".product-card").count(), 2);
await page.getByRole("button", { name: "All", exact: true }).click();
await page.getByRole("button", { name: /Fresh field tomatoes/ }).click();
await page.screenshot({ path: ".qa/product-details.png", fullPage: true });
await page.getByRole("button", { name: /Add to demo basket/ }).click();
await page.getByRole("button", { name: /Open cart/ }).click();
for (const [name, total] of [
  ["Direct producer pickup", 84],
  ["Collective home delivery", 139],
  ["Doorstep delivery", 184],
]) {
  await page.getByRole("button", { name: new RegExp(name) }).click();
  assert.match(
    await page.locator(".total").innerText(),
    new RegExp(String(total)),
  );
}
await page.getByRole("button", { name: "Open navigation menu" }).click();
await page.keyboard.press("Shift+Tab");
assert.equal(
  await page.evaluate(() => document.activeElement?.textContent),
  "Guided judge demo",
);
await page.keyboard.press("Escape");
assert.equal(await page.getByRole("dialog").count(), 0);
await page.goto("http://127.0.0.1:3107/#groups");
await page.reload();
const label = await page.locator(".map-label").boundingBox();
assert.ok(label.width < 300);
await page.screenshot({ path: ".qa/groups-final.png", fullPage: true });
await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://127.0.0.1:3107");
await page.reload();
await page.waitForTimeout(2200);
assert.equal(
  await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
  false,
);
await page.screenshot({ path: ".qa/hero-mobile.png" });
await browser.close();
console.log(
  "PASS: catalogue filter, all three checkout totals, menu keyboard containment/Escape, map label and mobile hero.",
);
