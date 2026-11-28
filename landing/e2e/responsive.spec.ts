import { test, expect } from "@playwright/test";

const widths = [390, 768, 1366, 1920];

test.describe("No horizontal scroll", () => {
  for (const path of ["/", "/privacy"]) {
    for (const width of widths) {
      test(`${path} at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        // Scroll through the page so the pinned rail and lazy images settle.
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 600) {
            window.scrollTo({ top: y, behavior: "instant" });
            await new Promise((r) => setTimeout(r, 20));
          }
        });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflow).toBeLessThanOrEqual(0);
      });
    }
  }
});

test.describe("Screenshot rail", () => {
  test("pins, reaches the last screenshot, then the page continues (desktop)", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto("/");
    const region = page.getByRole("region", { name: "Game screenshots" });
    const section = page.locator("section", { has: region });
    const top = await section.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);
    await page.waitForTimeout(100);

    const sectionHeight = await section.evaluate((el) => el.getBoundingClientRect().height);
    expect(sectionHeight).toBeGreaterThan(768); // pinned: panel + rail overflow

    // Scroll to the end of the pinned range.
    await page.evaluate(
      ({ y, h }) => window.scrollTo({ top: y + h - Math.min(window.innerHeight, 760), behavior: "instant" }),
      { y: top, h: sectionHeight }
    );
    await page.waitForTimeout(150);
    const last = region.locator("li").last();
    const box = (await last.boundingBox())!;
    expect(box.x + box.width).toBeLessThanOrEqual(1366);
    expect(box.x).toBeGreaterThanOrEqual(0);

    // Carry on scrolling: the bosses section comes up.
    await page.evaluate(() => window.scrollBy({ top: 900, behavior: "instant" }));
    await expect(page.locator("#bosses")).toBeInViewport();
  });

  test("pins on phones too: scrolling down moves the screenshots (wheel or touch)", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const region = page.getByRole("region", { name: "Game screenshots" });
    const section = page.locator("section", { has: region });
    const top = await section.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);
    await page.waitForTimeout(150);
    const first = await region.locator("li").first().boundingBox();

    // A mouse wheel over the rail (a narrow desktop window) scrolls the page,
    // and the page scroll moves the rail sideways.
    await page.mouse.move(195, 500);
    for (let i = 0; i < 4; i++) await page.mouse.wheel(0, 250);
    await page.waitForTimeout(400);
    const moved = await region.locator("li").first().boundingBox();
    expect(moved!.x).toBeLessThan(first!.x - 200);

    // At the end of the pinned range the last screenshot is on screen.
    const h = await section.evaluate((el) => el.getBoundingClientRect().height);
    await page.evaluate(({ y, h }) => window.scrollTo({ top: y + h - Math.min(window.innerHeight, 760), behavior: "instant" }), { y: top, h });
    await page.waitForTimeout(300);
    const last = (await region.locator("li").last().boundingBox())!;
    expect(last.x + last.width).toBeLessThanOrEqual(390);
    expect(last.x).toBeGreaterThanOrEqual(0);
  });

  test("does not pin with reduced motion", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1366, height: 768 } });
    const page = await ctx.newPage();
    await page.goto("/");
    const region = page.getByRole("region", { name: "Game screenshots" });
    expect(await region.evaluate((el) => getComputedStyle(el).overflowX)).toBe("auto");
    await ctx.close();
  });
});

test.describe("Header", () => {
  test("phone: menu button reveals anchors, Play now stays visible", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(page.getByRole("link", { name: /Play .* now on Google Play/ })).toBeVisible();
    const menu = page.getByRole("button", { name: "Open menu" });
    await menu.click();
    await expect(page.locator("#mobile-nav a[href='#bosses']")).toBeVisible();
  });
});
