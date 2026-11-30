import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.dradronstudios.spacepocketsurge";

for (const path of ["/", "/privacy"]) {
  test.describe(`Page ${path}`, () => {
    test("loads with exactly one <h1>", async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
    });

    test("every image has an alt attribute", async ({ page }) => {
      await page.goto(path);
      const missing = await page.locator("img:not([alt])").count();
      expect(missing).toBe(0);
    });

    test("Play Store links point at the store", async ({ page }) => {
      await page.goto(path);
      const links = page.locator("a[href*='play.google.com']");
      expect(await links.count()).toBeGreaterThan(0);
      for (const href of await links.evaluateAll((els) => els.map((e) => e.getAttribute("href")))) {
        expect(href).toBe(PLAY_URL);
      }
    });
  });
}

test.describe("Landing page", () => {
  test("ship picker changes the preview", async ({ page }) => {
    await page.goto("/");
    const preview = page.locator("#ship-preview h3:visible");
    await expect(preview).toHaveText("Starling Ace");
    await page.getByRole("button", { name: "Night Owl" }).click();
    await expect(preview).toHaveText("Night Owl");
    await expect(page.getByRole("button", { name: "Night Owl" })).toHaveAttribute("aria-pressed", "true");
  });

  test("arrow keys move between ships", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Starling Ace" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.locator("#ship-preview h3:visible")).toHaveText("Comet Dart");
    await expect(page.getByRole("button", { name: "Comet Dart" })).toBeFocused();
  });

  test("picker and preview fit one screen at 1366×768 and 390×844", async ({ page }) => {
    for (const size of [
      { width: 1366, height: 768 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(size);
      await page.goto("/");
      const picker = page.getByRole("group", { name: "Choose a ship" });
      await picker.evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
      const top = (await picker.boundingBox())!.y;
      const box = (await page.locator("#ship-preview").boundingBox())!;
      expect(box.y + box.height - top, `at ${size.width}px`).toBeLessThanOrEqual(size.height);
    }
  });

  test("league board shows the all-time top 5 (or a fallback), no weekly board", async ({ page }) => {
    await page.goto("/");
    const panel = page.locator("#league-panel");
    await expect(panel).toBeVisible();
    await expect(page.getByRole("heading", { name: "All time" })).toBeVisible();
    const rows = panel.locator("ol > li");
    const fallback = panel.locator("p").first();
    const count = await rows.count();
    expect(count > 0 || (await fallback.isVisible())).toBe(true);
    expect(count).toBeLessThanOrEqual(5);
    // No tabs and no Weekly Cup countdown.
    await expect(page.getByRole("tab")).toHaveCount(0);
    await expect(page.getByText("Weekly Cup resets in")).toHaveCount(0);
  });

  test("build tile shows the game's real upgrade cards", async ({ page }) => {
    await page.goto("/");
    const tile = page.locator("li", { hasText: "A new build every run" });
    for (const name of ["Twin Cannons", "Seeker Bolts", "Guard Drone"]) {
      await expect(tile.getByText(name)).toBeAttached();
    }
    await expect(tile.locator("img[src*='upgrade_seeker_bolts']")).toHaveCount(1);
  });

  test("footer links to privacy and support", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("footer a[href='/privacy']")).toBeVisible();
    await expect(page.locator("footer a[href='mailto:support@dradron.com']")).toBeVisible();
  });
});

test.describe("Privacy page", () => {
  test("shows the policy with its 11 sections", async ({ page }) => {
    await page.goto("/privacy");
    await expect(page.locator("h1")).toHaveText("Privacy Policy");
    await expect(page.locator("main h2")).toHaveCount(11);
    await expect(page.getByText("Last updated:")).toBeVisible();
  });
});

