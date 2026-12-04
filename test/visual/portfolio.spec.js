const { test, expect } = require("@playwright/test");

test("public portfolio pages render", async ({ page }) => {
  for (const [path, heading] of [
    ["", "Thomas Gossard"],
    ["publications/", "Publications"],
    ["repositories/", "Repositories"],
    ["cv/", "CV"],
    ["teaching/", "Teaching"],
  ]) {
    const response = await page.goto(`/al-folio/${path}`, { waitUntil: "domcontentloaded" });
    expect(response.status()).toBe(200);
    await expect(page.getByRole("heading", { name: heading, level: 1 })).toBeVisible();
  }

  expect((await page.request.get("/al-folio/assets/pdf/my_cv.pdf")).ok()).toBe(true);
});
