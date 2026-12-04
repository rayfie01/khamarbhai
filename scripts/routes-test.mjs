import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const browser = await chromium.launch(
  process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH, headless: true }
    : { channel: "msedge", headless: true },
);
const base = process.env.KHAMAR_QA_URL ?? "http://127.0.0.1:3107";
const errors = [];
const results = [];
try {
  for (const width of [1440, 768, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
    });
    page.on("pageerror", (e) => errors.push(String(e)));
    for (const route of [
      "/explore/",
      "/marketplace/",
      "/product/tomato/",
      "/producer/tomato/",
      "/collective/dhanmondi/",
      "/seller/listings/new/",
      "/seller/pricing/",
      "/mediator/collections/",
      "/admin/",
    ]) {
      const res = await page.goto(`${base}${route}`);
      assert.equal(res.status(), 200, route);
      await page.waitForTimeout(350);
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth + 1,
        ),
        false,
        `${width} ${route}`,
      );
      await page.screenshot({
        path: `.qa/routes-${width}-${route.replaceAll("/", "_")}.png`,
        fullPage: true,
      });
      results.push({ width, route });
    }
    await page.goto(base + "/explore/");
    await page.getByRole("link", { name: "Buyer", exact: true }).click();
    await page.waitForURL(/\/marketplace\/?$/);
    assert.equal(await page.locator(".product-card").count(), 10);
    assert.equal(
      await page
        .locator('select[aria-label="Filter by origin"] option')
        .count(),
      65,
    );
    await page.getByLabel("Filter by division").selectOption("Sylhet");
    assert.equal(await page.locator(".product-card").count(), 1);
    await page.goto(base + "/seller/listings/new/");
    await page.getByRole("button", { name: "Create listing manually" }).click();
    await page
      .getByLabel("Product name", { exact: true })
      .fill("Illustrative tomatoes");
    await page
      .getByRole("button", { name: "Confirm listing preview", exact: true })
      .click();
    assert.match(
      await page.getByRole("status").innerText(),
      /Illustrative tomatoes/,
    );
    if (width === 1440) {
      await page.goto(base + "/product/rice/");
      await page.getByRole("button", { name: /Add to demo basket/ }).click();
      await page.getByRole("button", { name: /Open cart/ }).click();
      assert.match(
        await page.locator(".breakdown .total").innerText(),
        /130.2/,
      );
      assert.equal(
        await page
          .getByRole("button", { name: /Collective home delivery/ })
          .count(),
        0,
      );
      await page.goto(base + "/mediator/collections/");
      await page
        .getByRole("button", { name: /Record illustrative collection/ })
        .click();
      assert.match(await page.getByRole("status").innerText(), /100 kg/);
      await page.goto(base + "/mediator/deliveries/");
      await page
        .getByRole("button", { name: "Confirm example delivery" })
        .first()
        .click();
      assert.equal(
        await page.getByRole("button", { name: "Recorded locally" }).count(),
        1,
      );
      await page.goto(base + "/");
      assert.equal(
        await page.getByRole("button", { name: "Enter Marketplace" }).count(),
        1,
      );
      assert.equal(
        await page
          .getByRole("heading", { name: /Every harvest has a story/ })
          .count(),
        1,
      );
    }
    await page.close();
  }
  assert.deepEqual(errors, []);
  fs.writeFileSync(
    ".qa/routes-results.json",
    JSON.stringify(
      {
        results,
        errors,
        checks: [
          "route reloads",
          "overflow",
          "role entry",
          "64 districts",
          "division filter",
          "manual listing",
        ],
      },
      null,
      2,
    ),
  );
  console.log(
    "PASS: 27 route/viewport checks, buyer entry, 64 districts, division filtering and manual listing.",
  );
} finally {
  await browser.close();
}
