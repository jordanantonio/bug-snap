import { test, expect } from "@playwright/test";
test("imports the PNG through the picker, drag and paste", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const canvas = page.locator("canvas");
  await expect(canvas).toBeVisible();
  await page.getByTitle("Copy PNG").click();
  await expect(page.getByRole("status")).toContainText("PNG copied");
  const base64 = await page.evaluate(async () => {
    const [item] = await navigator.clipboard.read();
    const png = await item.getType("image/png");
    const bytes = new Uint8Array(await png.arrayBuffer());
    let data = "";
    for (const b of bytes) data += String.fromCharCode(b);
    return btoa(data);
  });
  await page
    .locator("input[type=file]")
    .setInputFiles({
      name: "upload.png",
      mimeType: "image/png",
      buffer: Buffer.from(base64, "base64"),
    });
  await expect(canvas).toHaveAttribute("width", "2240");
  await expect(page.getByLabel("Explanation")).toHaveValue("");
  for (const type of ["drop", "paste"]) {
    await page.evaluate(
      async ({ type, base64 }) => {
        const data = new DataTransfer();
        const blob = await (
          await fetch("data:image/png;base64," + base64)
        ).blob();
        data.items.add(new File([blob], type + ".png", { type: "image/png" }));
        window.dispatchEvent(
          type === "paste"
            ? new ClipboardEvent(type, { clipboardData: data })
            : new DragEvent(type, { dataTransfer: data }),
        );
      },
      { type, base64 },
    );
    await expect(page.locator(".status")).toContainText(type + ".png");
  }
});
