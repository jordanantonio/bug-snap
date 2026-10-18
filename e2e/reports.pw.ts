import { test, expect } from "@playwright/test";
test("edits Markdown and restores saved text independently of images", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("canvas")).toBeVisible();
  await page.getByLabel("Load sample").selectOption("team");
  await expect(page.locator("article")).toContainText("Invite button");
  await page.getByLabel("Explanation").fill("Search crashes.");
  await page
    .getByRole("button", { name: "Markdown", exact: true })
    .first()
    .click();
  await page.getByLabel("Issue title").fill("Search fails");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await page.reload();
  await expect(page.locator("canvas")).toBeVisible();
  await page.getByRole("button", { name: "Recent" }).click();
  await page.getByText("Search fails").click();
  await expect(page.locator("article")).toContainText("Search fails");
  await expect(page.locator("canvas")).toHaveCount(0);
});
for (const width of [375, 1024, 1440])
  test("fits viewport " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await expect(page.locator("canvas")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    const size = (await page.locator("canvas").boundingBox())!;
    expect(size.width / size.height).toBeCloseTo(1120 / 728, 1);
  });
