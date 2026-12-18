const { test, expect } = require("@playwright/test");
const { pathToFileURL } = require("node:url");
const path = require("node:path");

const gameURL = pathToFileURL(
  path.resolve(__dirname, "../stone-paper-scissors/index.html")
).href;

test("Game page loads correctly", async ({ page }) => {
  await page.goto(gameURL);

  await expect(page.locator("h1")).toHaveText(
    "Stone Paper Scissors"
  );
});

test("All three game images load", async ({ page }) => {
  await page.goto(gameURL);

  const images = page.locator(".choice img");

  await expect(images).toHaveCount(3);

  for (const image of await images.all()) {
    await expect(image).toBeVisible();

    await expect.poll(() =>
      image.evaluate(img => img.naturalWidth)
    ).toBeGreaterThan(0);
  }
});

test("Rock beats scissors and updates score", async ({ page }) => {
  await page.addInitScript(() => {
    Math.random = () => 0.9;
  });

  await page.goto(gameURL);

  await page.locator("#rock").click();

  await expect(page.locator("#msg")).toHaveText(
    "You win! Your rock beats scissors"
  );

  await expect(page.locator("#user-score")).toHaveText("1");
  await expect(page.locator("#comp-score")).toHaveText("0");
});