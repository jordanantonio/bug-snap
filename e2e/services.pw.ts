import { test, expect } from "@playwright/test";
test("transcribes speech and stops sharing after taking one frame", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 540;
    canvas.height = 330;
    Object.assign(navigator.mediaDevices, {
      getDisplayMedia: async () => {
        const stream = canvas.captureStream(10);

        Object.assign(window, { shared: stream });
        canvas.getContext("2d")!.fillRect(0, 0, 540, 330);
        return stream;
      },
      getUserMedia: async () => new MediaStream(),
    });
    Object.assign(window, {
      SpeechRecognition: class {
        onresult?: (e: unknown) => void;
        onend?: () => void;
        start() {
          setTimeout(
            () =>
              this.onresult?.({
                results: [[{ transcript: "Search crashes" }]],
              }),
            20,
          );
        }
        stop() {
          this.onend?.();
        }
        abort() {}
      },
    });
  });
  await page.goto("/");
  await expect(page.locator("canvas")).toBeVisible();
  await page.getByRole("button", { name: "Capture", exact: true }).click();
  await expect(page.locator("canvas")).toHaveAttribute("width", "540");
  expect(
    await page.evaluate(
      () =>
        (window as Window & { shared?: MediaStream }).shared?.getTracks()[0]
          .readyState,
    ),
  ).toBe("ended");
  await page.getByText("Dictate").click();
  await expect(page.getByLabel("Explanation")).toHaveValue("Search crashes");
  await page.getByText("Stop", { exact: true }).click();
  await expect(page.getByLabel("Explanation")).toBeEditable();
});
test("posts only after confirmation and keeps the token in memory by default", async ({
  page,
}) => {
  const link = "https://github.com/example/demo/issues/1";
  await page.route("https://api.github.com/**", (route) =>
    route.fulfill({ json: { html_url: link } }),
  );
  await page.goto("/");
  await expect(page.locator("canvas")).toBeVisible();
  await page.getByLabel("GitHub repository").fill("example/demo");
  await page.getByText("Direct API submission").click();
  await page.getByLabel("GitHub token").fill("test-only");
  page.once("dialog", (dialog) => dialog.accept());
  const request = page.waitForRequest(
    "https://api.github.com/repos/example/demo/issues",
  );
  await page.getByText("Create issue", { exact: true }).click();
  expect((await request).postDataJSON().title).toContain("billing");
  await expect(page.getByText("View created issue")).toHaveAttribute(
    "href",
    link,
  );
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain(
    "test-only",
  );
});
