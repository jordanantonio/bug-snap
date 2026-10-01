import { it, expect, vi, afterEach } from "vitest";
import { openai } from "../src/generator/openai";
import { anthropic } from "../src/generator/anthropic";
import { decode } from "../src/generator/vision";
afterEach(() => {
  vi.unstubAllGlobals();
});
it("rejects incomplete output", () =>
  expect(() => decode('{"title":"hi"}')).toThrow());
it.each([openai, anthropic])(
  "sends image and context to %s",
  async (generate) => {
    const issue = { title: "A", body: "B", labels: ["bug"] };
    const text = JSON.stringify(issue);
    const send = vi
      .fn()
      .mockResolvedValue(
        Response.json({
          choices: [{ message: { content: text } }],
          content: [{ type: "text", text }],
        }),
      );
    vi.stubGlobal("fetch", send);
    expect(
      await generate(
        { note: "unresponsive", app: "example" },
        "data:image/png;base64,abcd",
        "secret-key",
      ),
    ).toEqual(issue);
    const body = send.mock.calls[0][1].body;
    expect(body).toContain("abcd");
    expect(body).toContain("unresponsive");
    expect(body).not.toContain("secret-key");
  },
);
