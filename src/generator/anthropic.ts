import type { Report } from "./model";
import { instruction, decode } from "./vision";
export async function anthropic(
  report: Report,
  png: string,
  key: string,
  model = "claude-haiku-4-5",
) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": key,
      "Content-Type": "application/json",
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model,
      max_tokens: 3000,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: "image/png",
                data: png.split(",")[1],
              },
            },
            { type: "text", text: instruction(report) },
          ],
        },
      ],
    }),
  });
  if (!response.ok)
    throw Error(
      "Anthropic returned " +
        response.status +
        ". Check key, model and image size.",
    );
  return decode(
    (await response.json()).content.find(
      (block: { type: string }) => block.type === "text",
    ).text,
  );
}
