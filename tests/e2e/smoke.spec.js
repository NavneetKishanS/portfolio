const { test, expect } = require("@playwright/test");

const SECTIONS = ["about", "experience", "education", "projects", "contact"];
const PROJECT_SLUGS = [
  "trust-lens",
  "openup",
  "cathlab-companion",
  "pm-kompass",
  "pathnet",
  "mend",
  "paperlens",
  "mri-reconstruction",
  "encryptic",
  "medledger",
  "safari-simulation",
  "labyrinth",
  "radiology-rag",
  "rabin-cryptosystem",
  "gnn-path-planning",
];

// Collects real site problems: uncaught exceptions, console errors from our
// own code, and failed/4xx-5xx requests to our own origin. Third-party CDNs
// (analytics, fonts, icon CDN) are excluded: they are flaky in CI and are not
// something a code change can break.
function collectErrors(page) {
  const errors = [];
  const sameOrigin = (url) => url.startsWith("http://localhost:4173");
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    // Generic network messages carry no URL; real ones are caught below.
    if (/Failed to load resource/i.test(text)) return;
    if (/cloudflareinsights/i.test(text)) return;
    errors.push(`console: ${text}`);
  });
  page.on("requestfailed", (req) => {
    if (sameOrigin(req.url())) errors.push(`requestfailed: ${req.url()}`);
  });
  page.on("response", (res) => {
    if (sameOrigin(res.url()) && res.status() >= 400) {
      errors.push(`http ${res.status()}: ${res.url()}`);
    }
  });
  return errors;
}

// Most tests skip the intro splash (it honours reduced motion) so it does not
// cover the page; the splash itself is tested separately below.
test.describe("site with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("home page renders every section with real content", async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto("/");
    for (const id of SECTIONS) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText("Navneet Kishan Srinivasan");
    expect(errors).toEqual([]);
  });

  test("nav links scroll to their section and never blank the page", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop nav layout");
    await page.goto("/");
    for (const id of SECTIONS) {
      await page.locator(`.navbar-center a[href="#${id}"]`).click();
      // Route must not change (HashRouter would blank the page on "#/id").
      await expect(page).toHaveURL(/localhost:4173\/?$/);
      await expect(page.locator("main > section")).toHaveCount(6);
      await expect(page.locator(`#${id}`)).toBeInViewport({ ratio: 0.05 });
    }
  });

  test("hero Contact button scrolls to contact without changing the route", async ({ page }) => {
    await page.goto("/");
    await page.locator('.hero-cta a[href="#contact"]').click();
    await expect(page).toHaveURL(/localhost:4173\/?$/);
    await expect(page.locator("#contact")).toBeInViewport({ ratio: 0.05 });
  });

  test("See all link opens the full project list", async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto("/");
    await page.getByRole("link", { name: `See all ${PROJECT_SLUGS.length} projects` }).click();
    await expect(page).toHaveURL(/#\/projects$/);
    await expect(page.locator(".all-projects .project-card")).toHaveCount(PROJECT_SLUGS.length);
    expect(errors).toEqual([]);
  });

  for (const slug of PROJECT_SLUGS) {
    test(`project page /#/project/${slug} renders`, async ({ page }) => {
      const errors = collectErrors(page);
      await page.goto(`/#/project/${slug}`);
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.getByText("Project not found")).toHaveCount(0);
      expect(errors).toEqual([]);
    });
  }

  test("no horizontal overflow", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test("SEO and GEO essentials are present", async ({ page, request }) => {
    await page.goto("/");
    const og = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(og).toMatch(/^https:\/\//); // must be absolute for social scrapers
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https:\/\//);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{50,}/);
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
    const jsonLd = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    expect(jsonLd["@type"]).toBe("Person");
    const llms = await request.get("/llms.txt");
    expect(llms.ok()).toBeTruthy();
    for (const file of ["/sitemap.xml", "/llms-full.txt", "/projects/", "/projects/trust-lens/"]) {
      expect((await request.get(file)).ok(), file).toBeTruthy();
    }
    const robots = await request.get("/robots.txt");
    expect(robots.ok()).toBeTruthy();
  });

  test("Cloudflare analytics snippet is present", async ({ request }) => {
    const html = await (await request.get("/")).text();
    expect(html).toContain("static.cloudflareinsights.com/beacon.min.js");
  });
});

test.describe("intro splash", () => {
  test("plays on load, goes away, and does not replay after visiting a project", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".intro-splash")).toBeVisible();
    await expect(page.locator(".intro-splash")).toHaveCount(0, { timeout: 4000 });

    await page.goto("/#/project/medledger");
    await expect(page.locator("h1")).toBeVisible();
    await page.goto("/#/");
    await expect(page.locator(".intro-splash")).toHaveCount(0);
  });
});
