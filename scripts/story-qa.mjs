import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const qa = path.resolve(".qa/landing/story");
const base = process.env.KHAMAR_QA_URL ?? "http://127.0.0.1:3107";
const browser = await chromium.launch(
  process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH, headless: true }
    : { channel: "msedge", headless: true },
);
try {
  fs.mkdirSync(qa, { recursive: true });
  for (const viewport of process.argv.includes("--sheet-only")
    ? []
    : [
        { width: 1440, height: 900 },
        { width: 390, height: 844 },
      ]) {
    const page = await browser.newPage({ viewport });
    await page.goto(base);
    await page.locator("canvas[data-ready=true]").waitFor();
    const chapters = await page
      .locator("main li")
      .evaluateAll((items) => items.map((item) => item.id));
    const entry = page.getByRole("button", {
      name: "Enter Marketplace",
      exact: true,
    });
    const initial = await entry.boundingBox();
    for (const chapter of chapters) {
      await page.evaluate((id) => {
        location.hash = id;
      }, chapter);
      await page.waitForFunction((id) => {
        const active = document.querySelector("li[data-active=true]");
        return (
          active?.id === id && Number(getComputedStyle(active).opacity) > 0.99
        );
      }, chapter);
      await entry.click({ trial: true });
      assert.deepEqual(await entry.boundingBox(), initial);
      await page.screenshot({
        path: path.join(qa, viewport.width + "-" + chapter + ".png"),
      });
    }
    await page.close();
  }
  const files = fs
    .readdirSync(qa)
    .filter((name) => /^\d+-[\w-]+\.png$/.test(name))
    .sort();
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  const images = files.map(
    (name) =>
      '<figure><img src="data:image/png;base64,' +
      fs.readFileSync(path.join(qa, name)).toString("base64") +
      '" alt=""><figcaption>' +
      name +
      "</figcaption></figure>",
  );
  await page.setContent(
    "<style>body{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;background:#17251c;color:#f8f5ec;font:14px system-ui}figure{margin:0}img{width:100%;height:250px;object-fit:contain}</style>" +
      images.join(""),
  );
  await page.screenshot({
    path: path.join(qa, "contact-sheet.png"),
    fullPage: true,
  });
  console.log("Prepared " + files.length + " chapter stills.");
} finally {
  await browser.close();
}
