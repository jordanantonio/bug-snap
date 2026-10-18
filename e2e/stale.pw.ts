import { test, expect } from "@playwright/test";
test("a delayed provider cannot overwrite a new workspace", async ({
  page,
}) => {
  let respond!: () => void;
  const wait = new Promise<void>((resolve) => {
    respond = resolve;
  });
  await page.route("https://api.openai.com/**", async (route) => {
    await wait;
    await route.fulfill({
      json: {
        choices: [
          {
            message: {
              content: JSON.stringify({
                title: "Old report",
                body: "old",
                labels: ["bug"],
              }),
            },
          },
        ],
      },
    });
  });
  await page.goto("/");
  await expect(page.locator("canvas")).toBeVisible();
  await page.getByLabel("Generator").selectOption("OpenAI");
  await page.getByLabel("AI key").fill("testing");
  const request = page.waitForRequest("https://api.openai.com/**");
  await page.getByText("Generate with OpenAI").click();
  await request;
  await page.getByText("New report").click();
  const response = page.waitForResponse("https://api.openai.com/**");
  respond();
  await (await response).finished();
  await expect(page.locator("article h3")).toHaveText("Screenshot report");
});
