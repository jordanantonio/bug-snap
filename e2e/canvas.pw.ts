import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
test("exports opaque redactions and restores a cropped view", async ({
  page,
}) => {
  await page.goto("/");
  const canvas = page.locator("canvas");
  await expect(canvas).toHaveAttribute("width", "1120");
  const bounds = (await canvas.boundingBox())!;
  const drag = async () => {
    await page.mouse.move(
      bounds.x + bounds.width * 0.25,
      bounds.y + bounds.height * 0.25,
    );
    await page.mouse.down();
    await page.mouse.move(
      bounds.x + bounds.width * 0.75,
      bounds.y + bounds.height * 0.75,
      { steps: 4 },
    );
    await page.mouse.up();
  };
  await page.keyboard.press("d");
  await drag();
  const pending = page.waitForEvent("download");
  await page.getByTitle("Download PNG").click();
  const path = await (await pending).path();
  const result = await page.evaluate(async (base64) => {
    const img = new Image();
    img.src = "data:image/png;base64," + base64;
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(img, 0, 0);
    return [
      img.width,
      img.height,
      ...ctx.getImageData(img.width / 2, img.height / 2, 1, 1).data,
    ];
  }, readFileSync(path).toString("base64"));
  expect(result).toEqual([2240, 1456, 17, 24, 39, 255]);
  await page.keyboard.press("c");
  await drag();
  await expect(canvas).not.toHaveAttribute("width", "1120");
  await page.keyboard.press("Control+z");
  await expect(canvas).toHaveAttribute("width", "1120");
  await page.keyboard.press("Control+Shift+z");
  await expect(canvas).not.toHaveAttribute("width", "1120");
});