test.describe("SEO files", () => {
  test("robots.txt and sitemap.xml", async ({ request }) => {
    const robots = await (await request.get("/robots.txt")).text();
    // Nothing disallowed: X must fetch the preview image, Google the logo.
    expect(robots).not.toContain("Disallow");
    expect(robots).toContain("Sitemap:");
    // Share images / icons stay out of the index via a header instead...
    for (const path of ["/opengraph-image.png", "/twitter-image.png", "/icon.png", "/apple-icon.png"]) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
      expect(res.headers()["x-robots-tag"], path).toBe("noindex");
    }
    // ...but the Organization logo stays indexable.
    const logo = await request.get("/icons/icon-512.png");
    expect(logo.status()).toBe(200);
    expect(logo.headers()["x-robots-tag"]).toBeUndefined();
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("/privacy</loc>");
  });

  test("landing JSON-LD: one studio, one site, the game as app + video game", async ({ page }) => {
    await page.goto("/");
    const raw = await page.locator("script[type='application/ld+json']").first().textContent();
    const graph = (JSON.parse(raw!) as { "@graph": Record<string, unknown>[] })["@graph"];
    expect(graph.map((x) => x["@type"])).toEqual(["Organization", "WebSite", ["MobileApplication", "VideoGame"]]);
    const game = graph[2];
    expect(game.offers).toMatchObject({ price: "0", priceCurrency: "USD" });
    expect((game.screenshot as unknown[]).length).toBe(7);
    expect(game.publisher).toEqual({ "@id": graph[0]["@id"] });
    // Every @id reference points at a node in the graph.
    const ids = new Set(graph.map((x) => x["@id"]));
    for (const ref of raw!.matchAll(/\{"@id":"([^"]+)"\}/g)) expect(ids.has(ref[1]), ref[1]).toBe(true);
  });

  test("all 9 ships are in the HTML search engines get (not only the picked one)", async ({ request }) => {
    const html = (await (await request.get("/")).text()).replace(/&#x27;/g, "'").replace(/&amp;/g, "&");
    const ships = JSON.parse(readFileSync("src/content/site.json", "utf8")).ships.items as { name: string; special: string; description: string }[];
    expect(ships).toHaveLength(9);
    for (const s of ships) {
      expect(html, s.name).toContain(`>${s.name}</h3>`);
      expect(html, s.special).toContain(s.special);
      expect(html, `${s.name} description`).toContain(s.description);
    }
  });

  test("sitemap lists the game's images", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    expect(xml).toContain("xmlns:image=");
    expect(xml).toContain("/images/screens/shot_1.webp</image:loc>");
    expect(xml).toContain("/images/bosses/");
  });
});

// A board refresh is router.refresh(): an RSC request for the page without the
// markers that link preloading sends (next-router-prefetch, and in production
// builds next-router-segment-prefetch).
function isRefresh(url: string, h: Record<string, string>) {
  return url.includes("_rsc") && !!h["rsc"] && !h["next-router-prefetch"] && !h["next-router-segment-prefetch"];
}

test.describe("League refresh only while on screen", () => {
  test("no refresh until the league is scrolled into view", async ({ page }) => {
    await page.clock.install();
    // Count only board refreshes: router.refresh() requests the page's RSC data
    // without the prefetch marker that link preloading sends.
    const refreshes: string[] = [];
    page.on("request", (r) => {
      const h = r.headers();
      if (isRefresh(r.url(), h)) refreshes.push(r.url());
    });
    await page.goto("/", { waitUntil: "networkidle" });

    // 6 minutes at the top of the page: nothing.
    await page.clock.runFor(6 * 60_000);
    await page.waitForTimeout(300);
    expect(refreshes, "refreshes while the league is off screen").toHaveLength(0);

    // Scroll to the league: it catches up once, straight away.
    await page.locator("#league").scrollIntoViewIfNeeded();
    await expect.poll(() => refreshes.length).toBe(1);

    // Stay on it for 5 more minutes: one more refresh.
    await page.clock.runFor(5 * 60_000 + 1000);
    await expect.poll(() => refreshes.length).toBe(2);

    // Scroll back to the top and wait 11 minutes: no more.
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(200);
    await page.clock.runFor(11 * 60_000);
    await page.waitForTimeout(300);
    expect(refreshes).toHaveLength(2);
  });

  test("stops after 6 refreshes per page load (a tab left open stops costing)", async ({ page }) => {
    await page.clock.install();
    const refreshes: string[] = [];
    page.on("request", (r) => {
      const h = r.headers();
      if (isRefresh(r.url(), h)) refreshes.push(r.url());
    });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.locator("#league").scrollIntoViewIfNeeded();

    // Two hours on the league section: 6 refreshes, then none.
    for (let i = 0; i < 24; i++) {
      await page.clock.runFor(5 * 60_000 + 1000);
      await page.waitForTimeout(150);
    }
    await page.waitForTimeout(300);
    expect(refreshes).toHaveLength(6);
  });
});
