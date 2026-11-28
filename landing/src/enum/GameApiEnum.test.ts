import { describe, it, expect } from "vitest";
import { GameApiEnum, resolveGameApiUrl } from "./GameApiEnum";

describe("resolveGameApiUrl", () => {
  it("defaults to the production server for builds", () => {
    expect(resolveGameApiUrl({})).toBe(GameApiEnum.prod);
    expect(resolveGameApiUrl({ NODE_ENV: "production" })).toBe(GameApiEnum.prod);
    expect(resolveGameApiUrl({ GAME_API_URL: "  " })).toBe(GameApiEnum.prod);
  });

  it("defaults to the dev server under next dev", () => {
    expect(resolveGameApiUrl({ NODE_ENV: "development" })).toBe(GameApiEnum.dev);
    expect(resolveGameApiUrl({ NODE_ENV: "development", GAME_API_URL: " " })).toBe(GameApiEnum.dev);
  });

  it("allows the dev server outside production and trims a trailing slash", () => {
    expect(resolveGameApiUrl({ GAME_API_URL: `${GameApiEnum.dev}/` })).toBe(GameApiEnum.dev);
    expect(resolveGameApiUrl({ GAME_API_URL: GameApiEnum.dev, VERCEL_ENV: "preview" })).toBe(GameApiEnum.dev);
  });

  it("refuses anything but the production server on a production deploy", () => {
    expect(() => resolveGameApiUrl({ GAME_API_URL: GameApiEnum.dev, VERCEL_ENV: "production" })).toThrow(/wrong league server/);
    expect(() => resolveGameApiUrl({ GAME_API_URL: GameApiEnum.dev, DEPLOY_ENV: "production" })).toThrow(/wrong league server/);
    expect(resolveGameApiUrl({ DEPLOY_ENV: "production" })).toBe(GameApiEnum.prod);
    expect(resolveGameApiUrl({ GAME_API_URL: GameApiEnum.prod, VERCEL_ENV: "production" })).toBe(GameApiEnum.prod);
  });

  it("refuses URLs that are not a Convex HTTP deployment", () => {
    expect(() => resolveGameApiUrl({ GAME_API_URL: "http://proper-wren-41.convex.site" })).toThrow();
    expect(() => resolveGameApiUrl({ GAME_API_URL: "https://proper-wren-41.convex.cloud" })).toThrow();
    expect(() => resolveGameApiUrl({ GAME_API_URL: "https://evil.example.com" })).toThrow();
  });
});
