import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = ["/", "/projects", "/projects/urlbit", "/blogs", "/about", "/now", "/contact"];
const viewports = [{ name: "mobile", width: 375, height: 800 }, { name: "desktop", width: 1280, height: 800 }];

for (const vp of viewports) {
  for (const route of routes) {
    test(`${route} @ ${vp.name}: no errors, no h-scroll, no a11y violations`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(e.message));
      await page.emulateMedia({ reducedMotion: "reduce" }); // no mid-transition colours
      await page.setViewportSize({ width: vp.width, height: vp.height });
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      const axe = await new AxeBuilder({ page }).analyze();
      expect(axe.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length}`)).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
}

test("unknown route returns 404 page", async ({ page }) => {
  const res = await page.goto("/nope");
  expect(res?.status()).toBe(404);
});

test("security headers present", async ({ request }) => {
  const h = (await request.get("/")).headers();
  expect(h["content-security-policy"]).toContain("default-src 'self'");
  expect(h["x-frame-options"]).toBe("DENY");
});

test("mobile menu opens and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.locator("#mobile-menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-menu")).toBeHidden();
});

for (const route of ["/", "/about", "/projects/urlbit", "/now", "/contact"]) {
  test(`${route} dark mode: no a11y violations`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
    await page.goto(route);
    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length}`)).toEqual([]);
  });
}

test("/resume redirects to the PDF, which is served", async ({ request }) => {
  const r = await request.get("/resume", { maxRedirects: 0 });
  expect([307, 308]).toContain(r.status());
  const pdf = await request.get(r.headers()["location"]);
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()["content-type"]).toContain("pdf");
});

test("hero Resume button opens the PDF in a new tab", async ({ page }) => {
  await page.goto("/");
  const link = page.locator("main").getByRole("link", { name: /^Resume/ }).first();
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("href", /\.pdf$/);
});
