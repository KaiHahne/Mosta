import { describe, expect, it } from "vitest";

import { moduleLinks } from "@/components/layout/navigation";
import {
  OFFLINE_EXCLUDED_PREFIXES,
  OFFLINE_EXCLUDED_ROUTES,
  OFFLINE_PACKAGE_CACHE,
  OFFLINE_PACKAGE_CACHE_PREFIX,
  OFFLINE_PACKAGE_ROUTES,
  OFFLINE_PACKAGE_VERSION,
} from "@/lib/offline-package";

describe("offline package contract", () => {
  it("lists only unique same-origin routes", () => {
    expect(OFFLINE_PACKAGE_ROUTES.length).toBeGreaterThanOrEqual(5);
    expect(new Set(OFFLINE_PACKAGE_ROUTES).size).toBe(OFFLINE_PACKAGE_ROUTES.length);
    for (const route of OFFLINE_PACKAGE_ROUTES) {
      expect(route.startsWith("/")).toBe(true);
      expect(route).not.toContain("?");
    }
  });

  it("excludes the exam calendar and every API route from the offline package", () => {
    for (const route of OFFLINE_PACKAGE_ROUTES) {
      expect(route).not.toBe("/kalender");
      for (const prefix of OFFLINE_EXCLUDED_PREFIXES) {
        expect(route.startsWith(prefix)).toBe(false);
      }
    }
    expect(OFFLINE_EXCLUDED_ROUTES).toContain("/kalender");
    expect(OFFLINE_EXCLUDED_PREFIXES).toContain("/api/");
  });

  it("covers every navigation module link with the offline package", () => {
    for (const link of moduleLinks) {
      expect(OFFLINE_PACKAGE_ROUTES).toContain(link.href);
    }
  });

  it("versions the package cache name", () => {
    expect(OFFLINE_PACKAGE_CACHE).toBe(`${OFFLINE_PACKAGE_CACHE_PREFIX}${OFFLINE_PACKAGE_VERSION}`);
    expect(OFFLINE_PACKAGE_VERSION).toMatch(/^v\d+$/);
  });
});
