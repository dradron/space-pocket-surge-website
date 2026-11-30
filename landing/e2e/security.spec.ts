import { test, expect } from "@playwright/test";

// The game's Convex server is read on the website's server only. Its URL must
// never reach the browser: not in a request, not in the HTML, not in any script.
const CONVEX = /convex\.(site|cloud)/i;

for (const path of ["/", "/privacy"]) {
  test(`${path}: the browser never sees the Convex server`, async ({ page, request }) => {
    const requested: string[] = [];
    page.on("request", (r) => requested.push(r.url()));

    await page.goto(path, { waitUntil: "networkidle" });
    // Scroll to the league so its client-side refresh code runs too.
    if (path === "/") await page.locator("#league").scrollIntoViewIfNeeded();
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

test("security headers: CSP, HSTS, no X-Powered-By", async ({ request }) => {
  for (const path of ["/", "/privacy"]) {
    const h = (await request.get(path)).headers();
    expect(h["content-security-policy"], path).toContain("default-src 'self'");
    expect(h["content-security-policy"], path).toContain("object-src 'none'");
    expect(h["content-security-policy"], path).toContain("frame-ancestors 'self'");
    expect(h["strict-transport-security"], path).toContain("max-age=63072000");
    expect(h["x-content-type-options"], path).toBe("nosniff");
    expect(h["x-powered-by"], path).toBeUndefined();
  }
});

for (const path of ["/", "/privacy"]) {
  test(`${path}: nothing is blocked by the CSP`, async ({ page }) => {
    const violations: string[] = [];
    page.on("console", (m) => {
      if (/Content Security Policy|Refused to/i.test(m.text())) violations.push(m.text());
    });
    await page.goto(path, { waitUntil: "networkidle" });
    // Scroll through so lazy images and every client component load.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 700) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 30));
      }
    });
    await page.waitForLoadState("networkidle");
    expect(violations).toEqual([]);
  });
}

test("HTML is CDN-cacheable (no no-cache override)", async ({ request }) => {
  // In production the 5-minute ISR page carries s-maxage, so Amplify's CDN can
  // answer visits without running the server. (next dev always sends no-store.)
  // Browsers must not serve a stale copy (stale-while-revalidate would make a
  // league refresh show old data and send a second request).
  const cc = (await request.get("/")).headers()["cache-control"] ?? "";
  expect(cc).not.toContain("no-cache");
  if (process.env.CI) {
    expect(cc).toBe("public, max-age=0, must-revalidate, s-maxage=300");
    const rsc = await request.get("/?_rsc=test", { headers: { RSC: "1" } });
    expect(rsc.headers()["cache-control"]).toBe("public, max-age=0, must-revalidate, s-maxage=300");
  }
});

for (const path of ["/", "/privacy"]) {
  test(`${path}: a visit sends no background page preloads (server cost)`, async ({ page }) => {
    // next/link preloads linked pages with no-store RSC requests that the CDN
    // can't cache: each one would run Amplify's server on every visit.
    const preloads: string[] = [];
    page.on("request", (r) => {
      if (r.url().includes("_rsc")) preloads.push(r.url());
    });
    await page.goto(path, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 700) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 30));
      }
    });
    await page.waitForLoadState("networkidle");
    expect(preloads).toEqual([]);
  });
}

test("/api/league no longer exists", async ({ request }) => {
  expect((await request.get("/api/league?scope=week")).status()).toBe(404);
});
