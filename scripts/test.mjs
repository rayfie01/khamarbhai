import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
fs.mkdirSync(".qa", { recursive: true });
const browser = await chromium.launch({ channel: "msedge", headless: true });
const results = [];
const errors = [];
for (const [width, height] of [
  [1440, 900],
  [1280, 800],
  [768, 1024],
  [390, 844],
]) {
  const context = await browser.newContext({
    viewport: { width, height },
    recordVideo: { dir: ".qa/video", size: { width, height } },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("http://127.0.0.1:3107");
  await page.waitForTimeout(2000);
  for (const route of [
    "home",
    "market",
    "producer",
    "partner",
    "admin",
    "demo",
    "groups",
    "match",
    "impact",
    "orders",
  ]) {
    await page.goto(`http://127.0.0.1:3107/#${route}`);
    await page.reload();
    await page.waitForTimeout(route === "home" ? 2200 : 450);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth + 1,
    );
    results.push({ width, route, overflow });
    assert.equal(overflow, false, `${width} ${route} overflow`);
    await page.screenshot({
      path: `.qa/${width}-${route}.png`,
      fullPage: true,
    });
  }
  if (width === 1440) {
    await page.goto("http://127.0.0.1:3107/#market");
    await page.reload();
    await page.getByRole("button", { name: /Fresh field tomatoes/ }).click();
    await page.getByRole("button", { name: /Add to demo basket/ }).click();
    await page.getByRole("button", { name: /Open cart/ }).click();
    await page.getByRole("button", { name: /Direct producer pickup/ }).click();
    assert.match(await page.locator(".breakdown .total").innerText(), /84/);
    await page.screenshot({ path: ".qa/checkout.png", fullPage: true });
    await page
      .getByRole("button", { name: "Confirm simulated order", exact: true })
      .click();
    assert.ok(
      await page
        .getByRole("heading", { name: "Simulated order confirmed." })
        .isVisible(),
    );
    await page.goto("http://127.0.0.1:3107/#producer");
    await page.reload();
    await page
      .getByRole("button", { name: "Voice listing", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Simulate Bangla voice listing" })
      .click();
    await page
      .getByRole("button", { name: "Confirm listing preview" })
      .waitFor();
    await page.getByRole("button", { name: "Confirm listing preview" }).click();
    assert.ok(await page.getByRole("status").isVisible());
    await page.screenshot({ path: ".qa/voice.png", fullPage: true });
    await page.goto("http://127.0.0.1:3107/#groups");
    await page.reload();
    await page.getByRole("button", { name: /Buy together/ }).click();
    assert.match(
      await page.locator(".collective").innerText(),
      /85 of 250 kg reserved/,
    );
    await page.getByRole("button", { name: /Leave purchase group/ }).click();
    await page.goto("http://127.0.0.1:3107/#demo");
    await page.reload();
    for (let i = 0; i < 14; i++) {
      assert.ok(
        await page
          .getByRole("heading", { name: demoHeading(i), exact: true })
          .isVisible(),
      );
      await page.screenshot({ path: `.qa/demo-${i}.png`, fullPage: true });
      if (i < 13)
        await page
          .getByRole("button", { name: "Next chapter", exact: true })
          .click();
    }
  }
  await context.close();
}
assert.deepEqual(errors, []);
fs.writeFileSync(
  ".qa/results.json",
  JSON.stringify(
    {
      results,
      errors,
      checks: [
        "responsive routes",
        "direct pickup total 84",
        "checkout confirmation",
        "voice confirmation",
        "group join/leave",
        "14 demo steps",
      ],
    },
    null,
    2,
  ),
);
await browser.close();
console.log(
  "PASS: responsive routes, checkout, voice, groups, guided demo; no browser errors.",
);
function demoHeading(i) {
  return [
    "Meet the producer",
    "Bangla voice listing",
    "Review 100 kg of tomatoes",
    "Explore fair pricing",
    "Choose ৳40 per kg",
    "Screen visible defects",
    "Approve an example batch",
    "Find a producer",
    "Join a neighborhood group",
    "Compare fulfillment",
    "See transparent checkout",
    "Meet the collection partner",
    "Open the batch passport",
    "Understand illustrative impact",
  ][i];
}
