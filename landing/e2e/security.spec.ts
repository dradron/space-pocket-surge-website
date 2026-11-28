import { test, expect } from "@playwright/test";

// The game's Convex server is read on the website's server only. Its URL must
// never reach the browser: not in a request, not in the HTML, not in any script.
const CONVEX = /convex\.(site|cloud)/i;

for (const path of ["/", "/privacy"]) {
  test(`${path}: the browser never sees the Convex server`, async ({ page, request }) => {
    const requested: string[] = [];
    page.on("request", (r) => requested.push(r.url()));

    await page.goto(path, { waitUntil: "networkidle" });
    // Use the league tabs so any client-side code path runs too.
    if (path === "/") await page.getByRole("tab", { name: "All time" }).click();
    await page.waitForLoadState("networkidle");

    expect(requested.filter((u) => CONVEX.test(u)), "requests to Convex").toEqual([]);
    // The page never calls an API URL either: league data comes inside the page.
    expect(requested.filter((u) => /\/api\//.test(u)), "requests to an API URL").toEqual([]);

    const html = await page.content();
    expect(CONVEX.test(html), "Convex URL in the HTML").toBe(false);

    const scripts = await page.locator("script[src]").evaluateAll((els) => els.map((e) => (e as HTMLScriptElement).src));
    for (const src of scripts) {
      const body = await (await request.get(src)).text();
      expect(CONVEX.test(body), `Convex URL in ${src}`).toBe(false);
    }
  });
}

test("/api/league no longer exists", async ({ request }) => {
  expect((await request.get("/api/league?scope=week")).status()).toBe(404);
});
