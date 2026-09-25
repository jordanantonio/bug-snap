import { it, expect, vi, afterEach } from "vitest";
import { publish } from "../src/github/publish";
afterEach(() => {
  vi.unstubAllGlobals();
});
const issue = { title: "Oops", body: "error", labels: ["bug"] };
it("sends only the issue payload", async () => {
  const url = "https://github.com/a/b/issues/1";
  const send = vi.fn().mockResolvedValue(Response.json({ html_url: url }));
  vi.stubGlobal("fetch", send);
  expect(await publish("a/b", issue, "token")).toBe(url);
  expect(send).toHaveBeenCalledWith(
    "https://api.github.com/repos/a/b/issues",
    expect.objectContaining({
      body: JSON.stringify(issue),
      headers: expect.objectContaining({ Authorization: "Bearer token" }),
    }),
  );
});
it("surfaces permission failures", async () => {
  vi.stubGlobal("fetch", async () => new Response(null, { status: 403 }));
  await expect(publish("a/b", issue, "token")).rejects.toThrow("403");
});
